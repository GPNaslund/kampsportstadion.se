import InfoBlock from '@/components/ui/info-block';
import TextPage from '@/components/ui/text-page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/en/contact',
  title: 'Contact and address, Stockholm',
  description:
    'Contact Kampsportstadion, the martial arts club inside Stockholm Stadion: email, phone, address and map.',
});

const LINK = 'text-ink underline underline-offset-4 decoration-graphite-300 hover:text-accent hover:decoration-accent';

export default function Page() {
  return (
    <TextPage
      locale="en"
      eyebrow="Say hello"
      title="Contact"
      description="Get in touch if you have a question about training, membership or company events, or just want to say hello."
      action="Email us"
    >
      <InfoBlock
        title="Find us"
        rows={[
          { label: 'Email', body: <a className={LINK} href="mailto:info@kampsportstadion.se">info@kampsportstadion.se</a> },
          { label: 'Phone', body: <a className={LINK} href="tel:+46766082803">+46 76 608 28 03</a> },
          { label: 'Address', body: <>Kampsportstadion<br />Lidingövägen 1<br />114 33 Stockholm<br />Inside Stockholm Stadion</> },
          { label: 'Map', body: <a className={LINK} href="https://goo.gl/maps/5ipnHxJKXbrAHLBw6" target="_blank" rel="noopener noreferrer">Show on map</a> },
        ]}
      />
    </TextPage>
  );
}
