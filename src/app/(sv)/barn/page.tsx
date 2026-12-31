import Button from '@/components/ui/button';
import InfoBlock, { priceRows, timeRows } from '@/components/ui/info-block';
import { PriceNote, TermNote } from '@/components/ui/sport-page';
import TextPage from '@/components/ui/text-page';
import { plans } from '@/data/membership';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/barn',
  title: 'Kampsport för barn i Stockholm',
  description:
    'Kampsport för barn på Stockholm Stadion: kampsportlek 4–6 år, thaiboxning 7–9 och 9–12 år och BJJ för barn. Se tider och priser för varje grupp.',
});

const [younger, older] = plans('Kampsport Barngrupp 4–6 år', 'Kampsport Barngrupp 7–9 år & 9–12 år');

const paragraphs = (body: string[]) => body.map((b) => <p key={b} className="mb-3 last:mb-0">{b}</p>);

export default function Page() {
  return (
    <TextPage
      eyebrow="Barngrupper på Stockholm Stadion"
      title="Kampsport för barn"
      description="Kampsportlek för de yngsta, sedan thaiboxning eller brasiliansk jiu-jitsu (BJJ). Barngrupperna har inga pass under skollov."
    >
      <InfoBlock title="Kampsportlek, 4–6 år" aside={<TermNote />} rows={timeRows(GROUP_SESSIONS.kampsportlek)} />
      <InfoBlock title="Thaiboxning, 7–9 år" rows={timeRows(GROUP_SESSIONS.thaiKids7)} />
      <InfoBlock title="Thaiboxning, 9–12 år" rows={timeRows(GROUP_SESSIONS.thaiKids9)} />
      <InfoBlock title="BJJ för barn" rows={timeRows(GROUP_SESSIONS.bjjKids)} />
      <InfoBlock
        title="Pris"
        aside={<PriceNote />}
        rows={[
          ...priceRows([younger, older]),
          { label: 'Bra att veta, 4–6 år', body: paragraphs(younger.body) },
          { label: 'Bra att veta, 7–12 år', body: paragraphs(older.body) },
        ]}
      />
      <InfoBlock
        title="Mer för barn och unga"
        rows={[
          { label: 'NPF-grupp', body: <Button href="/npf" variant="link">Anpassad träning på söndagar</Button> },
          { label: 'Ungdom', body: <Button href="/ungdom" variant="link">Thaiboxning och BJJ för ungdomar</Button> },
          { label: 'Barnkalas', body: <Button href="/barnkalas" variant="link">Ha kalas i salen</Button> },
        ]}
      />
    </TextPage>
  );
}
