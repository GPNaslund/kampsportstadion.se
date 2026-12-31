import Button from '@/components/ui/button';
import InfoBlock, { timeRows } from '@/components/ui/info-block';
import { TermNote } from '@/components/ui/sport-page';
import TextPage from '@/components/ui/text-page';
import { MEMBERSHIP_URL } from '@/data/membership';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/npf',
  title: 'Kampsport för barn med NPF, Stockholm',
  description:
    'Anpassad kampsport för barn och unga med NPF-diagnoser på Stockholm Stadion. Ett pass i veckan, på söndagsmorgonen. Se tid, ålder och pris.',
});

export default function Page() {
  return (
    <TextPage
      eyebrow="NPF-grupp på Stockholm Stadion"
      title="NPF-anpassad kampsport"
      description="Anpassad träning för barn och unga med NPF-diagnoser."
      action="Maila oss"
    >
      <InfoBlock title="Tid" aside={<TermNote />} rows={timeRows(GROUP_SESSIONS.npf)} />
      <InfoBlock
        title="Ålder och pris"
        aside={<Button href={MEMBERSHIP_URL} external variant="link">Till webbshoppen</Button>}
        rows={[
          // From the club's web shop: membership.ts has no NPF plan.
          { label: 'Ålder', body: '7–12 år' },
          { label: 'Pris', body: <><p>399:- /månad autogiro</p><p>2 600:- swish eller kort</p></> },
        ]}
      />
    </TextPage>
  );
}
