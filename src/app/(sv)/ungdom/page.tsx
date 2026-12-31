import InfoBlock, { priceRows, timeRows } from '@/components/ui/info-block';
import { PriceNote, TermNote } from '@/components/ui/sport-page';
import TextPage from '@/components/ui/text-page';
import { plans } from '@/data/membership';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/ungdom',
  title: 'Kampsport för ungdomar i Stockholm',
  description:
    'Thaiboxning och BJJ för ungdomar på Stockholm Stadion, mitt i Stockholm. Se ungdomsgruppernas tider och vad det kostar att vara med.',
});

const youth = plans('Ungdomsgrupp 13–16 år');

export default function Page() {
  return (
    <TextPage
      eyebrow="Ungdomsgrupper på Stockholm Stadion"
      title="Kampsport för ungdomar"
      description="Thaiboxning och brasiliansk jiu-jitsu (BJJ) i egna grupper för ungdomar."
    >
      <InfoBlock title="Tider" aside={<TermNote />} rows={timeRows(GROUP_SESSIONS.youth)} />
      <InfoBlock
        title="Pris"
        aside={<PriceNote />}
        rows={[
          ...priceRows([...youth, ...plans('Årskort student', 'Halvår student')]),
          { label: 'Ungdomsgruppen', body: youth[0].body.map((b) => <p key={b}>{b}</p>) },
        ]}
      />
    </TextPage>
  );
}
