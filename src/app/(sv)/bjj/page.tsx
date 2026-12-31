import Photo from '@/components/ui/photo';
import SportPage from '@/components/ui/sport-page';
import { bjj } from '@/data/classes';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/bjj',
  title: 'BJJ i Stockholm, brasiliansk jiu-jitsu',
  description: 'Träna BJJ, brasiliansk jiu-jitsu, på Stockholm Stadion. Grupper för nybörjare och erfarna. Se nivåer, tider och priser.',
});

export default function Page() {
  return (
    <SportPage
      eyebrow="Brasiliansk jiu-jitsu på Stockholm Stadion"
      title="BJJ"
      description={bjj.description}
      levels={bjj.levels.map((l) => ({ label: l.header, body: l.description }))}
      sessions={GROUP_SESSIONS.bjj}
      photo={<Photo src="/grid_image3.webp" alt="Tränare visar en teknik för en BJJ-grupp på Kampsportstadion" />}
    />
  );
}
