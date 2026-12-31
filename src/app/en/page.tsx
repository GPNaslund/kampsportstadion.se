import Button from '@/components/ui/button';
import InfoBlock from '@/components/ui/info-block';
import TextPage from '@/components/ui/text-page';
import { SPORTS_EN } from '@/data/en';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/en/',
  title: 'Muay Thai, BJJ and MMA in Stockholm',
  description:
    'Martial arts at Stockholm Stadion: Thai boxing, BJJ, MMA and conditioning for all levels, and groups for children. A non-profit club in Djurgårdens IF.',
});

export default function Page() {
  return (
    <TextPage
      locale="en"
      eyebrow="Djurgårdens IF martial arts"
      title="Martial arts for everyone"
      description="A non-profit sports club with a passion for martial arts, for young and old, experienced and beginners. Inside Stockholm Stadion, in the middle of the city."
    >
      <InfoBlock
        title="What we train"
        aside={<Button href="/en/classes" variant="link">All classes and times</Button>}
        rows={[
          ...SPORTS_EN.map((s) => ({ label: s.title, body: s.description })),
          { label: 'Children', body: 'Martial arts play for ages 4–6, then Thai boxing or BJJ.' },
        ]}
      />
      <InfoBlock
        title="Try a class"
        rows={[
          { label: 'How do I try?', body: 'Write to info@kampsportstadion.se and we will book you into a class that suits your level. We have no drop-in.' },
          { label: 'What do I need?', body: 'No equipment is needed the first time.' },
          { label: 'Do I need experience?', body: 'No. Level 1 is open to complete beginners.' },
        ]}
      />
      <InfoBlock
        title="The club"
        rows={[
          { label: 'Our hall', body: 'A 400 m² training hall inside Stockholm Stadion, and a gym.' },
          { label: 'Where we are', body: <Button href="/en/contact" variant="link">Lidingövägen 1, Stockholm</Button> },
        ]}
      />
    </TextPage>
  );
}
