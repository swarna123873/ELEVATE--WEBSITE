import React from 'react';
import { ACADEMICS_TOUR, TourModulePage, tourPageId, type TourConfig } from '../components/SectionTour';
import { ADMINISTRATION_TOUR } from '../components/AdministrationTour';
import { FOUNDATION_TOUR } from '../components/FoundationTour';
import { COMMUNITY_TOUR } from '../components/CommunityTour';

/* Pages 04 onward: every pillar module, in pillar order, one page each. */
/* Modules left out of the scrolling pages (still in the Explore tours). */
const SKIP = new Set(['pd', 'control']);
const PILLARS: TourConfig[] = [FOUNDATION_TOUR, ACADEMICS_TOUR, ADMINISTRATION_TOUR, COMMUNITY_TOUR].map((t) => ({
  ...t,
  modules: t.modules.filter((m) => !SKIP.has(m.key)),
}));

const ENTRIES = PILLARS.flatMap((tour) => tour.modules.map((mod, m) => ({ tour, m, id: tourPageId(mod.key), title: mod.title })));

export const PILLAR_PAGE_META = ENTRIES.map((e, i) => ({
  id: e.id,
  num: String(4 + i).padStart(2, '0'),
  title: e.title,
  section: e.tour.title,
}));

export const PillarPages: React.FC<{ onNavigatePage: (id: string) => void }> = ({ onNavigatePage }) => (
  <>
    {ENTRIES.map((e, i) => (
      <TourModulePage
        key={e.id}
        tour={e.tour}
        m={e.m}
        prevId={i === 0 ? 'page-03-pillars' : ENTRIES[i - 1].id}
        nextId={i === ENTRIES.length - 1 ? 'page-15' : ENTRIES[i + 1].id}
        onNavigatePage={onNavigatePage}
      />
    ))}
  </>
);
