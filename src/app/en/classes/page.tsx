import { Fragment } from 'react';
import InfoBlock, { timeRows } from '@/components/ui/info-block';
import TextPage from '@/components/ui/text-page';
import { SPORTS_EN } from '@/data/en';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/en/classes',
  title: 'Martial arts classes in Stockholm',
  description:
    'Thai boxing, BJJ, MMA and conditioning classes at Stockholm Stadion, from beginner to competition, and groups for children and youth. Levels and weekly times.',
});

const SESSIONS = {
  'thai-boxing': GROUP_SESSIONS.thai,
  bjj: GROUP_SESSIONS.bjj,
  mma: GROUP_SESSIONS.mma,
  conditioning: GROUP_SESSIONS.fys,
};

const kids = [
  ...GROUP_SESSIONS.kampsportlek,
  ...GROUP_SESSIONS.thaiKids7,
  ...GROUP_SESSIONS.thaiKids9,
  ...GROUP_SESSIONS.bjjKids,
];

export default function Page() {
  return (
    <TextPage
      locale="en"
      eyebrow="What we train"
      title="Classes"
      description="Classes for children, youth and adults, from beginners to competitors."
    >
      {SPORTS_EN.map((s) => (
        <Fragment key={s.id}>
          <InfoBlock id={s.id} title={s.title} aside={s.description} rows={s.levels} />
          <InfoBlock title={`${s.title}: times`} rows={timeRows(SESSIONS[s.id], 'en')} />
        </Fragment>
      ))}
      <InfoBlock
        id="children"
        title="Children"
        aside="The children's groups have no classes during school holidays."
        rows={timeRows(kids, 'en')}
      />
      <InfoBlock id="youth" title="Youth" rows={timeRows(GROUP_SESSIONS.youth, 'en')} />
      <InfoBlock
        id="npf"
        title="Adapted training"
        aside="Adapted training for children and young people with neurodevelopmental diagnoses (NPF in Swedish)."
        rows={timeRows(GROUP_SESSIONS.npf, 'en')}
      />
    </TextPage>
  );
}
