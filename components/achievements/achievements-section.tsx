import { achievements } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";

const accents = ["blue", "accent", "yellow"] as const;

export function AchievementsSection() {
  return (
    <section className="highlights wrap" id="achievements" aria-labelledby="achievements-title">
      <header className="section-heading">
        <div>
          <p className="section-label" data-text-reveal="copy">Achievements</p>
          <SectionTitle id="achievements-title" lines={[{ text: "Things I" }, { text: "won", accent: "." }]} />
        </div>
      </header>

      <div className="highlights-grid">
        {achievements.map((item, index) => (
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
