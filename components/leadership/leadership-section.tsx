import { leadership } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";

export function LeadershipSection() {
  return (
    <section className="highlights wrap" id="leadership" aria-labelledby="leadership-title">
      <header className="section-heading">
        <div>
          <p className="section-label" data-text-reveal="copy">Leadership</p>
          <SectionTitle id="leadership-title" lines={[{ text: "Leading" }, { text: "events", accent: "." }]} />
        </div>
      </header>

      <ol className="leadership-list">
        {leadership.map((item, index) => (
          <li className="leadership-row" key={item.title}>
            <span className="leadership-index" aria-hidden="true">0{index + 1}</span>
            <div className="leadership-body">
              <p className="highlight-role">{item.role}</p>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-detail">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
