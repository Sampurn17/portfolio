import { leadership } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";

const accents = ["yellow", "blue", "accent"] as const;

export function LeadershipSection() {
  return (
    <section className="highlights wrap" id="leadership" aria-labelledby="leadership-title">
      <header className="section-heading">
        <div>
          <p className="section-label" data-text-reveal="copy">Leadership</p>
          <SectionTitle id="leadership-title" lines={[{ text: "Leading" }, { text: "events", accent: "." }]} />
        </div>
      </header>

      <div className="highlights-grid">
        {leadership.map((item, index) => (
          <article
            className="highlight-card"
            data-accent={accents[index % accents.length]}
            key={item.title}
          >
            <p className="highlight-role">{item.role}</p>
            <h3 className="highlight-title">{item.title}</h3>
            <p className="highlight-detail">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
