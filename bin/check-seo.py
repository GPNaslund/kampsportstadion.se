#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["beautifulsoup4==4.13.4"]
# ///
"""Check the built site (out/) for the things search engines and link previews need.

Usage: npm run build && uv run bin/check-seo.py [folder]

Every page needs one h1, its own title and description, a canonical address, a
link preview with an existing 1200x630 image, valid structured data, the right
language and working internal links and mailto links. Translated pages must
point to each other. The sitemap must list exactly the built pages.
Prints each problem and exits 1 if there are any.
"""
import json
import re
import struct
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlsplit

from bs4 import BeautifulSoup

SITE = "https://www.kampsportstadion.se"
OUT = Path(sys.argv[1] if len(sys.argv) > 1 else "out")
problems: list[str] = []


def fail(page: str, text: str) -> None:
    problems.append(f"{page}: {text}")


def address(file: Path) -> str:
    name = file.relative_to(OUT).as_posix().removesuffix(".html")
    return "/" if name == "index" else f"/{name}"


def same(a: str, b: str) -> bool:
    return a.rstrip("/") == b.rstrip("/")


def jpeg_size(file: Path) -> tuple[int, int]:
    data, i = file.read_bytes(), 2
    while i < len(data):
        marker, length = data[i + 1], struct.unpack(">H", data[i + 2 : i + 4])[0]
        if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
            height, width = struct.unpack(">HH", data[i + 5 : i + 9])
            return width, height
        i += 2 + length
    raise ValueError("no size found")


files = sorted(f for f in OUT.rglob("*.html") if f.name != "404.html")
pages = {address(f): BeautifulSoup(f.read_text(), "html.parser") for f in files}
if not pages:
    sys.exit(f"no pages in {OUT}/, run npm run build first")


def exists(path: str) -> bool:
    path = unquote(path)
    return path in pages or path.rstrip("/") in pages or (path != "/" and (OUT / path.lstrip("/")).is_file())


def check_links(page: str, soup: BeautifulSoup) -> None:
    for tag, attr in (("a", "href"), ("img", "src")):
        for element in soup.find_all(tag, attrs={attr: True}):
            target = element[attr]
            if target.startswith("mailto:"):
                if not re.fullmatch(r"mailto:[\w.+-]+@[\w-]+(\.[\w-]+)+", target):
                    fail(page, f"broken mail link {target!r}")
            elif target.startswith("/") and not exists(urlsplit(target).path):
                fail(page, f"link to missing {target}")
            elif target == "/en":
                fail(page, "link to /en, which redirects to /en/")
            elif target == "/" and page.startswith("/en") and element.get("hreflang") != "sv":
                fail(page, "English page links to the Swedish start page")
    for image in soup.find_all(["img", "source"], srcset=True):
        for part in image["srcset"].split(","):
            if not exists(part.split()[0]):
                fail(page, f"image missing {part.split()[0]}")


versions: dict[str, dict[str, str]] = {}
seen: dict[str, dict[str, str]] = {"title": {}, "description": {}}
for page, soup in pages.items():
    meta = {m.get("property") or m.get("name"): m.get("content", "") for m in soup.find_all("meta")}
    titles = [t.text for t in soup.head.find_all("title")]
    if len(titles) != 1 or not titles[0].endswith("| Kampsportstadion") or len(titles[0]) > 60:
        fail(page, f"title {titles}")
    if not 50 <= len(meta.get("description", "")) <= 170:
        fail(page, f"description has {len(meta.get('description', ''))} characters")
    for kind, value in (("title", titles[0] if titles else ""), ("description", meta.get("description", ""))):
        if value in seen[kind]:
            fail(page, f"same {kind} as {seen[kind][value]}")
        seen[kind][value] = page
    if len(soup.find_all("h1")) != 1:
        fail(page, f"{len(soup.find_all('h1'))} h1")
    canonical = [link["href"] for link in soup.find_all("link", rel="canonical")]
    if len(canonical) != 1 or not same(canonical[0], SITE + page):
        fail(page, f"canonical {canonical}")
    if "noindex" in meta.get("robots", ""):
        fail(page, "hidden from search engines")

    if meta.get("og:title") != (titles or [""])[0] or meta.get("og:description") != meta.get("description"):
        fail(page, "link preview text is missing or differs")
    if not same(meta.get("og:url", ""), SITE + page):
        fail(page, f"link preview address {meta.get('og:url')}")
    image = OUT / urlsplit(meta.get("og:image", "")).path.lstrip("/")
    if not meta.get("og:image", "").startswith(SITE) or not image.is_file() or jpeg_size(image) != (1200, 630):
        fail(page, f"link preview image {meta.get('og:image')}")

    language = "en" if page == "/en" or page.startswith("/en/") else "sv"
    if soup.html.get("lang") != language:
        fail(page, f"html lang is {soup.html.get('lang')}")
    versions[page] = {
        link["hreflang"]: urlsplit(link["href"]).path.rstrip("/") or "/"
        for link in soup.find_all("link", rel="alternate", hreflang=True)
    }
    if language == "en" and not versions[page]:
        fail(page, "no hreflang")
    if versions[page] and versions[page].get(language) != page:
        fail(page, f"hreflang does not include the page itself: {versions[page]}")

    for script in soup.find_all("script", type="application/ld+json"):
        try:
            json.loads(script.string)
        except ValueError as error:
            fail(page, f"structured data: {error}")
    check_links(page, soup)

for page, links in versions.items():
    for target in links.values():
        if versions.get(target) != links:
            fail(page, f"{target} does not point back with hreflang")

club = [json.loads(s.string) for s in pages["/"].find_all("script", type="application/ld+json")]
# A new fact needs a source before it is added here. Opening hours and founding
# year stay out while the site contradicts itself about them.
FACTS = {
    "@context", "@type", "name", "url", "image", "email", "telephone", "address",
    "hasMap", "sameAs", "parentOrganization",
}
if [c.get("@type") for c in club] != ["SportsClub"]:
    fail("/", "no SportsClub structured data")
elif set(club[0]) != FACTS or not all(club[0].values()):
    fail("/", f"structured data has the wrong facts: {sorted(set(club[0]) ^ FACTS)}")

not_found = BeautifulSoup((OUT / "404.html").read_text(), "html.parser")
if "Sidan finns inte" not in not_found.text or not not_found.find("a", href="/schema"):
    fail("404", "not the Swedish page with links onwards")
if not any("noindex" in m.get("content", "") for m in not_found.find_all("meta", attrs={"name": "robots"})):
    fail("404", "not hidden from search engines")
check_links("404", not_found)

sitemap, robots = OUT / "sitemap.xml", OUT / "robots.txt"
if sitemap.is_file():
    listed = [e.text for e in ET.parse(sitemap).iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    if sorted(u.rstrip("/") for u in listed) != sorted((SITE + p).rstrip("/") for p in pages):
        fail("sitemap.xml", f"lists {listed}")
else:
    fail("sitemap.xml", "missing")
if not robots.is_file() or f"Sitemap: {SITE}/sitemap.xml" not in robots.read_text():
    fail("robots.txt", "missing or does not point to the sitemap")
elif re.search(r"^Disallow: */", robots.read_text(), re.M):
    fail("robots.txt", "blocks pages")

print("\n".join(problems) or f"OK: {len(pages)} pages")
sys.exit(bool(problems))
