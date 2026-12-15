import type { ComponentType } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';
import { useReducedMotion } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { sections, type SectionId } from '../content';
import ScrollHomeView from './scroll-views/ScrollHomeView';
import ScrollAboutView from './scroll-views/ScrollAboutView';
import ScrollSkillsView from './scroll-views/ScrollSkillsView';
import ScrollProjectsView from './scroll-views/ScrollProjectsView';
import ScrollExperienceView from './scroll-views/ScrollExperienceView';
import ScrollEducationView from './scroll-views/ScrollEducationView';
import ScrollConnectView from './scroll-views/ScrollConnectView';

const VIEWS: Record<SectionId, ComponentType> = {
  home: ScrollHomeView,
  about: ScrollAboutView,
  skills: ScrollSkillsView,
  projects: ScrollProjectsView,
  experience: ScrollExperienceView,
  education: ScrollEducationView,
  connect: ScrollConnectView,
};

export default function CardContainer() {
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();

  // Parallax is a desktop nicety: on phones it fights touch scrolling and
  // makes stacked cards drift into each other, so it is turned off there
  // (and for anyone who prefers reduced motion).
  return (
    <ParallaxProvider isDisabled={isMobile || !!reduceMotion}>
      <div className="relative">
        {/* Only sections that have content are rendered (see src/content/index.ts) */}
        {sections.map(({ id }) => {
          const View = VIEWS[id];
          return <View key={id} />;
        })}
      </div>
    </ParallaxProvider>
  );
}
