"use client";

import { techStack } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";

const accents = ["yellow", "blue", "accent"] as const;

export function StackSection() {
  return (
    <section className="stack wrap" id="stack" aria-labelledby="stack-title">
      <header className="section-heading">
        <div>
          <p className="section-label" data-text-reveal="copy">Toolkit</p>
          <SectionTitle id="stack-title" lines={[{ text: "Tech stack", accent: "." }]} />
        </div>
      </header>

      <div className="stack-board">
        <svg className="stack-trail" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-20 90 C 210 10, 340 210, 520 140 S 810 40, 1020 170" />
          <path d="M-20 390 C 220 470, 410 290, 610 370 S 850 470, 1020 340" />
        </svg>

        <div className="stack-grid">
          {techStack.map((group, groupIndex) => (
            <article
              className="stack-card"
              data-accent={accents[groupIndex % accents.length]}
              key={group.category}
            >
              <h3 className="stack-category">{group.category}</h3>
              <ul className="stack-chips" aria-label={group.category}>
                {group.items.map(({ name, icon }) => (
                  <li className="stack-chip" key={name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={icon}
                      alt={name}
                      width={22}
                      height={22}
                      loading="lazy"
                      onError={(e) => {
                        const li = e.currentTarget.closest("li");
                        if (li) li.style.display = "none";
                      }}
                    />
                    <span className="stack-chip-name">{name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
