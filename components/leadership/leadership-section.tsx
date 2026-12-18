import { leadership } from "../../content/portfolio";
import { HighlightSection } from "../highlights/highlight-section";

export function LeadershipSection() {
  return (
    <HighlightSection
      id="leadership"
      label="Leadership"
      lines={[{ text: "Leading" }, { text: "events", accent: "." }]}
      items={leadership}
    />
  );
}
