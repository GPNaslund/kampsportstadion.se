import Photo from '@/components/ui/photo';
import SportPage from '@/components/ui/sport-page';
import { dunkarDax, kampsportsFys } from '@/data/classes';
import { GROUP_SESSIONS } from '@/data/schedule';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/kampsportsfys',
  title: 'Kampsportsfys i Stockholm',
  description:
    'Kampsportsfys på Stockholm Stadion: funktionell styrka med kampsportsmoment, morgon, lunch och kväll. Inga förkunskaper krävs. Se tider och priser.',
});

export default function Page() {
  return (
    <SportPage
      eyebrow="Styrka och flås på Stockholm Stadion"
      title="Kampsportsfys"
      description={kampsportsFys.description}
      levelsTitle="Fler fyspass"
      levels={[{ label: dunkarDax.header, body: dunkarDax.description }]}
      sessions={GROUP_SESSIONS.fys}
      photo={<Photo src="/grid_image2.webp" alt="Träning vid slagsäckarna på Kampsportstadion" />}
    />
  );
}
