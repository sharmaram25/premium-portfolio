import { SunsetHero } from '../ui/aurora-hero-bg-1';
import { scrollToSection } from '../../lib/scroll';
import { profile, nextSection, sectionMeta } from '../../content';

export default function ScrollHomeView() {
  const { person, hero } = profile;
  const next = nextSection('home');

  // Only offer a CTA if its target section is actually on the page.
  const cta = (c?: { label: string; target: string }) =>
    c && sectionMeta(c.target as never) ? { label: c.label, onClick: () => scrollToSection(c.target) } : undefined;

  return (
    <div id="home">
      <SunsetHero
        title={person.name}
        eyebrow={person.tagline}
        showStatusDot={!!person.availability}
        description={person.intro}
        primaryAction={cta(hero.primaryCta)}
        secondaryAction={cta(hero.secondaryCta)}
        onScrollCue={next ? () => scrollToSection(next) : undefined}
        scrollCueLabel={next ? `Scroll to ${sectionMeta(next)?.label}` : undefined}
      />
    </div>
  );
}
