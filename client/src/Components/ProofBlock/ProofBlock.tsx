import type { ReactElement } from 'react';
import { PackageX, ShieldCheck, Timer } from 'lucide-react';
import './ProofBlock.css';

type ProofMeasure = {
  title: string;
  measure: string;
  icon: ReactElement;
};

/**
 * What a pilot measures. Deliberately has no numbers: targets are agreed with
 * each client before kickoff, so the site never quotes results we cannot prove.
 */
const MEASURES: ProofMeasure[] = [
  {
    title: 'Win more bids',
    measure: 'Specs held, not substituted, on live bids',
    icon: <ShieldCheck size={22} strokeWidth={1.75} />,
  },
  {
    title: 'Approvals in days, not weeks',
    measure: 'Days from proposal to sign-off, against your last 10 jobs',
    icon: <Timer size={22} strokeWidth={1.75} />,
  },
  {
    title: 'Cut samples and mock-up cost',
    measure: 'Physical samples and mock-ups avoided',
    icon: <PackageX size={22} strokeWidth={1.75} />,
  },
];

/** Keep hyphenated words (sign-off, mock-up) on one line so they never split at the hyphen. */
const keepHyphenatedWords = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    /\S+-\S+/.test(part) ? (
      <span key={i} className="proof-block__nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );

type ProofBlockProps = {
  className?: string;
};

const ProofBlock = ({ className }: ProofBlockProps) => (
  <section className={`proof-block${className ? ` ${className}` : ''}`} aria-labelledby="proof-block-title">
    <header className="proof-block__header">
      <h2 id="proof-block-title" className="proof-block__title">
        What your pilot will measure
      </h2>
      <p className="proof-block__subtitle">
        We agree the targets with you before kickoff, then report against them.
      </p>
    </header>

    <ul className="proof-block__grid">
      {MEASURES.map((item) => (
        <li key={item.title} className="proof-block__card">
          <span className="proof-block__icon" aria-hidden="true">
            {item.icon}
          </span>
          <h3 className="proof-block__card-title">{keepHyphenatedWords(item.title)}</h3>
          <p className="proof-block__card-measure">
            <span className="proof-block__card-label">We measure</span>
            {keepHyphenatedWords(item.measure)}
          </p>
        </li>
      ))}
    </ul>
  </section>
);

export default ProofBlock;
