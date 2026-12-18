import type { CSSProperties } from "react";
import { achievements } from "../../content/portfolio";
import { mobileRouteInset } from "../experience/experience-path";
import { SectionTitle } from "../shared/section-title";

export const milestonesPathSize = { width: 1000, height: 1080 };
export const milestonesWaypoints = [
  { x: 790, y: 180 },
  { x: 230, y: 540 },
  { x: 730, y: 900 },
];

const curves = [
  [690, 70, 790, 94, 790, 180],
  [790, 350, 230, 370, 230, 540],
  [230, 710, 730, 730, 730, 900],
  [730, 978, 640, 1030, 520, 1080],
];

export function milestonesPath(width: number, height: number, mobile = false) {
  if (mobile) {
    const x = width - mobileRouteInset;
    const row = height / milestonesWaypoints.length;
    return `M${x + 7} 0 C${x + 7} ${row * 0.2} ${x} ${row * 0.3} ${x} ${row * 0.5}`
      + milestonesWaypoints.map((_, index) => {
        const from = row * (index + 0.5);
        const to = Math.min(height, from + row);
        const bend = x + (index === 1 ? 17 : -30);
        return `C${bend} ${from + (to - from) / 3} ${bend} ${to - (to - from) / 3} ${x} ${to}`;
      }).join("");
  }

  const scaleX = width / milestonesPathSize.width;
  const scaleY = height / milestonesPathSize.height;
  return `M${650 * scaleX} 0` + curves.map(([x1, y1, x2, y2, x, y]) =>
    `C${x1 * scaleX} ${y1 * scaleY} ${x2 * scaleX} ${y2 * scaleY} ${x * scaleX} ${y * scaleY}`,
  ).join("");
}

const initialRoute = milestonesPath(milestonesPathSize.width, milestonesPathSize.height);

export function AchievementsSection() {
  return (
    <section className="experience wrap" id="achievements" aria-labelledby="achievements-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Achievements</p>
        <SectionTitle id="achievements-title" lines={[{ text: "Key" }, { text: "milestones", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${milestonesPathSize.width} ${milestonesPathSize.height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="milestones-route-mask">
              <path className="experience-route-reveal" d={initialRoute} />
            </mask>
            <clipPath id="milestones-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={initialRoute} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={initialRoute} vectorEffect="non-scaling-stroke" mask="url(#milestones-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#fffdf3" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {achievements.map((item, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={item.title}
              style={{ "--stop-offset": 1 - milestonesWaypoints[index].x / milestonesPathSize.width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{item.role}</p>
                <h3 aria-label={item.stat}>
                  {item.stat.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">{item.title}</p>
                <p className="experience-detail">{item.detail}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
