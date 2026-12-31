import Button from '@/components/ui/button';
import InfoBlock, { priceRows } from '@/components/ui/info-block';
import TextPage from '@/components/ui/text-page';
import { PLAN_GROUPS_EN } from '@/data/en';
import { MEMBERSHIP_FEE, MEMBERSHIP_PLANS, MEMBERSHIP_URL, PlanGroup } from '@/data/membership';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/en/membership',
  title: 'Membership and prices in Stockholm',
  description:
    'Prices for training martial arts at Kampsportstadion in Stockholm: adults, students, youth and children, a trial week and a 10-class card.',
});

const GROUPS: PlanGroup[] = ['voksen', 'ungdom', 'barn', 'prova'];

// The site gives two different prices for a single trial class, so it is left
// out here until the club has answered.
const PLANS = MEMBERSHIP_PLANS.filter((p) => p.title !== 'Prova på engångspass');

export default function Page() {
  return (
    <TextPage
      locale="en"
      eyebrow="Join the club"
      title="Membership"
      description="All active members can use the whole schedule and our gym."
      action="Ask us"
    >
      {GROUPS.map((g) => (
        <InfoBlock
          key={g}
          title={PLAN_GROUPS_EN[g]}
          aside={g === 'voksen' && <Button href={MEMBERSHIP_URL} external variant="link">Buy in the web shop (in Swedish)</Button>}
          rows={priceRows(PLANS.filter((p) => p.group === g), 'en')}
        />
      ))}
      <InfoBlock
        title="Good to know"
        aside={<Button href="/medlemskap" variant="link">All terms, in Swedish</Button>}
        rows={[
          { label: 'Membership fee', body: `SEK ${MEMBERSHIP_FEE.replace(':-/år', '')} per year on top of every membership. It includes sports insurance with Folksam.` },
          { label: 'Youth group', body: 'Tuesday and Thursday 17.00–18.00.' },
          { label: 'Children', body: 'Ages 4–6: one class a week. Ages 7–12: BJJ or Thai boxing, two classes a week. Breaks in June–August and January.' },
          { label: 'Commitment', body: 'Direct debit runs for at least 12 months for adults and 6 months for youth and students up to 18.' },
          { label: 'Leaving', body: 'The notice period is 3 months. Children’s groups are booked one term at a time: tell us before the next term starts.' },
          { label: 'Summer', body: 'We are closed in the summer but offer training in another place. Direct debit continues for adults and youth, because it is the term fee split into parts.' },
        ]}
      />
    </TextPage>
  );
}
