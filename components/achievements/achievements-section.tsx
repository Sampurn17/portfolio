import { achievements } from "../../content/portfolio";
import { HighlightSection } from "../highlights/highlight-section";

export function AchievementsSection() {
  return (
    <HighlightSection
      id="achievements"
      label="Achievements"
      lines={[{ text: "Key" }, { text: "milestones", accent: "." }]}
      items={achievements}
      accentOffset={1}
    />
  );
}
