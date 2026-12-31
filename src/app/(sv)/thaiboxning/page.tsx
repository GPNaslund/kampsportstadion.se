import Photo from '@/components/ui/photo';
import SportPage from '@/components/ui/sport-page';
import { thaiBoxning } from '@/data/classes';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/thaiboxning',
  title: 'Thaiboxning och muay thai i Stockholm',
  description: 'Träna thaiboxning (muay thai) på Stockholm Stadion. Steg 1 för nybörjare, steg 2 och tävling. Se nivåer, tider och priser.',
});

export default function Page() {
  return (
    <SportPage
      eyebrow="Muay thai på Stockholm Stadion"
      title="Thaiboxning"
      description={thaiBoxning.description}
      levels={thaiBoxning.levels.map((l) => ({ label: l.header, body: l.description }))}
      sessions={GROUP_SESSIONS.thai}
      photo={<Photo src="/thai-bg-800.webp" alt="Thaiboxare tränar knä mot mittsar på Kampsportstadion" />}
    />
  );
}
