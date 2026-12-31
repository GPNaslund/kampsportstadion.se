import Photo from '@/components/ui/photo';
import SportPage from '@/components/ui/sport-page';
import { mmaSw } from '@/data/classes';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/mma',
  title: 'MMA i Stockholm, nybörjare till tävling',
  description: 'Träna MMA på Stockholm Stadion, stående och på mark. Steg 1 och 2, mixgrupp och tävlingsgrupp. Se nivåer, tider och priser.',
});

export default function Page() {
  return (
    <SportPage
      eyebrow="Mixed martial arts på Stockholm Stadion"
      title="MMA"
      description={mmaSw.description}
      levels={mmaSw.levels.map((l) => ({ label: l.header, body: l.description }))}
      sessions={GROUP_SESSIONS.mma}
      photo={<Photo src="/grid_image1.webp" alt="Två personer i handskar tränar slag på Kampsportstadion" />}
    />
  );
}
