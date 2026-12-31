import { ReactNode } from 'react';
import Button from './button';
import InfoBlock, { Row, priceRows, timeRows } from './info-block';
import TextPage from './text-page';
import { Session, TERM } from '@/data/schedule';
import { plans } from '@/data/membership';

export function TermNote() {
  return (
    <>
      <p>{TERM.label}, {TERM.period}</p>
      <Button href="/schema" variant="link" className="mt-3">Hela schemat</Button>
    </>
  );
}

export function PriceNote() {
  return <Button href="/medlemskap" variant="link">Alla medlemskap och villkor</Button>;
}

/** A sport for adults: levels, this term's times and prices. */
export default function SportPage({
  eyebrow,
  title,
  description,
  levelsTitle = 'Nivåer',
  levels,
  sessions,
  photo,
}: {
  eyebrow: string;
  title: string;
  description: string;
  levelsTitle?: string;
  levels: Row[];
  sessions: Session[];
  photo?: ReactNode;
}) {
  return (
    <TextPage eyebrow={eyebrow} title={title} description={description}>
      <InfoBlock title={levelsTitle} aside={photo} rows={levels} />
      <InfoBlock title="Tider" aside={<TermNote />} rows={timeRows(sessions)} />
      <InfoBlock
        title="Pris"
        aside={<PriceNote />}
        rows={priceRows(plans('Årskort', 'Årskort student', 'Klippkort 10 gånger', 'Prova på en vecka'))}
      />
    </TextPage>
  );
}
