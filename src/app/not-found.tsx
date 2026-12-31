import HtmlShell from '@/components/html-shell';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import PageHeader from '@/components/ui/page-header';
import Button from '@/components/ui/button';

export const metadata = {
  title: 'Sidan finns inte | Kampsportstadion',
};

export default function NotFound() {
  return (
    <HtmlShell lang="sv">
      <Navbar />
      <main>
        <PageHeader
          eyebrow="404"
          title="Sidan finns inte"
          description="Adressen kan vara felskriven, eller så har sidan tagits bort."
        />
        <div className="max-w-wide mx-auto edge pb-24 w-900:pb-40 flex flex-wrap gap-3">
          <Button href="/">Till startsidan</Button>
          <Button href="/klasser" variant="ghost">Klasser</Button>
          <Button href="/schema" variant="ghost">Schema</Button>
          <Button href="/kontakt" variant="ghost">Kontakt</Button>
        </div>
      </main>
      <Footer />
    </HtmlShell>
  );
}
