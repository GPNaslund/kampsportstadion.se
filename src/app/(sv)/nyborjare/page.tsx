import Button from '@/components/ui/button';
import InfoBlock, { priceRows, timeRows } from '@/components/ui/info-block';
import { PriceNote, TermNote } from '@/components/ui/sport-page';
import TextPage from '@/components/ui/text-page';
import { MEMBERSHIP_FEE, plans } from '@/data/membership';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/nyborjare',
  title: 'Börja träna kampsport i Stockholm',
  description:
    'Ny på kampsport? Så provar du thaiboxning, BJJ, MMA eller kampsportsfys på Stockholm Stadion: vad du behöver, vilken grupp du väljer och vad det kostar.',
});

const beginnerSessions = [...GROUP_SESSIONS.thai, ...GROUP_SESSIONS.bjj, ...GROUP_SESSIONS.mma].filter((s) =>
  s.title.includes('Steg 1'),
);

export default function Page() {
  return (
    <TextPage
      eyebrow="För dig som är ny"
      title="Börja träna kampsport"
      description="Du behöver inte ha tränat förut. Så här kommer du igång."
    >
      <InfoBlock
        title="Frågor och svar"
        rows={[
          { label: 'Måste jag ha tränat förut?', body: 'Nej. Steg 1 i thaiboxning, BJJ och MMA är öppet för dig som är helt ny. Kampsportsfys och Dunkardax kräver inga förkunskaper.' },
          { label: 'Vad behöver jag ha med mig?', body: 'Ingen utrustning behövs första gången.' },
          { label: 'Hur provar jag?', body: 'Skriv en rad till info@kampsportstadion.se, så bokar vi in dig på ett pass som passar din nivå. Vi har ingen drop in.' },
          { label: 'När går jag vidare till steg 2?', body: 'I thaiboxning efter minst två eller tre terminer i steg 1. I BJJ efter minst tre terminer.' },
          { label: 'Måste jag tävla?', body: 'Nej. Tävlingsgrupperna är för dig som tävlar eller ska tävla, och det är din tränare som flyttar upp dig.' },
          { label: 'Är jag försäkrad?', body: `Som medlem är du det. Medlemsavgiften på ${MEMBERSHIP_FEE} inkluderar idrottsförsäkring hos Folksam.` },
          { label: 'Var ligger ni?', body: 'Lidingövägen 1, inne på Stockholm Stadion.' },
        ]}
      />
      <InfoBlock
        title="Välj träning"
        rows={[
          { label: 'Slag, spark och clinch', body: <Button href="/thaiboxning" variant="link">Thaiboxning</Button> },
          { label: 'Markkamp och kontroll', body: <Button href="/bjj" variant="link">BJJ</Button> },
          { label: 'Stående och mark', body: <Button href="/mma" variant="link">MMA</Button> },
          { label: 'Styrka utan att slåss', body: <Button href="/kampsportsfys" variant="link">Kampsportsfys</Button> },
          { label: 'För barn', body: <Button href="/barn" variant="link">Barngrupper</Button> },
        ]}
      />
      <InfoBlock title="Pass på steg 1" aside={<TermNote />} rows={timeRows(beginnerSessions)} />
      <InfoBlock
        title="Pris"
        aside={<PriceNote />}
        rows={[
          ...priceRows(plans('Prova på en vecka', 'Klippkort 10 gånger', 'Kvartal', 'Halvår', 'Årskort')),
          { label: 'Medlemsavgift', body: `${MEMBERSHIP_FEE}, obligatorisk oavsett medlemskap.` },
        ]}
      />
    </TextPage>
  );
}
