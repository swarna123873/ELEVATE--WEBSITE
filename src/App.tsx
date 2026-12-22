import { useEffect, useState, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Page01Hero, Page02About, Page03Platform } from './pages/Pages01to05';
import { Page15Closing } from './pages/Pages11to15';
import { PillarPages } from './pages/PillarPages';
import {
  StickyTopNav,
  RightPageRail,
  BrochureIndexModal,
  BROCHURE_PAGES,
} from './components/BrochureNavigation';
import {
  PortalPreviewModal,
  ChipDetailModal,
  DemoBookingModal,
  type ChipModalInfo,
} from './components/InteractiveModals';
import type { PortalKey } from './components/PortalMockup';

export function App() {
  const [activePageId, setActivePageId] = useState<string>('page-01');
  const [showStickyNav, setShowStickyNav] = useState<boolean>(false);
  const [activePortal, setActivePortal] = useState<PortalKey | null>(null);
  const [chipModalInfo, setChipModalInfo] = useState<ChipModalInfo | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState<boolean>(false);
  const [indexModalOpen, setIndexModalOpen] = useState<boolean>(false);

  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling for the whole page (skipped for users who prefer reduced motion).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ autoRaf: true, duration: 1.1 });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateToPage = useCallback((pageId: string) => {
    const el = document.getElementById(pageId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActivePageId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    BROCHURE_PAGES.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0D274D]">
      <StickyTopNav
        visible={showStickyNav}
        activePageId={activePageId}
        onNavigatePage={navigateToPage}
        onOpenIndex={() => setIndexModalOpen(true)}
        onBookDemo={() => setDemoModalOpen(true)}
      />

      <RightPageRail
        activePageId={activePageId}
        onNavigatePage={navigateToPage}
      />

      <main>
        <Page01Hero
          onNavigatePage={navigateToPage}
          onBookDemo={() => setDemoModalOpen(true)}
          onOpenPortal={setActivePortal}
          onOpenChipModal={setChipModalInfo}
          onOpenIndex={() => setIndexModalOpen(true)}
        />
        <Page02About
          onNavigatePage={navigateToPage}
          onOpenPortal={setActivePortal}
          onOpenChipModal={setChipModalInfo}
          onOpenIndex={() => setIndexModalOpen(true)}
        />
        <Page03Platform
          onNavigatePage={navigateToPage}
          onOpenPortal={setActivePortal}
          onOpenChipModal={setChipModalInfo}
          onOpenIndex={() => setIndexModalOpen(true)}
        />
        <PillarPages onNavigatePage={navigateToPage} />
        <Page15Closing
          onNavigatePage={navigateToPage}
          onOpenPortal={setActivePortal}
          onOpenChipModal={setChipModalInfo}
          onBookDemo={() => setDemoModalOpen(true)}
        />
      </main>

      <PortalPreviewModal
        portalKey={activePortal}
        onClose={() => setActivePortal(null)}
        onBookDemo={() => setDemoModalOpen(true)}
      />

      <ChipDetailModal
        info={chipModalInfo}
        onClose={() => setChipModalInfo(null)}
      />

      <DemoBookingModal
        open={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />

      <BrochureIndexModal
        open={indexModalOpen}
        activePageId={activePageId}
        onClose={() => setIndexModalOpen(false)}
        onNavigatePage={navigateToPage}
      />
    </div>
  );
}

export default App;
