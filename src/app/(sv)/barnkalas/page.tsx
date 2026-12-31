import InfoBlock from '@/components/ui/info-block';
import TextPage from '@/components/ui/text-page';
import { barnkalas } from '@/data/classes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/barnkalas',
  title: 'Barnkalas med kampsport i Stockholm',
  description:
    'Ha barnkalas på Stockholm Stadion: en timme i salen med ett 45 minuters kampsportspass för barnen, lett av en instruktör. 2500 kr.',
});

export default function Page() {
  return (
    <TextPage
      eyebrow="Kalas på Stockholm Stadion"
      title="Barnkalas"
      description={barnkalas.description}
      action="Maila och boka"
    >
      <InfoBlock
        title="Så går det till"
        rows={[
          { label: 'Pris', body: '2500 kr' },
          { label: 'Tid', body: 'En timme i salen, varav ett 45 minuters pass för barnen med en instruktör från Kampsportstadion.' },
          { label: 'Ta med', body: 'Godis och fika.' },
          { label: 'Plats', body: 'Kampsportstadion, Lidingövägen 1, inne på Stockholm Stadion.' },
        ]}
      />
    </TextPage>
  );
}
