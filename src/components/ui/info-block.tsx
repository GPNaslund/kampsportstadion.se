import { ReactNode } from 'react';
import Container from './container';
import Heading from './heading';
import Section from './section';
import type { Locale } from '@/lib/seo';
import { DAY_LABELS, DAY_ORDER, Session, sessionsByDay } from '@/data/schedule';
import type { MembershipPlan } from '@/data/membership';
import { DAYS_EN, cadenceEn, planTitleEn, sessionTitleEn } from '@/data/en';

export interface Row {
  label: string;
  body: ReactNode;
}

/** A heading to the left and ruled rows to the right. */
export default function InfoBlock({
  title,
  aside,
  rows,
  id,
}: {
  title: string;
  aside?: ReactNode;
  rows: Row[];
  id?: string;
}) {
  return (
    <Section pad="default" id={id} className="border-t border-graphite-300 scroll-mt-20">
      <Container variant="wide">
        <div className="grid w-900:grid-cols-12 gap-8 w-900:gap-12">
          <div className="w-900:col-span-4">
            <Heading size="md">{title}</Heading>
            {aside && <div className="mt-4 text-[15px] text-ink-soft leading-relaxed">{aside}</div>}
          </div>
          <dl className="w-900:col-span-8 border-t border-graphite-300">
            {rows.map((r) => (
              <div key={r.label} className="grid w-625:grid-cols-12 gap-2 w-625:gap-6 py-5 border-b border-graphite-300">
                <dt className="w-625:col-span-4 font-medium text-ink">{r.label}</dt>
                <dd className="w-625:col-span-8 text-[15px] text-ink-soft leading-relaxed">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}

export function timeRows(sessions: Session[], locale: Locale = 'sv'): Row[] {
  const byDay = sessionsByDay(sessions);
  return DAY_ORDER.filter((d) => byDay[d].length > 0).map((d) => ({
    label: locale === 'en' ? DAYS_EN[d] : DAY_LABELS[d].full,
    body: (
      <ul className="space-y-1.5">
        {byDay[d].map((s) => {
          const title = locale === 'en' ? sessionTitleEn(s.title) : s.title;
          const age = locale === 'en' ? s.ageNote?.replace('år', 'years') : s.ageNote;
          return (
            <li key={s.start + s.title} className="flex gap-5">
              <span className="tabular text-ink shrink-0 w-28">{s.start}–{s.end}</span>
              <span>{[title, age, s.location].filter(Boolean).join(', ')}</span>
            </li>
          );
        })}
      </ul>
    ),
  }));
}

export function priceRows(plans: MembershipPlan[], locale: Locale = 'sv'): Row[] {
  return plans.map((p) => ({
    label: locale === 'en' ? planTitleEn(p.title) : p.title,
    body: (
      <>
        {p.prices.map((x) => (
          <p key={x.cadence} className="tabular">
            {locale === 'en' ? `SEK ${x.amount.replace(':-', '')} ${cadenceEn(x.cadence)}` : `${x.amount} ${x.cadence}`}
          </p>
        ))}
        {p.needsStudentCard && <p>{locale === 'en' ? 'Valid CSN card required.' : 'Giltigt CSN-kort krävs.'}</p>}
      </>
    ),
  }));
}
