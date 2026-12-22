import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookText,
  Brain,
  ClipboardList,
  Database,
  FileUp,
  ListChecks,
  PencilRuler,
  Printer,
  BarChart2,
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarClock,
  CalendarDays,
  FolderOpen,
  MessagesSquare,
  NotebookPen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Eye,
  FileText,
  GitFork,
  GraduationCap,
  IdCard,
  Layers,
  Presentation,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Bar, Kpi, QuestionGenMock, Win } from './PlatformFlipbook';
import teacherPhoto from '../assets/stakeholders/teachers.jpg';

/* =====================================================================
   SECTION TOUR (Academics content lives here; Administration in AdministrationTour.tsx)
   Opens when the Academics card is clicked. It walks through every module
   on the card in the same order, one feature at a time, each with the
   screen it lives on. Wording comes from the brochure pages 05–11.
===================================================================== */

const STAGE_W = 1280;

/* Height of one brochure page: the window height, or a 16:9 band on a portrait screen. */
export const pageViewH = () => {
  const w = document.documentElement.clientWidth;
  const h = window.innerHeight;
  return h > w ? Math.round((w * 9) / 16) : h;
};

/* On a portrait phone several pages fit on screen at once, so a page builds only
   when it reaches the middle of the screen. Elsewhere it builds as before. */
export const isPortraitScreen = () => window.innerHeight > document.documentElement.clientWidth;
export const REVEAL_IO: IntersectionObserverInit = { rootMargin: '-35% 0px -35% 0px' };

export const PageReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(() => !isPortraitScreen());
  useEffect(() => {
    const el = ref.current;
    if (on || !el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setOn(true);
        io.disconnect();
      }
    }, REVEAL_IO);
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  return (
    <div ref={ref} className="absolute inset-0">
      {on && children}
    </div>
  );
};
const STAGE_H = 720;

/* ---------- small building blocks ---------- */

export const Chip: React.FC<{ children: React.ReactNode; tone?: 'teal' | 'green' | 'amber' | 'red' | 'grey' | 'navy' }> = ({
  children,
  tone = 'teal',
}) => {
  const cls = {
    teal: 'bg-[#E4F4F8] text-[#1E98B3]',
    green: 'bg-[#E3F6EC] text-[#2F8A5B]',
    amber: 'bg-[#FDF1DC] text-[#B7791F]',
    red: 'bg-[#FDE8E8] text-[#C24848]',
    grey: 'bg-[#EEF2F5] text-[#6B7C8F]',
    navy: 'bg-[#0D274D] text-white',
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-[1px] text-[10px] font-bold whitespace-nowrap ${cls}`}>
      {children}
    </span>
  );
};

export const Avatar: React.FC<{ name: string; tone?: string }> = ({ name, tone = 'bg-[#FDEBD9] text-[#C46A1E]' }) => (
  <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold ${tone}`}>
    {name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)}
  </span>
);

export const Row: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`flex items-center gap-2.5 py-[7px] border-b border-[#EEF3F6] last:border-0 ${className}`}>{children}</div>
);

/* ---------- screens: AI Question Bank ---------- */

const QbGenerateScreen = () => (
  <div className="space-y-3">
    <div className="flex items-center gap-1.5">
      {(
        [
          ['Subject', BookMarked],
          ['Chapter', Layers],
          ['Topic', Target],
          ['Subtopic', Sparkles],
          ['Your PDFs', FileText],
        ] as const
      ).map(([l, Icon], i) => (
        <span
          key={l}
          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10.5px] font-semibold ${
            i === 2 ? 'border-[#1E98B3] bg-white text-[#0D274D] shadow-sm' : 'border-[#DCE7EE] bg-white text-[#4A5C70]'
          }`}
        >
          <Icon className="w-3.5 h-3.5" /> {l}
        </span>
      ))}
      <ArrowRight className="w-4 h-4 text-[#1E98B3]" />
      <span className="inline-flex items-center gap-1 rounded-lg bg-[#0D274D] px-2.5 py-1 text-[10.5px] font-bold text-white">
        <Sparkles className="w-3.5 h-3.5 text-[#5FE0F5]" /> Elevate AI
      </span>
    </div>
    <QuestionGenMock />
    <div className="text-[10.5px] italic text-[#5C6F84]">Saved to Question Bank · ready for CCQ or exam paper</div>
  </div>
);

const QbPaperScreen = () => (
  <div className="grid grid-cols-[1fr_190px] gap-3">
    <Win title="Question Paper Generator · Science · Grade 8" right="Half-yearly">
      {[
        ['Section A', 'MCQ', '10 × 1', 10],
        ['Section B', 'Short answer', '5 × 3', 15],
        ['Section C', 'Case-based', '3 × 5', 15],
      ].map(([s, t, q, m]) => (
        <Row key={s as string}>
          <span className="w-[70px] font-bold">{s}</span>
          <span className="flex-1"><Chip tone="teal">{t}</Chip></span>
          <span className="w-12 text-[10.5px] text-[#5C6F84]">{q}</span>
          <span className="w-14 text-right font-bold">{m} marks</span>
        </Row>
      ))}
      <div className="mt-2 flex justify-between rounded-lg bg-[#F4FAFC] px-3 py-2 font-bold">
        <span>Total</span>
        <span>40 marks · 90 minutes</span>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-[#0D274D] px-3 py-1 text-[10.5px] font-bold text-white">Generate paper</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#DCE7EE] px-3 py-1 text-[10.5px] font-bold">
          <Download className="w-3 h-3" /> PDF
        </span>
      </div>
    </Win>
    <Win title="Blueprint">
      {[
        ['Easy', 40, 'from-[#3E9E6B] to-[#2F8A5B]'],
        ['Medium', 40, 'from-[#1E98B3] to-[#1E6FC0]'],
        ['Hard', 20, 'from-[#E0A12E] to-[#D9862A]'],
      ].map(([l, p, c]) => (
        <div key={l as string} className="mb-2">
          <div className="flex justify-between text-[10.5px] font-semibold">
            <span>{l}</span>
            <span>{p}%</span>
          </div>
          <div className="mt-1"><Bar pct={p as number} color={c as string} /></div>
        </div>
      ))}
      <div className="mt-2 text-[10px] text-[#8A97A6]">Chapters 1 – 7 covered</div>
    </Win>
  </div>
);

const QbExamsScreen = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-5 gap-1.5">
      {(
        [
          ['Exam paper setup', FileText],
          ['Marks entry', CheckCircle2],
          ['Report cards', IdCard],
          ['Progress path', TrendingUp],
          ['Reports', BarChart3],
        ] as const
      ).map(([l, Icon], i) => (
        <div key={l} className={`rounded-lg border p-2 text-center ${i === 2 ? 'border-[#1E98B3] bg-[#E8F6FA]' : 'border-[#DCE7EE] bg-white'}`}>
          <Icon className="w-4 h-4 mx-auto text-[#0D274D]" />
          <div className="mt-1 text-[10px] font-bold leading-tight">{l}</div>
        </div>
      ))}
    </div>
    <Win title="Report card · Term 1 · Sana Khan · 8A" right="Ready to print">
      <div className="grid grid-cols-[1fr_60px_60px_50px] gap-y-1.5 text-[10.5px]">
        {['Subject', 'Marks', 'Grade', 'Trend'].map((h) => (
          <span key={h} className="text-[9.5px] font-bold text-[#8A97A6]">{h}</span>
        ))}
        {(
          [
            ['Mathematics', '86 / 100', 'A2', true],
            ['Science', '91 / 100', 'A1', true],
            ['English', '78 / 100', 'B1', false],
            ['Social Studies', '84 / 100', 'A2', true],
          ] as const
        ).map(([s, m, g, up]) => (
          <React.Fragment key={s}>
            <span className="font-semibold">{s}</span>
            <span>{m}</span>
            <span className="font-bold text-[#1E98B3]">{g}</span>
            <span className={up ? 'text-[#2F8A5B]' : 'text-[#C98A1E]'}>{up ? '▲' : '▼'}</span>
          </React.Fragment>
        ))}
      </div>
    </Win>
  </div>
);

/* ---------- screens: Remedial Workflow ---------- */

const RemIdentifyScreen = () => (
  <Win title="Remedial · suggested learners & topics" right="From CCQ · Week 9">
    {(
      [
        ['Vivaan Joshi', 'Tenses', 41],
        ['Kabir Mehta', 'Tenses', 46],
        ['Zoya Ali', 'Tenses', 58],
        ['Riya Das', 'Photosynthesis', 55],
        ['Arjun Sen', 'Fractions', 49],
      ] as const
    ).map(([n, t, s], i) => (
      <Row key={n}>
        <span className={`w-4 h-4 rounded border flex items-center justify-center ${i < 3 ? 'bg-[#1E98B3] border-[#1E98B3]' : 'border-[#BFD3DE]'}`}>
          {i < 3 && <Check className="w-3 h-3 text-white" />}
        </span>
        <Avatar name={n} />
        <span className="flex-1 font-semibold">{n}</span>
        <Chip tone="grey">{t}</Chip>
        <span className="w-10 text-right font-bold text-[#C24848]">{s}%</span>
      </Row>
    ))}
    <div className="mt-3 flex items-center gap-2">
      <span className="rounded-full bg-[#0D274D] px-3 py-1 text-[10.5px] font-bold text-white">Create remedial group (3)</span>
      <span className="text-[10px] text-[#8A97A6]">Topic: Tenses · Grade 6A</span>
    </div>
  </Win>
);

const RemConductScreen = () => (
  <Win title="Remedial sessions · Grade 6" right="This week">
    {(
      [
        ['Tenses', '6A · 3 learners', 'Mon 14:00', 'done'],
        ['Fractions', '6B · 4 learners', 'Tue 14:00', 'done'],
        ['Photosynthesis', '6A · 2 learners', 'Wed 14:00', 'today'],
        ['Map reading', '6C · 3 learners', 'Fri 14:00', 'planned'],
      ] as const
    ).map(([t, who, when, s]) => (
      <Row key={t}>
        <CalendarDays className="w-4 h-4 text-[#1E98B3]" />
        <span className="flex-1">
          <span className="block font-bold">{t}</span>
          <span className="block text-[10px] text-[#8A97A6]">{who} · Ms. Rao</span>
        </span>
        <span className="text-[10.5px] text-[#5C6F84]">{when}</span>
        {s === 'done' ? (
          <Chip tone="green"><Check className="w-3 h-3" /> Conducted</Chip>
        ) : s === 'today' ? (
          <span className="rounded-full bg-[#1E98B3] px-2.5 py-[2px] text-[10px] font-bold text-white">Mark as conducted</span>
        ) : (
          <Chip tone="grey">Planned</Chip>
        )}
      </Row>
    ))}
  </Win>
);

const RemRetestScreen = () => (
  <Win title="Retest · Tenses · Grade 6A" right="Same concept, focused">
    {(
      [
        ['Vivaan Joshi', 41, 72],
        ['Kabir Mehta', 46, 78],
        ['Zoya Ali', 58, 84],
      ] as const
    ).map(([n, a, b]) => (
      <div key={n} className="py-2.5 border-b border-[#EEF3F6] last:border-0">
        <div className="flex items-center gap-2">
          <Avatar name={n} />
          <span className="flex-1 font-semibold">{n}</span>
          <span className="text-[10.5px] text-[#C24848] font-bold">{a}%</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#8A97A6]" />
          <span className="text-[10.5px] text-[#2F8A5B] font-bold">{b}%</span>
          <Chip tone="green">+{b - a}</Chip>
        </div>
        <div className="mt-1.5 relative h-1.5 rounded-full bg-[#E3EEF4]">
          <span className="absolute inset-y-0 left-0 rounded-full bg-[#F1B7AE]" style={{ width: `${a}%` }} />
          <span className="absolute inset-y-0 rounded-full bg-[#3E9E6B]" style={{ left: `${a}%`, width: `${b - a}%` }} />
        </div>
      </div>
    ))}
  </Win>
);

const RemReportScreen = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-3 gap-2">
      <Kpi label="Cycles closed" value="14" />
      <Kpi label="Learners supported" value="46" />
      <Kpi label="Average gain" value="+27%" tone="text-[#2F8A5B]" />
    </div>
    <Win title="Remedial Reports · before & after" right="Term 2">
      <div className="flex items-end gap-5 h-[150px] px-2">
        {(
          [
            ['Tenses', 48, 78],
            ['Fractions', 52, 80],
            ['Photosyn.', 55, 76],
            ['Maps', 50, 74],
          ] as const
        ).map(([t, a, b]) => (
          <div key={t} className="flex-1 flex flex-col items-center h-full">
            <div className="flex-1 w-full flex items-end justify-center gap-1.5">
              <span className="w-5 rounded-t bg-[#F1B7AE]" style={{ height: `${a}%` }} />
              <span className="w-5 rounded-t bg-gradient-to-t from-[#2F8A5B] to-[#3E9E6B]" style={{ height: `${b}%` }} />
            </div>
            <span className="mt-1 text-[10px] font-semibold text-[#5C6F84]">{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3 text-[10px] font-semibold text-[#5C6F84]">
        <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#F1B7AE]" /> Before</span>
        <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#3E9E6B]" /> After retest</span>
      </div>
    </Win>
  </div>
);

/* =====================================================================
   CONTENT — modules in the same order as the Academics card
===================================================================== */

export type TourGroup = { code: string; label: string };
export type Feat = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  /** Features without a screen are shown on the overview only, with no page of their own. */
  url?: string;
  screen?: React.FC;
  /** Short line shown in quotes on the circular overview. */
  quote?: string;
};
export type Mod = {
  key: string;
  /** Overview-only layouts (no separate feature pages):
   *  'orbit' — a smartboard beside a circle of features;
   *  'showcase' — an illustration beside one screen that loops through the features. */
  layout?: 'orbit' | 'showcase' | 'qbank' | 'remedial' | 'pd' | 'curriculum';
  /** A module's own one-screen overview, supplied by its tour (no feature pages). */
  render?: React.FC<{ m: number; tour: TourConfig }>;
  /** Seconds the overview takes to build; as the tour's last page, the pause before returning starts after it. */
  buildS?: number;
  group: TourGroup;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  badge?: string;
  headline?: React.ReactNode;
  lead: string;
  extra?: React.ReactNode;
  feats: Feat[];
};

const TEACH = { code: '02', label: 'Teaching & learning' };
const ASSESS = { code: '03', label: 'Assessment & quality' };




const MODULES: Mod[] = [
  {
    key: 'hub',
    group: TEACH,
    icon: GitFork,
    title: 'Classroom Hub',
    layout: 'orbit',
    lead: 'Where teachers, students and parents collaborate every day — with a curriculum expert reviewing, observing and supervising the work.',
    feats: [
      {
        icon: CalendarClock,
        title: 'Today, Classes & Timetable',
        desc: "The teacher's day at a glance.",
        quote: 'Your whole day, in one calm glance.',
      },
      {
        icon: UserCheck,
        title: 'Attendance',
        desc: 'Marked in seconds, visible to all who need it.',
        quote: 'Roll call done before the bell fades.',
      },
      {
        icon: NotebookPen,
        title: 'Almanac',
        desc: 'A digital diary of student observations.',
        quote: 'Every little observation, remembered.',
      },
      {
        icon: FolderOpen,
        title: 'School Repo',
        desc: 'Study materials and PDFs shared by teachers.',
        quote: 'Notes and PDFs, always a tap away.',
      },
      {
        icon: MessagesSquare,
        title: 'Parent Messages',
        desc: 'Conversations kept in context.',
        quote: 'Conversations that never lose the thread.',
      },
      {
        icon: Award,
        title: 'Reports, Badges & more',
        desc: "Reports, Stickers & Badges, Children's data and Academic settings — all behind the same menu.",
        quote: 'Progress recorded, effort celebrated.',
      },
    ],
  },
  {
    key: 'curriculum',
    group: TEACH,
    icon: BarChart3,
    title: 'Curriculum Performance',
    badge: 'Signature module',
    headline: (
      <>
        Every syllabus, on track. <span className="text-[#1E98B3]">Every week.</span>
      </>
    ),
    lead: 'Spot a lagging class in week one, not in exam week.',
    layout: 'curriculum',
    feats: [
      { icon: BarChart2, title: 'Curriculum Tracker', desc: 'Coverage by grade, subject and teacher against the plan.' },
      { icon: ClipboardCheck, title: 'Plan of the Week', desc: 'Weekly plans created by teachers, mapped to the annual plan.' },
    ],
  },
  {
    key: 'qb',
    group: ASSESS,
    icon: Sparkles,
    title: 'Question Paper Generator',
    badge: 'AI-powered',
    layout: 'qbank',
    headline: (
      <>
        From syllabus to question paper <span className="text-[#1E98B3]">in minutes.</span>
      </>
    ),
    lead: 'Teachers pick the syllabus, Elevate AI writes the questions, and every question is kept in one bank — ready for CCQs, exams and more.',
    feats: [
      {
        icon: Sparkles,
        title: 'Generate from your syllabus',
        desc: 'Pick a subject, chapter, topic, subtopic or your own PDFs — Elevate AI writes MCQ, short-answer and case-based questions.',
        url: 'assessment/question-bank',
        screen: QbGenerateScreen,
      },
      { icon: FileText, title: 'Question Paper Generator', desc: 'Turn saved questions into a balanced, ready-to-print question paper.', url: 'assessment/question-paper', screen: QbPaperScreen },
      {
        icon: Database,
        title: 'One question bank, many uses',
        desc: 'Every question is saved once and reused across CCQs, unit tests, term exams, remedial practice and homework.',
        url: 'assessment/exams',
        screen: QbExamsScreen,
      },
    ],
  },
  {
    key: 'ccq',
    group: ASSESS,
    icon: CheckCircle2,
    title: 'Assessment Centre · CCQ',
    badge: 'Most-loved module',
    layout: 'showcase',
    headline: 'CCQ — Concept Clarity Checks',
    lead: 'A short, focused check every week, in every subject — so gaps are found while they are small, not at the end of term.',
    feats: [
      {
        icon: CheckCircle2,
        title: 'Take the check',
        desc: 'A short quiz every week, on any device.',
      },
      {
        icon: Target,
        title: 'Concept clarity',
        desc: 'See which concept landed and who needs help.',
      },
      {
        icon: BarChart3,
        title: 'CCQ reports & feedback',
        desc: 'By student, class and topic.',
      },
    ],
  },
  {
    key: 'remedial',
    group: ASSESS,
    icon: RefreshCw,
    title: 'Remedial Workflow',
    badge: 'Signature module',
    layout: 'remedial',
    buildS: 5.5,
    headline: (
      <>
        Find the gap. Close the gap. <span className="text-[#1E98B3]">Prove</span> it closed.
      </>
    ),
    lead: 'Most schools know which students are struggling. Elevate makes sure something happens next — and records that it did.',
    feats: [
      { icon: Search, title: 'Identify', desc: 'CCQ and exam results suggest who needs remedial — and on which topic.', url: 'remedial/workflow', screen: RemIdentifyScreen },
      { icon: UserCheck, title: 'Conduct', desc: 'Teachers run the remedial session and mark it as conducted.', url: 'remedial/sessions', screen: RemConductScreen },
      { icon: RefreshCw, title: 'Retest', desc: 'Remedial students take a focused retest on the same concept.', url: 'remedial/retest', screen: RemRetestScreen },
      { icon: BarChart3, title: 'Report', desc: 'Remedial reports close the loop for teachers and leaders.', url: 'remedial/reports', screen: RemReportScreen },
    ],
  },
  {
    key: 'pd',
    group: ASSESS,
    icon: Eye,
    title: 'Professional Development',
    layout: 'pd',
    headline: (
      <>
        Track every teacher’s work and growth — because <span className="text-[#1E98B3]">teachers shape the path</span> for every child.
      </>
    ),
    lead: 'See how every teacher is doing, coach where it helps, and watch them grow — so the whole school grows with them.',
    feats: [
      { icon: Eye, title: 'Classroom Observation', desc: 'Every lesson observed against a clear rubric, with strengths and next steps noted.' },
      { icon: Eye, title: 'SPA Observation', desc: 'The same structured observation for sports, performing arts and activity sessions.' },
      { icon: CheckCircle2, title: 'Role Fitment', desc: 'Matches each teacher’s strengths to what the role needs — the right teacher in the right place.' },
      { icon: Target, title: 'Goal Tracker', desc: 'Goals agreed after every observation, followed up until they are met.' },
      { icon: BarChart3, title: 'Observation Reports', desc: 'Every observation across teachers and departments, in one clear view for leaders.' },
      { icon: TrendingUp, title: 'Performance Reports', desc: 'Teaching quality and student results side by side, showing each teacher’s growth term by term.' },    ],
  },
];

/* Everything a section tour needs: its card identity, groups, modules and closing line. */
export type TourConfig = {
  title: string;
  tagline: string;
  icon: LucideIcon;
  groups: TourGroup[];
  modules: Mod[];
  welcomeSub: string;
  endLine: string;
};

export const ACADEMICS_TOUR: TourConfig = {
  title: 'Academics',
  tagline: 'The heart of Elevate',
  icon: GraduationCap,
  groups: [TEACH, ASSESS],
  modules: MODULES,
  welcomeSub: 'Six modules, one by one — each feature with the screen it lives on.',
  endLine: 'Every class on track. Every gap closed.',
};

type Slide = { kind: 'module'; m: number } | { kind: 'feature'; m: number; f: number } | { kind: 'end' };
type IdxFn = (m: number, f?: number) => number;

const buildSlides = (mods: Mod[]): Slide[] => [
  ...mods.flatMap((mod, m) => [
    { kind: 'module', m } as Slide,
    ...mod.feats.flatMap((ft, f) => (ft.screen && !mod.layout && !mod.render ? [{ kind: 'feature', m, f } as Slide] : [])),
  ]),
];

/* =====================================================================
   SLIDE LAYOUTS
===================================================================== */

export const GroupTag: React.FC<{ g: Mod['group'] }> = ({ g }) => (
  <span className="inline-flex items-center gap-2">
    <span className="rounded-md bg-[#1E98B3] px-1.5 py-[1px] text-[11px] font-bold text-white">{g.code}</span>
    <span className="text-[11.5px] font-bold tracking-[0.16em] uppercase text-[#5C6F84]">{g.label}</span>
  </span>
);

/* The software window every feature is shown in: the module's menu on the left. */
const AppWindow: React.FC<{ mod: Mod; active: number; onPick: (f: number) => void; children: React.ReactNode }> = ({
  mod,
  active,
  onPick,
  children,
}) => {
  const MIcon = mod.icon;
  return (
    <div className="w-[760px] h-[480px] rounded-2xl bg-white border border-[#D5E3EC] shadow-[0_30px_70px_rgba(13,39,77,0.2)] overflow-hidden flex flex-col">
      <div className="flex flex-1 min-h-0">
        <aside className="w-[184px] shrink-0 bg-[#0D274D] text-white px-2.5 py-3">
          <div className="flex items-center gap-2 px-1.5 pb-3 mb-2 border-b border-white/10">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] flex items-center justify-center">
              <MIcon className="w-4 h-4" />
            </span>
            <span className="text-[12px] font-bold leading-tight">{mod.title}</span>
          </div>
          <ul className="space-y-0.5">
            {mod.feats.map((f, i) => {
              const FIcon = f.icon;
              const on = i === active;
              return (
                <li key={f.title}>
                  <button
                    type="button"
                    onClick={() => onPick(i)}
                    className={`relative w-full flex items-center gap-2 rounded-lg px-2 py-[7px] text-left text-[11px] font-semibold leading-tight transition-colors cursor-pointer ${
                      on ? 'bg-white/[0.13] text-white' : 'text-[#B6CADC] hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    {on && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-[#5FE0F5]" />}
                    <FIcon className={`w-3.5 h-3.5 shrink-0 ${on ? 'text-[#5FE0F5]' : ''}`} />
                    {f.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
        <main className="flex-1 min-w-0 bg-[#F6F9FB] p-4 overflow-hidden">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="h-full flex flex-col justify-center"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

/* ---------- smartboard (Classroom Hub overview) ---------- */

const MARKER_INK = '#1B1F24';
const MARKER_FONT = { fontFamily: "'Kalam', 'Segoe Print', 'Comic Sans MS', cursive" };

/* The line the marker writes, one row at a time: [text, size px, start s, duration s]. */
const BOARD_LINES: [string, number, number, number][] = [
  ['Technology Enabled', 30, 0.5, 1.5],
  ['Classroom Hub', 40, 2.1, 1.3],
  ['for Future Generation', 26, 3.6, 1.6],
];

/* A whiteboard marker, drawn with its tip at the bottom-left corner (4, 40). */
const MarkerPen: React.FC<{ className?: string }> = ({ className }) => (
  <svg width="44" height="44" viewBox="0 0 44 44" className={className} aria-hidden>
    <line x1="5" y1="39" x2="11" y2="33" stroke="#2A2F36" strokeWidth="4" strokeLinecap="round" />
    <line x1="11" y1="33" x2="34" y2="10" stroke={MARKER_INK} strokeWidth="9" strokeLinecap="round" />
    <line x1="31" y1="13" x2="40" y2="4" stroke="#5B6672" strokeWidth="10" strokeLinecap="round" />
    <line x1="14" y1="27" x2="27" y2="14" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* One row of handwriting, revealed left to right with the marker riding its edge. */
const WrittenLine: React.FC<{ text: string; size: number; delay: number; duration: number }> = ({
  text,
  size,
  delay,
  duration,
}) => (
  <div className="relative w-fit mx-auto">
    <motion.div
      initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
      animate={{ clipPath: 'inset(-20% 0% -20% 0)' }}
      transition={{ delay, duration, ease: 'linear' }}
      className="font-bold leading-[1.15] whitespace-nowrap"
      style={{ ...MARKER_FONT, fontSize: size, color: MARKER_INK }}
    >
      {text}
    </motion.div>
    {/* the writing marker: appears for this row, travels with the ink, then leaves */}
    <motion.div
      className="pointer-events-none absolute top-[55%]"
      initial={{ left: '0%', opacity: 0 }}
      animate={{ left: ['0%', '0%', '100%', '100%'], opacity: [0, 1, 1, 0] }}
      transition={{ delay: delay - 0.15, duration: duration + 0.45, times: [0, 0.1, 0.85, 1], ease: 'linear' }}
      style={{ marginLeft: -5, marginTop: -40 }}
    >
      <MarkerPen className="drop-shadow-[2px_4px_3px_rgba(13,39,77,0.25)]" />
    </motion.div>
  </div>
);

/* Two books with a marker lying on them — muted so they sit quietly on the ledge. */
const BooksAndMarker = () => (
  <svg width="118" height="46" viewBox="0 0 118 46" aria-hidden>
    {/* lower book */}
    <rect x="4" y="27" width="104" height="17" rx="3" fill="#7FA7C2" />
    <rect x="8" y="30" width="96" height="3" rx="1.5" fill="#F4F7F9" />
    <rect x="8" y="35" width="96" height="2" rx="1" fill="#E6EDF2" />
    <rect x="4" y="27" width="10" height="17" rx="2" fill="#6A92AE" />
    {/* upper book */}
    <rect x="14" y="13" width="88" height="15" rx="3" fill="#9CCBD6" />
    <rect x="18" y="16" width="80" height="3" rx="1.5" fill="#F7FAFB" />
    <rect x="18" y="21" width="80" height="2" rx="1" fill="#EAF2F4" />
    <rect x="88" y="13" width="9" height="15" rx="2" fill="#86BAC7" />
    {/* marker lying on top */}
    <rect x="26" y="6" width="60" height="7" rx="3.5" fill={MARKER_INK} />
    <rect x="78" y="6" width="16" height="7" rx="3" fill="#5B6672" />
    <path d="M26 7.5 L20 9.5 L26 11.5 Z" fill="#2A2F36" />
    <rect x="32" y="7.5" width="40" height="1.6" rx="0.8" fill="#FFFFFF" fillOpacity="0.18" />
  </svg>
);

const Smartboard: React.FC<{ onHold: (hold: boolean) => void }> = ({ onHold }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);

  // Keep the canvas bitmap matched to its layout size (x2 for crisp ink).
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const fit = () => {
      c.width = c.offsetWidth * 2;
      c.height = c.offsetHeight * 2;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect(); // includes the stage's CSS scale
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height };
  };

  const stroke = (c: HTMLCanvasElement, from: { x: number; y: number }, to: { x: number; y: number }) => {
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = MARKER_INK;
    ctx.lineWidth = 3 * (c.width / c.offsetWidth);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  };

  const underlineAt = BOARD_LINES[1][2] + BOARD_LINES[1][3];

  return (
    <div className="relative" onMouseEnter={() => onHold(true)} onMouseLeave={() => onHold(false)}>
      {/* frame */}
      <div className="relative rounded-[16px] bg-gradient-to-b from-[#3A4552] to-[#1F2731] p-[9px] shadow-[0_26px_50px_rgba(13,39,77,0.25)]">
        {/* white writing surface */}
        <div className="relative h-[250px] rounded-[8px] bg-[linear-gradient(160deg,#FFFFFF_0%,#F8FAFB_55%,#EFF3F5_100%)] overflow-hidden">
          {/* glass sheen */}
          <span className="pointer-events-none absolute -top-10 -left-16 w-[60%] h-[160%] rotate-[18deg] bg-gradient-to-r from-white/0 via-white/70 to-white/0" />

          <div className="relative h-full flex flex-col justify-center pb-3">
            {BOARD_LINES.map(([text, size, delay, duration], i) => (
              <React.Fragment key={text}>
                <WrittenLine text={text} size={size} delay={delay} duration={duration} />
                {i === 1 && (
                  <svg width="230" height="10" viewBox="0 0 230 10" className="mx-auto -mt-1 mb-1" aria-hidden>
                    <motion.path
                      d="M4 6 C 60 2, 150 9, 226 4"
                      stroke="#1E98B3"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: underlineAt + 0.1, duration: 0.5, opacity: { delay: underlineAt + 0.1, duration: 0.01 } }}
                    />
                  </svg>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* anyone can write on the board too */}
          <canvas
            ref={canvasRef}
            aria-label="Smartboard drawing surface"
            className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              const p = point(e);
              last.current = p;
              stroke(e.currentTarget, p, p);
            }}
            onPointerMove={(e) => {
              if (!last.current) return;
              const p = point(e);
              stroke(e.currentTarget, last.current, p);
              last.current = p;
            }}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
          />
        </div>
      </div>
      {/* ledge */}
      <div className="mx-2 h-[10px] rounded-b-[8px] bg-gradient-to-b from-[#2A333E] to-[#46515E] shadow-[0_8px_14px_rgba(13,39,77,0.18)]" />
      {/* books and a marker resting in the bottom-right corner */}
      <div className="pointer-events-none absolute right-5 bottom-[8px]">
        <BooksAndMarker />
      </div>
    </div>
  );
};

/* ---------- circular overview: features orbit the module ---------- */

const ORBIT_W = 680;
const ORBIT_H = 540;
const ORBIT_R = 165;
const ORBIT_DWELL_MS = 3400;
const ORBIT_TRAVEL_S = 1.1;

const OrbitModuleSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  const n = mod.feats.length;
  // The dot travels round the ring from feature to feature (stop k → feature k % n);
  // a feature lights up only once the dot has reached it.
  const [k, setK] = useState(0);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (hold) return;
    const t = window.setInterval(() => setK((v) => v + 1), ORBIT_DWELL_MS);
    return () => window.clearInterval(t);
  }, [hold]);
  useEffect(() => {
    const t = window.setTimeout(() => setActive(k % n), ORBIT_TRAVEL_S * 1000);
    return () => window.clearTimeout(t);
  }, [k, n]);
  // send the dot (forwards) to feature i
  const goTo = (i: number) => setK((v) => v + ((i - (v % n) + n) % n));

  const cx = ORBIT_W / 2;
  const cy = ORBIT_H / 2;
  const nodes = mod.feats.map((f, i) => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const side = cos > 0.3 ? 'right' : cos < -0.3 ? 'left' : sin < 0 ? 'top' : 'bottom';
    return { f, i, x: cx + ORBIT_R * cos, y: cy + ORBIT_R * sin, side };
  });
  const labelPos: Record<string, string> = {
    right: 'left-[calc(100%+12px)] top-1/2 -translate-y-1/2 w-[150px] text-left',
    left: 'right-[calc(100%+12px)] top-1/2 -translate-y-1/2 w-[150px] text-right',
    top: 'bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[230px] text-center',
    bottom: 'top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[230px] text-center',
  };

  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-8 px-10">
      {/* left: title + smartboard */}
      <div className="w-full lg:w-[460px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="text-[11.5px] font-bold text-[#8A97A6]">Module {m + 1} of {tour.modules.length}</span>
        </div>
        <h2 className="mt-3 font-display text-[50px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2>
        <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4A5C70]">{mod.lead}</p>
        <div className="mt-5">
          <Smartboard onHold={setHold} />
        </div>
      </div>

      {/* right: features in a circle */}
      <div className="hidden lg:block relative shrink-0" style={{ width: ORBIT_W, height: ORBIT_H }}>
        <svg className="absolute inset-0" width={ORBIT_W} height={ORBIT_H} aria-hidden>
          <circle cx={cx} cy={cy} r={ORBIT_R + 52} fill="none" stroke="#E2EDF2" strokeWidth={1} />
          <circle cx={cx} cy={cy} r={ORBIT_R} fill="none" stroke="#BCD8E4" strokeWidth={1.5} strokeDasharray="2 7" strokeLinecap="round" />
          {nodes.map(({ i, x, y }) => (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke={i === active ? '#1E98B3' : '#D6E6EE'}
              strokeWidth={i === active ? 2 : 1}
              style={{ transition: 'stroke 0.3s' }}
            />
          ))}
        </svg>

        {/* travelling dot on the ring */}
        <motion.div
          className="absolute rounded-full"
          style={{ left: cx - ORBIT_R, top: cy - ORBIT_R, width: ORBIT_R * 2, height: ORBIT_R * 2 }}
          initial={false}
          animate={{ rotate: (360 / n) * k }}
          transition={{ duration: ORBIT_TRAVEL_S, ease: [0.45, 0, 0.25, 1] }}
        >
          <span className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#1E98B3] border-2 border-white shadow-[0_0_0_5px_rgba(30,152,179,0.2),0_0_14px_rgba(30,152,179,0.6)]" />
        </motion.div>

        {/* hub */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: cx, top: cy }}>
          <motion.span
            className="absolute inset-0 rounded-full bg-[#1E98B3]"
            animate={{ scale: [1, 1.35], opacity: [0.25, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[150px] h-[150px] rounded-full bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white flex flex-col items-center justify-center text-center border-[5px] border-white shadow-[0_18px_40px_rgba(30,111,192,0.35)]"
          >
            <Presentation className="w-8 h-8" />
            <span className="mt-1.5 font-display text-[16px] font-extrabold leading-tight">{mod.title}</span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/75">{n} features</span>
          </motion.div>
        </div>

        {/* feature nodes */}
        {nodes.map(({ f, i, x, y, side }) => {
          const FIcon = f.icon;
          const on = i === active;
          return (
            <div key={f.title} className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2" style={{ left: x, top: y }}>
              <motion.div
                onMouseEnter={() => {
                  setHold(true);
                  goTo(i);
                }}
                onMouseLeave={() => setHold(false)}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.25 + i * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
                className="group relative w-16 h-16 cursor-default"
              >
                <span
                  className={`absolute inset-0 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    on
                      ? 'bg-[#0D274D] border-[#1E98B3] text-[#5FE0F5] shadow-[0_0_0_6px_rgba(30,152,179,0.15),0_14px_28px_rgba(13,39,77,0.28)]'
                      : 'bg-white border-[#DDE9EF] text-[#1E98B3] shadow-[0_10px_22px_rgba(13,39,77,0.1)] group-hover:border-[#1E98B3]'
                  }`}
                >
                  <FIcon className="w-[26px] h-[26px]" />
                </span>
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#1E98B3] text-white text-[9.5px] font-bold flex items-center justify-center border-2 border-white">
                  {i + 1}
                </span>
                <span className={`absolute ${labelPos[side]}`}>
                  <span className={`block text-[13.5px] font-bold leading-tight transition-colors ${on ? 'text-[#1E98B3]' : 'text-[#0D274D]'}`}>
                    {f.title}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] italic leading-[1.4] text-[#5C6F84]">“{f.quote ?? f.desc}”</span>
                </span>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* small screens: the same features as a list */}
      <div className="lg:hidden w-full grid gap-2 sm:grid-cols-2">
        {mod.feats.map((f) => {
          const FIcon = f.icon;
          return (
            <div key={f.title} className="flex items-center gap-3 rounded-2xl bg-white border border-[#DDE9EF] p-3 text-left">
              <span className="w-11 h-11 shrink-0 rounded-full bg-[#E4F4F8] text-[#1E98B3] flex items-center justify-center">
                <FIcon className="w-5 h-5" />
              </span>
              <span>
                <span className="block text-[14px] font-bold text-[#0D274D]">{f.title}</span>
                <span className="block text-[12px] italic text-[#5C6F84]">“{f.quote ?? f.desc}”</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- showcase overview: illustration + one looping feature screen ---------- */

/* A student in school uniform — navy blazer, white shirt, striped tie — holding a tablet.
   Centred on x; the girl wears her hair in two plaits with ribbons. */
const Student: React.FC<{ x: number; skin: string; hair: string; girl?: boolean; delay: number }> = ({ x, skin, hair, girl, delay }) => {
  const BLAZER = '#1F3A68';
  const RIBBON = '#1E98B3';
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }}>
      <g transform={`translate(${x} 0)`}>
        {/* hair behind the head */}
        {girl && <path d="M-25 116 C-28 138 -24 150 -19 154 L19 154 C24 150 28 138 25 116 Z" fill={hair} />}
        {/* neck */}
        <rect x="-6" y="138" width="12" height="20" rx="5" fill={skin} />
        {/* blazer */}
        <path d="M-38 214 C-38 168 -22 154 0 154 C22 154 38 168 38 214 Z" fill={BLAZER} />
        {/* shirt and collar */}
        <path d="M-13 155 L0 192 L13 155 Z" fill="#FFFFFF" />
        <path d="M-13 155 L-2 161 L-9 168 Z" fill="#F3F6F8" stroke="#D3DCE3" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M13 155 L2 161 L9 168 Z" fill="#F3F6F8" stroke="#D3DCE3" strokeWidth="0.8" strokeLinejoin="round" />
        {/* striped tie */}
        <rect x="-3.5" y="158.5" width="7" height="4.5" rx="1.5" fill="#17839B" />
        <path d="M-3 162 L3 162 L5 184 L0 190 L-5 184 Z" fill={RIBBON} />
        <path d="M-4 171 L4 167 M-4.6 179 L4.6 175" stroke="#0D274D" strokeWidth="1.6" />
        {/* lapels and school crest */}
        <path d="M-13 155 L-6 177 L-2 192" stroke="#152C4E" strokeWidth="1.6" fill="none" />
        <path d="M13 155 L6 177 L2 192" stroke="#152C4E" strokeWidth="1.6" fill="none" />
        <path d="M17 168 h8 v6 l-4 3.2 l-4 -3.2 Z" fill="#F4C76A" />
        {/* head */}
        <circle cx="-23" cy="123" r="4" fill={skin} />
        <circle cx="23" cy="123" r="4" fill={skin} />
        <circle cx="0" cy="120" r="23" fill={skin} />
        {girl ? (
          <>
            <path d="M-24 122 C-26 98 -12 89 0 89 C14 89 26 98 24 122 C20 110 12 104 4 103 C2 108 -8 112 -24 122 Z" fill={hair} />
            {/* plaits with ribbons, resting on the blazer */}
            {[-1, 1].map((s) => (
              <g key={s}>
                <ellipse cx={s * 26} cy="146" rx="5.5" ry="8" fill={hair} />
                <ellipse cx={s * 27} cy="160" rx="5" ry="7.5" fill={hair} />
                <path d={`M${s * 27 - 6} 168 L${s * 27} 171 L${s * 27 - 6} 175 Z M${s * 27 + 6} 168 L${s * 27} 171 L${s * 27 + 6} 175 Z`} fill={RIBBON} />
                <circle cx={s * 27} cy="171" r="1.8" fill="#17839B" />
              </g>
            ))}
            <rect x="9" y="98" width="9" height="3" rx="1.5" fill={RIBBON} transform="rotate(-20 13 99)" />
          </>
        ) : (
          <path d="M-24 119 C-25 97 -11 89 1 89 C16 89 26 99 24 119 C21 108 12 102 0 104 C-9 105 -18 110 -24 119 Z" fill={hair} />
        )}
        {/* face */}
        <circle cx="-8" cy="122" r="2.2" fill="#0D274D" />
        <circle cx="8" cy="122" r="2.2" fill="#0D274D" />
        <circle cx="-13" cy="129" r="3" fill="#F08A8A" opacity="0.3" />
        <circle cx="13" cy="129" r="3" fill="#F08A8A" opacity="0.3" />
        <path d="M-6 131 Q0 136 6 131" stroke="#0D274D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* tablet, held low so the uniform shows */}
        <rect x="-23" y="188" width="46" height="26" rx="4" fill="#0D274D" />
        <rect x="-19" y="191.5" width="38" height="19" rx="2.5" fill="#E4F4F8" />
        <rect x="-14" y="195.5" width="18" height="2.6" rx="1.3" fill="#1E98B3" />
        <rect x="-14" y="200.5" width="28" height="2.6" rx="1.3" fill="#BFDDE6" />
        <rect x="-14" y="205" width="22" height="2.6" rx="1.3" fill="#BFDDE6" />
        <circle cx="-24" cy="200" r="5.5" fill={skin} />
        <circle cx="24" cy="200" r="5.5" fill={skin} />
      </g>
    </motion.g>
  );
};

/* The weekly quiz cycles through a few questions across subjects. */
const CCQ_QUIZ: { subject: string; q: string; opts: string[]; a: number }[] = [
  { subject: 'Science', q: 'Which gas do plants give out in sunlight?', opts: ['Carbon dioxide', 'Oxygen', 'Nitrogen'], a: 1 },
  { subject: 'Maths', q: 'Which fraction is equal to ½?', opts: ['2/3', '3/6', '3/4'], a: 1 },
  { subject: 'English', q: 'What is the past tense of “run”?', opts: ['Ran', 'Runned', 'Running'], a: 0 },
  { subject: 'Geography', q: 'Which is the largest ocean on Earth?', opts: ['Atlantic', 'Indian', 'Pacific'], a: 2 },
];

const QuizLoop = () => {
  const [qi, setQi] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setQi((i) => (i + 1) % CCQ_QUIZ.length), 3600);
    return () => window.clearInterval(t);
  }, []);
  const item = CCQ_QUIZ[qi];
  return (
    <div className="rounded-2xl bg-white border border-[#DCEBF0] shadow-[0_18px_36px_rgba(13,39,77,0.18)] overflow-hidden">
      <div className="flex items-center justify-between bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0] px-3 py-1.5 text-[10px] font-bold text-white">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={qi} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            CCQ · Week 9 · {item.subject}
          </motion.span>
        </AnimatePresence>
        <span className="opacity-80 tabular-nums">
          Q{qi + 1} of {CCQ_QUIZ.length}
        </span>
      </div>
      <div className="relative h-[130px] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={qi}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 px-3 py-2"
          >
            <div className="h-[31px] text-[11.5px] font-bold leading-snug text-[#0D274D]">{item.q}</div>
            <div className="mt-1.5 space-y-1">
              {item.opts.map((o, k) => {
                const right = k === item.a;
                return (
                  <motion.div
                    key={o}
                    initial={{ backgroundColor: '#F4F8FA', borderColor: '#E3ECF2' }}
                    animate={right ? { backgroundColor: '#E1F5EC', borderColor: '#2F8A5B' } : {}}
                    transition={{ delay: 1.3, duration: 0.35 }}
                    className="flex items-center gap-1.5 rounded-lg border px-2 py-[3px] text-[10.5px] font-semibold text-[#33475E]"
                  >
                    <span className="w-3.5 text-[#8A97A6]">{'ABC'[k]}</span>
                    <span className="flex-1">{o}</span>
                    {right && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.55, type: 'spring', stiffness: 400, damping: 15 }}>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F8A5B]" />
                      </motion.span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mx-3 mb-2.5 h-1 rounded-full bg-[#E3EEF4] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0]"
          animate={{ width: `${((qi + 1) / CCQ_QUIZ.length) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
};

/* Students opening the weekly concept clarity quiz, which floats up from a laptop. */
const CcqIllustration = () => (
  <div className="relative h-[214px] w-full max-w-[520px]">
    <svg viewBox="0 0 520 214" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="ccq-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1E98B3" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1E98B3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="206" rx="230" ry="9" fill="#0D274D" opacity="0.06" />
      {/* light beam from the laptop up to the quiz */}
      <motion.path
        d="M214 176 L306 176 L376 40 L144 40 Z"
        fill="url(#ccq-beam)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      />
      {/* laptop */}
      <rect x="206" y="160" width="108" height="34" rx="5" fill="#0D274D" />
      <rect x="211" y="164" width="98" height="26" rx="3" fill="#1E98B3" opacity="0.85" />
      <path d="M192 194 L328 194 L320 204 L200 204 Z" fill="#33475E" />
      <Student x={78} skin="#F2C9A5" hair="#3B2A20" delay={0.2} />
      <Student x={442} skin="#C98E66" hair="#1D1A1A" girl delay={0.35} />
    </svg>

    {/* the virtual quiz */}
    <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[232px]">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div animate={{ y: [0, -5, 0] }} transition={{ delay: 1.4, duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
          <QuizLoop />
        </motion.div>
      </motion.div>
    </div>

    {/* answered-question chips floating around */}
    {[
      ['left-[72px] top-[30px]', 'Q1', 0],
      ['right-[70px] top-[44px]', 'Q2', 0.8],
    ].map(([pos, q, d]) => (
      <motion.span
        key={q as string}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -6, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { delay: 1.2 + (d as number), duration: 2.8, repeat: Infinity, ease: 'easeInOut' } }}
        className={`absolute ${pos} hidden lg:inline-flex items-center gap-1 rounded-full bg-white border border-[#DCEBF0] px-2 py-0.5 text-[10px] font-bold text-[#2F8A5B] shadow-[0_6px_14px_rgba(13,39,77,0.1)]`}
      >
        <Check className="w-3 h-3" /> {q}
      </motion.span>
    ))}
  </div>
);


const ShowcaseModuleSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  // one quick build: title → picture → message → the three boxes, then it holds
  const RIGHT_AT = 1.55;
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-8 px-10">
      {/* left: title, illustration, message */}
      <div className="w-full lg:w-[530px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="text-[11.5px] font-bold text-[#8A97A6]">Module {m + 1} of {tour.modules.length}</span>
          {mod.badge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1DC] px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#B7791F]">
              <Star className="w-3 h-3" /> {mod.badge}
            </span>
          )}
        </div>
        <motion.h2 {...currFlash(0.02)} className="mt-3 font-display text-[44px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">
          {mod.title.split(' · ')[0]}
        </motion.h2>
        {mod.headline && (
          <motion.div {...currFlash(0.12)} className="mt-1 font-display text-[19px] font-bold text-[#1E98B3]">
            {mod.headline}
          </motion.div>
        )}

        <motion.div {...currRise(0.28)} className="mt-3">
          <CcqIllustration />
        </motion.div>

        <motion.div {...currFlash(1.2)} className="mt-4 font-display text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0D274D]">
          Catch the gap in <span className="text-[#1E98B3]">week one</span>,<br />not in the final exam.
        </motion.div>
        <motion.div
          {...currFlash(1.32)}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/80 border border-[#BFE3EC] px-4 py-2 text-[15px] font-bold italic text-[#0D274D] shadow-[0_8px_20px_rgba(13,39,77,0.06)]"
        >
          <Sparkles className="w-4 h-4 not-italic text-[#1E98B3]" />
          Ready for lifelong knowledge, not just for exams.
        </motion.div>
      </div>
      {/* right: the three parts of CCQ, joined in a weekly loop */}
      <div className="w-full lg:w-[640px] shrink-0">
        <div className="flex items-stretch">
          {mod.feats.map((f, i) => {
            const Pic = CCQ_PICS[i];
            return (
              <React.Fragment key={f.title}>
                <motion.div
                  {...currRise(RIGHT_AT + i * 0.2)}
                  className="w-[184px] shrink-0 rounded-2xl bg-white border border-[#E3ECF2] p-3 shadow-[0_14px_32px_rgba(13,39,77,0.1)]"
                >
                  <div className="h-[120px] rounded-xl bg-[#F3F8FB] flex items-center justify-center">
                    <Pic />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-[#0D274D] text-white text-[11px] font-bold flex items-center justify-center">{i + 1}</span>
                    <span className="text-[14.5px] font-extrabold leading-tight text-[#0D274D]">{f.title}</span>
                  </div>
                </motion.div>
                {i < mod.feats.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: RIGHT_AT + i * 0.2 + 0.1, duration: 0.2 }}
                    className="flex-1 flex items-center justify-center"
                  >
                    <ArrowRight className="w-5 h-5 text-[#1E98B3]" />
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        {/* loop back: every week */}
        <motion.svg
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: RIGHT_AT + 0.6, duration: 0.3 }}
          viewBox="0 0 640 56"
          className="w-full h-[56px]"
          aria-hidden
        >
          <defs>
            <marker id="ccq-loop-head" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#1E98B3" />
            </marker>
          </defs>
          <path d="M548 4 V30 Q548 44 534 44 H106 Q92 44 92 30 V8" fill="none" stroke="#1E98B3" strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#ccq-loop-head)" />
          <rect x="262" y="32" width="116" height="24" rx="12" fill="#fff" stroke="#BFE3EC" />
          <text x="320" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#17839B">↻ Every week</text>
        </motion.svg>
      </div>
    </div>
  );
};

/* small pictures for the three CCQ boxes */
const CcqPicTake = () => (
  <svg viewBox="0 0 120 100" className="w-[120px] h-[100px]" aria-hidden>
    <rect x="38" y="6" width="44" height="88" rx="9" fill="#0D274D" />
    <rect x="42" y="14" width="36" height="72" rx="4" fill="#fff" />
    <rect x="46" y="20" width="28" height="5" rx="2.5" fill="#C9DCE6" />
    {[32, 46, 60].map((y, k) => (
      <g key={y}>
        <rect x="46" y={y} width="28" height="10" rx="3" fill={k === 1 ? '#E4F4F8' : '#F1F5F8'} stroke={k === 1 ? '#1E98B3' : 'none'} />
        <circle cx="51" cy={y + 5} r="2.6" fill={k === 1 ? '#1E98B3' : '#C9D5DE'} />
      </g>
    ))}
    <circle cx="88" cy="22" r="11" fill="#2F8A5B" />
    <path d="M83 22 l3.5 3.5 l6.5 -7" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CcqPicClarity = () => (
  <svg viewBox="0 0 120 100" className="w-[120px] h-[100px]" aria-hidden>
    <circle cx="60" cy="50" r="38" fill="#fff" stroke="#BFE3EC" strokeWidth="6" />
    <circle cx="60" cy="50" r="25" fill="#fff" stroke="#7CCADB" strokeWidth="6" />
    <circle cx="60" cy="50" r="11" fill="#1E98B3" />
    <path d="M60 50 L96 18" stroke="#0D274D" strokeWidth="3" strokeLinecap="round" />
    <path d="M96 18 l-2 9 m2 -9 l-9 2" stroke="#0D274D" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const CcqPicReports = () => (
  <svg viewBox="0 0 120 100" className="w-[120px] h-[100px]" aria-hidden>
    <rect x="14" y="10" width="92" height="80" rx="8" fill="#fff" stroke="#DCE7EE" />
    {[
      [28, 52, '#BFE3EC'],
      [46, 40, '#7CCADB'],
      [64, 30, '#1E98B3'],
      [82, 20, '#0D274D'],
    ].map(([x, top, c]) => (
      <rect key={x as number} x={x as number} y={top as number} width="12" height={78 - (top as number)} rx="3" fill={c as string} />
    ))}
    <path d="M30 48 L50 36 L68 27 L88 16" stroke="#2F8A5B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </svg>
);

const CCQ_PICS = [CcqPicTake, CcqPicClarity, CcqPicReports];

/* ---------- AI Question Bank overview: syllabus → AI → bank → paper → many uses ---------- */

/* Left picture: syllabus and PDFs go into the AI Question Generator, which splashes out a
   question paper every second; each one flies across and is stored in the question bank. */
const QbPaperSheet = () => (
  <span className="block w-[30px] h-[38px] rounded-[4px] bg-white border border-[#D5E3EC] shadow-[0_6px_14px_rgba(13,39,77,0.18)] overflow-hidden">
    <span className="block h-[7px] bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0]" />
    <span className="block mx-[4px] mt-[4px] h-[2.5px] rounded-full bg-[#C9D8E2]" />
    <span className="block mx-[4px] mt-[3px] h-[2.5px] w-[70%] rounded-full bg-[#DCE6ED]" />
    <span className="block mx-[4px] mt-[3px] h-[2.5px] rounded-full bg-[#DCE6ED]" />
    <span className="block mx-[4px] mt-[3px] h-[2.5px] w-[55%] rounded-full bg-[#DCE6ED]" />
  </span>
);

/* The question types the generator writes, each tagged with its Bloom's taxonomy level. */
const QB_PAPER_KINDS: [string, string, string][] = [
  ['MCQ', 'Remember', 'bg-[#E4F4F8] text-[#1E98B3]'],
  ['Short answer', 'Understand', 'bg-[#E1F5EC] text-[#2F8A5B]'],
  ['Long answer', 'Analyse', 'bg-[#FDF1DC] text-[#B7791F]'],
  ['Picture-based', 'Apply', 'bg-[#EEE9FB] text-[#6B4FC8]'],
];

const QbIllustration = () => {
  const [saved, setSaved] = useState(1240);
  useEffect(() => {
    const t = window.setInterval(() => setSaved((n) => n + 1), 1000);
    return () => window.clearInterval(t);
  }, []);
  // one paper leaves every second: one sheet per question type on a 4 s cycle, a second apart
  const FLY = 1.6;
  const CYCLE = QB_PAPER_KINDS.length;
  return (
    <div className="relative h-[196px] w-full max-w-[470px]">
      {/* inputs */}
      <div className="absolute left-0 top-[44px] space-y-3">
        {[
          [BookText, 'Syllabus', 'bg-[#0D274D] text-white'],
          [FileText, 'Your PDFs', 'bg-white text-[#D2453A] border border-[#F2D4D0]'],
        ].map(([Icon, label, tone], k) => {
          const I = Icon as LucideIcon;
          return (
            <motion.div
              key={label as string}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + k * 0.15 }}
              className="flex items-center gap-2"
            >
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.12)] ${tone}`}>
                <I className="w-[18px] h-[18px]" />
              </span>
              <span className="text-[11px] font-bold text-[#33475E]">{label as string}</span>
            </motion.div>
          );
        })}
      </div>
      {/* inputs flowing in */}
      {[0, 1, 2].map((k) => (
        <motion.span
          key={k}
          className="absolute w-1.5 h-1.5 rounded-full bg-[#1E98B3]"
          style={{ top: 96 + (k - 1) * 9 }}
          initial={{ left: 104, opacity: 0 }}
          animate={{ left: [104, 140], opacity: [0, 1, 0] }}
          transition={{ delay: k * 0.33, duration: 1, repeat: Infinity, ease: 'easeIn' }}
        />
      ))}

      {/* AI Question Generator */}
      <div className="absolute left-[146px] top-[42px] w-[118px] h-[112px]">
        <motion.span
          className="absolute -inset-2.5 rounded-[34px] border-2 border-dashed border-[#9FD3DF]"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white flex flex-col items-center justify-center text-center shadow-[0_16px_34px_rgba(30,111,192,0.35)]">
          <Brain className="w-8 h-8" />
          <span className="mt-1.5 text-[10px] font-extrabold leading-[1.2] tracking-[0.06em] uppercase">
            AI Question
            <br />
            Generator
          </span>
        </span>
        <motion.span
          className="absolute -top-2 -right-2 text-[#F4B956]"
          animate={{ scale: [0.8, 1.15, 0.8], rotate: [0, 20, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.span>
        {/* splash at the exit, once a second */}
        <motion.span
          className="absolute right-[-8px] top-1/2 -mt-4 w-8 h-8 rounded-full border-2 border-[#5FE0F5]"
          animate={{ scale: [0.3, 1.7], opacity: [0.9, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.4, ease: 'easeOut' }}
        />
        {[-50, -15, 20, 55].map((a) => (
          <motion.span
            key={a}
            className="absolute right-0 top-1/2 w-1.5 h-1.5 -mt-[3px] rounded-full bg-[#F4C76A]"
            animate={{
              x: [0, 22 * Math.cos((a * Math.PI) / 180)],
              y: [0, 22 * Math.sin((a * Math.PI) / 180)],
              opacity: [1, 0],
            }}
            transition={{ duration: 0.55, repeat: Infinity, repeatDelay: 0.45, ease: 'easeOut' }}
          />
        ))}
      </div>

      {/* papers flying into the bank */}
      {QB_PAPER_KINDS.map(([kind, bloom, tone], k) => (
        <motion.div
          key={kind}
          className="absolute left-[252px] top-[78px] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{
            x: [0, 50, 112],
            y: [0, -46, 4],
            rotate: [-12, 6, 0],
            scale: [0.5, 1, 0.45],
            opacity: [0, 1, 0],
          }}
          transition={{ delay: k, duration: FLY, repeat: Infinity, repeatDelay: CYCLE - FLY, ease: 'easeInOut', times: [0, 0.45, 1] }}
        >
          {/* what kind of question this paper carries */}
          <span className="absolute bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
            <span className={`block rounded-full px-2 py-[2px] text-[9.5px] font-bold shadow-[0_4px_10px_rgba(13,39,77,0.12)] ${tone}`}>{kind}</span>
            <span className="mt-[2px] block text-[8.5px] font-bold text-[#5C6F84]">Bloom’s · {bloom}</span>
          </span>
          <QbPaperSheet />
        </motion.div>
      ))}

      {/* the question bank */}
      <motion.div
        className="absolute left-[340px] top-[62px] w-[130px] rounded-2xl bg-[#0D274D] text-white px-3 py-3 text-center shadow-[0_14px_30px_rgba(13,39,77,0.3)]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ delay: FLY - 0.1, duration: 0.3, repeat: Infinity, repeatDelay: 0.7 }}
      >
        <Database className="mx-auto w-7 h-7 text-[#5FE0F5]" />
        <div className="mt-1 text-[12px] font-extrabold">Question bank</div>
        <div className="mt-0.5 text-[10px] font-semibold text-white/70 tabular-nums">{saved.toLocaleString('en-IN')} saved</div>
      </motion.div>
    </div>
  );
};

/* The generator at a glance: a still picture — pick, AI writes, paper ready. */
const QB_PICKS: [LucideIcon, string][] = [
  [BookOpen, 'Your syllabus'],
  [FileUp, 'Your own PDFs'],
  [ListChecks, 'Question types'],
];

const QbGenerator = () => (
  <div className="rounded-2xl bg-white border border-[#D5E3EC] shadow-[0_24px_50px_rgba(13,39,77,0.14)] p-5">
    <div className="flex items-center gap-4">
      {/* pick */}
      <div className="flex-1 space-y-2">
        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8A97A6]">You pick</div>
        {QB_PICKS.map(([Icon, label], k) => (
          <motion.div key={label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + k * 0.18, duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="flex items-center gap-2 rounded-xl border border-[#DCEBF0] bg-white px-3 py-2.5">
            <Icon className="w-4 h-4 shrink-0 text-[#1E98B3]" />
            <span className="text-[13px] font-bold text-[#0D274D]">{label}</span>
            <Check className="ml-auto w-4 h-4 text-[#2F8A5B]" />
          </motion.div>
        ))}
      </div>

      {/* AI */}
      <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.95, duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col items-center gap-1.5 shrink-0">
        <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white flex items-center justify-center shadow-[0_10px_22px_rgba(30,111,192,0.3)]">
          <Sparkles className="w-6 h-6" />
        </span>
        <span className="text-[10.5px] font-bold text-[#1E98B3]">Elevate AI</span>
        <ArrowRight className="w-4 h-4 text-[#A3B1BF]" />
      </motion.div>

      {/* paper */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.25, duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="relative w-[200px] h-[190px] shrink-0 rounded-lg bg-white border border-[#DFE7ED] shadow-[0_10px_24px_rgba(13,39,77,0.1)] px-3.5 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0D274D]">
          <FileText className="w-3.5 h-3.5 text-[#1E98B3]" /> Question paper
        </div>
        <div className="mt-2 h-px bg-[#E8EEF2]" />
        <div className="mt-2.5 space-y-2.5">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="space-y-1">
              <span className="block h-1.5 w-[90%] rounded-full bg-[#E6EEF3]" />
              <span className="block h-1.5 w-[60%] rounded-full bg-[#EEF3F6]" />
            </div>
          ))}
        </div>
        <span className="absolute bottom-2.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#E1F5EC] px-2 py-0.5 text-[10px] font-bold text-[#2F8A5B]">
          <CheckCircle2 className="w-3 h-3" /> Ready in minutes
        </span>
      </motion.div>
    </div>

    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.4 }} className="mt-4 grid grid-cols-4 gap-2">
      {QB_BENEFITS.map(([Icon, label]) => (
        <div key={label} className="flex items-center gap-1.5 rounded-lg bg-[#F4F8FA] border border-[#E3ECF2] px-2 py-1.5 text-[10.5px] font-bold leading-tight text-[#0D274D]">
          <Icon className="w-3.5 h-3.5 shrink-0 text-[#1E98B3]" />
          {label}
        </div>
      ))}
    </motion.div>
  </div>
);

const QB_BENEFITS: [LucideIcon, string][] = [
  [Target, 'Mapped to your syllabus'],
  [FileUp, 'Built from your own PDFs'],
  [Database, 'Saved for reuse'],
  [Printer, 'Ready to print'],
];

/* One question bank, reused everywhere. */
const QB_USES: [LucideIcon, string][] = [
  [CheckCircle2, 'Weekly CCQs'],
  [ClipboardList, 'Unit tests'],
  [GraduationCap, 'Term examinations'],
  [RefreshCw, 'Remedial practice'],
  [PencilRuler, 'Worksheets & homework'],
];

const QbManyUses = () => {
  const H = 134;
  const ys = QB_USES.map((_, k) => 13 + k * 27);
  return (
    <div className="rounded-2xl bg-white/80 border border-[#DCEBF0] shadow-[0_12px_28px_rgba(13,39,77,0.08)] px-4 py-3 flex items-center gap-3">
      <div className="w-[176px] shrink-0">
        <div className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#1E98B3]">03</div>
        <div className="font-display text-[17px] font-extrabold leading-tight text-[#0D274D]">One question bank. Many uses.</div>
        <p className="mt-1 text-[11.5px] leading-[1.45] text-[#5C6F84]">Write once, reuse everywhere — no question is ever wasted.</p>
      </div>
      <span className="w-[74px] h-[74px] shrink-0 rounded-2xl bg-[#0D274D] text-white flex flex-col items-center justify-center shadow-[0_12px_26px_rgba(13,39,77,0.28)]">
        <Database className="w-7 h-7 text-[#5FE0F5]" />
        <span className="mt-1 text-[9px] font-bold tracking-[0.08em] uppercase">The bank</span>
      </span>
      <svg width="64" height={H} viewBox={`0 0 64 ${H}`} className="shrink-0" aria-hidden>
        {ys.map((y) => (
          <motion.path
            key={y}
            d={`M0 ${H / 2} C 32 ${H / 2}, 32 ${y}, 64 ${y}`}
            fill="none"
            stroke="#1E98B3"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.4 + ys.indexOf(y) * 0.1, duration: 0.6, ease: 'easeOut' }}
          />
        ))}
      </svg>
      <div className="flex-1 space-y-[5px]">
        {QB_USES.map(([Icon, label], k) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + k * 0.1 }}
            className="flex items-center gap-2 h-[22px] rounded-full bg-white border border-[#DCEBF0] pl-1 pr-3 text-[11.5px] font-bold text-[#0D274D]"
          >
            <span className="w-[18px] h-[18px] rounded-full bg-[#E4F4F8] text-[#1E98B3] flex items-center justify-center">
              <Icon className="w-3 h-3" />
            </span>
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* Mounts its content only at its turn, so the content's own animations start then, not
   while it is still hidden; until then it just holds the space so nothing jumps. */
const MountAt: React.FC<{ at: number; minH: number; className?: string; children: React.ReactNode }> = ({ at, minH, className, children }) => {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOn(true), at * 1000);
    return () => window.clearTimeout(t);
  }, [at]);
  return (
    <div className={className} style={{ minHeight: minH }}>
      {on && (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: CURR_EASE }}>
          {children}
        </motion.div>
      )}
    </div>
  );
};

/* the build order: heading → picture → line → generator → many uses */
const QB_PIC_AT = 0.35;
const QB_LEAD_AT = 1.6;
const QB_GEN_AT = 2.0;
const QB_USES_AT = 2.5;

const QbankModuleSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-8 px-10">
      <div className="w-full lg:w-[470px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="text-[11.5px] font-bold text-[#8A97A6]">Module {m + 1} of {tour.modules.length}</span>
          {mod.badge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1DC] px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#B7791F]">
              <Star className="w-3 h-3" /> {mod.badge}
            </span>
          )}
        </div>
        <motion.h2 {...currFlash(0.02)} className="mt-3 font-display text-[46px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">
          {mod.title}
        </motion.h2>
        {mod.headline && (
          <motion.div {...currFlash(0.12)} className="mt-1 font-display text-[19px] font-bold leading-[1.3] text-[#33475E]">
            {mod.headline}
          </motion.div>
        )}
        <MountAt at={QB_PIC_AT} minH={196} className="mt-5">
          <QbIllustration />
        </MountAt>
        <motion.p {...currFlash(QB_LEAD_AT)} className="mt-4 text-[14px] leading-[1.55] text-[#4A5C70]">
          {mod.lead}
        </motion.p>
      </div>
      <div className="w-full flex-1 min-w-0 space-y-3">
        <MountAt at={QB_GEN_AT} minH={337}>
          <QbGenerator />
        </MountAt>
        <MountAt at={QB_USES_AT} minH={160}>
          <QbManyUses />
        </MountAt>
      </div>
    </div>
  );
};

/* ---------- Remedial Workflow overview: one student's journey through the loop ---------- */

type Mood = 'sad' | 'neutral' | 'happy';

const REM_PASS = 60;

/* A student in school uniform whose face follows the story: head down and a grey cloud
   while struggling, then head up, a big smile and a yellow bulb lighting up. */
const RemedialStudent: React.FC<{ mood: Mood; score: number | undefined; className?: string; flicker?: boolean; flickerAt?: number }> = ({
  mood,
  score,
  className = 'w-[220px] h-[214px]',
  flicker = false,
  flickerAt = 0,
}) => {
  const sad = mood === 'sad';
  const happy = mood === 'happy';
  const skin = '#F2C9A5';
  return (
    <svg viewBox="0 0 220 214" className={className} aria-hidden>
      <ellipse cx="110" cy="208" rx="80" ry="6" fill="#0D274D" opacity="0.07" />
      {/* grey cloud when struggling */}
      <motion.g animate={{ opacity: sad ? 1 : 0, y: sad ? 0 : -10 }} transition={{ duration: 0.5 }}>
        <path d="M40 34 a12 12 0 0 1 22 -8 a14 14 0 0 1 26 6 a10 10 0 0 1 -2 20 h-42 a10 10 0 0 1 -4 -18 z" fill="#B8C4CE" />
      </motion.g>
      {/* the bulb, when it clicks */}
      <motion.g
        initial={false}
        animate={{ opacity: happy ? 1 : 0, scale: happy ? 1 : 0.4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 14 }}
        style={{ originX: '172px', originY: '40px' }}
      >
        {/* a soft halo that swells and stays lit once the bulb has jingled */}
        <motion.circle
          cx="172"
          cy="38"
          r="34"
          fill="#FDE68A"
          style={{ originX: '172px', originY: '38px' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={flicker ? { opacity: [0, 0.55, 0.4], scale: [0.8, 1.2, 1.05] } : { opacity: 0, scale: 0.8 }}
          transition={flicker ? { delay: flickerAt, duration: 0.9, ease: 'easeOut' } : { duration: 0.3 }}
        />
        <motion.circle
          cx="172"
          cy="38"
          r="26"
          fill="#FDE68A"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: flicker ? 0.95 : 0.3 }}
          transition={flicker ? { delay: flickerAt, duration: 0.4 } : { duration: 0.3 }}
        />
        {/* the bulb jingles once, then holds */}
        <motion.g
          style={{ originX: '172px', originY: '56px' }}
          initial={{ rotate: 0 }}
          animate={flicker ? { rotate: [0, -16, 14, -11, 8, -4, 0] } : { rotate: 0 }}
          transition={flicker ? { delay: flickerAt, duration: 0.8, ease: 'easeInOut' } : { duration: 0.3 }}
        >
          {[-60, -20, 20, 60, 100, 140].map((a) => (
            <line
              key={a}
              x1={172 + 20 * Math.cos(((a - 90) * Math.PI) / 180)}
              y1={36 + 20 * Math.sin(((a - 90) * Math.PI) / 180)}
              x2={172 + 27 * Math.cos(((a - 90) * Math.PI) / 180)}
              y2={36 + 27 * Math.sin(((a - 90) * Math.PI) / 180)}
              stroke="#F4B000"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          ))}
          <path d="M172 20 a13 13 0 0 1 8 23 v6 h-16 v-6 a13 13 0 0 1 8 -23 z" fill="#FFD43B" stroke="#E0A400" strokeWidth="1.6" />
          <rect x="165" y="49" width="14" height="4" rx="1.5" fill="#94A3B8" />
          <rect x="166" y="54" width="12" height="3.5" rx="1.5" fill="#64748B" />
        </motion.g>
      </motion.g>

      {/* body in school uniform */}
      <rect x="101" y="124" width="18" height="26" rx="7" fill={skin} />
      <path d="M48 214 C48 162 74 148 110 148 C146 148 172 162 172 214 Z" fill="#1F3A68" />
      <path d="M92 149 L110 196 L128 149 Z" fill="#FFFFFF" />
      <path d="M92 149 L107 158 L98 168 Z" fill="#F3F6F8" stroke="#D3DCE3" strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M128 149 L113 158 L122 168 Z" fill="#F3F6F8" stroke="#D3DCE3" strokeWidth="0.8" strokeLinejoin="round" />
      <rect x="105" y="155" width="10" height="6" rx="2" fill="#17839B" />
      <path d="M105.5 160 L114.5 160 L117 190 L110 198 L103 190 Z" fill="#1E98B3" />
      <path d="M104 172 L116 166 M103.5 184 L116.5 178" stroke="#0D274D" strokeWidth="2" />
      <path d="M92 149 L101 178 L106 198" stroke="#152C4E" strokeWidth="2" fill="none" />
      <path d="M128 149 L119 178 L114 198" stroke="#152C4E" strokeWidth="2" fill="none" />
      <path d="M138 166 h11 v8 l-5.5 4.4 l-5.5 -4.4 Z" fill="#F4C76A" />

      {/* worksheet with the latest score */}
      <motion.g animate={{ rotate: happy ? -4 : 3 }} style={{ originX: '110px', originY: '196px' }}>
        <rect x="78" y="178" width="64" height="36" rx="4" fill="#FFFFFF" stroke="#D5E3EC" />
        <rect x="84" y="184" width="26" height="3" rx="1.5" fill="#C9D8E2" />
        <rect x="84" y="190" width="18" height="3" rx="1.5" fill="#DCE6ED" />
        <text x="126" y="203" textAnchor="middle" fontSize="13" fontWeight="800" fill={score === undefined || score >= REM_PASS ? '#1E98B3' : '#0D274D'}>
          {score === undefined ? '✓' : `${score}%`}
        </text>
        <circle cx="76" cy="196" r="7" fill={skin} />
        <circle cx="144" cy="196" r="7" fill={skin} />
      </motion.g>

      {/* head: drops when sad, lifts when happy */}
      <motion.g
        animate={{ rotate: sad ? 5 : happy ? -4 : 0, y: sad ? 4 : happy ? -3 : 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        style={{ originX: '110px', originY: '130px' }}
      >
        <circle cx="76" cy="96" r="6" fill={skin} />
        <circle cx="144" cy="96" r="6" fill={skin} />
        <circle cx="110" cy="92" r="34" fill={skin} />
        <path d="M75 92 C70 60 88 47 110 47 C133 47 150 60 145 92 C142 80 136 72 124 69 C114 75 98 73 89 71 C82 77 77 84 75 92 Z" fill="#3B2A20" />
        {/* brows */}
        <path
          d={sad ? 'M91 82 Q97 79 103 81 M117 81 Q123 79 129 82' : happy ? 'M92 80 Q97 76 102 80 M118 80 Q123 76 128 80' : 'M92 81 L102 81 M118 81 L128 81'}
          stroke="#3B2A20"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        {/* eyes */}
        {happy ? (
          <path d="M92 93 Q97 87 102 93 M118 93 Q123 87 128 93" stroke="#0D274D" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        ) : (
          <>
            <circle cx="97" cy={sad ? 95 : 92} r="3" fill="#0D274D" />
            <circle cx="123" cy={sad ? 95 : 92} r="3" fill="#0D274D" />
          </>
        )}
        <circle cx="89" cy="103" r="5" fill="#F08A8A" opacity={happy ? 0.45 : 0.2} />
        <circle cx="131" cy="103" r="5" fill="#F08A8A" opacity={happy ? 0.45 : 0.2} />
        {/* mouth */}
        {happy ? (
          <path d="M98 104 Q110 120 122 104 Z" fill="#0D274D" />
        ) : sad ? (
          <path d="M102 111 Q110 107 118 111" stroke="#0D274D" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M101 108 L119 108" stroke="#0D274D" strokeWidth="2.6" strokeLinecap="round" />
        )}
      </motion.g>
    </svg>
  );
};

/* ---------- The story strip: sad child → four cards → happy child ---------- */

const RemCardShell: React.FC<{ n: number; icon: LucideIcon; title: string; sub: string; active: boolean; children: React.ReactNode }> = ({
  n,
  icon: Icon,
  title,
  sub,
  active,
  children,
}) => (
  <div
    className={`h-[196px] rounded-2xl bg-white border px-4 py-3.5 flex flex-col transition-shadow duration-300 ${
      active ? 'border-[#1E98B3] shadow-[0_0_0_4px_rgba(30,152,179,0.14),0_22px_44px_rgba(13,39,77,0.2)]' : 'border-[#DDE9EF] shadow-[0_10px_24px_rgba(13,39,77,0.08)]'
    }`}
  >
    <div className="flex items-center gap-2.5">
      <span className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center ${active ? 'bg-[#0D274D] text-[#5FE0F5]' : 'bg-[#E4F4F8] text-[#1E98B3]'}`}>
        <Icon className="w-[18px] h-[18px]" />
      </span>
      <span>
        <span className="block text-[10px] font-bold text-[#1E98B3]">{String(n).padStart(2, '0')}</span>
        <span className="block text-[15px] font-extrabold leading-tight text-[#0D274D]">{title}</span>
      </span>
    </div>
    <span className="mt-2.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#8A97A6]">{sub}</span>
    <div className="mt-1.5 flex-1 flex flex-col">{children}</div>
  </div>
);

/* the four cards of the chain: one key fact each, in a calm palette */
const REM_CARDS: { icon: LucideIcon; title: string; sub: string; body: () => React.ReactNode }[] = [
  {
    icon: ClipboardList,
    title: 'Quiz',
    sub: 'Weekly CCQ · Fractions',
    body: () => (
      <>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-display text-[40px] font-extrabold leading-none text-[#0D274D]">40%</span>
        </div>
        <span className="mt-auto text-[12px] font-semibold leading-snug text-[#5C6F84]">Below the pass mark, so the concept is flagged.</span>
      </>
    ),
  },
  {
    icon: Search,
    title: 'Identify',
    sub: 'Root cause',
    body: () => (
      <>
        <div className="mt-2 space-y-1.5">
          {[
            ['Division', 'Class 4'],
            ['LCM & HCF', 'Class 5'],
          ].map(([topic, cls]) => (
            <div key={topic} className="flex items-center justify-between rounded-lg bg-[#F4F8FA] px-2.5 py-1.5">
              <span className="text-[12.5px] font-bold text-[#0D274D]">{topic}</span>
              <span className="text-[10.5px] font-bold text-[#5C6F84]">{cls}</span>
            </div>
          ))}
        </div>
        <span className="mt-auto text-[12px] font-semibold leading-snug text-[#5C6F84]">Weak basics from older classes, taught again.</span>
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: 'Retest',
    sub: 'Same concept',
    body: () => (
      <>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-display text-[40px] font-extrabold leading-none text-[#1E98B3]">82%</span>
        </div>
        <span className="mt-auto text-[12px] font-semibold leading-snug text-[#5C6F84]">The gap is closed after remedial.</span>
      </>
    ),
  },
  {
    icon: BarChart3,
    title: 'Report',
    sub: 'Before & after',
    body: () => (
      <>
        <div className="mt-2 flex items-center gap-2 font-display font-extrabold leading-none">
          <span className="text-[22px] text-[#8A97A6]">40%</span>
          <span className="text-[16px] text-[#8A97A6]">→</span>
          <span className="text-[34px] text-[#1E98B3]">82%</span>
        </div>
        <span className="mt-auto text-[12px] font-semibold leading-snug text-[#5C6F84]">Shared with the class teacher and parents.</span>
      </>
    ),
  },
];

/* an arrow between two steps: always there, it brightens and pulses when its turn comes */
const RemArrow: React.FC<{ on: boolean }> = ({ on }) => (
  <motion.svg
    width="32"
    height="18"
    viewBox="0 0 34 18"
    className="shrink-0 overflow-visible"
    aria-hidden
    animate={on ? { scale: [1, 1.45, 1.25], x: [0, 4, 0] } : { scale: 1, x: 0 }}
    transition={on ? { duration: 0.5, ease: 'easeOut' } : { duration: 0.3 }}
  >
    <path
      d="M3 9 H27 M23 4 L30 9 L23 14"
      stroke={on ? '#0D274D' : '#1E98B3'}
      strokeWidth={on ? 3 : 2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={{ transition: 'stroke 0.3s, stroke-width 0.3s', filter: on ? 'drop-shadow(0 0 4px rgba(30,152,179,0.7))' : 'none' }}
    />
  </motion.svg>
);

/* the four points for schools, on the white note: a catchy line, then the detail */
const REM_POINTS: [LucideIcon, string, string][] = [
  [Users, 'Never left alone.', 'After 2 attempts, parents and teachers step in together.'],
  [Search, 'Every child is unique.', 'We find each one’s real root cause, not just the symptom.'],
  [UserCheck, 'One-to-one attention.', 'Remedial built around every single student.'],
  [Target, 'Exam-ready, always.', 'On track for school, internal and competitive exams.'],
];
/* strip geometry: child 150 · arrow 32 · card 186 … */
const REM_CHILD_W = 150;
const REM_ARROW_W = 32;
const REM_CARD_W = 186;
const REM_CARD_H = 196;
const remCardCentre = (i: number) => REM_CHILD_W + REM_ARROW_W + i * (REM_CARD_W + REM_ARROW_W) + REM_CARD_W / 2;

/* One quick build, then it holds still:
   heading → child → arrow → card → … → happy child → the loop → the note, point by point. */
const REM_CHAIN_AT = 0.5;
const REM_CHAIN_STEP = 0.12;
const remChain = (k: number) => REM_CHAIN_AT + k * REM_CHAIN_STEP; // k: 0 child, 1 arrow, 2 card … 10 happy child
const REM_LOOP_AT = remChain(10) + 0.15;
const REM_JINGLE_AT = remChain(10) + 0.45; // the happy child is in: the bulb jingles and glows
const REM_NOTE_AT = REM_JINGLE_AT + 1.0; // then the note
const remZoomIn = (delay: number) => ({
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: [0.6, 1.1, 1] },
  transition: { delay, duration: 0.45, ease: 'easeOut' as const, opacity: { delay, duration: 0.2 } },
});
const REM_POINT_STEP = 0.3;
const remArrowIn = (delay: number) => ({
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 },
  transition: { delay, duration: 0.22, ease: CURR_EASE },
});

const RemedialModuleSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  const xR = remCardCentre(2);
  const xI = remCardCentre(1);
  const stripW = 2 * REM_CHILD_W + 5 * REM_ARROW_W + 4 * REM_CARD_W;

  return (
    <div className="h-full flex flex-col justify-center px-10">
      {/* heading + the note for schools */}
      <div className="flex flex-col lg:flex-row lg:items-start gap-5 lg:gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <GroupTag g={mod.group} />
            <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
              Module {m + 1} of {tour.modules.length}
            </span>
            {mod.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1DC] px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#B7791F]">
                <Star className="w-3 h-3" /> {mod.badge}
              </span>
            )}
          </div>
          <motion.h2 {...currFlash(0.02)} className="mt-2 font-display text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">
            {mod.title}
          </motion.h2>
          {mod.headline && (
            <motion.div {...currFlash(0.12)} className="mt-1 font-display text-[19px] font-bold leading-[1.3] text-[#33475E]">
              {mod.headline}
            </motion.div>
          )}
          <motion.p {...currFlash(0.22)} className="mt-2 max-w-[520px] text-[13px] leading-[1.5] text-[#4A5C70]">
            {mod.lead}
          </motion.p>
        </div>

        {/* white note: why it matters — arrives last, point by point */}
        <motion.div
          {...currRise(REM_NOTE_AT)}
          className="relative w-full lg:w-[560px] shrink-0 rounded-2xl bg-white border border-[#E3ECF2] px-4 pt-3.5 pb-3 shadow-[0_18px_40px_rgba(13,39,77,0.12)]"
        >
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#0D274D] px-2.5 py-[3px] text-[9.5px] font-extrabold tracking-[0.16em] uppercase text-[#5FE0F5]">Why it matters</span>
            <span className="font-display text-[15px] font-extrabold text-[#0D274D]">
              No child is <span className="text-[#1E98B3]">left behind.</span>
            </span>
          </div>
          <ul className="mt-2.5 grid grid-cols-2 gap-2">
            {REM_POINTS.map(([Icon, hook, text], k) => (
              <motion.li
                key={hook}
                {...remZoomIn(REM_NOTE_AT + 0.35 + k * REM_POINT_STEP)}
                className="flex items-start gap-2 rounded-xl px-2.5 py-2 bg-[#F4F8FB] border border-[#E3ECF2]"
              >
                <span
                  className={`mt-[1px] w-7 h-7 shrink-0 rounded-lg flex items-center justify-center ${
                    k % 2 ? 'bg-[#1E98B3] text-white' : 'bg-[#0D274D] text-[#5FE0F5]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[13px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                  <span className="mt-0.5 block text-[10.5px] font-semibold leading-snug text-[#5C6F84]">{text}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <motion.div
            {...currRise(REM_NOTE_AT + 0.35 + REM_POINTS.length * REM_POINT_STEP)}
            className="mt-2.5 flex items-center justify-center gap-1.5 rounded-full bg-[#0D274D] px-3 py-1.5 text-[11.5px] font-extrabold text-white"
          >
            <GraduationCap className="w-4 h-4 text-[#5FE0F5]" /> Overall academic development of every child
          </motion.div>
        </motion.div>
      </div>

      {/* the chain, left to right, built one piece at a time */}
      <div className="mt-5 overflow-x-auto lg:overflow-visible">
        <div className="relative mx-auto pb-[58px]" style={{ width: stripW }}>
          <div className="flex items-center">
            {/* before */}
            <motion.div {...remZoomIn(remChain(0))} className="shrink-0 flex flex-col items-center" style={{ width: REM_CHILD_W }}>
              <RemedialStudent mood="sad" score={40} className="w-[150px] h-[146px]" />
              <span className="mt-1 rounded-full bg-[#EEF2F5] px-3 py-1 text-[11px] font-bold text-[#5C6F84] whitespace-nowrap">Stuck on Fractions</span>
            </motion.div>

            {REM_CARDS.map((c, i) => {
              const Body = c.body;
              return (
                <React.Fragment key={c.title}>
                  <motion.div {...remArrowIn(remChain(1 + i * 2))} className="shrink-0">
                    <RemArrow on={false} />
                  </motion.div>
                  <motion.div {...remZoomIn(remChain(2 + i * 2))} className="shrink-0" style={{ width: REM_CARD_W }}>
                    <RemCardShell n={i + 1} icon={c.icon} title={c.title} sub={c.sub} active={false}>
                      <Body />
                    </RemCardShell>
                  </motion.div>
                </React.Fragment>
              );
            })}

            <motion.div {...remArrowIn(remChain(9))} className="shrink-0">
              <RemArrow on={false} />
            </motion.div>
            {/* after */}
            <motion.div {...remZoomIn(remChain(10))} className="shrink-0 flex flex-col items-center" style={{ width: REM_CHILD_W }}>
              <RemedialStudent mood="happy" score={undefined} flicker flickerAt={REM_JINGLE_AT} className="w-[150px] h-[146px]" />
              <span className="mt-1 rounded-full bg-[#1E98B3] px-3 py-1 text-[11px] font-bold text-white whitespace-nowrap">Gap closed!</span>
            </motion.div>
          </div>

          {/* failed retest: down from Retest and back round to Identify */}
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: REM_LOOP_AT, duration: 0.3 }}
            className="absolute left-0 overflow-visible pointer-events-none"
            style={{ top: `calc(50% - 29px + ${REM_CARD_H / 2}px)` }}
            width={stripW}
            height="50"
            aria-hidden
          >
            <defs>
              <marker id="rem-loop-head" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0 L10 5 L0 10 z" fill="#5C6F84" />
              </marker>
            </defs>
            <path
              d={`M ${xR} 4 V 34 Q ${xR} 42 ${xR - 8} 42 H ${xI + 8} Q ${xI} 42 ${xI} 34 V 8`}
              fill="none"
              stroke="#8A97A6"
              strokeWidth={2}
              strokeDasharray="6 5"
              strokeLinecap="round"
              markerEnd="url(#rem-loop-head)"
            />
          </motion.svg>
          <motion.span
            {...currRise(REM_LOOP_AT)}
            className="absolute -translate-x-1/2 whitespace-nowrap rounded-full border border-[#DCE8F0] bg-white px-3 py-[3px] text-[10.5px] font-bold text-[#33475E] shadow-[0_6px_14px_rgba(13,39,77,0.08)]"
            style={{ left: (xR + xI) / 2, top: `calc(50% - 29px + ${REM_CARD_H / 2 + 30}px)` }}
          >
            <span className="text-[#1E98B3]">↻</span> Failed the retest? Back to Identify and round again
          </motion.span>
        </div>
      </div>
    </div>
  );
};

/* ---------- Professional Development overview: a teacher climbing the growth stairs (static) ---------- */

/* the build order for the picture (seconds after the slide opens) */
const PD_STAIR_AT = 0.45;
const PD_STAIR_STEP = 0.14;
const PD_LINE_AT = PD_STAIR_AT + 5 * PD_STAIR_STEP;
const PD_TEACHER_AT = PD_LINE_AT + 0.55;
const PD_BANNER_AT = PD_TEACHER_AT + 0.6;
const PD_CARDS_AT = PD_BANNER_AT + 0.3;
/* the growth loop on the right: four stops round one cycle */
const PD_LOOP_W = 600;
const PD_LOOP_H = 420;
const PD_STATION_W = 168;
const PD_LOOP: [number, number][] = [
  [130, 100],
  [470, 100],
  [470, 330],
  [130, 330],
];
/* arrowheads half-way along each side, pointing clockwise */
const PD_LOOP_ARROWS: [number, number, number][] = [
  [300, 100, 0],
  [470, 215, 90],
  [300, 330, 180],
  [130, 215, 270],
];
/* [feature index for the icon, label, short note] */
const PD_STATIONS: [number, string, string][] = [
  [0, 'Observe', 'Classroom & SPA'],
  [2, 'Right role', 'Strengths matched'],
  [3, 'Set goals', 'Followed till met'],
  [5, 'Report', 'Growth, term by term'],
];
const PD_LOOP_AT = PD_CARDS_AT + 0.3;
const pdStationAt = (k: number) => PD_LOOP_AT + 0.1 + k * 0.25;
const PD_CENTRE_AT = pdStationAt(PD_STATIONS.length) + 0.05;
const pdGrowUp = (delay: number) => ({
  style: { transformBox: 'fill-box' as const, transformOrigin: 'bottom' },
  initial: { scaleY: 0 },
  animate: { scaleY: 1 },
  transition: { delay, duration: 0.35, ease: CURR_EASE },
});

/* A picture built once: steps rising left to right, each a stage of the teacher's growth,
   the growth line drawing up them, then the teacher on the top step, and the school behind. */
const PdIllustration = () => {
  const steps: [string, string][] = [
    ['Observed', '#CFE9F0'],
    ['Coached', '#A6D9E5'],
    ['Goals set', '#6EC1D4'],
    ['Growing', '#2FA6C0'],
    ['Leading', '#1E7FA0'],
  ];
  const STEP_W = 62;
  const STEP_H = 26;
  const BASE = 236;
  const topX = 40 + 4 * STEP_W; // left edge of the top step
  const topY = BASE - 5 * STEP_H; // its top surface
  return (
    <svg viewBox="0 -12 440 274" className="w-full max-w-[440px] h-auto" aria-hidden>
      <ellipse cx="210" cy="244" rx="190" ry="10" fill="#0D274D" opacity="0.06" />

      {/* the school, behind */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 0.3, duration: 0.5 }} transform="translate(152 22) scale(0.7)">
        <rect x="300" y="44" width="96" height="86" rx="4" fill="#E4EEF4" />
        <path d="M292 48 L348 18 L404 48 Z" fill="#D3E2EB" />
        <circle cx="348" cy="36" r="7" fill="#FFFFFF" stroke="#C3D5E0" />
        {[312, 340, 368].map((x) => (
          <rect key={x} x={x} y="62" width="16" height="16" rx="2" fill="#FFFFFF" />
        ))}
        {[312, 368].map((x) => (
          <rect key={x} x={x} y="92" width="16" height="16" rx="2" fill="#FFFFFF" />
        ))}
        <rect x="340" y="96" width="16" height="34" rx="2" fill="#C3D5E0" />
        <path d="M348 18 V2" stroke="#8FA6B5" strokeWidth="1.5" />
        <path d="M348 3 L362 7 L348 11 Z" fill="#1E98B3" />
      </motion.g>

      {/* growth line rising with the stairs */}
      <defs>
        <clipPath id="pd-line-reveal">
          <motion.rect x="0" y="-12" height="274" initial={{ width: 0 }} animate={{ width: 320 }} transition={{ delay: PD_LINE_AT, duration: 0.55, ease: 'easeInOut' }} />
        </clipPath>
      </defs>
      <g clipPath="url(#pd-line-reveal)">
        <path d="M38 214 C 110 200, 150 176, 200 150 S 270 100, 300 78" fill="none" stroke="#F4B000" strokeWidth="2.4" strokeDasharray="5 5" strokeLinecap="round" />
        <path d="M292 72 L303 76 L297 86" fill="none" stroke="#F4B000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* the stairs */}
      {steps.map(([label, color], i) => {
        const x = 40 + i * STEP_W;
        const h = (i + 1) * STEP_H;
        return (
          <motion.g key={label} {...pdGrowUp(PD_STAIR_AT + i * PD_STAIR_STEP)}>
            <rect x={x} y={BASE - h} width={STEP_W} height={h} fill={color} />
            <rect x={x} y={BASE - h} width={STEP_W} height="5" fill="#FFFFFF" opacity="0.55" />
            <text x={x + STEP_W / 2} y={BASE - h + 18} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={i < 2 ? '#0D274D' : '#FFFFFF'}>
              {label}
            </text>
          </motion.g>
        );
      })}
      <line x1="34" y1={BASE} x2={40 + 5 * STEP_W + 6} y2={BASE} stroke="#B9CCD8" strokeWidth="2" strokeLinecap="round" />
      <text x="44" y={BASE + 16} fontSize="9" fontWeight="700" fill="#8A97A6">Day 1</text>
      <text x={40 + 5 * STEP_W} y={BASE + 16} textAnchor="end" fontSize="9" fontWeight="700" fill="#8A97A6">Every term</text>

      {/* the teacher on the top step: a real photo, cut out as a round portrait */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: [0.5, 1.1, 1] }}
        transition={{ delay: PD_TEACHER_AT, duration: 0.5, ease: 'easeOut', opacity: { delay: PD_TEACHER_AT, duration: 0.2 } }}
      >
        <defs>
          <clipPath id="pd-teacher-clip">
            <circle cx={topX + STEP_W / 2} cy={topY - 54} r="50" />
          </clipPath>
        </defs>
        <ellipse cx={topX + STEP_W / 2} cy={topY - 1} rx="26" ry="3" fill="#0D274D" opacity="0.18" />
        <circle cx={topX + STEP_W / 2} cy={topY - 54} r="55" fill="#1E98B3" />
        <circle cx={topX + STEP_W / 2} cy={topY - 54} r="52" fill="#FFFFFF" />
        <image
          href={teacherPhoto}
          x={topX + STEP_W / 2 - 140 * 0.8}
          y={topY - 54 - 58 * 0.8}
          width={223 * 0.8}
          height={175 * 0.8}
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#pd-teacher-clip)"
        />
        {/* star badge: jingles once the teacher is up */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, -18, 16, -10, 6, 0] }}
          transition={{ delay: PD_TEACHER_AT + 0.45, duration: 0.7, ease: 'easeInOut' }}
        >
          <circle cx={topX + STEP_W / 2 + 40} cy={topY - 94} r="12" fill="#FFD43B" stroke="#FFFFFF" strokeWidth="2.5" />
          <path
            transform={`translate(${topX + STEP_W / 2 + 40 - 7} ${topY - 94 - 7}) scale(0.58)`}
            d="M12 1 l3.2 6.6 7.2 1 -5.2 5 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.2 -5 7.2 -1 z"
            fill="#B7791F"
          />
        </motion.g>
      </motion.g>
      {/* small growth chart card */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }} transform="translate(36 40)">
        <rect width="120" height="74" rx="10" fill="#FFFFFF" stroke="#DCE7EE" />
        <text x="10" y="17" fontSize="8.5" fontWeight="800" fill="#5C6F84" letterSpacing="0.6">GROWTH</text>
        {[28, 40, 52, 46, 62].map((v, i) => (
          <motion.rect
            key={i}
            {...pdGrowUp(0.4 + i * 0.06)}
            x={12 + i * 20}
            y={66 - v * 0.7}
            width="12"
            height={v * 0.7}
            rx="2"
            fill={i === 4 ? '#1E98B3' : '#BFE3EC'}
          />
        ))}
        <text x="108" y="17" textAnchor="end" fontSize="9" fontWeight="800" fill="#2F8A5B">▲ 34%</text>
      </motion.g>
    </svg>
  );
};

const PdModuleSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-10 px-10">
      {/* left: heading + the picture */}
      <div className="w-full lg:w-[500px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F4F8] px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#1E98B3]">
            For teachers
          </span>
        </div>
        <motion.h2 {...currFlash(0.02)} className="mt-2 font-display text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">
          {mod.title}
        </motion.h2>
        {mod.headline && (
          <motion.div {...currFlash(0.12)} className="mt-1.5 font-display text-[19px] font-bold leading-[1.3] text-[#33475E]">
            {mod.headline}
          </motion.div>
        )}
        <div className="mt-3">
          <PdIllustration />
        </div>
        <motion.div {...currFlash(PD_BANNER_AT)} className="mt-1 rounded-xl bg-[#0D274D] px-4 py-2.5 text-center font-display text-[14px] font-bold leading-snug text-white">
          <span className="text-[#5FE0F5]">Elevate 360</span> elevates the teacher — and the teacher <span className="text-[#FFD43B]">elevates the school.</span>
        </motion.div>
      </div>

      {/* right: the growth loop, as a picture */}
      <div className="w-full flex-1 min-w-0 flex flex-col items-center">
        <motion.div {...currFlash(PD_CARDS_AT)} className="font-display text-[24px] font-extrabold tracking-[-0.01em] text-[#0D274D]">
          Observe. Coach. Grow. <span className="text-[#1E98B3]">Repeat.</span>
        </motion.div>
        <div className="relative mt-4 shrink-0" style={{ width: PD_LOOP_W, height: PD_LOOP_H }}>
          <svg width={PD_LOOP_W} height={PD_LOOP_H} className="absolute inset-0" aria-hidden>
            <motion.rect
              x={PD_LOOP[0][0]}
              y={PD_LOOP[0][1]}
              width={PD_LOOP[1][0] - PD_LOOP[0][0]}
              height={PD_LOOP[2][1] - PD_LOOP[0][1]}
              rx="70"
              fill="none"
              stroke="#BFE3EC"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: PD_LOOP_AT, duration: 1, ease: 'easeInOut' }}
            />
            {PD_LOOP_ARROWS.map(([x, y, rot], k) => (
              <motion.g
                key={k}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: pdStationAt(k) + 0.2, duration: 0.2 }}
                transform={`translate(${x} ${y}) rotate(${rot})`}
              >
                <circle r="12" fill="#FFFFFF" stroke="#BFE3EC" strokeWidth="1.5" />
                <path d="M-3.5 -5.5 L5.5 0 L-3.5 5.5 Z" fill="#1E98B3" />
              </motion.g>
            ))}
          </svg>

          {/* the four stops */}
          {PD_STATIONS.map(([fi, label, sub], k) => {
            const Icon = mod.feats[fi].icon;
            const [x, y] = PD_LOOP[k];
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: [0.6, 1.08, 1] }}
                transition={{ delay: pdStationAt(k), duration: 0.45, ease: 'easeOut', opacity: { delay: pdStationAt(k), duration: 0.2 } }}
                className="absolute flex flex-col items-center text-center rounded-2xl bg-white border border-[#E3ECF2] px-3 py-3 shadow-[0_14px_30px_rgba(13,39,77,0.12)]"
                style={{ width: PD_STATION_W, left: x - PD_STATION_W / 2, top: y - 56 }}
              >
                <span className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${k % 2 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'}`}>
                  <Icon className="w-6 h-6" />
                </span>
                <span className="mt-2 text-[15px] font-extrabold leading-tight text-[#0D274D]">{label}</span>
                <span className="text-[11.5px] font-semibold text-[#5C6F84]">{sub}</span>
              </motion.div>
            );
          })}

          {/* the centre: it never stops */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: [0.6, 1.08, 1] }}
            transition={{ delay: PD_CENTRE_AT, duration: 0.45, ease: 'easeOut', opacity: { delay: PD_CENTRE_AT, duration: 0.2 } }}
            className="absolute flex flex-col items-center justify-center text-center rounded-full bg-gradient-to-br from-[#1E98B3] to-[#0D274D] text-white shadow-[0_20px_44px_rgba(13,39,77,0.28)] ring-8 ring-white"
            style={{ width: 132, height: 132, left: PD_LOOP_W / 2 - 66, top: PD_LOOP_H / 2 - 66 }}
          >
            <RotateCcw className="w-6 h-6 text-[#5FE0F5]" />
            <span className="mt-1 font-display text-[16px] font-extrabold leading-tight">Every term</span>
            <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#BFE9F2]">Every teacher</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
/* ---------- Curriculum Performance overview: annual plan → weekly plan → coverage → who's on track ---------- */

const CURR_STEPS: [LucideIcon, string, string][] = [
  [BookOpen, 'Annual plan', 'The whole year’s syllabus, mapped once'],
  [ClipboardCheck, 'Plan of the Week', 'Created by the teacher, every week'],
  [BarChart2, 'Curriculum tracker', 'What is covered, section-wise'],
];

/* the weekly rhythm behind every plan */
const CURR_RHYTHM: [LucideIcon, string, string][] = [
  [BookOpen, 'Plan', 'By teacher'],
  [Eye, 'Review', 'By head'],
  [Presentation, 'Implement', 'In class'],
  [BarChart2, 'Track', 'Coverage'],
  [Users, 'Discuss', 'Face to face'],
  [BarChart3, 'Audit', 'For leaders'],
];

const CURR_TEACHERS: [string, string, number, 'lag' | 'on' | 'ahead'][] = [
  ['Ms. Rao', 'Grade 8A', 92, 'on'],
  ['Mr. Khan', 'Grade 8B', 64, 'lag'],
  ['Ms. Iyer', 'Grade 8C', 100, 'ahead'],
];
const CURR_STATUS = {
  lag: ['Lagging', 'bg-[#FDECEA] text-[#C0392B]', '#E07B6A'],
  on: ['On track', 'bg-[#E4F4F8] text-[#17839B]', '#1E98B3'],
  ahead: ['Progressing', 'bg-[#E1F5EC] text-[#2F8A5B]', '#3E9E6B'],
} as const;

/* one quick build when the slide opens, then everything holds still */
const CURR_EASE = [0.22, 1, 0.36, 1] as const;
const currFlash = (delay: number) => ({
  initial: { opacity: 0, x: -60, filter: 'blur(6px)' },
  animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.38, ease: CURR_EASE },
});
const currRise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.32, ease: CURR_EASE },
});
const currPop = (delay: number) => ({
  initial: { opacity: 0, scale: 0.4 },
  animate: { opacity: 1, scale: 1 },
  transition: { delay, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] as const },
});
const CURR_AUDIT_AT = 0.42; // the audit card, after the three lines of text
const CURR_CIRCLE_STEP = 0.09;
const CURR_RIGHT_AT = CURR_AUDIT_AT + 0.14 + CURR_RHYTHM.length * CURR_CIRCLE_STEP; // the right graph starts once the circles are in
const CURR_RIGHT_STEP = 0.08;

const CurriculumModuleSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  const r = (k: number) => CURR_RIGHT_AT + k * CURR_RIGHT_STEP;
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-10 px-10">
      {/* left: heading (half the slide) */}
      <div className="w-full lg:flex-1 lg:basis-0 min-w-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        {mod.badge && (
          <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#FDF1DC] px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#B7791F]">
            <Star className="w-3 h-3" /> {mod.badge}
          </span>
        )}
        <motion.h2 {...currFlash(0.02)} className="mt-2 font-display text-[44px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">
          {mod.title}
        </motion.h2>
        {mod.headline && (
          <motion.div {...currFlash(0.12)} className="mt-2 font-display text-[22px] font-bold leading-[1.3] text-[#33475E]">
            {mod.headline}
          </motion.div>
        )}
        <motion.p {...currFlash(0.22)} className="mt-2 text-[15px] font-semibold leading-[1.5] text-[#4A5C70]">
          {mod.lead}
        </motion.p>

        {/* the curriculum audit: circles arrive one by one */}
        <motion.div
          {...currRise(CURR_AUDIT_AT)}
          className="mt-6 rounded-2xl bg-white border border-[#DCE8F0] px-4 pt-4 pb-4 shadow-[0_14px_32px_rgba(13,39,77,0.1)]"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D274D] px-3 py-1 text-[12px] font-extrabold tracking-[0.14em] uppercase text-[#5FE0F5]">
            <ClipboardCheck className="w-3.5 h-3.5" /> Curriculum audit
          </span>
          <div className="mt-4 flex items-start">
            {CURR_RHYTHM.map(([Icon, t, d], i) => {
              const at = CURR_AUDIT_AT + 0.14 + i * CURR_CIRCLE_STEP;
              return (
                <React.Fragment key={t}>
                  <motion.div {...currPop(at)} className="w-[72px] shrink-0 flex flex-col items-center text-center">
                    <span
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-[0_8px_18px_rgba(13,39,77,0.2)] ${
                        i % 2 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="mt-2 text-[15px] font-extrabold leading-tight text-[#0D274D]">{t}</span>
                    <span className="mt-0.5 text-[11.5px] font-semibold leading-tight text-[#5C6F84]">{d}</span>
                  </motion.div>
                  {i < CURR_RHYTHM.length - 1 && (
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: at + 0.06, duration: 0.18, ease: 'easeOut' }}
                      className="flex-1 mt-[23px] h-[2px] bg-[#9FD3E0] origin-left"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* right: the flow (the other half), built piece by piece */}
      <div className="w-full lg:flex-1 lg:basis-0 min-w-0 flex flex-col items-center">
        {/* plan → week → track */}
        <div className="w-full flex items-stretch">
          {CURR_STEPS.map(([Icon, t, d], i) => (
            <React.Fragment key={t}>
              <motion.div
                {...currRise(r(i * 2))}
                className="flex-1 rounded-2xl bg-white border border-[#E3ECF2] px-4 py-3.5 shadow-[0_10px_24px_rgba(13,39,77,0.08)]"
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${i === 1 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <div className="mt-2.5 text-[16px] font-extrabold leading-tight text-[#0D274D]">{t}</div>
                <div className="mt-1 text-[12px] leading-snug text-[#5C6F84]">{d}</div>
              </motion.div>
              {i < CURR_STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: r(i * 2 + 1), duration: 0.2 }}
                  className="w-9 shrink-0 flex items-center justify-center"
                >
                  <ArrowRight className="w-5 h-5 text-[#1E98B3]" />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: r(5), duration: 0.2 }}
          className="h-8 flex items-center text-[#1E98B3] text-[20px] leading-none"
        >
          ↓
        </motion.div>

        {/* who is on track */}
        <motion.div
          {...currRise(r(6))}
          className="w-full rounded-2xl bg-white border border-[#E3ECF2] px-5 py-4 shadow-[0_14px_32px_rgba(13,39,77,0.1)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-extrabold text-[#0D274D]">Every teacher, at a glance</span>
            <span className="text-[11px] font-semibold text-[#8A97A6]">Science · this week</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {CURR_TEACHERS.map(([name, sec, pct, st], ti) => {
              const [label, pill, color] = CURR_STATUS[st];
              return (
                <div key={name} className="flex items-center gap-3">
                  <span className="w-[150px] shrink-0 text-[12.5px] font-bold text-[#0D274D]">
                    {name} <span className="font-semibold text-[#8A97A6]">· {sec}</span>
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-[#EDF2F5]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: r(7) + ti * 0.05, duration: 0.45, ease: CURR_EASE }}
                    />
                  </div>
                  <span className="w-10 text-right text-[12px] font-bold tabular-nums text-[#33475E]">{pct}%</span>
                  <span className={`w-[92px] text-center rounded-full py-[3px] text-[11px] font-bold ${pill}`}>{label}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: r(8), duration: 0.2 }}
          className="h-8 flex items-center text-[#1E98B3] text-[20px] leading-none"
        >
          ↓
        </motion.div>

        {/* what it leads to */}
        <div className="w-full grid grid-cols-2 gap-4">
          {(
            [
              [Award, 'Teacher appraisal', 'Fair, based on real delivery'],
              [Target, 'Plan for exams', 'Know what’s ready before the test'],
            ] as [LucideIcon, string, string][]
          ).map(([Icon, t, d], k) => (
            <motion.div
              key={t}
              {...currRise(r(9 + k))}
              className="flex items-center gap-3 rounded-2xl bg-[#0D274D] px-4 py-3 text-white shadow-[0_12px_26px_rgba(13,39,77,0.22)]"
            >
              <span className="w-10 h-10 shrink-0 rounded-xl bg-white/10 text-[#5FE0F5] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <span>
                <span className="block text-[15px] font-extrabold leading-tight">{t}</span>
                <span className="block text-[11.5px] text-[#BFD3E4]">{d}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};


const ModuleSlide: React.FC<{ m: number; go: (i: number) => void; tour: TourConfig; idx: IdxFn }> = ({ m, go, tour, idx }) => {
  const mod = tour.modules[m];
  if (mod.render) {
    const Custom = mod.render;
    return <Custom m={m} tour={tour} />;
  }
  if (mod.layout === 'orbit') return <OrbitModuleSlide m={m} tour={tour} />;
  if (mod.layout === 'showcase') return <ShowcaseModuleSlide m={m} tour={tour} />;
  if (mod.layout === 'qbank') return <QbankModuleSlide m={m} tour={tour} />;
  if (mod.layout === 'remedial') return <RemedialModuleSlide m={m} tour={tour} />;
  if (mod.layout === 'pd') return <PdModuleSlide m={m} tour={tour} />;
  if (mod.layout === 'curriculum') return <CurriculumModuleSlide m={m} tour={tour} />;
  const Icon = mod.icon;
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-12 px-14">
      <div className="w-full lg:w-[470px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="text-[11.5px] font-bold text-[#8A97A6]">Module {m + 1} of {tour.modules.length}</span>
        </div>
        <span className="mt-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white flex items-center justify-center shadow-[0_14px_30px_rgba(30,111,192,0.3)]">
          <Icon className="w-8 h-8" />
        </span>
        {mod.badge && (
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FDF1DC] px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-[#B7791F]">
            <Star className="w-3.5 h-3.5" /> {mod.badge}
          </div>
        )}
        <h2 className="mt-3 font-display text-[50px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2>
        {mod.headline && <div className="mt-2 font-display text-[21px] font-bold leading-[1.3] text-[#33475E]">{mod.headline}</div>}
        <p className="mt-4 text-[15.5px] leading-[1.6] text-[#4A5C70]">{mod.lead}</p>
      </div>
      <div className="w-full flex-1 min-w-0 space-y-4">
        <div>
          <div className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-[#8A97A6]">What’s inside</div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {mod.feats.map((f, i) => {
              const FIcon = f.icon;
              return (
                <motion.button
                  key={f.title}
                  type="button"
                  onClick={() => go(idx(m, i))}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.35 }}
                  className="group flex items-center gap-3 rounded-xl bg-white border border-[#DDE9EF] px-3.5 py-3 text-left shadow-[0_6px_16px_rgba(13,39,77,0.06)] hover:border-[#1E98B3] transition-colors cursor-pointer"
                >
                  <span className="w-9 h-9 shrink-0 rounded-xl bg-[#E4F4F8] text-[#1E98B3] flex items-center justify-center">
                    <FIcon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10.5px] font-bold text-[#1E98B3]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="block text-[14px] font-bold leading-tight text-[#0D274D]">{f.title}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#1E98B3] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </motion.button>
              );
            })}
          </div>
        </div>
        {mod.extra && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {mod.extra}
          </motion.div>
        )}
      </div>
    </div>
  );
};

const FeatureSlide: React.FC<{ m: number; f: number; go: (i: number) => void; tour: TourConfig; idx: IdxFn }> = ({
  m,
  f,
  go,
  tour,
  idx,
}) => {
  const mod = tour.modules[m];
  const feat = mod.feats[f];
  const Screen = feat.screen ?? (() => null);
  const FIcon = feat.icon;
  const nextFeat = mod.feats[f + 1];
  const nextMod = tour.modules[m + 1];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-10 px-14">
      <div className="w-full lg:w-[360px] shrink-0">
        <div className="text-[11.5px] font-bold tracking-[0.18em] uppercase text-[#1E98B3]">{mod.title}</div>
        <div className="mt-5 flex items-baseline gap-2 font-display">
          <span className="text-[44px] font-extrabold leading-none text-[#0D274D]">{String(f + 1).padStart(2, '0')}</span>
          <span className="text-[18px] font-bold text-[#A3B1BF]">/ {String(mod.feats.length).padStart(2, '0')}</span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="w-11 h-11 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center">
            <FIcon className="w-5 h-5" />
          </span>
          <h3 className="font-display text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0D274D]">{feat.title}</h3>
        </div>
        <p className={`mt-4 leading-[1.6] text-[#4A5C70] ${feat.desc.length > 160 ? 'text-[14.5px]' : 'text-[17px]'}`}>{feat.desc}</p>
        <div className="mt-6 flex gap-1.5">
          {mod.feats.map((x, i) => (
            <button
              key={x.title}
              type="button"
              aria-label={x.title}
              onClick={() => go(idx(m, i))}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${i === f ? 'w-8 bg-[#1E98B3]' : 'w-3 bg-[#CFDDE6] hover:bg-[#9FC3D3]'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(idx(m, f) + 1)}
          className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#5C6F84] hover:text-[#1E98B3] transition-colors cursor-pointer"
        >
          Up next: <b className="text-[#0D274D]">{nextFeat ? nextFeat.title : nextMod ? nextMod.title : 'Wrap-up'}</b>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="w-full overflow-x-auto lg:overflow-visible">
        <AppWindow mod={mod} active={f} onPick={(i) => go(idx(m, i))}>
          <Screen />
        </AppWindow>
      </div>
    </div>
  );
};

/* =====================================================================
   THE OVERLAY
===================================================================== */

const useStageScale = () => {
  const [scale, setScale] = useState<number | null>(null);
  useLayoutEffect(() => {
    const fit = () => setScale(window.innerWidth >= 1024 ? Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H) : null);
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return scale;
};

/* Netlify adds a "Powered by Netlify" badge (about 190 × 50 screen pixels) to the bottom-right corner
   of the live site. The stage is scaled to the window, so the footer's right padding is worked out in
   stage pixels to keep the arrows left of the badge at every screen size. */
const BADGE_SCREEN_W = 200;
const useBadgeSafePad = () => {
  const [pad, setPad] = useState(230);
  const elRef = useRef<HTMLElement | null>(null);
  const measure = useCallback(() => {
    const el = elRef.current;
    if (!el || !el.offsetWidth) return;
    let s = el.getBoundingClientRect().width / el.offsetWidth;
    if (window.parent !== window) {
      try {
        s *= window.parent.innerWidth / window.innerWidth;
      } catch {
        /* not our frame */
      }
    }
    if (s > 0) setPad(Math.max(230, Math.ceil(BADGE_SCREEN_W / s) + 32));
  }, []);
  useEffect(() => {
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);
  const ref = useCallback(
    (el: HTMLElement | null) => {
      elRef.current = el;
      if (!el) return;
      measure();
      window.setTimeout(measure, 900); // again once the opening zoom has finished
    },
    [measure],
  );
  return [ref, pad] as const;
};
const AUTO_BACK_S = 5;

export const SectionTour: React.FC<{ tour: TourConfig; open: boolean; onClose: () => void }> = ({ tour, open, onClose }) => {
  const SLIDES = useMemo(() => buildSlides(tour.modules), [tour]);
  const [footRef, footPad] = useBadgeSafePad();
  const idx: IdxFn = useCallback(
    (m, f) => SLIDES.findIndex((s) => (f === undefined ? s.kind === 'module' && s.m === m : s.kind === 'feature' && s.m === m && s.f === f)),
    [SLIDES],
  );
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const scale = useStageScale();

  const go = useCallback((i: number) => {
    setState(([cur]) => [Math.max(0, Math.min(SLIDES.length - 1, i)), i >= cur ? 1 : -1]);
  }, [SLIDES]);

  useEffect(() => {
    if (open) setState([0, 1]);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') setState(([c]) => { if (c >= SLIDES.length - 1) { window.setTimeout(onClose, 0); return [c, 1]; } return [c + 1, 1]; });
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') setState(([c]) => [Math.max(0, c - 1), -1]);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, SLIDES]);

  const slide = SLIDES[Math.min(index, SLIDES.length - 1)];
  const curModule = slide.kind === 'module' || slide.kind === 'feature' ? slide.m : -1;
  const progress = SLIDES.length > 1 ? (index / (SLIDES.length - 1)) * 100 : 100;
  const isLast = index >= SLIDES.length - 1;

  /* On the last slide, count down and return to the pillars on its own. */
  const [left, setLeft] = useState(AUTO_BACK_S);
  useEffect(() => {
    setLeft(AUTO_BACK_S);
    if (!open || !isLast) return;
    // let the last page finish building, then count the pause
    const buildMs = (tour.modules[tour.modules.length - 1].buildS ?? 0) * 1000;
    let t = 0;
    const start = window.setTimeout(() => {
      t = window.setInterval(() => setLeft((s) => s - 1), 1000);
    }, buildMs);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(t);
    };
  }, [open, isLast, index, tour]);
  useEffect(() => {
    if (open && isLast && left <= 0) onClose();
  }, [left, open, isLast, onClose]);

  const where = useMemo(() => {
    if (slide.kind === 'end') return 'Wrap-up';
    const mod = tour.modules[slide.m];
    return slide.kind === 'module' ? `${mod.title} · overview` : `${mod.title} · ${slide.f + 1} of ${mod.feats.length}`;
  }, [slide, tour]);

  const body = (
    <div className="relative flex flex-col" style={scale ? { width: STAGE_W, height: STAGE_H } : { minHeight: '100%' }}>
      {/* header */}
      <header className="h-[68px] shrink-0 flex items-center gap-4 px-8">
        <span className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white flex items-center justify-center">
            <tour.icon className="w-5 h-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[16px] font-extrabold text-[#0D274D]">{tour.title}</span>
            <span className="block text-[9.5px] font-bold tracking-[0.16em] uppercase text-[#1E98B3]">{tour.tagline}</span>
          </span>
        </span>
        <nav className="hidden lg:flex flex-1 justify-center gap-1" aria-label={`${tour.title} modules`}>
          {tour.modules.map((mod, m) => (
            <button
              key={mod.key}
              type="button"
              onClick={() => go(idx(m))}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                m === curModule
                  ? 'bg-[#0D274D] text-white'
                  : m < curModule || slide.kind === 'end'
                    ? 'text-[#1E98B3] hover:bg-white'
                    : 'text-[#8A97A6] hover:bg-white hover:text-[#0D274D]'
              }`}
            >
              {mod.title.replace('Assessment Centre · ', '')}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close the ${tour.title} tour`}
          className="ml-auto lg:ml-0 w-10 h-10 shrink-0 rounded-full bg-white border border-[#DDE9EF] text-[#0D274D] flex items-center justify-center hover:border-[#1E98B3] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* slide */}
      <div className="relative flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 60 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -60 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={scale ? 'absolute inset-0' : 'py-6'}
          >
            {slide.kind === 'module' && <ModuleSlide m={slide.m} go={go} tour={tour} idx={idx} />}
            {slide.kind === 'feature' && <FeatureSlide m={slide.m} f={slide.f} go={go} tour={tour} idx={idx} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* footer */}
      <footer ref={footRef} className="h-[68px] shrink-0 flex items-center gap-5 pl-8" style={{ paddingRight: footPad }}>
        <span className="w-[240px] text-[12.5px] font-semibold text-[#5C6F84] truncate">{where}</span>
        {isLast ? (
          <motion.span
            key="closing"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 truncate text-center font-display text-[16px] font-extrabold text-[#0D274D]"
          >
            {tour.endLine}
          </motion.span>
        ) : (
          <>
            <div className="flex-1 h-1.5 rounded-full bg-[#DCE7EE] overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0] transition-[width] duration-500" style={{ width: `${progress}%` }} />
            </div>
            <span className="text-[12px] font-bold tabular-nums text-[#8A97A6]">
              {index + 1} / {SLIDES.length}
            </span>
          </>
        )}
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous"
          className="w-11 h-11 rounded-full bg-white border border-[#DDE9EF] text-[#0D274D] flex items-center justify-center hover:border-[#1E98B3] disabled:opacity-40 disabled:cursor-default cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        {isLast ? (
          <>
            <button
              type="button"
              onClick={() => go(0)}
              className="inline-flex items-center gap-2 rounded-full border border-[#0D274D]/20 bg-white px-4 h-11 text-[13px] font-bold text-[#0D274D] hover:border-[#1E98B3] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Watch again
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next"
            className="w-11 h-11 rounded-full bg-[#0D274D] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.3)] hover:bg-[#123566] cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </footer>
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${tour.title} — what's inside`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-0 z-[1000] p3-sheen-bg ${scale ? 'overflow-hidden' : 'overflow-y-auto'}`}
        >
          <span className="p3-sheen-blob left-[-8%] top-[-12%] w-[46%] h-[70%] bg-[#CFE7F3]" />
          <span className="p3-sheen-blob right-[-6%] bottom-[-10%] w-[40%] h-[60%] bg-[#DCE1E7]" style={{ animationDelay: '-3s' }} />
          {scale ? (
            <div
              className="absolute top-1/2 left-1/2 origin-center"
              style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
            >
              {body}
            </div>
          ) : (
            body
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* =====================================================================
   A PILLAR MODULE AS A BROCHURE PAGE
   The same module slide as in the tour, laid on the scrolling brochure:
   one full-screen page per module. It builds when scrolled into view.
===================================================================== */

export const tourPageId = (modKey: string) => `page-${modKey}`;

export const TourModulePage: React.FC<{
  tour: TourConfig;
  m: number;
  prevId?: string;
  nextId?: string;
  onNavigatePage: (id: string) => void;
}> = ({ tour, m, prevId, nextId, onNavigatePage }) => {
  const mod = tour.modules[m];
  const id = tourPageId(mod.key);
  const SLIDES = useMemo(() => buildSlides(tour.modules), [tour]);
  const idx: IdxFn = useCallback(
    (mm, f) => SLIDES.findIndex((s) => (f === undefined ? s.kind === 'module' && s.m === mm : s.kind === 'feature' && s.m === mm && s.f === f)),
    [SLIDES],
  );
  const go = useCallback(
    (i: number) => {
      const s = SLIDES[i];
      if (s && (s.kind === 'module' || s.kind === 'feature')) onNavigatePage(tourPageId(tour.modules[s.m].key));
    },
    [SLIDES, tour, onNavigatePage],
  );

  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [footRef, footPad] = useBadgeSafePad();
  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      isPortraitScreen() ? REVEAL_IO : { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  const [scale, setScale] = useState<number | null>(null);
  const [pageH, setPageH] = useState(0);
  useLayoutEffect(() => {
    const fit = () => {
      const h = pageViewH();
      setPageH(h);
      setScale(window.innerWidth >= 1024 ? Math.min(document.documentElement.clientWidth / STAGE_W, h / STAGE_H) : null);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const isLast = m === tour.modules.length - 1;
  const progress = ((m + 1) / tour.modules.length) * 100;

  const body = (
    <div className="relative flex flex-col" style={scale ? { width: STAGE_W, height: STAGE_H } : undefined}>
      {/* room for the brochure's floating top bar */}
      <div className="h-[68px] shrink-0" aria-hidden />

      {/* the module itself */}
      <div className={`relative flex-1 min-h-0 ${scale ? 'overflow-hidden' : 'py-6'}`}>
        {shown && (
          <div className={scale ? 'absolute inset-0' : ''}>
            <ModuleSlide m={m} go={go} tour={tour} idx={idx} />
          </div>
        )}
      </div>

      {/* footer: where we are, and on to the next page */}
      <footer ref={footRef} className="h-[68px] shrink-0 flex items-center gap-5 pl-8" style={{ paddingRight: footPad }}>
        <span className="w-[240px] text-[12.5px] font-semibold text-[#5C6F84] truncate">
          {tour.title} · {m + 1} of {tour.modules.length}
        </span>
        {isLast ? (
          <span className="flex-1 truncate text-center font-display text-[16px] font-extrabold text-[#0D274D]">{tour.endLine}</span>
        ) : (
          <div className="flex-1 h-1.5 rounded-full bg-[#DCE7EE] overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0]" style={{ width: `${progress}%` }} />
          </div>
        )}
        <button
          type="button"
          onClick={() => prevId && onNavigatePage(prevId)}
          disabled={!prevId}
          aria-label="Previous page"
          className="w-11 h-11 rounded-full bg-white border border-[#DDE9EF] text-[#0D274D] flex items-center justify-center hover:border-[#1E98B3] disabled:opacity-40 disabled:cursor-default cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => nextId && onNavigatePage(nextId)}
          disabled={!nextId}
          aria-label="Next page"
          className="w-11 h-11 rounded-full bg-[#0D274D] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.3)] hover:bg-[#123566] disabled:opacity-40 cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );

  return (
    <section
      ref={ref}
      id={id}
      aria-label={`${tour.title} · ${mod.title}`}
      className="relative overflow-hidden p3-sheen-bg"
      style={scale ? { height: pageH } : undefined}
    >
      <span className="p3-sheen-blob left-[-8%] top-[-12%] w-[46%] h-[70%] bg-[#CFE7F3]" />
      <span className="p3-sheen-blob right-[-6%] bottom-[-10%] w-[40%] h-[60%] bg-[#DCE1E7]" style={{ animationDelay: '-3s' }} />
      {scale ? (
        <div
          className="absolute top-1/2 left-1/2 origin-center"
          style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          {body}
        </div>
      ) : (
        body
      )}
    </section>
  );
};