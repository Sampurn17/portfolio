import type { HighlightItem } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";

const accents = ["yellow", "blue", "accent"] as const;

type HighlightSectionProps = {
  id: string;
  label: string;
  lines: readonly { text: string; accent?: string }[];
  items: readonly HighlightItem[];
  accentOffset?: number;
};

export function HighlightSection({ id, label, lines, items, accentOffset = 0 }: HighlightSectionProps) {
  return (
    <section className="highlights wrap" id={id} aria-labelledby={`${id}-title`}>
      <header className="section-heading">
        <div>
          <p className="section-label" data-text-reveal="copy">{label}</p>
          <SectionTitle id={`${id}-title`} lines={[...lines]} />
        </div>
      </header>

      <div className="highlights-grid">
        {items.map((item, index) => (
          <article
            className="highlight-card"
            data-accent={accents[(index + accentOffset) % accents.length]}
            key={item.title}
          >
            <p className="highlight-stat">{item.stat}</p>
            <p className="highlight-role">{item.role}</p>
            <h3 className="highlight-title">{item.title}</h3>
            <p className="highlight-detail">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
