import { AboutSection } from "../components/about/about-section";
import { AchievementsSection } from "../components/achievements/achievements-section";
import { ContactFooter } from "../components/contact/contact-footer";
import { FallingCharacter } from "../components/descent/falling-character";
import { ExperienceRoute } from "../components/experience/experience-route";
import { HeroSection } from "../components/hero/hero-section";
import { LeadershipSection } from "../components/leadership/leadership-section";
import { Icon } from "../components/shared/icon";
import { TextReveals } from "../components/shared/text-reveals";
import { StackSection } from "../components/stack/stack-section";
import { WorkSection } from "../components/work/work-section";
import { profile } from "../content/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="nav-home" href="#top" aria-label={`${profile.name}, back to top`}><Icon name="code" /></a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#experience">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <a
        className="nav-resume"
        href="/Sampurn_Samadder_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
      >
        Resume <span aria-hidden="true">↗</span>
      </a>

      <main id="main">
        <HeroSection />
        <div className="sky-descent">
          <div className="sky-backdrop" aria-hidden="true">
            <div className="sky-clouds sky-clouds-distant">
              <span /><span /><span /><span />
            </div>
            <div className="sky-clouds sky-clouds-near">
              <span /><span /><span /><span />
            </div>
          </div>
          <AboutSection />
          <WorkSection />
          <StackSection />
          <ExperienceRoute />
          <LeadershipSection />
          <AchievementsSection />
        </div>
      </main>

      <ContactFooter />
      <FallingCharacter />
      <TextReveals />
    </>
  );
}
