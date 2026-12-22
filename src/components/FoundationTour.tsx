import React from 'react';
import {
  Building2,
  Check,
  FileSpreadsheet,
  FileText,
  GitFork,
  GraduationCap,
  IdCard,
  KeyRound,
  Layers,
  ListChecks,
  Mail,
  School,
  Sun,
  Upload,
  UserCog,
  Percent,
  Workflow,
} from 'lucide-react';
import { Bar, Kpi, Win } from './PlatformFlipbook';
import { motion } from 'motion/react';
import { Avatar, Chip, GroupTag, Row, type Mod, type TourConfig } from './SectionTour';

/* =====================================================================
   FOUNDATION TOUR — content for the shared SectionTour.
   Wording comes from brochure page 04.
===================================================================== */

const SETUP = { code: '01', label: 'Setup & structure' };

/* ---------- screens: Onboarding Console ---------- */

const SETUP_STEPS: [string, number][] = [
  ['School profile & departments', 100],
  ['Email & login management', 100],
  ['Grades, sections & subjects', 100],
  ['Student & staff onboarding', 100],
  ['Teacher allotment', 62],
  ['Google sign-in for students', 0],
];

const SchoolSetupScreen = () => (
  <div className="space-y-3">
    <Win title="School profile" right="Elevate Public School">
      <div className="grid grid-cols-3 gap-2">
        {[
          ['Board', 'CBSE'],
          ['Academic year', '2026–27'],
          ['Campus', 'Main · Bengaluru'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-[#E3ECF2] bg-[#FAFCFD] px-2.5 py-1.5">
            <div className="text-[9.5px] font-semibold text-[#8A97A6]">{k}</div>
            <div className="font-bold">{v}</div>
          </div>
        ))}
      </div>
    </Win>
    <Win title="School setup" right="4 of 6 complete">
      {SETUP_STEPS.map(([s, p]) => (
        <Row key={s}>
          {p === 100 ? (
            <span className="w-5 h-5 rounded-full bg-[#1E98B3] text-white flex items-center justify-center">
              <Check className="w-3 h-3" />
            </span>
          ) : (
            <span className={`w-5 h-5 rounded-full border-2 ${p ? 'border-[#1E98B3]' : 'border-[#CBD5E1]'}`} />
          )}
          <span className={`flex-1 font-semibold ${p ? '' : 'text-[#8A97A6]'}`}>{s}</span>
          <span className="w-28">
            <Bar pct={p} />
          </span>
        </Row>
      ))}
    </Win>
  </div>
);

const DepartmentsScreen = () => (
  <Win title="Departments" right="8 departments">
    {(
      [
        ['Mathematics', 'Head: Priya Menon', 14],
        ['Science', 'Head: Dr. Kavita Rao', 18],
        ['English', 'Head: Farah Ali', 12],
        ['Social Studies', 'Head: Suresh Kumar', 10],
        ['Languages', 'Head: Anita Das', 11],
        ['Administration', 'Head: Ravi Shetty', 21],
      ] as const
    ).map(([d, h, n]) => (
      <Row key={d}>
        <Building2 className="w-4 h-4 text-[#1E98B3]" />
        <span className="flex-1 leading-tight">
          <span className="block font-bold">{d}</span>
          <span className="block text-[10px] text-[#8A97A6]">{h}</span>
        </span>
        <Chip tone="grey">{n} staff</Chip>
      </Row>
    ))}
  </Win>
);

const LoginsScreen = () => (
  <div className="space-y-3">
    <Win title="Email & logins" right="Domain verified">
      <div className="flex items-center gap-2 rounded-lg border border-[#E3ECF2] bg-[#FAFCFD] px-3 py-2">
        <Mail className="w-4 h-4 text-[#1E98B3]" />
        <span className="flex-1 font-bold">@elevateschool.edu.in</span>
        <Chip tone="green"><Check className="w-3 h-3" /> Verified</Chip>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#E3ECF2] bg-[#FAFCFD] px-3 py-2">
        <KeyRound className="w-4 h-4 text-[#1E98B3]" />
        <span className="flex-1 font-bold">Google sign-in (SSO)</span>
        <Chip tone="teal">Staff on · students next</Chip>
      </div>
    </Win>
    <div className="grid grid-cols-3 gap-2">
      <Kpi label="Staff accounts" value="124" tone="text-[#2F8A5B]" />
      <Kpi label="Student accounts" value="1,240" tone="text-[#2F8A5B]" />
      <Kpi label="Parent logins" value="1,962" tone="text-[#1E98B3]" />
    </div>
    <Win title="Format">
      <div className="flex flex-wrap gap-1.5">
        <Chip tone="grey">firstname.lastname@…</Chip>
        <Chip tone="grey">Admission no. as student ID</Chip>
        <Chip tone="grey">Welcome email on creation</Chip>
      </div>
    </Win>
  </div>
);

const GRADES = ['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

const GradesScreen = () => (
  <Win title="Grades & sections" right="15 grades · 52 sections">
    <div className="grid grid-cols-5 gap-1.5">
      {GRADES.map((g, i) => (
        <div key={g} className="rounded-lg border border-[#E3ECF2] bg-[#FAFCFD] p-2">
          <div className="text-[10.5px] font-bold">{/^\d/.test(g) ? `Grade ${g}` : g}</div>
          <div className="mt-1 flex gap-0.5">
            {['A', 'B', 'C', 'D'].slice(0, i > 10 ? 3 : i < 3 ? 3 : 4).map((s) => (
              <span key={s} className="w-4 h-4 rounded bg-[#E4F4F8] text-[9px] font-bold text-[#1E98B3] flex items-center justify-center">
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Win>
);

const SubjectsScreen = () => (
  <Win title="Subjects · Grade 8" right="Mapped to CBSE">
    {(
      [
        ['Mathematics', 'Core', 6],
        ['Science', 'Core', 6],
        ['English', 'Core', 5],
        ['Social Studies', 'Core', 5],
        ['Hindi / Kannada', 'Second language', 4],
        ['Computer Science', 'Elective', 2],
        ['Art & Music', 'Co-scholastic', 2],
      ] as const
    ).map(([s, t, p]) => (
      <Row key={s}>
        <span className="flex-1 font-semibold">{s}</span>
        <Chip tone={t === 'Core' ? 'teal' : 'grey'}>{t}</Chip>
        <span className="w-20 text-right text-[10.5px] text-[#5C6F84]">{p} periods / wk</span>
      </Row>
    ))}
  </Win>
);

const ImportScreen: React.FC<{ who: string; file: string; rows: number; done: number }> = ({ who, file, rows, done }) => (
  <div className="space-y-3">
    <div className="rounded-xl border-2 border-dashed border-[#9BD0DC] bg-white p-4 flex items-center gap-3">
      <FileSpreadsheet className="w-8 h-8 text-[#2F8A5B]" />
      <span className="flex-1">
        <span className="block font-bold text-[12px]">{file}</span>
        <span className="block text-[10px] text-[#8A97A6]">
          {rows} rows · bulk CSV / Excel import
        </span>
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-[#0D274D] px-3 py-1 text-[10.5px] font-bold text-white">
        <Upload className="w-3 h-3" /> Import
      </span>
    </div>
    <Win title={`${who} onboarding`} right={`${done} of ${rows} onboarded`}>
      <Bar pct={(done / rows) * 100} />
      <div className="mt-2.5 space-y-0">
        {(who === 'Student'
          ? [
              ['Aarav Sharma', '8A · login sent to parents'],
              ['Diya Patel', '8A · login sent to parents'],
              ['Kabir Mehta', '8B · login sent to parents'],
            ]
          : [
              ['Priya Menon', 'Mathematics · login created'],
              ['Rahul Verma', 'Science · login created'],
              ['Anita Das', 'Languages · login created'],
            ]
        ).map(([n, d]) => (
          <Row key={n}>
            <Avatar name={n} tone={who === 'Student' ? undefined : 'bg-[#E4F4F8] text-[#1E98B3]'} />
            <span className="flex-1 leading-tight">
              <span className="block font-bold">{n}</span>
              <span className="block text-[10px] text-[#8A97A6]">{d}</span>
            </span>
            <Chip tone="green"><Check className="w-3 h-3" /> Ready</Chip>
          </Row>
        ))}
      </div>
    </Win>
  </div>
);

const StudentOnboardScreen = () => <ImportScreen who="Student" file="students_2026-27.xlsx" rows={1240} done={1240} />;
const StaffOnboardScreen = () => <ImportScreen who="Staff" file="staff_list.xlsx" rows={124} done={124} />;

const AllotmentScreen = () => (
  <Win title="Teacher allotment · Grade 8" right="62% allotted">
    <div className="grid grid-cols-[110px_repeat(4,1fr)] gap-1 items-center text-[10.5px]">
      <span className="text-[9.5px] font-bold text-[#8A97A6]">Subject</span>
      {['8A', '8B', '8C', '8D'].map((s) => (
        <span key={s} className="text-center text-[9.5px] font-bold text-[#8A97A6]">{s}</span>
      ))}
      {(
        [
          ['Mathematics', ['P. Menon', 'P. Menon', 'S. Iyer', null]],
          ['Science', ['K. Rao', 'R. Verma', 'R. Verma', 'K. Rao']],
          ['English', ['F. Ali', null, 'F. Ali', null]],
          ['Social Studies', ['S. Kumar', 'S. Kumar', null, null]],
          ['Hindi', ['A. Das', 'A. Das', 'A. Das', null]],
        ] as const
      ).map(([sub, ts]) => (
        <React.Fragment key={sub}>
          <span className="py-1 font-semibold">{sub}</span>
          {ts.map((t, i) => (
            <span
              key={i}
              className={`rounded-md py-1.5 text-center text-[10px] font-bold ${
                t ? 'bg-[#E4F4F8] text-[#0D274D]' : 'border border-dashed border-[#E0A12E] text-[#B7791F]'
              }`}
            >
              {t ?? '+ Assign'}
            </span>
          ))}
        </React.Fragment>
      ))}
    </div>
  </Win>
);

/* ---------- screens: Academic Console ---------- */

const BOARDS = ['CBSE', 'ICSE', 'Cambridge', 'IB', 'State boards'];

const BoardScreen = () => (
  <div className="space-y-3">
    <div className="flex gap-1.5">
      {BOARDS.map((b, i) => (
        <span key={b} className={`rounded-full px-3 py-1 text-[10.5px] font-bold ${i === 0 ? 'bg-[#1E98B3] text-white' : 'bg-white border border-[#DCE7EE] text-[#4A5C70]'}`}>
          {b}
        </span>
      ))}
    </div>
    <Win title="Academic structure · CBSE" right="Inherited by every module">
      {(
        [
          [0, School, 'CBSE · Middle school (Grades 6–8)'],
          [1, GraduationCap, 'Grade 8'],
          [2, Layers, 'Science'],
          [3, FileText, 'Ch 5 · Light — 4 topics'],
          [3, FileText, 'Ch 6 · Sound — 5 topics'],
          [3, FileText, 'Ch 7 · Force & pressure — 4 topics'],
        ] as const
      ).map(([lvl, Icon, t], i) => (
        <div key={i} className="flex items-center gap-2 py-[6px]" style={{ paddingLeft: lvl * 18 }}>
          <Icon className="w-3.5 h-3.5 text-[#1E98B3]" />
          <span className={lvl < 3 ? 'font-bold' : 'font-semibold text-[#4A5C70]'}>{t}</span>
        </div>
      ))}
    </Win>
    <div className="text-[10.5px] text-[#8A97A6]">Board support is configured per partner school.</div>
  </div>
);

const GradingScreen = () => (
  <div className="grid grid-cols-2 gap-3">
    <Win title="Grading scale" right="Grades 6–8">
      {(
        [
          ['A1', '91 – 100'],
          ['A2', '81 – 90'],
          ['B1', '71 – 80'],
          ['B2', '61 – 70'],
          ['C1', '51 – 60'],
          ['C2', '41 – 50'],
        ] as const
      ).map(([g, r]) => (
        <div key={g} className="flex justify-between py-[5px] border-b border-[#EEF3F6] last:border-0">
          <span className="font-bold text-[#1E98B3]">{g}</span>
          <span>{r}</span>
        </div>
      ))}
    </Win>
    <Win title="Term weightage">
      {[
        ['Formative (CCQ, projects)', 40],
        ['Summative (term exams)', 60],
      ].map(([l, p]) => (
        <div key={l as string} className="mb-3">
          <div className="flex justify-between font-semibold">
            <span>{l}</span>
            <span>{p}%</span>
          </div>
          <div className="mt-1">
            <Bar pct={p as number} />
          </div>
        </div>
      ))}
      <div className="mt-1 text-[10px] text-[#8A97A6]">Term 1 : Term 2 = 50 : 50</div>
    </Win>
  </div>
);

const StandardsScreen = () => (
  <div className="space-y-3">
    <Win title="Standards & levels · Mathematics · Grade 8" right="Learning outcomes">
      {(
        [
          ['M8.1', 'Rational numbers', 'Secure'],
          ['M8.2', 'Linear equations in one variable', 'Developing'],
          ['M8.3', 'Understanding quadrilaterals', 'Secure'],
          ['M8.4', 'Data handling', 'Beginning'],
        ] as const
      ).map(([c, t, l]) => (
        <Row key={c}>
          <span className="w-10 text-[10px] font-bold text-[#1E98B3]">{c}</span>
          <span className="flex-1 font-semibold">{t}</span>
          <Chip tone={l === 'Secure' ? 'green' : l === 'Developing' ? 'teal' : 'amber'}>{l}</Chip>
        </Row>
      ))}
    </Win>
    <Win title="Co-scholastic rubric · Teamwork">
      <div className="grid grid-cols-4 gap-1.5 text-center">
        {['Beginning', 'Developing', 'Secure', 'Excelling'].map((l, i) => (
          <span key={l} className={`rounded-md py-1.5 text-[10px] font-bold ${i === 2 ? 'bg-[#1E98B3] text-white' : 'bg-[#F1F5F8] text-[#5C6F84]'}`}>
            {l}
          </span>
        ))}
      </div>
    </Win>
  </div>
);

const ReportTemplateScreen = () => (
  <div className="grid grid-cols-[1fr_180px] gap-3">
    <Win title="Report card template · Grades 6–8" right="Preview">
      <div className="rounded-lg border border-[#E3ECF2] bg-white p-3">
        <div className="flex items-center justify-between border-b border-[#EEF3F6] pb-2">
          <span className="font-display text-[12px] font-extrabold">Elevate Public School</span>
          <span className="text-[9.5px] text-[#8A97A6]">Term 1 · 2026–27</span>
        </div>
        <div className="mt-2 grid grid-cols-[1fr_44px_44px_40px] gap-y-1 text-[10px]">
          {['Subject', 'FA', 'SA', 'Grade'].map((h) => (
            <span key={h} className="font-bold text-[#8A97A6]">{h}</span>
          ))}
          {[
            ['Mathematics', '36', '52', 'A2'],
            ['Science', '38', '55', 'A1'],
            ['English', '31', '47', 'B1'],
          ].map((r) => (
            <React.Fragment key={r[0]}>
              {r.map((c, i) => (
                <span key={i} className={i === 3 ? 'font-bold text-[#1E98B3]' : i === 0 ? 'font-semibold' : ''}>
                  {c}
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-2 text-[9.5px] text-[#5C6F84]">Co-scholastic: Teamwork — Secure · Art — Excelling</div>
      </div>
    </Win>
    <Win title="Templates">
      {['Pre-primary', 'Grades 1–5', 'Grades 6–8', 'Grades 9–10'].map((t, i) => (
        <div key={t} className="flex items-center gap-1.5 py-1.5 font-semibold">
          <IdCard className="w-3.5 h-3.5 text-[#1E98B3]" />
          <span className="flex-1">{t}</span>
          {i === 2 && <Check className="w-3.5 h-3.5 text-[#2F8A5B]" />}
        </div>
      ))}
    </Win>
  </div>
);

/* =====================================================================
   CONTENT
===================================================================== */

/* ---------- Foundation overview: both consoles on one screen ---------- */

const FD_EASE = [0.22, 1, 0.36, 1] as const;
const fdFlash = (delay: number) => ({
  initial: { opacity: 0, x: -60, filter: 'blur(6px)' },
  animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.45, ease: FD_EASE },
});
const fdRise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.35, ease: FD_EASE },
});

const fdPop = (delay: number) => ({
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: [0.6, 1.08, 1] },
  transition: { delay, duration: 0.45, ease: 'easeOut' as const, opacity: { delay, duration: 0.2 } },
});

const FD_CRUX: [React.ElementType, string, string][] = [
  [Sun, 'A blank school, live in days.', 'Structure, people and logins, set up with you.'],
  [Workflow, 'Your board. Your grading.', 'CBSE, ICSE, Cambridge, IB or a state board.'],
  [Layers, 'Set once. Used everywhere.', 'Every module reads from the same setup.'],
];
const FD_CONSOLES: [React.ElementType, string, string, string][] = [
  [Sun, 'Onboarding Console', 'School, people, logins', 'bg-[#0D274D] text-[#5FE0F5]'],
  [Layers, 'Academic Console', 'Board, grading, reports', 'bg-[#1E98B3] text-white'],
];
const FD_FEEDS: [React.ElementType, string][] = [
  [School, 'Classroom Hub'],
  [ListChecks, 'Assessments'],
  [IdCard, 'Report cards'],
  [UserCog, 'HR & Payroll'],
];

/* the picture: two consoles → one live school → every module */
const FD_W = 770;
const FD_H = 440;
const FD_HUB = { x: 392, y: 220, r: 82 };
const FD_CON_W = 232;
const FD_CON_H = 86;
const FD_CON_Y = [120, 320];
const FD_FEED_W = 176;
const FD_FEED_H = 50;
const FD_FEED_Y = [70, 170, 270, 370];

const FD_CON_AT = 1.15;
const FD_IN_AT = FD_CON_AT + 0.4;
const FD_HUB_AT = FD_IN_AT + 0.45;
const FD_OUT_AT = FD_HUB_AT + 0.45;
const fdFeedAt = (k: number) => FD_OUT_AT + 0.25 + k * 0.14;

const FoundationSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  const inPath = (y: number) => {
    const x1 = FD_CON_W;
    const x2 = FD_HUB.x - FD_HUB.r - 6;
    return `M${x1} ${y} C ${x1 + 60} ${y}, ${x2 - 60} ${FD_HUB.y}, ${x2} ${FD_HUB.y}`;
  };
  const outPath = (y: number) => {
    const x1 = FD_HUB.x + FD_HUB.r + 6;
    const x2 = FD_W - FD_FEED_W - 8;
    return `M${x1} ${FD_HUB.y} C ${x1 + 50} ${FD_HUB.y}, ${x2 - 50} ${y}, ${x2} ${y}`;
  };
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-6 px-10">
      {/* left: the pitch */}
      <div className="w-full lg:w-[400px] shrink-0">
        <GroupTag g={mod.group} />
        <motion.h2 {...fdFlash(0.15)} className="mt-2 font-display text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">
          {mod.title}
        </motion.h2>
        <motion.div {...fdFlash(0.35)} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          Set up once. <span className="text-[#1E98B3]">Live in days.</span>
        </motion.div>
        <div className="mt-6 space-y-2">
          {FD_CRUX.map(([Icon, hook, text], ci) => (
            <motion.div key={hook} {...fdFlash(0.55 + ci * 0.2)}>
              <div className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span>
                  <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* right: two consoles → one live school → every module */}
      <div className="w-full flex-1 min-w-0 flex justify-center">
        <div className="relative shrink-0" style={{ width: FD_W, height: FD_H }}>
          <svg width={FD_W} height={FD_H} className="absolute inset-0" aria-hidden>
            {FD_CON_Y.map((y, k) => (
              <motion.path
                key={`in${k}`}
                d={inPath(y)}
                fill="none"
                stroke="#9FD3E0"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: FD_IN_AT + k * 0.1, duration: 0.4, ease: 'easeInOut' }}
              />
            ))}
            {FD_FEED_Y.map((y, k) => (
              <motion.path
                key={`out${k}`}
                d={outPath(y)}
                fill="none"
                stroke="#9FD3E0"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: FD_OUT_AT + k * 0.14, duration: 0.35, ease: 'easeInOut' }}
              />
            ))}
          </svg>

          {/* the two consoles */}
          {FD_CONSOLES.map(([Icon, name, line, tone], k) => (
            <motion.div
              key={name}
              {...fdPop(FD_CON_AT + k * 0.15)}
              className="absolute flex items-center gap-3 rounded-2xl bg-white border border-[#DCE8F0] px-4 shadow-[0_16px_34px_rgba(13,39,77,0.12)]"
              style={{ width: FD_CON_W, height: FD_CON_H, left: 0, top: FD_CON_Y[k] - FD_CON_H / 2 }}
            >
              <span className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${tone}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-[14.5px] font-extrabold leading-tight text-[#0D274D]">{name}</span>
                <span className="block whitespace-nowrap text-[11.5px] font-semibold text-[#5C6F84]">{line}</span>
              </span>
            </motion.div>
          ))}

          {/* the live school */}
          <motion.div
            {...fdPop(FD_HUB_AT)}
            className="absolute rounded-full flex flex-col items-center justify-center text-center text-white bg-gradient-to-br from-[#1E98B3] to-[#0D274D] shadow-[0_22px_48px_rgba(13,39,77,0.3)] ring-8 ring-white"
            style={{ width: FD_HUB.r * 2, height: FD_HUB.r * 2, left: FD_HUB.x - FD_HUB.r, top: FD_HUB.y - FD_HUB.r }}
          >
            <School className="w-8 h-8 text-[#5FE0F5]" />
            <span className="mt-1.5 font-display text-[17px] font-extrabold leading-tight">Your school</span>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#BFF3FF]">
              <Check className="w-3 h-3" /> Live
            </span>
          </motion.div>

          {/* every module, reading from it */}
          {FD_FEEDS.map(([Icon, label], k) => (
            <motion.div
              key={label}
              {...fdPop(fdFeedAt(k))}
              className="absolute flex items-center gap-2.5 rounded-2xl bg-white border border-[#E3ECF2] px-3 shadow-[0_12px_26px_rgba(13,39,77,0.1)]"
              style={{ width: FD_FEED_W, height: FD_FEED_H, left: FD_W - FD_FEED_W, top: FD_FEED_Y[k] - FD_FEED_H / 2 }}
            >
              <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-white ${k % 2 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'}`}>
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-[13.5px] font-extrabold text-[#0D274D]">{label}</span>
            </motion.div>
          ))}

          <motion.div
            {...fdRise(fdFeedAt(FD_FEEDS.length) + 0.1)}
            className="absolute flex justify-center"
            style={{ left: FD_HUB.x - 130, width: 260, top: FD_HUB.y + FD_HUB.r + 22 }}
          >
            <span className="whitespace-nowrap rounded-full bg-[#0D274D] px-3 py-1 text-[11px] font-bold tracking-[0.08em] uppercase text-[#5FE0F5]">
              Set once · Read everywhere
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
const MODULES: Mod[] = [
  {
    key: 'foundation',
    group: SETUP,
    icon: Layers,
    title: 'Onboarding & Academic Console',
    headline: 'Set up once. Live in days.',
    lead: 'A guided setup for the school, its people and its academic rules: done once, read by every module.',
    render: FoundationSlide,
    buildS: fdFeedAt(FD_FEEDS.length) + 0.6,
    feats: [
      { icon: School, title: 'School setup', desc: 'The school profile, board and academic year — with a checklist that shows exactly what is left to do.', url: 'onboarding/school', screen: SchoolSetupScreen },
      { icon: Building2, title: 'Departments', desc: 'Departments, their heads and their staff, set up once.', url: 'onboarding/departments', screen: DepartmentsScreen },
      { icon: Mail, title: 'Email & logins', desc: 'The school domain, Google sign-in and an account for every staff member, student and parent.', url: 'onboarding/logins', screen: LoginsScreen },
      { icon: Layers, title: 'Grades & sections', desc: 'Every grade and section, from Nursery to Grade 12.', url: 'onboarding/grades', screen: GradesScreen },
      { icon: ListChecks, title: 'Subjects', desc: 'Subjects for each grade, mapped to the board, with periods per week.', url: 'onboarding/subjects', screen: SubjectsScreen },
      { icon: GraduationCap, title: 'Student onboarding', desc: 'Bring every student in from Excel or CSV — logins go out to families automatically.', url: 'onboarding/students', screen: StudentOnboardScreen },
      { icon: UserCog, title: 'Staff onboarding', desc: 'Bring every staff member in from Excel or CSV, with logins ready on day one.', url: 'onboarding/staff', screen: StaffOnboardScreen },
      { icon: GitFork, title: 'Teacher allotment', desc: 'Assign a teacher to every subject in every section — gaps are easy to spot.', url: 'onboarding/allotment', screen: AllotmentScreen },
      { icon: Workflow, title: 'Board-aligned structure', desc: 'Pick the board — CBSE, ICSE, Cambridge, IB or a state board — and the subject-to-curriculum map follows it.', url: 'academic/structure', screen: BoardScreen },
      { icon: Percent, title: 'Grading frameworks', desc: 'Grading scales, term weightages and formative/summative splits, defined once.', url: 'academic/grading', screen: GradingScreen },
      { icon: ListChecks, title: 'Standards & levels', desc: 'Learning standards, levels and co-scholastic rubric scales that progress is measured against.', url: 'academic/standards', screen: StandardsScreen },
      { icon: IdCard, title: 'Report card templates', desc: 'Custom report card templates for each grade band, filled in automatically.', url: 'academic/report-cards', screen: ReportTemplateScreen },
    ],
  },
];

export const FOUNDATION_TOUR: TourConfig = {
  title: 'Foundation',
  tagline: 'The base of everything',
  icon: Layers,
  groups: [SETUP],
  modules: MODULES,
  welcomeSub: 'Two consoles set up the whole school once — and every module after that simply inherits the structure.',
  endLine: 'Set up once. Every module follows.',
};
