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
  onBookDemo?: () => void;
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

/* ---- page 1 is drawn on a 1440 × 810 design canvas, scaled up to the 1536 × 864 hero stage ---- */
const P1_W = 1440;
const P1_H = 810;
const P1_SCALE = HERO_STAGE_W / P1_W;
const P1_NAV_H = 76;

const P1_NAV: { label: string; target: string; caret?: boolean }[] = [
  { label: 'Platform', target: 'page-03-pillars', caret: true },
  { label: 'Solutions', target: 'page-02', caret: true },
  { label: 'Why Elevate', target: 'page-03' },
  { label: 'About', target: 'page-02' },
  { label: 'Contact', target: 'page-15' },
];

/* the academic loop as a soft staircase: step i's tread starts at x = 700 + 148·i, top y = 760 − 50·i */
const P1_STEPS = [
  { label: 'Plan', target: 'page-curriculum' },
  { label: 'Teach', target: 'page-hub' },
  { label: 'Check', target: 'page-ccq' },
  { label: 'Remediate', target: 'page-remedial' },
  { label: 'Report', target: 'page-curriculum' },
];
const P1_STEP_W = 148;
const p1Tread = (i: number) => 760 - 50 * i;
const P1_STAIR_EDGE =
  'M700 760 ' +
  P1_STEPS.map((_, i) => {
    const x = 700 + P1_STEP_W * (i + 1);
    return i < P1_STEPS.length - 1 ? `L${x} ${p1Tread(i)} L${x} ${p1Tread(i + 1)}` : `L${x} ${p1Tread(i)}`;
  }).join(' ');
const P1_STAIR_FILL = `M700 810 L${P1_STAIR_EDGE.slice(1)} L1440 810 Z`;

/* the hero dashboard changes on its own to show what each person sees when they sign in */
type P1Role = {
  key: string;
  greeting: string;
  side: string[];
  kpis: { value: string; label: string; up?: string }[];
  chart: string;
  period: string;
  bars: number[];
};
const P1_ROLES: P1Role[] = [
  {
    key: 'principal',
    greeting: 'Good morning, Principal',
    side: ['Dashboard', 'Classroom Hub', 'Assessments', 'Remedial', 'Admissions', 'HR & Payroll', 'Parents'],
    kpis: [
      { value: '96%', label: 'Attendance today' },
      { value: '86%', label: 'Concept clarity', up: '▲6%' },
      { value: '92%', label: 'Fees collected' },
    ],
    chart: 'Learning growth · Grade 7',
    period: 'This term',
    bars: [38, 46, 44, 55, 61, 58, 70, 78, 88],
  },
  {
    key: 'teacher',
    greeting: 'Good morning, Ms. Priya',
    side: ['My classes', 'Lesson plans', 'Timetable', 'CCQ checks', 'Question bank', 'Remedial', 'Messages'],
    kpis: [
      { value: '4', label: 'Classes today' },
      { value: '28/30', label: 'Homework in' },
      { value: '3', label: 'Gaps to re-teach', up: 'Plan ready' },
    ],
    chart: 'Class 7B · CCQ scores',
    period: 'This week',
    bars: [52, 60, 48, 66, 58, 72, 64, 80, 86],
  },
  {
    key: 'hr',
    greeting: 'Good morning, HR',
    side: ['Staff', 'Attendance', 'Leave', 'Payroll', 'Recruitment', 'Appraisals', 'Reports'],
    kpis: [
      { value: '96', label: 'Staff on roll' },
      { value: '98%', label: 'Staff present' },
      { value: '5', label: 'Leave requests', up: '2 new' },
    ],
    chart: 'Staff attendance',
    period: 'This month',
    bars: [90, 94, 88, 96, 92, 95, 97, 93, 98],
  },
  {
    key: 'student',
    greeting: 'Hi, Aarav',
    side: ['My day', 'Lessons', 'Homework', 'Tests', 'Practice', 'Results', 'Clubs'],
    kpis: [
      { value: '3', label: 'Homework due' },
      { value: '82%', label: 'Last test', up: '▲12%' },
      { value: '12', label: 'Day streak' },
    ],
    chart: 'My progress · Fractions',
    period: 'This term',
    bars: [30, 36, 40, 44, 52, 58, 66, 74, 82],
  },
  {
    key: 'parent',
    greeting: 'Welcome, Mrs. Sharma',
    side: ['Overview', 'Attendance', 'Homework', 'Results', 'Fees', 'Transport', 'Messages'],
    kpis: [
      { value: '98%', label: "Aarav's attendance" },
      { value: '82%', label: 'Maths result', up: '▲12%' },
      { value: '₹0', label: 'Fees due' },
    ],
    chart: "Aarav's progress",
    period: 'This term',
    bars: [44, 48, 46, 54, 60, 62, 68, 76, 82],
  },
];
const P1_ROLE_MS = 4000; // time each role stays on screen
const P1_ROLE_START_MS = 2500; // first switch, after the page has built in

const p1Rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE_OUT },
});
const p1Zoom = (delay: number, from = 0.9) => ({
  initial: { opacity: 0, scale: from },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, delay, ease: EASE_OUT },
});

/* counts a number up to its final value (e.g. "40K+" runs 1 → 40, then keeps the "K+") */
const CountUp: React.FC<{ value: string; from?: number; delay?: number; duration?: number }> = ({
  value,
  from = 0,
  delay = 0,
  duration = 1.2,
}) => {
  const reduceMotion = useReducedMotion();
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? parseInt(match[2], 10) : 0;
  const counts = !!match && !reduceMotion;
  const [n, setN] = useState(counts ? Math.min(from, target) : target);
  useEffect(() => {
    if (!counts) {
      setN(target);
      return;
    }
    const start = Math.min(from, target);
    setN(start);
    let raf = 0;
    let t0 = 0;
    const timer = window.setTimeout(() => {
      const step = (ts: number) => {
        if (!t0) t0 = ts;
        const p = Math.min(1, (ts - t0) / (duration * 1000));
        setN(Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, delay * 1000);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [counts, target, from, delay, duration]);
  if (!match) return <>{value}</>;
  return (
    <span className="tabular-nums">
      {match[1]}
      {n}
      {match[3]}
    </span>
  );
};

const P1Dashboard: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [roleIx, setRoleIx] = useState(0);
  useEffect(() => {
    if (reduceMotion) return;
    let interval = 0;
    const first = window.setTimeout(() => {
      setRoleIx((i) => (i + 1) % P1_ROLES.length);
      interval = window.setInterval(() => setRoleIx((i) => (i + 1) % P1_ROLES.length), P1_ROLE_MS);
    }, P1_ROLE_START_MS + P1_ROLE_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, [reduceMotion]);
  const role = P1_ROLES[roleIx];

  return (
    <div className="w-[560px] h-[342px] rounded-[20px] bg-white border border-[#E1EAF0] shadow-[0_40px_80px_rgba(13,39,77,0.16),0_8px_20px_rgba(13,39,77,0.06)] overflow-hidden flex text-left">
      <div className="w-[140px] shrink-0 bg-[#0D274D] px-3.5 py-[18px] text-[11.5px] font-semibold text-[#9FB3C8]">
        <div className="mb-[18px] font-display text-[14px] font-extrabold text-white">Elevate 360</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={role.key}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            {role.side.map((item, i) => (
              <div
                key={item}
                className={`mb-[3px] whitespace-nowrap rounded-lg px-[9px] py-[7px] ${i === 0 ? 'bg-[rgba(95,224,245,0.14)] text-[#5FE0F5]' : ''}`}
              >
                {item}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={role.key}
          className="flex-1 px-5 py-[18px] text-[#0D274D]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-[16px] font-extrabold">{role.greeting}</h3>
            <span className="rounded-full bg-[#E1F5EC] px-[9px] py-[3px] text-[10.5px] font-bold text-[#2F8A5B]">● Live</span>
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-2.5">
            {role.kpis.map((k) => (
              <div key={k.label} className="rounded-xl border border-[#E8EEF2] px-3 py-2.5">
                <b className="block font-display text-[22px] font-extrabold tracking-[-0.02em]">
                  {k.value}
                </b>
                <span className="block whitespace-nowrap text-[10.5px] font-semibold text-[#8A97A6]">
                  {k.label}
                  {k.up && <span className="ml-1 block text-[10px] font-bold text-[#1E98B3]">{k.up}</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-[#E8EEF2] px-3.5 pt-3 pb-2">
            <div className="flex justify-between text-[11px] font-bold text-[#33475E]">
              {role.chart} <span className="font-semibold text-[#8A97A6]">{role.period}</span>
            </div>
            <div className="mt-2.5 flex h-24 items-end gap-[9px]">
              {role.bars.map((h, i) => (
                <motion.i
                  key={i}
                  className="flex-1 origin-bottom rounded-t-[5px] rounded-b-[2px]"
                  style={{
                    height: `${h}%`,
                    background: i >= role.bars.length - 2 ? 'linear-gradient(180deg, #1E98B3, #1E6FC0)' : '#D3ECF3',
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: (roleIx === 0 ? 0.6 : 0.1) + i * 0.04, ease: EASE_OUT }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const P1Chip: React.FC<{ icon: React.ReactNode; iconBg: string; title: string; note: string }> = ({
  icon,
  iconBg,
  title,
  note,
}) => (
  <div className="flex items-center gap-2.5 whitespace-nowrap rounded-[14px] bg-white border border-[#E1EAF0] py-2.5 pl-2.5 pr-3.5 shadow-[0_18px_36px_rgba(13,39,77,0.14)] text-[13px] font-bold text-[#0D274D]">
    <span className="flex h-8 w-8 items-center justify-center rounded-[10px] text-[15px] text-white" style={{ background: iconBg }}>
      {icon}
    </span>
    <span>
      {title}
      <small className="block text-[10.5px] font-semibold text-[#8A97A6]">{note}</small>
    </span>
  </div>
);

export const Page01Hero: React.FC<PageProps> = ({ onNavigatePage, onBookDemo }) => {
  const stageFit = useHeroStageFit();
  const bookDemo = () => (onBookDemo ? onBookDemo() : onNavigatePage('page-15'));

  const left = (
    <>
      <motion.span
        {...p1Rise(0.1)}
        className="inline-flex items-center gap-2 rounded-full bg-white border border-[#CFE6EE] py-1.5 pl-2 pr-3.5 text-[13px] font-semibold text-[#33475E]"
      >
        <b className="rounded-full bg-[#E4F4F8] px-[9px] py-[3px] text-[11.5px] font-bold tracking-[0.04em] text-[#1E98B3]">NEW</b>
        School ERP + LMS, in one platform
      </motion.span>
      <motion.h1
        {...p1Rise(0.2)}
        className="mt-[22px] font-display text-[44px] sm:text-[68px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0D274D]"
      >
        Where every
        <br />
        classroom <span className="text-[#1E98B3]">rises.</span>
      </motion.h1>
      <motion.p {...p1Rise(0.3)} className="mt-5 max-w-[520px] text-[18.5px] leading-[1.55] text-[#4A5C70]">
        Run the whole school and lift every learner, from admissions to report cards, on one connected platform.
      </motion.p>
      <motion.div {...p1Rise(0.4)} className="mt-[30px] flex flex-wrap gap-3">
        <button
          type="button"
          onClick={bookDemo}
          className="inline-flex h-[52px] items-center gap-2 rounded-xl bg-[#0D274D] px-6 text-[15.5px] font-bold text-white shadow-[0_10px_22px_rgba(13,39,77,0.22)] hover:bg-[#123566] cursor-pointer"
        >
          Book a free demo <span aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigatePage('page-03-pillars')}
          className="inline-flex h-[52px] items-center rounded-xl bg-white border border-[#D5E2EB] px-6 text-[15.5px] font-bold text-[#0D274D] hover:border-[#1E98B3] cursor-pointer"
        >
          See the platform
        </button>
      </motion.div>
      <motion.div {...p1Rise(0.5)} className="mt-[34px] flex max-w-[560px] border-t border-[#DCE7EE] pt-[22px]">
        {[
          { big: '20 yrs', small: 'of school leadership' },
          { big: '40K+', small: 'students in our schools' },
          { big: 'Live in days', small: 'guided onboarding' },
        ].map((p, i) => (
          <div key={p.big} className={`flex-1 ${i > 0 ? 'border-l border-[#DCE7EE] pl-[22px]' : ''}`}>
            <strong className="block font-display text-[26px] font-extrabold tracking-[-0.02em] text-[#0D274D]"><CountUp value={p.big} from={1} delay={0.9} duration={1.6} /></strong>
            <span className="text-[12.5px] font-medium text-[#5C6F84]">{p.small}</span>
          </div>
        ))}
      </motion.div>
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="page-01"
        className="relative overflow-hidden"
        style={{
          background:
            'radial-gradient(1100px 620px at 82% 38%, #DDF1F7 0%, rgba(221,241,247,0) 60%), linear-gradient(180deg, #FBFDFE 0%, #F2F7FA 100%)',
          height: stageFit ? stageFit.height : undefined,
        }}
      >
        {stageFit ? (
          <>
            {/* the top bar's strip runs the full window width */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 bg-white/70 border-b border-[rgba(13,39,77,0.06)]"
              style={{ height: stageFit.y + P1_NAV_H * P1_SCALE * stageFit.scale }}
            />
            <div
              className="absolute top-0 left-0 origin-top-left"
              style={{
                width: P1_W,
                height: P1_H,
                transform: `translate(${stageFit.x}px, ${stageFit.y}px) scale(${stageFit.scale * P1_SCALE})`,
              }}
            >
              {/* faint grid, like a product canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(13,39,77,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(13,39,77,0.035) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                  maskImage: 'radial-gradient(800px 500px at 75% 40%, #000 0%, transparent 75%)',
                  WebkitMaskImage: 'radial-gradient(800px 500px at 75% 40%, #000 0%, transparent 75%)',
                }}
              />

              {/* the staircase, fading into the background on the left and at the bottom */}
              <motion.svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                width={P1_W}
                height={P1_H}
                viewBox={`0 0 ${P1_W} ${P1_H}`}
                style={{
                  maskImage: 'linear-gradient(90deg, transparent 46%, #000 60%)',
                  WebkitMaskImage: 'linear-gradient(90deg, transparent 46%, #000 60%)',
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: EASE_OUT }}
              >
                <defs>
                  <linearGradient id="p1-stair" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" stopColor="#1E98B3" stopOpacity="0.16" />
                    <stop offset="1" stopColor="#1E6FC0" stopOpacity="0.30" />
                  </linearGradient>
                  <linearGradient id="p1-edge" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#5FE0F5" stopOpacity="0.5" />
                    <stop offset="1" stopColor="#5FE0F5" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="p1-shadow" x="-10%" y="-20%" width="130%" height="140%">
                    <feDropShadow dx="0" dy="-8" stdDeviation="16" floodColor="#0D274D" floodOpacity="0.12" />
                  </filter>
                </defs>
                <path filter="url(#p1-shadow)" fill="url(#p1-stair)" d={P1_STAIR_FILL} />
                <path fill="none" stroke="url(#p1-edge)" strokeWidth={2.5} d={P1_STAIR_EDGE} />
              </motion.svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[170px]"
                style={{
                  background: 'linear-gradient(180deg, rgba(242,247,250,0) 0%, rgba(242,247,250,0.85) 70%, #F2F7FA 100%)',
                }}
              />
              {P1_STEPS.map((s, i) => (
                <div
                  key={s.label}
                  className="absolute -translate-x-1/2 -translate-y-[150%]"
                  style={{ left: 700 + P1_STEP_W * i + P1_STEP_W / 2, top: p1Tread(i) }}
                >
                  <motion.button
                    type="button"
                    onClick={() => onNavigatePage(s.target)}
                    {...p1Zoom(1.0 + i * 0.1, 0.85)}
                    className="rounded-full bg-white/55 border border-[rgba(30,152,179,0.22)] px-[11px] py-1 text-[11.5px] font-semibold tracking-[0.02em] text-[#2A6F86] backdrop-blur-[4px] shadow-[0_4px_10px_rgba(13,39,77,0.05)] hover:bg-white hover:text-[#0D274D] cursor-pointer"
                  >
                    {s.label}
                  </motion.button>
                </div>
              ))}

              {/* top bar */}
              <motion.nav
                aria-label="Hero"
                className="absolute inset-x-0 top-0 flex items-center px-24"
                style={{ height: P1_NAV_H }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <button type="button" onClick={() => onNavigatePage('page-01')} className="cursor-pointer" aria-label="Elevate 360">
                  <ElevateLogo className="h-10" />
                </button>
                <div className="ml-16 flex gap-[34px] text-[14.5px] font-semibold text-[#3A4D63]">
                  {P1_NAV.map((l) => (
                    <button
                      key={l.label}
                      type="button"
                      onClick={() => onNavigatePage(l.target)}
                      className="inline-flex items-center gap-1 hover:text-[#1E98B3] cursor-pointer"
                    >
                      {l.label}
                      {l.caret && <span className="text-[10px] text-[#8A97A6]">▾</span>}
                    </button>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-[22px] text-[14.5px] font-semibold">
                  <button type="button" onClick={() => onNavigatePage('page-15')} className="text-[#3A4D63] hover:text-[#1E98B3] cursor-pointer">
                    Sign in
                  </button>
                  <button
                    type="button"
                    onClick={bookDemo}
                    className="inline-flex h-[42px] items-center rounded-xl bg-[#0D274D] px-[18px] text-[14px] font-bold text-white shadow-[0_10px_22px_rgba(13,39,77,0.22)] hover:bg-[#123566] cursor-pointer"
                  >
                    Book a demo
                  </button>
                </div>
              </motion.nav>

              {/* left: the message */}
              <div className="absolute left-24 top-[142px] w-[600px]">{left}</div>

              {/* right: the principal's dashboard with two result chips */}
              <div className="absolute left-[760px] top-[168px] w-[600px] h-[560px]">
                <motion.div className="absolute left-10 top-0" {...p1Zoom(0.35, 0.92)}>
                  <P1Dashboard />
                </motion.div>
                <motion.div className="absolute left-0 top-[292px]" {...p1Zoom(0.85, 0.8)}>
                  <P1Chip icon="₹" iconBg="#0D274D" title="Payroll done" note="96 staff · one click" />
                </motion.div>
                <motion.div className="absolute left-[420px] top-[296px]" {...p1Zoom(1.0, 0.8)}>
                  <P1Chip icon={<Check className="w-4 h-4" strokeWidth={3} />} iconBg="#1E98B3" title="Gap closed" note="Fractions · 40% → 82%" />
                </motion.div>
              </div>

              <motion.div
                className="absolute left-24 bottom-[34px] text-[12.5px] font-semibold tracking-[0.02em] text-[#6B7D90]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                CBSE · ICSE · Cambridge · IB · State boards · Web + mobile app
              </motion.div>
            </div>
          </>
        ) : (
          <div className="relative px-6 sm:px-10 pt-8 pb-14 max-w-[1000px] mx-auto">
            <ElevateLogo className="h-10" />
            <div className="mt-10">{left}</div>
            <div className="mt-10 max-w-full overflow-hidden">
              <P1Dashboard />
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
