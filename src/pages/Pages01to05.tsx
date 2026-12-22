import React, { useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import teachersPhoto from '../assets/stakeholders/teachers.jpg';
import studentsPhoto from '../assets/stakeholders/students.jpg';
import parentsPhoto from '../assets/stakeholders/parents.jpg';
import staffPhoto from '../assets/stakeholders/staff.jpg';
import managementPhoto from '../assets/stakeholders/management.jpg';
import { PlatformFlipbook } from '../components/PlatformFlipbook';
import { ACADEMICS_TOUR, PageReveal, SectionTour, pageViewH, type TourConfig } from '../components/SectionTour';
import { ADMINISTRATION_TOUR } from '../components/AdministrationTour';
import { FOUNDATION_TOUR } from '../components/FoundationTour';
import { COMMUNITY_TOUR } from '../components/CommunityTour';
import {
  Sparkles,
  Presentation,
  GraduationCap,
  Users,
  Briefcase,
  Building2,
  Sun,
  Layers,
  Check,
  Radio,
  LifeBuoy,
  MessageSquare,
  Share2,
  GitFork,
  BarChart3,
  BookOpen,
  CheckCircle2,
  RefreshCw,
  Eye,
  Filter,
  IdCard,
  Bus,
  Settings,
  CalendarDays,
  FileText,
  MessageCircle,
  BookMarked,
  School,
  Laptop,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  X,
  Rocket,
  BookOpenText,
} from 'lucide-react';
import {
  ElevateLogo,
  BrochurePageFooter,
} from '../components/ElevateBrand';
import { PortalMockup, type PortalKey } from '../components/PortalMockup';
import type { ChipModalInfo } from '../components/InteractiveModals';

interface PageProps {
  onNavigatePage: (pageId: string) => void;
  onOpenPortal: (key: PortalKey) => void;
  onOpenChipModal: (info: ChipModalInfo) => void;
  onOpenIndex: () => void;
}

/* ===========================
   PAGE 01 — HERO COVER
   A modern product hero: one message on the left, one product picture on the right
   held inside the 360° ring (ERP on one side, LMS on the other), and one quiet motion,
   a light travelling round the ring.
=========================== */
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Desktop hero is laid out on a fixed 16:9 canvas, then scaled uniformly so the
// whole landing view fits the browser window with no scrolling.
const HERO_STAGE_W = 1536;
const HERO_STAGE_H = 864;
const HERO_STAGE_MIN_VW = 1024; // below this (tablets/phones) the hero flows normally
type StageFit = { scale: number; x: number; y: number; height: number };

const useHeroStageFit = (): StageFit | null => {
  const [fit, setFit] = useState<StageFit | null>(null);
  useLayoutEffect(() => {
    const update = () => {
      const vw = document.documentElement.clientWidth;
      const vh = pageViewH();
      // Same test as Tailwind's `lg` media query (which includes the scrollbar).
      if (window.innerWidth < HERO_STAGE_MIN_VW) {
        setFit(null);
        return;
      }
      const scale = Math.min(vw / HERO_STAGE_W, vh / HERO_STAGE_H);
      setFit({
        scale,
        x: (vw - HERO_STAGE_W * scale) / 2,
        y: (vh - HERO_STAGE_H * scale) / 2,
        height: vh,
      });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return fit;
};

/* the academic loop, shown as one slim row of steps */
const HERO_LOOP = [
  { label: 'Plan', target: 'page-curriculum' },
  { label: 'Teach', target: 'page-hub' },
  { label: 'Check', target: 'page-ccq' },
  { label: 'Remediate', target: 'page-remedial' },
  { label: 'Report', target: 'page-curriculum' },
];

/* the academic loop as a still staircase: Plan → Teach → Check → Remediate → Report
   (SVG viewBox 900 × 340; step i spans x = 10 + i·172 … +172, its tread at y = 262 − i·48) */
const STAIR_ARROW_Y = (x: number) => 300 - ((x - 40) * 208) / 822;
const STAIR_BASE_Y = (x: number) => 340 - (x * 228) / 900;
const STAIR_BLOCKS = [0, 1, 2, 3, 4].map((i) => {
  const x0 = i === 0 ? 0 : 182 + 172 * (i - 1);
  const x1 = i < 4 ? 182 + 172 * i : 900;
  const y = 262 - 48 * i;
  return {
    edge: i === 0 ? `M ${x0} ${y} L ${x1} ${y}` : `M ${x0} ${y + 48} L ${x0} ${y} L ${x1} ${y}`,
    block: `M ${x0} ${i === 0 ? y : y + 48} L ${x0} ${y} L ${x1} ${y} L ${x1} ${STAIR_BASE_Y(x1)} L ${x0} ${STAIR_BASE_Y(x0)} Z`,
  };
});

const HeroStairs: React.FC<{ onNavigatePage: (id: string) => void }> = ({ onNavigatePage }) => (
  <div className="relative w-full aspect-[900/340]">
    <svg viewBox="0 0 900 340" fill="none" overflow="visible" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-stairs-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="0">
          <stop offset="0%" stopColor="#0D3A6B" />
          <stop offset="100%" stopColor="#1678B0" />
        </linearGradient>
      </defs>
      {STAIR_BLOCKS.map((s, i) => (
        <g key={i}>
          <path d={s.block} fill="url(#hero-stairs-fill)" />
          <path d={s.edge} stroke="#2BB3CF" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ))}
      <path d={`M 40 ${STAIR_ARROW_Y(40)} L 935 ${STAIR_ARROW_Y(935)}`} stroke="#8FE9F8" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M 917.5 69.6 L 935 73.5 L 921.5 85.2" stroke="#8FE9F8" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <path id="hero-stairs-label" d="M 45.9 323.3 L 867.9 115.3" stroke="none" />
      <text fontSize={18} fontWeight={700} letterSpacing="0.22em" fill="#FFFFFF">
        <textPath href="#hero-stairs-label" startOffset="50%" textAnchor="middle">
          ELEVATE YOUR SCHOOL
        </textPath>
      </text>
    </svg>
    {HERO_LOOP.map((s, i) => (
      <button
        key={s.label}
        type="button"
        onClick={() => onNavigatePage(s.target)}
        className="absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-xl bg-[#0D3A6B] border-[1.5px] border-[#1E98B3]/60 px-3 py-1 text-[14px] font-semibold text-white shadow-[0_6px_14px_rgba(13,39,77,0.25)] hover:bg-[#124A85] hover:border-[#2BB3CF] cursor-pointer"
        style={{ left: `${((10 + i * 172 + 86) / 900) * 100}%`, top: `${((262 - i * 48 - 8) / 340) * 100}%` }}
      >
        {s.label}
      </button>
    ))}
  </div>
);

/* the four pillars of Elevate sitting on the 360° ring, clockwise from the top-left */
const HERO_RING_R = 292;
const HERO_NODES: { icon: React.ElementType; label: string; deg: number }[] = [
  { icon: Layers, label: 'Foundation', deg: 238 },
  { icon: GraduationCap, label: 'Academics', deg: 302 },
  { icon: Building2, label: 'Administration', deg: 58 },
  { icon: Sparkles, label: 'Community & AI', deg: 122 },
];
// the ball's angle at stop k, always moving clockwise
const HERO_STOPS = [238, 302, 418, 482].map((d) => d - 22); // rest just before each pillar
const heroBallAngle = (k: number) => HERO_STOPS[k % 4] + 360 * Math.floor(k / 4);
const HERO_DWELL_MS = 4200; // time per pillar (travel + pause)
const HERO_TRAVEL_S = 1.1;

/* the card in the middle of the ring: one per pillar, same size so nothing jumps */
const HeroPanelShell: React.FC<{
  tag: string;
  title?: string;
  status: string;
  kpis?: [string, string][];
  children: React.ReactNode;
  action: string;
  actionIcon: React.ElementType;
}> = ({ tag, title, status, kpis, children, action, actionIcon: ActionIcon }) => (
  <div className="w-[440px] h-[330px] rounded-[22px] bg-white border border-[#DCE8F0] shadow-[0_40px_90px_rgba(13,39,77,0.22)] p-5 flex flex-col">
    <div className="flex items-center justify-between">
      <div>
        <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#1E98B3]">{tag}</div>
        {title && <div className="mt-0.5 font-display text-[20px] font-extrabold text-[#0D274D]">{title}</div>}
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1F5EC] px-2.5 py-1 text-[11px] font-bold text-[#2F8A5B]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#2F8A5B]" /> {status}
      </span>
    </div>
    {kpis && (
    <div className="mt-4 grid grid-cols-3 gap-2.5">
      {kpis.map(([k, v]) => (
        <div key={k} className="rounded-xl bg-[#F4F8FB] px-3 py-2.5">
          <div className="font-display text-[24px] font-extrabold leading-none text-[#0D274D]">{v}</div>
          <div className="mt-1 text-[11px] font-semibold text-[#5C6F84]">{k}</div>
        </div>
      ))}
    </div>
    )}
    <div className={`mt-3 flex-1 min-h-0 rounded-xl ${kpis ? 'border border-[#EEF3F6] px-3 py-2.5' : ''}`}>{children}</div>
    <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#0D274D] px-3.5 py-2.5 text-white">
      <span className="w-8 h-8 shrink-0 rounded-lg bg-white/10 text-[#5FE0F5] flex items-center justify-center">
        <ActionIcon className="w-4 h-4" />
      </span>
      <span className="flex-1 text-[12.5px] font-semibold leading-snug">{action}</span>
    </div>
  </div>
);

const HERO_PANELS: React.FC[] = [
  // Foundation
  () => (
    <HeroPanelShell
      tag="Foundation"
      title="School set up in days"
      status="Ready"
      kpis={[
        ['Classes', '42'],
        ['Students', '1,280'],
        ['Staff', '96'],
      ]}
      action="Academic year 2026–27 is live"
      actionIcon={CalendarDays}
    >
      <div className="text-[11px] font-semibold text-[#5C6F84]">Set once, used everywhere</div>
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {['Grades', 'Sections', 'Subjects', 'Timetable', 'Calendar', 'Roles', 'Houses', 'Rooms'].map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-md bg-[#F4F8FB] px-1.5 py-1 text-[10.5px] font-bold text-[#0D274D]">
            <Check className="w-3 h-3 text-[#2F8A5B]" /> {t}
          </span>
        ))}
      </div>
    </HeroPanelShell>
  ),
  // Academics
  () => (
    <HeroPanelShell
      tag="Academics · Grade 7"
      title="Class overview"
      status="On track"
      kpis={[
        ['Concept clarity', '86%'],
        ['Syllabus covered', '82%'],
        ['Attendance', '96%'],
      ]}
      action="Remedial set for 12 learners · retest Friday"
      actionIcon={RefreshCw}
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-[#5C6F84]">
        <span>Learning growth</span>
        <span className="font-bold text-[#2F8A5B]">▲ 18%</span>
      </div>
      <svg viewBox="0 0 400 70" preserveAspectRatio="none" className="mt-1 w-full h-[62px]" aria-hidden="true">
        <defs>
          <linearGradient id="hero-growth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E98B3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1E98B3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 60 C40 56 60 50 100 48 S170 42 200 34 S280 24 310 18 S370 10 400 6 V70 H0 Z" fill="url(#hero-growth)" />
        <path d="M0 60 C40 56 60 50 100 48 S170 42 200 34 S280 24 310 18 S370 10 400 6" fill="none" stroke="#1E98B3" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </HeroPanelShell>
  ),
  // Administration
  () => (
    <HeroPanelShell
      tag="Administration"
      status="Live"
      kpis={[
        ['Admitted', '148'],
        ['Fees collected', '92%'],
        ['Staff present', '96%'],
      ]}
      action="Payroll for 96 staff, done in one click"
      actionIcon={Briefcase}
    >
      <div className="h-full grid grid-cols-2 gap-2">
        {(
          [
            [IdCard, 'Admissions'],
            [FileText, 'Fees'],
            [Briefcase, 'HRMS & Payroll'],
            [Bus, 'Transport & Ops'],
          ] as [React.ElementType, string][]
        ).map(([Icon, t]) => (
          <span key={t} className="flex items-center gap-2 rounded-lg bg-[#F4F8FB] px-2.5 text-[12px] font-bold text-[#0D274D]">
            <span className="w-6 h-6 shrink-0 rounded-md bg-white text-[#1E98B3] flex items-center justify-center">
              <Icon className="w-3.5 h-3.5" />
            </span>
            {t}
          </span>
        ))}
      </div>
    </HeroPanelShell>
  ),
  // Community & AI
  () => (
    <HeroPanelShell
      tag="Community & AI"
      title="Parents in the loop"
      status="Connected"
      action="Laya AI sent this week's summary to parents"
      actionIcon={Sparkles}
    >
      <div className="h-full grid grid-cols-[1.15fr_1fr] gap-2.5">
        {/* Laya AI chat */}
        <div className="rounded-xl border border-[#E3ECF2] p-2.5 flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#1E98B3] to-[#0D274D] text-white flex items-center justify-center">
              <Sparkles className="w-3 h-3" />
            </span>
            <span className="text-[12px] font-extrabold text-[#0D274D]">Laya AI</span>
            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#2F8A5B]" />
          </div>
          <div className="mt-2 ml-auto max-w-[88%] rounded-xl rounded-br-sm bg-[#0D274D] px-2 py-1 text-[10.5px] font-semibold text-white">
            Summarise Grade 7's week
          </div>
          <div className="mt-1.5 max-w-[92%] rounded-xl rounded-bl-sm bg-[#E4F4F8] px-2 py-1 text-[10.5px] font-semibold leading-snug text-[#0D274D]">
            CCQ avg 86% · 12 in remedial · PTM on Friday
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {/* announcement with picture */}
          <div className="flex-1 rounded-xl border border-[#E3ECF2] overflow-hidden flex">
            <div className="w-[52px] shrink-0 bg-gradient-to-br from-[#F6C453] to-[#E0892B] flex items-center justify-center text-white">
              <Rocket className="w-5 h-5" />
            </div>
            <div className="px-2 py-1.5 min-w-0">
              <div className="text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#B7791F]">Announcement</div>
              <div className="text-[11.5px] font-extrabold leading-tight text-[#0D274D]">Science Fair · 14 Dec</div>
            </div>
          </div>
          {/* a parent message */}
          <div className="flex items-center gap-2 rounded-xl border border-[#E3ECF2] px-2 py-1.5">
            <span className="w-6 h-6 shrink-0 rounded-full bg-[#FDE7E3] text-[#C0392B] text-[10px] font-extrabold flex items-center justify-center">PR</span>
            <span className="min-w-0 text-[10.5px] font-semibold leading-tight text-[#33475E]">
              <b className="text-[#0D274D]">Parent:</b> Thank you for the update!
            </span>
          </div>
        </div>
      </div>
    </HeroPanelShell>
  ),
];

/* the ring itself: a solid band, the four pillars, and one ball travelling between them */
const HeroRing: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [k, setK] = useState(1); // start on Academics
  useEffect(() => {
    if (reduceMotion) return;
    const t = window.setInterval(() => setK((v) => v + 1), HERO_DWELL_MS);
    return () => window.clearInterval(t);
  }, [reduceMotion]);
  const active = k % 4;
  const Panel = HERO_PANELS[active];

  return (
    <>
      <svg viewBox="0 0 680 680" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="hero-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5FCDE3" />
            <stop offset="55%" stopColor="#1E98B3" />
            <stop offset="100%" stopColor="#0D3A6B" />
          </linearGradient>
        </defs>
        <circle cx="340" cy="340" r={HERO_RING_R} fill="none" stroke="#DCEEF5" strokeWidth="26" />
        <circle cx="340" cy="340" r={HERO_RING_R} fill="none" stroke="url(#hero-ring)" strokeWidth="12" />
      </svg>

      {HERO_NODES.map((n, i) => {
        const r = (n.deg * Math.PI) / 180;
        const on = i === active;
        const Icon = n.icon;
        return (
          <div
            key={n.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: 340 + HERO_RING_R * Math.cos(r), top: 340 + HERO_RING_R * Math.sin(r) }}
          >
            <motion.span
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border pl-1.5 pr-4 py-1.5 text-[14px] font-bold"
              initial={false}
              animate={
                on
                  ? { scale: 1.14, backgroundColor: '#0D274D', color: '#FFFFFF', borderColor: '#2BB3CF', boxShadow: '0 0 0 6px rgba(43,179,207,0.18), 0 0 26px rgba(43,179,207,0.55)' }
                  : { scale: 1, backgroundColor: '#FFFFFF', color: '#0D274D', borderColor: '#D5E6EF', boxShadow: '0 10px 24px rgba(13,39,77,0.1)' }
              }
              transition={{ duration: 0.35, delay: on ? HERO_TRAVEL_S * 0.85 : 0 }}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center ${on ? 'bg-[#1E98B3] text-white' : 'bg-[#E4F4F8] text-[#1E98B3]'}`}>
                <Icon className="w-3.5 h-3.5" />
              </span>
              {n.label}
            </motion.span>
          </div>
        );
      })}

      {/* the 360° badge travels round the ring, staying upright */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        initial={false}
        animate={{ rotate: heroBallAngle(k) }}
        transition={{ duration: HERO_TRAVEL_S, ease: [0.45, 0, 0.25, 1] }}
      >
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: 340 + HERO_RING_R, top: 340 }}>
          <motion.span
            className="block rounded-full bg-[#0D274D] border-[3px] border-white px-4 py-1 font-display text-[18px] font-extrabold text-white shadow-[0_0_0_5px_rgba(30,152,179,0.2),0_10px_24px_rgba(13,39,77,0.3)]"
            initial={false}
            animate={{ rotate: -heroBallAngle(k) }}
            transition={{ duration: HERO_TRAVEL_S, ease: [0.45, 0, 0.25, 1] }}
          >
            360°
          </motion.span>
        </div>
      </motion.div>

      {/* the centre: what this pillar looks like inside Elevate */}      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.4, delay: HERO_TRAVEL_S * 0.6 } }}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
          >
            <Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export const Page01Hero: React.FC<PageProps> = ({ onNavigatePage }) => {
  const stageFit = useHeroStageFit();

  const left = (
    <>
      <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#D5E6EF] px-3.5 py-1.5 text-[13px] font-bold text-[#0D274D] shadow-[0_6px_16px_rgba(13,39,77,0.06)]">
        <span className="w-2 h-2 rounded-full bg-[#1E98B3]" />
        School ERP <span className="text-[#1E98B3]">+</span> LMS · one platform
      </span>
      <h1 className="mt-5 font-display text-[46px] sm:text-[60px] lg:text-[78px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0D274D]">
        Where every
        <br />
        classroom <span className="text-[#1E98B3]">rises.</span>
      </h1>
      <p className="mt-5 max-w-[540px] text-[17px] lg:text-[19px] leading-[1.55] text-[#3E5268]">
        Run the whole school and lift every learner, from one connected console.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigatePage('page-03')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D274D] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_14px_30px_rgba(13,39,77,0.25)] hover:bg-[#123566] cursor-pointer"
        >
          Explore the platform <ArrowUpRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigatePage('page-15')}
          className="inline-flex items-center rounded-xl bg-white border border-[#CFE0EA] px-6 py-3.5 text-[15px] font-bold text-[#0D274D] hover:border-[#1E98B3] cursor-pointer"
        >
          Book a demo
        </button>
      </div>

      {/* the academic loop as a still staircase */}
      <div className="mt-9 hidden md:block w-[580px] max-w-full">
        <HeroStairs onNavigatePage={onNavigatePage} />
      </div>
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="page-01"
        className="relative overflow-hidden"
        style={{
          background: 'radial-gradient(900px 600px at 78% 52%, #DDF0F7 0%, rgba(221,240,247,0) 70%), linear-gradient(180deg, #F7FBFE 0%, #EDF4FA 100%)',
          height: stageFit ? stageFit.height : undefined,
        }}
      >
        {/* faint grid, like a product canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(13,39,77,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(13,39,77,0.045) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at 70% 50%, #000 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 70% 50%, #000 30%, transparent 75%)',
          }}
        />

        {stageFit ? (
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              width: HERO_STAGE_W,
              height: HERO_STAGE_H,
              transform: `translate(${stageFit.x}px, ${stageFit.y}px) scale(${stageFit.scale})`,
            }}
          >
            <ElevateLogo className="absolute left-[96px] top-[44px] h-[62px]" />

            <motion.div
              className="absolute left-[96px] top-[150px] w-[660px]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
            >
              {left}
            </motion.div>

            {/* right: the 360° ring with the product inside */}
            <motion.div
              className="absolute"
              style={{ left: 1124 - 340, top: 470 - 340, width: 680, height: 680 }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT }}
            >
              <HeroRing />
            </motion.div>
          </div>
        ) : (
          <div className="relative px-6 sm:px-10 pt-10 pb-14 max-w-[1000px] mx-auto">
            <ElevateLogo className="h-12" />
            <div className="mt-10">{left}</div>
            <div className="mt-10 flex justify-center">
              <div className="max-w-full overflow-hidden">
                {React.createElement(HERO_PANELS[1])}
              </div>
            </div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
};

/* ===========================
   PAGE 02 — ABOUT ELEVATE
   One-screen layout: headline + vision/mission on top, five stakeholder photo cards
   wired by an animated "tree" into the root banner, on a light background. Cards zoom open.
=========================== */
type Stakeholder = {
  name: string;
  icon: React.ElementType;
  photo: string;
  desc: string;
  points: string[];
};

const STAKEHOLDERS: Stakeholder[] = [
  {
    name: 'Teachers',
    icon: Presentation,
    photo: teachersPhoto,
    desc: 'Plans, classes, observations and resources in one daily workspace.',
    points: ['Morning timetable at a glance', '1-click attendance', 'Almanac notes on every learner', 'AI question bank'],
  },
  {
    name: 'Students',
    icon: GraduationCap,
    photo: studentsPhoto,
    desc: 'Weekly concept checks, clear progress and timely support.',
    points: ['Mobile-friendly concept checks', 'Targeted remedial practice', 'Transparent progress paths'],
  },
  {
    name: 'Parents',
    icon: Users,
    photo: parentsPhoto,
    desc: 'A real window into learning, not just a report at term end.',
    points: ['Live clarity updates', 'Teacher observations', 'Attendance alerts', 'Parent Connect messaging'],
  },
  {
    name: 'Staff',
    icon: Briefcase,
    photo: staffPhoto,
    desc: 'Admissions, fees, HR and operations without paper trails.',
    points: ['Enquiries to admissions', 'Fees and HRMS', 'Transport, IT assets and infirmary'],
  },
  {
    name: 'Management',
    icon: Building2,
    photo: managementPhoto,
    desc: 'Live visibility to track, audit and improve every programme.',
    points: ['Syllabus coverage audits', 'Remedial closure metrics', 'Teacher coaching logs'],
  },
];

/* Stage geometry (1536 × 864 canvas, same as the hero). */
const P2_CARD_W = 212;
const P2_CARD_H = 206; // photo 158 + label 48
const P2_CARD_TOP = 372;
const P2_CARDS = [214, 491, 768, 1045, 1322].map((cx) => ({ cx, top: P2_CARD_TOP }));
const P2_ROOT_Y = 762; // top edge of the root banner
const P2_Y0 = P2_CARD_TOP + P2_CARD_H + 2;
// One branch per person, all meeting at the root banner.
const P2_TRACES = [
  `M214 ${P2_Y0} V640 Q214 660 234 660 H698 Q738 660 738 700 V${P2_ROOT_Y}`,
  `M491 ${P2_Y0} V612 Q491 630 509 630 H713 Q753 630 753 670 V${P2_ROOT_Y}`,
  `M768 ${P2_Y0} V${P2_ROOT_Y}`,
  `M1045 ${P2_Y0} V612 Q1045 630 1027 630 H823 Q783 630 783 670 V${P2_ROOT_Y}`,
  `M1322 ${P2_Y0} V640 Q1322 660 1302 660 H838 Q798 660 798 700 V${P2_ROOT_Y}`,
];
const P2_TRACE_START = 0.6;
const P2_TRACE_EVERY = 0.22;
const P2_TRACE_DUR = 0.9;
// Branches grow from the root outward: centre first, then the pairs.
const P2_BRANCH_ORDER = [2, 1, 0, 1, 2];
const p2CardAt = (i: number) => P2_TRACE_START + P2_BRANCH_ORDER[i] * P2_TRACE_EVERY + P2_TRACE_DUR - 0.15;

const P2Headline: React.FC<{ size: 'stage' | 'flow' }> = ({ size }) => (
  <div>
    <h2
      className={`font-display font-extrabold tracking-[-0.025em] text-[#0D274D] ${
        size === 'stage' ? 'text-[60px] leading-[1.06]' : 'text-[38px] sm:text-[48px] leading-[1.08]'
      }`}
    >
      One Unified Platform.
      <br />
      <span className="bg-gradient-to-r from-[#0F8FB0] to-[#1E6FC0] bg-clip-text text-transparent">
        Made for Every
      </span>{' '}
      School.
    </h2>
    <div className="mt-5 h-[3px] w-[78%] rounded-full bg-gradient-to-r from-[#1E98B3] via-[#1E98B3]/60 to-transparent" />
    <p
      className={`mt-4 font-display italic font-semibold text-[#0D274D] ${
        size === 'stage' ? 'text-[24px]' : 'text-[18px] sm:text-[21px]'
      }`}
    >
      Streamline. Connect. Empower.
    </p>
  </div>
);

const P2VisionMission: React.FC<{ size: 'stage' | 'flow' }> = ({ size }) => {
  const items = [
    {
      title: 'Vision',
      text: 'Every school thrives with innovation, learning and growth.',
      art: <School className="w-[44px] h-[44px]" strokeWidth={1.8} />,
    },
    {
      title: 'Mission',
      text: 'To simplify school management with one unified LMS + ERP platform.',
      art: (
        <span className="flex items-center gap-1">
          <BookOpen className="w-[32px] h-[32px]" strokeWidth={2} />
          <span className="font-display text-[20px] font-extrabold">+</span>
          <Laptop className="w-[34px] h-[34px]" strokeWidth={2} />
        </span>
      ),
    },
  ];
  return (
    <div className={size === 'stage' ? 'flex flex-col gap-3' : 'grid grid-cols-1 md:grid-cols-2 gap-3'}>
      {items.map((it) => (
        <div
          key={it.title}
          className="flex items-center gap-4 rounded-2xl bg-white/85 border border-[#DCEAF4] pl-5 pr-4 py-3 shadow-[0_8px_22px_rgba(13,39,77,0.07)]"
        >
          <span className="self-stretch w-[4px] rounded-full bg-gradient-to-b from-[#1E98B3] to-[#1E6FC0]" />
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">{it.title}</div>
            <p className={`leading-snug text-[#1F3550] ${size === 'stage' ? 'text-[17px]' : 'text-[15px]'}`}>{it.text}</p>
          </div>
          <span className="self-stretch w-px bg-[#0D274D]/12" />
          <div className="w-[104px] shrink-0 flex justify-center text-[#0D3A6B]">{it.art}</div>
        </div>
      ))}
    </div>
  );
};
const P2RootBanner: React.FC = () => (
  <div
    className="p-[2px] bg-[#1E98B3]"
    style={{ clipPath: 'polygon(4% 0, 96% 0, 100% 50%, 96% 100%, 4% 100%, 0 50%)' }}
  >
    <div
      className="flex items-center justify-center px-12 h-[64px] bg-[#0D274D]"
      style={{ clipPath: 'polygon(4% 0, 96% 0, 100% 50%, 96% 100%, 4% 100%, 0 50%)' }}
    >
      <span className="font-display italic font-bold text-white text-[20px] sm:text-[28px] tracking-[-0.01em] text-center">
        Designed Around the People Who Power <span className="text-[#5FE0F5]">Every School</span>
      </span>
    </div>
  </div>
);

/* Pillar slideshows without Professional Development and Settings. */
const TOUR_HIDDEN = new Set(['pd', 'control']);
const TOUR_SLIDESHOWS: TourConfig[] = [FOUNDATION_TOUR, ACADEMICS_TOUR, ADMINISTRATION_TOUR, COMMUNITY_TOUR].map((t) => ({
  ...t,
  modules: t.modules.filter((m) => !TOUR_HIDDEN.has(m.key)),
}));

const P2Card: React.FC<{
  s: Stakeholder;
  onOpen: () => void;
  delay: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ s, onOpen, delay, className = '', style }) => (
  <motion.button
    type="button"
    onClick={onOpen}
    aria-label={`Open ${s.name}`}
    initial={{ opacity: 0, scale: 0.6, y: 18 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ delay, type: 'spring', stiffness: 260, damping: 20 }}
    whileHover={{ scale: 1.07, transition: { duration: 0.2 } }}
    whileTap={{ scale: 0.97 }}
    className={`group block overflow-hidden rounded-[16px] border border-[#DCEAF4] bg-white text-left cursor-pointer shadow-[0_16px_36px_rgba(13,39,77,0.14)] hover:shadow-[0_22px_46px_rgba(13,39,77,0.22)] transition-shadow ${className}`}
    style={style}
  >
    <div className="relative h-[158px] overflow-hidden">
      <img
        src={s.photo}
        alt={s.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        draggable={false}
      />
      <span className="absolute top-2 right-2 rounded-full bg-white/85 p-1.5 text-[#0D3A6B] opacity-0 group-hover:opacity-100 transition-opacity">
        <Maximize2 className="w-3.5 h-3.5" />
      </span>
    </div>
    <div className="h-[48px] flex items-center justify-center bg-white border-t-[3px] border-[#1E98B3]">
      <span className="font-display text-[19px] font-bold text-[#0D274D]">{s.name}</span>
    </div>
  </motion.button>
);

const P2StakeholderModal: React.FC<{ index: number | null; onClose: () => void; onGo: (i: number) => void }> = ({
  index,
  onClose,
  onGo,
}) => {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onGo((index + 1) % STAKEHOLDERS.length);
      if (e.key === 'ArrowLeft') onGo((index + STAKEHOLDERS.length - 1) % STAKEHOLDERS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onClose, onGo]);

  const s = index === null ? null : STAKEHOLDERS[index];
  return createPortal(
    <AnimatePresence>
      {s && index !== null && (
        <motion.div
          key="p2-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            key={s.name}
            role="dialog"
            aria-modal="true"
            aria-label={s.name}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="relative w-full max-w-[880px] overflow-hidden rounded-[24px] border-2 border-[#6FDDF2] bg-white shadow-[0_0_0_6px_rgba(95,208,230,0.2),0_30px_80px_rgba(7,27,51,0.5)] grid grid-cols-1 md:grid-cols-[1.1fr_1fr]"
          >
            <div className="relative min-h-[240px] md:min-h-[420px]">
              <img src={s.photo} alt={s.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A2A5E]/85 to-transparent" />
              <span className="absolute left-5 bottom-4 font-display text-[30px] font-extrabold text-white">{s.name}</span>
            </div>
            <div className="p-7 sm:p-8 flex flex-col">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#0D3A6B] text-white flex items-center justify-center">
                  <s.icon className="w-5 h-5" />
                </span>
                <span className="text-[12px] font-bold tracking-[0.18em] uppercase text-[#1E98B3]">
                  Stakeholder {index + 1} of {STAKEHOLDERS.length}
                </span>
              </div>
              <p className="mt-5 font-display text-[21px] font-bold leading-[1.4] text-[#0D274D]">{s.desc}</p>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[15px] text-[#24384F]">
                    <CheckCircle2 className="w-[18px] h-[18px] mt-0.5 text-[#1E98B3] shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7 flex items-center justify-between">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onGo((index + STAKEHOLDERS.length - 1) % STAKEHOLDERS.length)}
                    className="w-10 h-10 rounded-full border border-[#CFE0EC] text-[#0D274D] hover:bg-[#EAF4F7] flex items-center justify-center cursor-pointer"
                    aria-label="Previous stakeholder"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onGo((index + 1) % STAKEHOLDERS.length)}
                    className="w-10 h-10 rounded-full border border-[#CFE0EC] text-[#0D274D] hover:bg-[#EAF4F7] flex items-center justify-center cursor-pointer"
                    aria-label="Next stakeholder"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-[12px] text-[#64748B]">Role-based access</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#0D274D] shadow flex items-center justify-center hover:bg-white cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

const P2_BG = 'linear-gradient(180deg, #F6FAFE 0%, #EAF3FB 60%, #E2EEF8 100%)';

export const Page02About: React.FC<PageProps> = () => {
  const fit = useHeroStageFit();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="page-02"
        className="relative overflow-hidden"
        style={{ background: P2_BG, height: fit ? fit.height : undefined }}
      >
        {/* the same breathing blue glow as page 1, top-left and bottom-right */}
        <div
          aria-hidden="true"
          className="hero-corner-glow pointer-events-none absolute -left-[14vw] -top-[20vh] w-[50vw] h-[60vh] rounded-full"
        />
        <div
          aria-hidden="true"
          className="hero-corner-glow pointer-events-none absolute -right-[12vw] -bottom-[18vh] w-[48vw] h-[60vh] rounded-full"
          style={{ animationDelay: '-2.5s' }}
        />
        {fit ? (
          <PageReveal>
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              width: HERO_STAGE_W,
              height: HERO_STAGE_H,
              transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})`,
            }}
          >
            <motion.div
              className="absolute left-[110px] top-[96px] w-[700px]"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <P2Headline size="stage" />
            </motion.div>

            <motion.div
              className="absolute right-[110px] top-[112px] w-[560px]"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <P2VisionMission size="stage" />
            </motion.div>

            {/* the connected tree: every person wired into one foundation */}
            <svg
              className="absolute inset-0 pointer-events-none"
              width={HERO_STAGE_W}
              height={HERO_STAGE_H}
              viewBox={`0 0 ${HERO_STAGE_W} ${HERO_STAGE_H}`}
              overflow="visible"
              aria-hidden="true"
            >
              {P2_TRACES.map((d, i) => (
                <g key={`tr-${i}`}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#BFE3EC"
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: P2_TRACE_DUR, delay: P2_TRACE_START + P2_BRANCH_ORDER[i] * P2_TRACE_EVERY }}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#1E98B3"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: P2_TRACE_DUR, delay: P2_TRACE_START + P2_BRANCH_ORDER[i] * P2_TRACE_EVERY }}
                  />
                  <motion.circle
                    cx={P2_CARDS[i].cx}
                    cy={P2_Y0}
                    r={6}
                    fill="#FFFFFF"
                    stroke="#1E98B3"
                    strokeWidth={2.5}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: p2CardAt(i) }}
                  />
                  {!reduceMotion && (
                    <circle r={4.5} fill="#1E98B3">
                      <animateMotion
                        path={d}
                        dur="2.6s"
                        begin={`${p2CardAt(i) + 0.4 + i * 0.35}s`}
                        repeatCount="indefinite"
                        keyPoints="1;0"
                        keyTimes="0;1"
                        calcMode="linear"
                      />
                    </circle>
                  )}
                </g>
              ))}
            </svg>

            {STAKEHOLDERS.map((s, i) => (
              <P2Card
                key={s.name}
                s={s}
                onOpen={() => setOpen(i)}
                delay={p2CardAt(i)}
                className="absolute z-10"
                style={{ left: P2_CARDS[i].cx - P2_CARD_W / 2, top: P2_CARDS[i].top, width: P2_CARD_W }}
              />
            ))}

            <motion.div
              className="absolute left-[288px] w-[960px]"
              style={{ top: P2_ROOT_Y }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <P2RootBanner />
            </motion.div>
          </div>
          </PageReveal>
        ) : (
          <div className="relative px-6 sm:px-10 pt-24 pb-14 max-w-[1000px] mx-auto">
            <P2Headline size="flow" />
            <div className="mt-8">
              <P2VisionMission size="flow" />
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {STAKEHOLDERS.map((s, i) => (
                <P2Card key={s.name} s={s} onOpen={() => setOpen(i)} delay={0.1 + i * 0.08} className="w-full" />
              ))}
            </div>
            <div className="mt-10">
              <P2RootBanner />
            </div>
          </div>
        )}
      </section>
      <P2StakeholderModal index={open} onClose={() => setOpen(null)} onGo={setOpen} />
    </MotionConfig>
  );
};

/* ===========================
   PAGE 03 — PLATFORM AT A GLANCE
   One-screen layout over a classroom backdrop: four section cards (Foundation,
   Academics, Administration, Community & Intelligence) fly out of the chalkboard
   one after another and land as a fanned pile.
=========================== */
type P3Module = { icon: React.ElementType; label: string; target: string };
type P3Section = {
  title: string;
  tagline: string;
  num: string;
  icon: React.ElementType;
  dark?: boolean;
  groups: { code: string; label: string; items: P3Module[] }[];
};

const P3_SECTIONS: P3Section[] = [
  {
    title: 'Foundation',
    tagline: 'The base of everything',
    num: '01',
    icon: Layers,
    dark: true,
    groups: [
      {
        code: '01',
        label: 'Setup & structure',
        items: [
          { icon: Sun, label: 'Onboarding Console', target: 'page-foundation' },
          { icon: Layers, label: 'Academic Console', target: 'page-foundation' },
        ],
      },
    ],
  },
  {
    title: 'Academics',
    tagline: 'The heart of Elevate',
    num: '02',
    icon: GraduationCap,
    groups: [
      {
        code: '02',
        label: 'Teaching & learning',
        items: [
          { icon: GitFork, label: 'Classroom Hub', target: 'page-hub' },
          { icon: BarChart3, label: 'Curriculum Performance', target: 'page-curriculum' },
        ],
      },
      {
        code: '03',
        label: 'Assessment & quality',
        items: [
          { icon: Sparkles, label: 'Question Paper Generator', target: 'page-qb' },
          { icon: CheckCircle2, label: 'Assessment Centre · CCQ', target: 'page-ccq' },
          { icon: RefreshCw, label: 'Remedial Workflow', target: 'page-remedial' },
          { icon: Eye, label: 'Professional Development', target: 'page-remedial' },
        ],
      },
    ],
  },
  {
    title: 'Administration',
    tagline: 'The engine room',
    num: '04',
    icon: Building2,
    groups: [
      {
        code: '04',
        label: 'Administration & operations',
        items: [
          { icon: Filter, label: 'Admissions', target: 'page-admissions' },
          { icon: IdCard, label: 'Student Management', target: 'page-students' },
          { icon: Briefcase, label: 'HRMS & Payroll', target: 'page-hrms' },
          { icon: Bus, label: 'Operations', target: 'page-operations' },
          { icon: Settings, label: 'Settings', target: 'page-operations' },
        ],
      },
    ],
  },
  {
    title: 'Community & Intelligence',
    tagline: 'The connected layer',
    num: '05',
    icon: Users,
    groups: [
      {
        code: '05',
        label: 'Community & AI',
        items: [
          { icon: Radio, label: 'Parent Connect', target: 'page-parent-connect' },
          { icon: LifeBuoy, label: 'Helpdesk', target: 'page-support' },
          { icon: MessageSquare, label: 'Laya AI Assistant', target: 'page-support' },
          { icon: Share2, label: 'Aroh AI Social', target: 'page-support' },
        ],
      },
    ],
  },
];

/* Pillars slide: a school-building picture. Live section cards are laid exactly over
   the four cards in the picture (boxes measured in the picture's own 1773 × 887
   pixels), so they all look the same and every module row stays clickable. */
/* A section card that is light at rest and turns dark blue while hovered or focused. */
const P3HoverCard: React.FC<{
  s: P3Section;
  onNavigatePage: (id: string) => void;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onOpen?: () => void;
}> = ({ s, onNavigatePage, compact, className, style, onOpen }) => {
  const [hot, setHot] = useState(false);
  return (
    <div
      className={`${className ?? ''} transition-transform duration-300 ease-out ${
        hot && onOpen ? 'scale-[1.06] z-20 drop-shadow-[0_26px_40px_rgba(7,27,51,0.35)]' : 'z-0'
      }`}
      style={style}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
    >
      <P3Card s={s} onNavigatePage={onNavigatePage} compact={compact} dark={hot} onOpen={onOpen} />
    </div>
  );
};

/* The pillars slide without a photo: a light framework — a title beam, four big cards
   standing as pillars, and a stepped base — on the soft sheen backdrop. */
const P3_CARD_W = 344;
const P3_CARD_GAP = 18;
const P3_ROW_X = (HERO_STAGE_W - (4 * P3_CARD_W + 3 * P3_CARD_GAP)) / 2;

const P3PillarsFramework: React.FC<{
  onNavigatePage: (id: string) => void;
  onOpenSection: (title: string) => (() => void) | undefined;
}> = ({ onNavigatePage, onOpenSection }) => (
  <>
    <P3SheenBackdrop className="absolute inset-0" />
    {/* title beam */}
    <div
      className="absolute rounded-[22px] bg-gradient-to-b from-[#0E3266] to-[#0A2246] border-2 border-[#2BB3CF]/60 py-6 shadow-[0_18px_40px_rgba(7,27,51,0.25)]"
      style={{ left: P3_ROW_X - 24, width: HERO_STAGE_W - 2 * (P3_ROW_X - 24), top: 128 }}
    >
      <P3PillarsTitle size="stage" />
    </div>
    {/* ledge under the beam */}
    <div
      className="absolute h-[10px] rounded-b-xl bg-[#D3E2EC]"
      style={{ left: P3_ROW_X - 8, width: HERO_STAGE_W - 2 * (P3_ROW_X - 8), top: 236 }}
      aria-hidden="true"
    />
    {/* the four pillars */}
    {P3_SECTIONS.map((s, i) => (
      <P3HoverCard
        key={s.title}
        s={s}
        onNavigatePage={onNavigatePage}
        onOpen={onOpenSection(s.title)}
        className="absolute"
        style={{ left: P3_ROW_X + i * (P3_CARD_W + P3_CARD_GAP), top: 270, width: P3_CARD_W, height: 480 }}
      />
    ))}
    {/* stepped base */}
    {[0, 1, 2].map((k) => (
      <div
        key={k}
        className="absolute h-[14px] rounded"
        style={{
          left: P3_ROW_X - 4 - k * 14,
          width: HERO_STAGE_W - 2 * (P3_ROW_X - 4 - k * 14),
          top: 766 + k * 18,
          background: ['#D3E2EC', '#C9D8E3', '#BFD0DC'][k],
        }}
        aria-hidden="true"
      />
    ))}
  </>
);

/* Plain whitish-blue / ash backdrop with soft, slowly flickering light patches. */
const P3SheenBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none overflow-hidden p3-sheen-bg ${className}`} aria-hidden="true">
    <span className="p3-sheen-blob left-[-8%] top-[-12%] w-[46%] h-[70%] bg-[#CFE7F3]" />
    <span className="p3-sheen-blob right-[-6%] top-[8%] w-[40%] h-[60%] bg-[#DCE1E7]" style={{ animationDelay: '-2s' }} />
    <span className="p3-sheen-blob left-[30%] bottom-[-20%] w-[48%] h-[60%] bg-[#E3F1F8]" style={{ animationDelay: '-4s' }} />
  </div>
);

const P3Card: React.FC<{
  s: P3Section;
  onNavigatePage: (id: string) => void;
  compact?: boolean;
  dark?: boolean;
  onOpen?: () => void;
}> = ({ s, onNavigatePage, compact, dark: darkProp, onOpen }) => {
  const Icon = s.icon;
  const dark = darkProp ?? !!s.dark;
  return (
    <div
      {...(onOpen && {
        role: 'button',
        tabIndex: 0,
        'aria-label': `Explore ${s.title}: see what's inside`,
        onClick: onOpen,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onOpen();
          }
        },
      })}
      className={`relative h-full overflow-hidden rounded-[20px] border-2 p-5 flex flex-col transition-shadow duration-300 ${onOpen ? 'cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2BB3CF]/50' : ''} ${
        dark
          ? 'bg-gradient-to-b from-[#0E3266] to-[#0A2246] border-[#2BB3CF]/70 text-white shadow-[0_24px_50px_rgba(7,27,51,0.45)]'
          : 'bg-white border-[#BFE3EE] text-[#0D274D] shadow-[0_24px_50px_rgba(13,39,77,0.22)]'
      }`}
    >
      {/* big watermark number */}
      <span
        className={`pointer-events-none absolute -right-2 -bottom-8 font-display text-[150px] font-extrabold leading-none ${
          dark ? 'text-white/[0.06]' : 'text-[#0D274D]/[0.05]'
        }`}
      >
        {s.num}
      </span>
      {onOpen && (
        <span
          aria-hidden="true"
          className={`absolute right-2.5 top-2.5 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
            dark ? 'bg-[#2BB3CF] text-white explore-ring' : 'bg-[#E4F4F8] text-[#1E98B3]'
          }`}
        >
          {dark && <span className="explore-ring-halo" />}
          Explore <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      )}
      <div className="flex items-start gap-3">
        <span
          className={`w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center ${
            dark ? 'bg-[#2BB3CF]/20 text-[#5FE0F5]' : 'bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white'
          }`}
        >
          <Icon className="w-6 h-6" />
        </span>
        <div className="min-w-0">
          <h3
            className={`font-display text-[22px] font-extrabold leading-[1.1] tracking-[-0.015em] ${onOpen ? 'pr-[70px]' : ''}`}
          >
            {s.title}
          </h3>
          <div
            className={`mt-1 text-[10.5px] font-bold tracking-[0.16em] uppercase ${
              dark ? 'text-[#5FE0F5]' : 'text-[#1E98B3]'
            }`}
          >
            {s.tagline}
          </div>
        </div>
      </div>

      <div className={`relative ${compact ? 'mt-4 space-y-4' : 'mt-3.5 space-y-3'}`}>
        {s.groups.map((g) => (
          <div key={g.code}>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-[#1E98B3] px-1.5 py-[1px] text-[10.5px] font-bold text-white">{g.code}</span>
              <span
                className={`text-[10.5px] font-bold tracking-[0.13em] uppercase ${
                  dark ? 'text-[#B6CADC]' : 'text-[#5C6F84]'
                }`}
              >
                {g.label}
              </span>
            </div>
            <div className="mt-1.5 flex flex-col gap-1">
              {g.items.map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigatePage(m.target);
                  }}
                  className={`group/row w-full flex items-center gap-2.5 rounded-[10px] border px-3 h-[30px] text-left text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    dark
                      ? 'bg-white/[0.07] border-white/15 text-white hover:bg-white/15 hover:border-[#2BB3CF]'
                      : 'bg-[#F5FAFC] border-[#DDE9EF] text-[#0D274D] hover:bg-white hover:border-[#1E98B3]'
                  }`}
                >
                  <m.icon className={`w-4 h-4 shrink-0 ${dark ? 'text-[#5FE0F5]' : 'text-[#1E98B3]'}`} />
                  <span className="flex-1 truncate">{m.label}</span>
                  <ChevronRight className="w-4 h-4 shrink-0 opacity-0 -translate-x-1 group-hover/row:opacity-60 group-hover/row:translate-x-0 transition-all" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const P3Heading: React.FC<{ size: 'stage' | 'flow' }> = ({ size }) => (
  <div>
    <div className="text-[12px] font-bold tracking-[0.22em] uppercase text-[#1E98B3]">The platform at a glance</div>
    <h2
      className={`mt-2 font-display font-extrabold tracking-[-0.025em] text-[#0D274D] ${
        size === 'stage' ? 'text-[34px] leading-[1.08]' : 'text-[34px] sm:text-[42px] leading-[1.1]'
      }`}
    >
      Upgrade your school
      <br />
      <span className="bg-gradient-to-r from-[#0F8FB0] to-[#1E6FC0] bg-clip-text text-transparent">
        with modern technology.
      </span>
    </h2>
    <p className="mt-3 text-[15px] leading-[1.55] text-[#33475E]">
      From the classroom you have to the smart classroom you want: a solid foundation, two
      pillars that carry the day, and a connected layer for the community and AI.
    </p>
    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E4F4F8] px-3 py-1.5 text-[12.5px] font-bold text-[#1E98B3]">
      <BookOpenText className="w-4 h-4" />
      Flip through the book{size === 'stage' ? ' →' : ' ↓'}
    </div>
  </div>
);

/* Heading plate carried by the beam on the pillars slide */
const P3PillarsTitle: React.FC<{ size: 'stage' | 'flow' }> = ({ size }) => (
  <div className="text-center">
    <h2
      className={`font-display font-extrabold tracking-[-0.02em] text-white ${
        size === 'stage' ? 'text-[32px] leading-[1.1]' : 'text-[26px] sm:text-[32px] leading-[1.15]'
      }`}
    >
      Pillars & building blocks of Elevate 360
    </h2>
    <div className="mt-1.5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#5FE0F5]">
      <Rocket className="w-4 h-4" />
      where every school takes flight
    </div>
  </div>
);

export const Page03Platform: React.FC<PageProps> = ({ onNavigatePage }) => {
  const fit = useHeroStageFit();
  const digIn = () => onNavigatePage('page-03-pillars');
  // Section cards that open a guided 'what's inside' tour when clicked.
  const TOURS: Record<string, TourConfig> = {
    Foundation: TOUR_SLIDESHOWS[0],
    Academics: TOUR_SLIDESHOWS[1],
    Administration: TOUR_SLIDESHOWS[2],
    'Community & Intelligence': TOUR_SLIDESHOWS[3],
  };
  const [tour, setTour] = useState<TourConfig | null>(null);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourRun, setTourRun] = useState(0);
  const onOpenSection = (title: string) =>
    TOURS[title]
      ? () => {
          setTour(TOURS[title]);
          setTourRun((n) => n + 1);
          setTourOpen(true);
        }
      : undefined;
  const stageStyle = fit
    ? {
        width: HERO_STAGE_W,
        height: HERO_STAGE_H,
        transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})`,
      }
    : undefined;

  return (
    <MotionConfig reducedMotion="user">
      {/* ---------- Slide 1: heading + the flipbook ---------- */}
      <section
        id="page-03"
        className="relative overflow-hidden bg-[#EEF4F9]"
        style={{ height: fit ? fit.height : undefined }}
      >
        {fit ? (
          <PageReveal>
          <div className="absolute top-0 left-0 origin-top-left" style={stageStyle}>
            <P3SheenBackdrop className="absolute inset-0" />
            <div className="absolute left-[64px] top-[250px] w-[372px] rounded-[20px] bg-white/85 backdrop-blur-md px-7 py-6 shadow-[0_18px_40px_rgba(13,39,77,0.12)] border border-white">
              <P3Heading size="stage" />
            </div>
            <PlatformFlipbook
              mode="spread"
              onDigIn={digIn}
              className="absolute left-[462px] top-[96px] w-[944px] h-[700px]"
            />
          </div>
          </PageReveal>
        ) : (
          <>
            <P3SheenBackdrop className="absolute inset-0" />
            <div className="relative px-6 sm:px-10 pt-24 pb-14 max-w-[1000px] mx-auto">
              <div className="rounded-[20px] bg-white/85 backdrop-blur-md p-6 shadow-[0_18px_40px_rgba(13,39,77,0.12)]">
                <P3Heading size="flow" />
              </div>
              <PlatformFlipbook
                mode="single"
                onDigIn={digIn}
                className="mt-6 w-full max-w-[480px] h-[600px] mx-auto"
              />
            </div>
          </>
        )}
      </section>

      {/* ---------- Slide 2: the four cards standing as pillars ---------- */}
      <section
        id="page-03-pillars"
        className="relative overflow-hidden bg-[#EEF4F9]"
        style={{ height: fit ? fit.height : undefined }}
      >
        {fit ? (
          <PageReveal>
          <div className="absolute top-0 left-0 origin-top-left overflow-hidden" style={stageStyle}>
            <P3PillarsFramework onNavigatePage={onNavigatePage} onOpenSection={onOpenSection} />
          </div>
          </PageReveal>
        ) : (
          <>
            <P3SheenBackdrop className="absolute inset-0" />
            <div className="relative px-6 sm:px-10 pt-20 pb-14 max-w-[1000px] mx-auto">
              <div className="rounded-[18px] bg-gradient-to-b from-[#0E3266] to-[#0A2246] border-2 border-[#2BB3CF]/60 px-5 py-6 shadow-[0_14px_30px_rgba(7,27,51,0.25)]">
                <P3PillarsTitle size="flow" />
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {P3_SECTIONS.map((s) => (
                  <P3HoverCard key={s.title} s={s} onNavigatePage={onNavigatePage} compact onOpen={onOpenSection(s.title)} />
                ))}
              </div>
              <div className="mt-5 space-y-1" aria-hidden="true">
                <div className="mx-6 h-3 rounded bg-[#C9D8E3]" />
                <div className="mx-2 h-3 rounded bg-[#BFD0DC]" />
                <div className="h-3 rounded bg-[#B5C7D4]" />
              </div>
            </div>
          </>
        )}
      </section>
      {tour && createPortal(<SectionTour key={tourRun} tour={tour} open={tourOpen} onClose={() => setTourOpen(false)} />, document.body)}
    </MotionConfig>
  );
};

/* ===========================
   PAGE 04 — 01 FOUNDATION
=========================== */
export const Page04Foundation: React.FC<PageProps> = ({ onOpenChipModal }) => {
  const [setupSteps, setSetupSteps] = useState([
    { label: 'School profile & departments', status: 'done', pct: 100 },
    { label: 'Email & login management', status: 'done', pct: 100 },
    { label: 'Grades, sections & subjects', status: 'done', pct: 100 },
    { label: 'Student & staff onboarding', status: 'done', pct: 100 },
    { label: 'Teacher allotment', status: 'partial', pct: 62 },
    { label: 'Google sign-in for students', status: 'pending', pct: 0 },
  ]);

  const [selectedBoard, setSelectedBoard] = useState<string>('CBSE');

  const completedCount = setupSteps.filter((s) => s.status === 'done').length;

  const toggleStep = (index: number) => {
    setSetupSteps((prev) =>
      prev.map((step, i) => {
        if (i !== index) return step;
        if (step.status === 'done') {
          return {
            ...step,
            status: index === 4 ? 'partial' : 'pending',
            pct: index === 4 ? 62 : 0,
          };
        }
        return { ...step, status: 'done', pct: 100 };
      })
    );
  };

  const boards = ['CBSE', 'ICSE', 'Cambridge', 'IB', 'State boards'];

  return (
    <section
      id="page-04"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        {/* Section Header with Outlined 01 */}
        <div className="flex items-start gap-5">
          <div className="outline-section-num text-[52px] sm:text-[62px]">01</div>
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
              FOUNDATION
            </div>
            <h2 className="mt-1 font-display text-[32px] sm:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
              Go live in days, not terms.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5C70] max-w-[660px]">
              Two consoles set up the whole school once — and every module after that
              simply inherits the structure.
            </p>
          </div>
        </div>

        <hr className="my-7 border-[#DCE6EE]" />

        {/* Two Console Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Onboarding Console */}
          <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Sun className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[19px] font-bold text-[#0D274D]">
                Onboarding Console
              </h3>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4A5C70]">
              A guided setup that turns a blank school into a working one: structure,
              people, logins and classrooms, ready on day one.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'School setup',
                'Departments',
                'Email & logins',
                'Grades & sections',
                'Subjects',
                'Student onboarding',
                'Staff onboarding',
                'Teacher allotment',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                >
                  {tag}
                </span>
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenChipModal({
                    title: 'Onboarding Console — Full Setup Scope',
                    subtitle: '01 · Foundation',
                    items: [
                      'Bulk CSV / Excel import for students & staff',
                      'Automated school domain & Google SSO provisioning',
                      'Timetable slots & academic year calendar setup',
                      'House & co-curricular group mapping',
                    ],
                  })
                }
                className="rounded-full border border-dashed border-[#7AC2D1] bg-[#F4FBFD] px-3 py-1 text-[11.5px] font-semibold text-[#1E98B3] hover:bg-[#E4F5F9] cursor-pointer"
              >
                + more
              </button>
            </div>
          </div>

          {/* Academic Console */}
          <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[19px] font-bold text-[#0D274D]">
                Academic Console
              </h3>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4A5C70]">
              Define the academic and grading structure once — aligned to your board and
              standard — and let assessments, reports and progress follow it
              automatically.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'Board-aligned structure',
                'Grading frameworks',
                'Standards & levels',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                >
                  {tag}
                </span>
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenChipModal({
                    title: 'Academic Console — Board & Grading Rules',
                    subtitle: '01 · Foundation',
                    items: [
                      'Term weightages & formative/summative splits',
                      'Subject-to-curriculum map inheritance',
                      'Custom report card templates per grade band',
                      'Co-scholastic & rubric grading scales',
                    ],
                  })
                }
                className="rounded-full border border-dashed border-[#7AC2D1] bg-[#F4FBFD] px-3 py-1 text-[11.5px] font-semibold text-[#1E98B3] hover:bg-[#E4F5F9] cursor-pointer"
              >
                + more
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Row */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive School setup checklist */}
          <div className="lg:col-span-7 brochure-card-white rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EDF2F7]">
              <h4 className="font-display text-[15px] font-bold text-[#0D274D]">
                School setup
              </h4>
              <span className="text-[12.5px] font-bold text-[#1E98B3]">
                {completedCount} of {setupSteps.length} complete
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {setupSteps.map((step, idx) => (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                  title="Click to toggle completion status"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {step.status === 'done' ? (
                      <span className="w-5 h-5 rounded-full bg-[#1E98B3] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    ) : step.status === 'partial' ? (
                      <span className="w-5 h-5 rounded-full border-2 border-[#1E98B3] flex items-center justify-center shrink-0 relative overflow-hidden">
                        <span className="w-2.5 h-5 bg-[#1E98B3] absolute left-0" />
                      </span>
                    ) : (
                      <span className="w-5 h-5 rounded-full border-2 border-[#CBD5E1] group-hover:border-[#1E98B3] shrink-0 transition-colors" />
                    )}
                    <span
                      className={`text-[13px] truncate ${
                        step.status === 'pending'
                          ? 'text-[#64748B]'
                          : 'text-[#0D274D] font-medium'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>

                  <div className="w-24 sm:w-28 h-2 rounded-full bg-[#E9EFF4] overflow-hidden shrink-0">
                    <div
                      style={{ width: `${step.pct}%` }}
                      className="h-full rounded-full bg-[#1E98B3] transition-all duration-300"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 1x Navy Card */}
          <div className="lg:col-span-5 brochure-card-navy rounded-2xl p-6 sm:p-7 text-white flex flex-col justify-between">
            <div>
              <div className="font-display text-[44px] font-extrabold leading-none text-[#2BB3CF]">
                1×
              </div>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#DCE8F2]">
                Set up the structure once. Classroom Hub, assessments, report cards and
                HR all read from the same source of truth.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {boards.map((board) => (
                  <button
                    key={board}
                    type="button"
                    onClick={() => setSelectedBoard(board)}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all cursor-pointer ${
                      selectedBoard === board
                        ? 'bg-[#1E98B3] text-white'
                        : 'bg-[#1D406B] text-[#DCE8F2] hover:bg-[#275285]'
                    }`}
                  >
                    {board}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 text-[11.5px] text-[#8EA7C0]">
              Board support is configured per partner school.{' '}
              <span className="text-[#2BB3CF] font-medium">
                (Previewing: {selectedBoard})
              </span>
            </div>
          </div>
        </div>

        <BrochurePageFooter sectionLabel="Foundation" pageNumber="04" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 05 — 02 CLASSROOM HUB
=========================== */
export const Page05ClassroomHub: React.FC<PageProps> = ({
  onOpenPortal,
  onOpenChipModal,
}) => {
  const [selectedNode, setSelectedNode] = useState<string>('Curriculum expert');

  const nodeNotes: Record<string, string> = {
    Teachers: 'Run timetable, mark attendance in seconds, and share Almanac notes.',
    Students: 'Access School Repo study materials, badges, and daily class updates.',
    Parents: 'Receive contextual Parent Messages and real-time observations.',
    'Curriculum expert':
      'Reviews, observes, and supervises teaching quality in real time.',
  };

  return (
    <section
      id="page-05"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex items-start gap-5">
          <div className="outline-section-num text-[52px] sm:text-[62px]">02</div>
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
              TEACHING & LEARNING
            </div>
            <h2 className="mt-1 font-display text-[32px] sm:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
              Classroom Hub
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5C70] max-w-[680px]">
              Where teachers, students and parents collaborate every day — with a
              curriculum expert reviewing, observing and supervising the work.
            </p>
          </div>
        </div>

        <hr className="my-7 border-[#DCE6EE]" />

        {/* Triangle Diagram + Feature List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Triangle Collaboration Diagram */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[320px] h-[250px]">
              <svg
                viewBox="0 0 320 250"
                className="w-full h-full pointer-events-none"
                fill="none"
              >
                <path
                  d="M 160 40 L 62 195 L 258 195 Z"
                  stroke="#5FB0C2"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <circle cx="160" cy="145" r="46" fill="#E9F5F8" />
              </svg>

              {/* Top Node: Teachers */}
              <button
                type="button"
                onClick={() => setSelectedNode('Teachers')}
                className="absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105 ${
                    selectedNode === 'Teachers' ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'
                  }`}
                >
                  <Presentation className="w-5 h-5" />
                </span>
                <span className="mt-1.5 text-[12px] font-bold text-[#0D274D]">
                  Teachers
                </span>
              </button>

              {/* Center Node: Curriculum expert */}
              <button
                type="button"
                onClick={() => setSelectedNode('Curriculum expert')}
                className="absolute top-[118px] left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
              >
                <span
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center bg-white transition-transform group-hover:scale-105 ${
                    selectedNode === 'Curriculum expert'
                      ? 'border-[#1E98B3] text-[#1E98B3]'
                      : 'border-[#5FB0C2] text-[#0D274D]'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                </span>
                <span className="mt-1 text-[11px] font-bold text-[#1E98B3] leading-tight text-center">
                  Curriculum
                  <br />
                  expert
                </span>
              </button>

              {/* Bottom Left: Students */}
              <button
                type="button"
                onClick={() => setSelectedNode('Students')}
                className="absolute bottom-1 left-7 flex flex-col items-center cursor-pointer group"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105 ${
                    selectedNode === 'Students' ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="mt-1.5 text-[12px] font-bold text-[#0D274D]">
                  Students
                </span>
              </button>

              {/* Bottom Right: Parents */}
              <button
                type="button"
                onClick={() => setSelectedNode('Parents')}
                className="absolute bottom-1 right-7 flex flex-col items-center cursor-pointer group"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105 ${
                    selectedNode === 'Parents' ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'
                  }`}
                >
                  <Users className="w-5 h-5" />
                </span>
                <span className="mt-1.5 text-[12px] font-bold text-[#0D274D]">
                  Parents
                </span>
              </button>
            </div>

            <div className="mt-2 text-center text-[11.5px] text-[#5C6F84] bg-[#F4F9FB] border border-[#DCEBF0] rounded-xl px-3.5 py-2 max-w-[300px]">
              <strong className="text-[#0D274D]">{selectedNode}:</strong>{' '}
              {nodeNotes[selectedNode]}
            </div>
          </div>

          {/* Right Description + Bullets + Pills */}
          <div className="lg:col-span-7">
            <p className="text-[14.5px] leading-[1.65] text-[#4A5C70]">
              Everything a teacher needs for the day sits behind one menu — from the
              morning’s timetable and attendance to observations shared with families.
              Curriculum leads see the same picture, so quality is supported in real
              time rather than inspected at the end of term.
            </p>

            <ul className="mt-5 space-y-2.5 text-[13.5px]">
              {[
                {
                  icon: CalendarDays,
                  title: 'Today, Classes & Timetable',
                  desc: "the teacher's day at a glance",
                },
                {
                  icon: CheckCircle2,
                  title: 'Attendance',
                  desc: 'marked in seconds, visible to all who need it',
                },
                {
                  icon: BookMarked,
                  title: 'Almanac',
                  desc: 'a digital diary of student observations',
                },
                {
                  icon: FileText,
                  title: 'School Repo',
                  desc: 'study materials and PDFs shared by teachers',
                },
                {
                  icon: MessageCircle,
                  title: 'Parent Messages',
                  desc: 'conversations kept in context',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 text-[#1E98B3] mt-1 shrink-0" />
                    <span>
                      <strong className="text-[#0D274D] font-bold">{item.title}</strong>{' '}
                      <span className="text-[#4A5C70]">— {item.desc}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Reports', 'Stickers & Badges', "Children's data", 'Academic settings'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-[#EFF6F8] border border-[#DCEBF0] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                  >
                    {chip}
                  </span>
                )
              )}
              <button
                type="button"
                onClick={() =>
                  onOpenChipModal({
                    title: 'Classroom Hub — Additional Tools',
                    subtitle: '02 · Teaching & Learning',
                    items: [
                      'Substitute teacher handover & daily notes',
                      'Class-wise homework & resource log',
                      'Co-curricular & house point badges',
                      'Live curriculum expert observation comments',
                    ],
                  })
                }
                className="rounded-full border border-dashed border-[#7AC2D1] bg-[#F4FBFD] px-3 py-1 text-[11.5px] font-semibold text-[#1E98B3] hover:bg-[#E4F5F9] cursor-pointer"
              >
                + more
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Portal Frame */}
        <div className="mt-8">
          <PortalMockup
            portalKey="classroom-hub-today"
            url="app.elevate-edu.in/classroom-hub/today"
            title="Classroom Hub — Today view"
            subtitle="Screenshot from live portal · #classroom-hub-today"
            onOpenPortal={onOpenPortal}
          />
        </div>

        <BrochurePageFooter sectionLabel="Teaching & Learning" pageNumber="05" />
      </div>
    </section>
  );
};
