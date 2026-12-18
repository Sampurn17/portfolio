"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { achievements } from "../../content/portfolio";
import { createExperienceFlight } from "../experience/experience-flight";
import { SectionTitle } from "../shared/section-title";

const width = 1000;
const height = 1080;
const waypoints = [
  { x: 790, y: 180 },
  { x: 230, y: 540 },
  { x: 730, y: 900 },
];
const route =
  "M650 0C690 70 790 94 790 180C790 350 230 370 230 540C230 710 730 730 730 900C730 978 640 1030 520 1080";

export function AchievementsSection() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const flight = createExperienceFlight(map, waypoints, { width, height });
    if (!flight) return;

    const sync = () => {
      flight.measure(window.innerHeight);
      flight.draw(window.scrollY);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <section className="experience wrap" id="achievements" aria-labelledby="achievements-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Achievements</p>
        <SectionTitle id="achievements-title" lines={[{ text: "Key" }, { text: "milestones", accent: "." }]} />
      </header>

      <div className="experience-map" ref={mapRef}>
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="achievements-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="achievements-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#achievements-route-mask)" />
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
              style={{ "--stop-offset": 1 - waypoints[index].x / width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{item.role}</p>
                <h3 aria-label={item.title}>
                  {item.title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-detail">{item.detail}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
