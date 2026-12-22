import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  Briefcase,
  Bus,
  CalendarDays,
  Check,
  ChevronDown,
  Filter,
  GraduationCap,
  House,
  IdCard,
  School,
  CheckCircle2,
  Clock,
  GitFork,
  LayoutGrid,
  Leaf,
  Library,
  Monitor,
  ScrollText,
  Search,
  Send,
  ShieldUser,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import indianClassroom from '../assets/page03/indian-classroom.jpg';
import schoolGlobe from '../assets/page03/school-globe.jpg';
import digitalClassroom from '../assets/page03/digital-classroom.png';

/* A quick, glance-only tour of Elevate told as a book. Each spread pairs one idea
   (left page) with a glimpse of the software (right page). The pages turn on their
   own while the book is on screen and stop on the last spread; the corner arrow turns
   pages by hand and, on the last spread, moves on to the next slide. */

const HOLD_SPREAD_MS = 2400;
const HOLD_SINGLE_MS = 2000;
const FLIP_S = 0.9;
const END_PAUSE_MS = 3000; // time on the last spread before the book starts over

/* ---------- page building blocks ---------- */

const Paper: React.FC<{ tone?: 'paper' | 'ice' | 'navy'; children?: React.ReactNode }> = ({
  tone = 'paper',
  children,
}) => (
  <div
    className={`relative h-full w-full overflow-hidden ${
      tone === 'paper'
        ? 'bg-[#FBFCFD]'
        : tone === 'ice'
          ? 'bg-gradient-to-b from-[#EFF5F9] to-[#E6EFF5]'
          : 'bg-gradient-to-br from-[#0E3266] to-[#081C38] text-white'
    }`}
  >
    {children}
  </div>
);

type Feature = { icon: LucideIcon; label: string; color: string };

const Concept: React.FC<{
  chapter: string;
  kicker: string;
  icon?: LucideIcon;
  iconNode?: React.ReactNode;
  title: React.ReactNode;
  lead: string;
  points?: string[];
  features?: Feature[];
  chips?: { title?: string; items: string[] }[];
}> = ({ chapter, kicker, icon: Icon, iconNode, title, lead, points, features, chips }) => (
  <Paper>
    <div className="h-full flex flex-col px-[8%] py-8">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1E98B3]">{kicker}</span>
        <span className="font-display text-[13px] font-bold text-[#B4C0CC]">{chapter}</span>
      </div>
      <div className="my-auto">
        {iconNode ??
          (Icon && (
            <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E98B3] to-[#1E6FC0] text-white flex items-center justify-center shadow-[0_10px_22px_rgba(30,111,192,0.3)]">
              <Icon className="w-7 h-7" />
            </span>
          ))}
        <h3 className="mt-5 font-display text-[30px] sm:text-[36px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0D274D]">
          {title}
        </h3>
        <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#4A5C70]">{lead}</p>
        {points && (
          <ul className="mt-5 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex gap-2.5 text-[14px] sm:text-[14.5px] font-semibold text-[#0D274D]">
                <Check className="w-[18px] h-[18px] mt-0.5 shrink-0 text-[#1E98B3]" />
                {p}
              </li>
            ))}
          </ul>
        )}
        {features && (
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {features.map(({ icon: FIcon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-[#E1EAF0] bg-white px-3 py-2.5 text-[14px] font-semibold text-[#0D274D]"
              >
                <FIcon className="w-[18px] h-[18px] shrink-0" style={{ color }} />
                {label}
              </div>
            ))}
          </div>
        )}
        {chips && (
          <div className="mt-5 space-y-3">
            {chips.map((g, i) => (
              <div key={g.title ?? i}>
                {g.title && (
                  <div className="mb-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#5C6F84]">{g.title}</div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-[#CFE3EC] bg-[#F4FAFC] px-2.5 py-1 text-[12.5px] font-semibold text-[#0D274D]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </Paper>
);

/* Laya's mascot: a friendly round robot head with glowing eyes */
export const LayaBot: React.FC<{ className?: string }> = ({ className = '' }) => {
  const id = React.useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-head`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D3E4F0" />
        </linearGradient>
        <radialGradient id={`${id}-eye`}>
          <stop offset="0" stopColor="#B8F4FF" />
          <stop offset="1" stopColor="#38C6E8" />
        </radialGradient>
      </defs>
      <line x1="32" y1="5" x2="32" y2="13" stroke="#A9BFD0" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="5" r="3.2" fill="#5FE0F5" />
      <rect x="5" y="27" width="7" height="15" rx="3.5" fill="#BFD3E2" />
      <rect x="52" y="27" width="7" height="15" rx="3.5" fill="#BFD3E2" />
      <rect x="10" y="12" width="44" height="42" rx="19" fill={`url(#${id}-head)`} stroke="#B7CCDC" strokeWidth="1.5" />
      <rect x="15.5" y="22" width="33" height="21" rx="10.5" fill="#0D274D" />
      <rect x="21.5" y="28" width="7" height="9" rx="3.5" fill={`url(#${id}-eye)`} />
      <rect x="35.5" y="28" width="7" height="9" rx="3.5" fill={`url(#${id}-eye)`} />
    </svg>
  );
};

const Screens: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <Paper tone="ice">
    <div className="h-full flex flex-col justify-center gap-3.5 px-[6%] py-6">
      <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#5C6F84]">
        <Monitor className="w-4 h-4" /> {label}
      </div>
      {children}
    </div>
  </Paper>
);

export const Win: React.FC<{ title: string; right?: React.ReactNode; children: React.ReactNode }> = ({
  title,
  right,
  children,
}) => (
  <div className="rounded-xl bg-white border border-[#DCE7EE] shadow-[0_10px_24px_rgba(13,39,77,0.1)] overflow-hidden">
    <div className="flex items-center gap-1.5 border-b border-[#E6EEF3] bg-[#F7FAFC] px-3 py-2">
      <span className="text-[11.5px] font-bold text-[#0D274D] truncate">{title}</span>
      {right && <span className="ml-auto text-[10.5px] font-semibold text-[#1E98B3] whitespace-nowrap">{right}</span>}
    </div>
    <div className="p-3 text-[11px] text-[#0D274D]">{children}</div>
  </div>
);

export const Bar: React.FC<{ pct: number; color?: string }> = ({ pct, color = 'from-[#1E98B3] to-[#1E6FC0]' }) => (
  <div className="h-1.5 rounded-full bg-[#E3EEF4]">
    <div className={`h-full rounded-full bg-gradient-to-r ${color}`} style={{ width: `${pct}%` }} />
  </div>
);

/* ---------- software glimpses ---------- */

const ALMANAC_EVENTS: Record<number, [string, string]> = {
  3: ['PTM', '#1E98B3'],
  9: ['Unit test', '#D9962A'],
  15: ['Holiday', '#D85C5C'],
  21: ['Sports day', '#3E9E6B'],
  26: ['CCQ', '#1E6FC0'],
};

const AlmanacMock = () => (
  <Win title="Almanac · June 2026" right="5 events">
    <div className="grid grid-cols-7 gap-1">
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
        <div key={i} className="text-center text-[9.5px] font-bold text-[#8A97A6]">
          {d}
        </div>
      ))}
      {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
        const e = ALMANAC_EVENTS[d];
        return (
          <div
            key={d}
            className="h-[27px] rounded-md px-1 pt-0.5 leading-none"
            style={{ background: e ? `${e[1]}1f` : '#F5F8FA' }}
          >
            <div className="text-[9.5px] font-semibold">{d}</div>
            {e && (
              <div className="mt-0.5 truncate text-[7.5px] font-bold" style={{ color: e[1] }}>
                {e[0]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </Win>
);

const AttendanceMock = () => (
  <Win title="Attendance · Class 7B" right="38 / 40 present">
    <div className="grid grid-cols-[34px_1fr_54px] gap-y-1 items-center">
      <span className="text-[9.5px] font-bold text-[#8A97A6]">Roll</span>
      <span className="text-[9.5px] font-bold text-[#8A97A6]">Student</span>
      <span className="text-[9.5px] font-bold text-[#8A97A6] text-right">Status</span>
      {(
        [
          ['01', 'Aarav Sharma', true],
          ['02', 'Diya Patel', true],
          ['03', 'Ishaan Reddy', false],
          ['04', 'Kavya Nair', true],
        ] as const
      ).map(([roll, name, here]) => (
        <React.Fragment key={roll}>
          <span className="text-[#8A97A6] font-semibold">{roll}</span>
          <span className="font-semibold">{name}</span>
          <span
            className={`justify-self-end rounded-full px-2 py-[1px] text-[10px] font-bold ${
              here ? 'bg-[#E3F6EC] text-[#2F8A5B]' : 'bg-[#FDE8E8] text-[#C24848]'
            }`}
          >
            {here ? 'Present' : 'Absent'}
          </span>
        </React.Fragment>
      ))}
    </div>
  </Win>
);

export const QuestionGenMock = () => (
  <Win title="AI Question Bank · Generate" right="Grade 8 · Science">
    <div className="flex flex-wrap gap-1.5">
      {['Light & reflection', 'Medium', 'MCQ + short answer', '10 questions'].map((c) => (
        <span key={c} className="rounded-full border border-[#CFE3EC] bg-[#F4FAFC] px-2 py-0.5 text-[10px] font-semibold">
          {c}
        </span>
      ))}
      <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0] px-2.5 py-0.5 text-[10px] font-bold text-white">
        <Sparkles className="w-3 h-3" /> Generate
      </span>
    </div>
    <div className="mt-3 space-y-2">
      {[
        ['MCQ', 'Which mirror is used as a rear-view mirror in vehicles?', ['Concave', 'Convex', 'Plane']],
        ['Short', 'State the two laws of reflection of light.', null],
        ['MCQ', 'The image formed by a plane mirror is always…', ['Real', 'Virtual', 'Inverted']],
      ].map(([tag, q, opts], i) => (
        <div key={i} className="rounded-lg border border-[#E3ECF2] p-2">
          <div className="flex gap-2">
            <span className="shrink-0 rounded bg-[#E4F4F8] px-1.5 text-[9px] font-bold text-[#1E98B3] h-fit">{tag as string}</span>
            <span className="font-semibold leading-[1.35]">{q as string}</span>
          </div>
          {opts && (
            <div className="mt-1.5 flex gap-1.5 pl-9">
              {(opts as string[]).map((o, j) => (
                <span
                  key={o}
                  className={`rounded px-1.5 text-[9.5px] ${j === 1 ? 'bg-[#E3F6EC] text-[#2F8A5B] font-bold' : 'bg-[#F3F6F8] text-[#5C6F84]'}`}
                >
                  {o}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
      <div className="flex items-center gap-2 rounded-lg border border-dashed border-[#BFDCE7] p-2 text-[10.5px] font-semibold text-[#1E98B3]">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Generating 7 more questions…
        <span className="ml-auto h-1.5 w-20 rounded-full bg-[#E3EEF4] overflow-hidden">
          <span className="block h-full w-2/3 rounded-full bg-[#1E98B3] animate-pulse" />
        </span>
      </div>
    </div>
  </Win>
);

export const QuizMock = () => (
  <Win title="CCQ · Fractions · Class 6A" right={<span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />00:42</span>}>
    <div className="flex items-center justify-between text-[10px] font-semibold text-[#5C6F84]">
      <span>Question 3 of 5</span>
      <span>Ananya is answering</span>
    </div>
    <div className="mt-1.5">
      <Bar pct={60} />
    </div>
    <div className="mt-3 font-display text-[15px] font-bold leading-[1.3]">Which fraction is equal to ¾?</div>
    <div className="mt-2.5 grid grid-cols-2 gap-2">
      {['6 / 8', '4 / 6', '9 / 16', '3 / 8'].map((o, i) => (
        <div
          key={o}
          className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-[12px] font-semibold ${
            i === 0 ? 'border-[#1E98B3] bg-[#E8F6FA] text-[#0D274D]' : 'border-[#E1EAF0] text-[#4A5C70]'
          }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
              i === 0 ? 'bg-[#1E98B3] text-white' : 'bg-[#EEF3F6] text-[#8A97A6]'
            }`}
          >
            {i === 0 ? <Check className="w-3 h-3" /> : String.fromCharCode(65 + i)}
          </span>
          {o}
        </div>
      ))}
    </div>
    <div className="mt-3 flex justify-end">
      <span className="rounded-full bg-[#0D274D] px-3 py-1 text-[10.5px] font-bold text-white">Next →</span>
    </div>
  </Win>
);

const QuizResultMock = () => (
  <Win title="CCQ result · Class 6A" right="This week">
    <div className="flex items-center gap-3">
      <div className="font-display text-[26px] font-extrabold text-[#1E98B3]">82%</div>
      <div className="flex-1 text-[10.5px] text-[#4A5C70]">
        concept clarity · <b className="text-[#0D274D]">5 students</b> flagged for remedial
      </div>
    </div>
  </Win>
);

export const TrackerMock = () => (
  <>
    <Win title="Curriculum Tracker · Class 8" right="Term 1 · 68% covered">
      <div className="space-y-2.5">
        {(
          [
            ['Mathematics', 72, 70, 'on'],
            ['Science', 61, 70, 'behind'],
            ['English', 86, 72, 'ahead'],
            ['Social Studies', 58, 66, 'behind'],
          ] as const
        ).map(([sub, done, plan, status]) => (
          <div key={sub}>
            <div className="flex justify-between font-semibold">
              <span>{sub}</span>
              <span
                className={
                  status === 'ahead' ? 'text-[#2F8A5B]' : status === 'on' ? 'text-[#1E98B3]' : 'text-[#C98A1E]'
                }
              >
                {status === 'ahead' ? 'Ahead of plan' : status === 'on' ? 'On track' : 'Behind plan'}
              </span>
            </div>
            <div className="relative mt-1">
              <Bar
                pct={done}
                color={
                  status === 'ahead'
                    ? 'from-[#3E9E6B] to-[#2F8A5B]'
                    : status === 'on'
                      ? 'from-[#1E98B3] to-[#1E6FC0]'
                      : 'from-[#E0A12E] to-[#D9862A]'
                }
              />
              <span className="absolute -top-0.5 h-2.5 w-[2px] bg-[#0D274D]" style={{ left: `${plan}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Win>
    <Win title="Science · chapters">
      <div className="space-y-1.5">
        {[
          ['Ch 5 · Light', 'Done', 'bg-[#E3F6EC] text-[#2F8A5B]'],
          ['Ch 6 · Sound', 'In progress', 'bg-[#E4F4F8] text-[#1E98B3]'],
          ['Ch 7 · Force & pressure', 'Upcoming', 'bg-[#F1F4F7] text-[#8A97A6]'],
        ].map(([c, s, cls]) => (
          <div key={c} className="flex items-center justify-between font-semibold">
            <span>{c}</span>
            <span className={`rounded-full px-2 py-[1px] text-[10px] font-bold ${cls}`}>{s}</span>
          </div>
        ))}
      </div>
    </Win>
  </>
);

/* A slim app sidebar used by the admin screens */
const SideMenu: React.FC<{ items: Feature[]; active?: number }> = ({ items, active = 0 }) => (
  <ul className="space-y-0.5 border-r border-[#E6EEF3] pr-2">
    {items.map(({ icon: Icon, label, color }, i) => (
      <li
        key={label}
        className={`flex items-center gap-1.5 rounded-md px-1.5 py-[5px] text-[10.5px] font-semibold leading-none ${
          i === active ? 'bg-[#EAF3FB] text-[#0D274D]' : 'text-[#4A5C70]'
        }`}
      >
        <Icon className="w-3.5 h-3.5 shrink-0" style={{ color }} />
        <span className="whitespace-nowrap">{label}</span>
      </li>
    ))}
  </ul>
);

export const Kpi: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone = 'text-[#0D274D]' }) => (
  <div className="rounded-lg border border-[#E3ECF2] bg-[#FAFCFD] px-2.5 py-2">
    <div className="text-[9.5px] font-semibold text-[#8A97A6]">{label}</div>
    <div className={`mt-0.5 font-display text-[16px] font-extrabold leading-none ${tone}`}>{value}</div>
  </div>
);

const HRMS_MENU: Feature[] = [
  { icon: LayoutGrid, label: 'Staff Dashboard', color: '#2F6FE0' },
  { icon: ShieldUser, label: 'Staff Directory', color: '#8B4FD8' },
  { icon: ShieldUser, label: 'Staff Records', color: '#2F8A5B' },
  { icon: ShieldUser, label: 'Staff Attendance', color: '#1E98B3' },
  { icon: Leaf, label: 'Leave Management', color: '#2F6FE0' },
  { icon: CalendarDays, label: 'Holidays', color: '#2F8A5B' },
  { icon: ShieldUser, label: 'Staff ID Cards', color: '#E07A2E' },
  { icon: Users, label: 'Partner Enquiries', color: '#2F8A5B' },
];

const HrmsMock = () => (
  <>
    <Win title="HRMS · Staff Dashboard" right="June 2026">
      <div className="grid grid-cols-[136px_1fr] gap-2.5">
        <SideMenu items={HRMS_MENU} />
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <Kpi label="Total staff" value="124" />
            <Kpi label="Present today" value="118" tone="text-[#2F8A5B]" />
            <Kpi label="On leave" value="4" tone="text-[#C98A1E]" />
            <Kpi label="Holidays left" value="9" tone="text-[#1E98B3]" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-[#5C6F84]">Attendance this week</div>
            <div className="mt-1.5 flex items-end gap-1.5 h-[46px]">
              {[92, 96, 94, 98, 95, 90].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <span className="w-full rounded-sm bg-gradient-to-t from-[#1E98B3] to-[#5FC9DF]" style={{ height: (h - 80) * 2.2 }} />
                  <span className="text-[8.5px] text-[#8A97A6]">{['M', 'T', 'W', 'T', 'F', 'S'][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Win>
    <Win title="Leave requests" right="3 pending">
      <div className="space-y-1.5">
        {[
          ['Priya Menon', 'Casual · 2 days'],
          ['Rahul Verma', 'Medical · 1 day'],
          ['Anita Das', 'Earned · 3 days'],
        ].map(([n, t]) => (
          <div key={n} className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#E4F4F8] text-[9px] font-bold text-[#1E98B3] flex items-center justify-center">
              {n[0]}
            </span>
            <span className="font-semibold">{n}</span>
            <span className="text-[#8A97A6]">{t}</span>
            <span className="ml-auto rounded-full bg-[#E3F6EC] px-2 py-[1px] text-[10px] font-bold text-[#2F8A5B]">Approve</span>
          </div>
        ))}
      </div>
    </Win>
  </>
);

const ADMISSION_TABS: [string, 'red' | 'amber' | 'optional' | null][] = [
  ['Admission cycle', null],
  ['Seats & targets', 'red'],
  ['Admissions team', null],
  ['Stages', null],
  ['Admission fees', 'red'],
  ['Forms & documents', null],
  ['Messages & offer letter', 'amber'],
  ['Assessment', 'optional'],
  ['Sources & reasons', 'optional'],
  ['Presentations', null],
];

const AdmissionsMock = () => (
  <>
    <Win title="Admission cycle · 2026–27" right="5 of 10 ready">
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <Bar pct={50} />
        </div>
        <span className="text-[10px] font-bold text-[#1E98B3]">50%</span>
      </div>
      <ol className="mt-2 divide-y divide-[#EEF3F6]">
        {ADMISSION_TABS.map(([t, mark], i) => {
          const status =
            mark === 'red'
              ? { label: 'To set up', pill: 'bg-[#FDE8E8] text-[#C24848]', dot: 'bg-[#FDE8E8] text-[#C24848]' }
              : mark === 'amber'
                ? { label: 'In progress', pill: 'bg-[#FFF3DC] text-[#B9801A]', dot: 'bg-[#FFF3DC] text-[#B9801A]' }
                : mark === 'optional'
                  ? { label: 'Optional', pill: 'bg-[#F1F4F7] text-[#8A97A6]', dot: 'bg-[#F1F4F7] text-[#8A97A6]' }
                  : { label: 'Ready', pill: 'bg-[#E3F6EC] text-[#2F8A5B]', dot: 'bg-[#2F8A5B] text-white' };
          return (
            <li key={t} className="flex items-center gap-2.5 py-[5px]">
              <span className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center text-[9px] font-bold ${status.dot}`}>
                {mark === null ? <Check className="w-3 h-3" /> : i + 1}
              </span>
              <span className="font-semibold">{t}</span>
              <span className={`ml-auto rounded-full px-2 py-[1px] text-[9.5px] font-bold ${status.pill}`}>{status.label}</span>
            </li>
          );
        })}
      </ol>
    </Win>
    <Win title="Enquiry to enrolment" right="128 admitted">
      <div className="space-y-1.5">
        {(
          [
            ['Enquiries', 420, 100],
            ['Applications', 210, 50],
            ['Admitted', 128, 30],
          ] as const
        ).map(([l, n, w]) => (
          <div key={l} className="flex items-center gap-2">
            <span className="w-[74px] font-semibold">{l}</span>
            <span className="h-3 rounded bg-gradient-to-r from-[#1E98B3] to-[#1E6FC0]" style={{ width: `${w * 0.62}%` }} />
            <span className="font-bold text-[#1E98B3]">{n}</span>
          </div>
        ))}
      </div>
    </Win>
  </>
);

const STUDENT_FEATURES: Feature[] = [
  { icon: GraduationCap, label: 'Students', color: '#E07A2E' },
  { icon: Users, label: 'Families', color: '#C24848' },
  { icon: ScrollText, label: 'Certificates', color: '#2F6FE0' },
  { icon: IdCard, label: 'ID Cards', color: '#E07A2E' },
];

const StudentsMock = () => (
  <>
    <Win title="Student Management · Students" right="Class 8 · 162">
      <div className="grid grid-cols-[104px_1fr] gap-3">
        <SideMenu items={STUDENT_FEATURES} />
        <div>
          <div className="flex items-center gap-1.5 rounded-md border border-[#DCE7EE] px-2 py-1 text-[10px] text-[#8A97A6]">
            <Search className="w-3 h-3" /> Search students, families…
          </div>
          <div className="mt-2 space-y-1.5">
            {[
              ['Aarav Sharma', '8A · Roll 01', 'Sharma family'],
              ['Diya Patel', '8A · Roll 02', 'Patel family'],
              ['Kabir Mehta', '8B · Roll 14', 'Mehta family'],
              ['Sana Khan', '8C · Roll 09', 'Khan family'],
            ].map(([n, c, f]) => (
              <div key={n} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FDEEE2] text-[10px] font-bold text-[#E07A2E] flex items-center justify-center">
                  {n.split(' ').map((p) => p[0]).join('')}
                </span>
                <div className="leading-tight">
                  <div className="font-semibold">{n}</div>
                  <div className="text-[9.5px] text-[#8A97A6]">
                    {c} · {f}
                  </div>
                </div>
                <span className="ml-auto rounded-full bg-[#E3F6EC] px-1.5 py-[1px] text-[9px] font-bold text-[#2F8A5B]">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Win>
    <Win title="Certificates & ID cards" right="Ready to print">
      <div className="flex gap-3">
        <div className="w-[120px] shrink-0 rounded-lg border border-[#DCE7EE] overflow-hidden">
          <div className="bg-gradient-to-r from-[#0E3266] to-[#1E6FC0] px-2 py-1 text-[8.5px] font-bold text-white">Elevate Public School</div>
          <div className="flex gap-2 p-2">
            <span className="w-8 h-10 rounded bg-[#E4ECF2]" />
            <div className="leading-tight">
              <div className="text-[10px] font-bold">Aarav Sharma</div>
              <div className="text-[8.5px] text-[#5C6F84]">Class 8A · Roll 01</div>
              <div className="mt-1 flex gap-[1px]">
                {Array.from({ length: 14 }, (_, i) => (
                  <span key={i} className="h-2.5 bg-[#0D274D]" style={{ width: i % 3 ? 1 : 2 }} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-1.5">
          {['Bonafide certificate', 'Transfer certificate', 'Character certificate'].map((c, i) => (
            <div key={c} className="flex items-center gap-1.5 font-semibold">
              <ScrollText className="w-3.5 h-3.5 text-[#2F6FE0]" />
              {c}
              <span className={`ml-auto text-[9.5px] font-bold ${i === 0 ? 'text-[#2F8A5B]' : 'text-[#8A97A6]'}`}>
                {i === 0 ? 'Issued' : 'Template'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Win>
  </>
);

const ROUTE_PATH = 'M 16 92 C 70 92, 80 40, 140 40 S 210 86, 262 70 S 330 28, 384 30';

export const TransportMock = () => (
  <>
    <Win title="Transport" right="6 buses on road">
      <div className="relative h-[124px] rounded-lg overflow-hidden bg-[#EEF5F0]">
        <svg viewBox="0 0 400 124" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="124" stroke="#DCE9E0" strokeWidth="1" />
          ))}
          {Array.from({ length: 4 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} stroke="#DCE9E0" strokeWidth="1" />
          ))}
          <path d={ROUTE_PATH} fill="none" stroke="#BCD3E0" strokeWidth="6" strokeLinecap="round" />
          <path d={ROUTE_PATH} fill="none" stroke="#1E98B3" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
          {[
            [16, 92],
            [140, 40],
            [262, 70],
            [384, 30],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill="#FFFFFF" stroke="#0D274D" strokeWidth="2" />
          ))}
          <g>
            <animateMotion dur="7s" repeatCount="indefinite" path={ROUTE_PATH} />
            <rect x="-11" y="-8" width="22" height="14" rx="3.5" fill="#F2B632" stroke="#0D274D" strokeWidth="1.2" />
            <rect x="-8" y="-5.5" width="5" height="4.5" rx="1" fill="#0D274D" opacity="0.8" />
            <rect x="-1.5" y="-5.5" width="5" height="4.5" rx="1" fill="#0D274D" opacity="0.8" />
            <circle cx="-6" cy="6.5" r="2" fill="#0D274D" />
            <circle cx="6" cy="6.5" r="2" fill="#0D274D" />
          </g>
        </svg>
        <span className="absolute left-2 bottom-1.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-[1px] text-[9px] font-bold text-[#0D274D] shadow-sm">
          <House className="w-3 h-3 text-[#E07A2E]" /> Home
        </span>
        <span className="absolute right-2 top-1.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-1.5 py-[1px] text-[9px] font-bold text-[#0D274D] shadow-sm">
          <School className="w-3 h-3 text-[#1E6FC0]" /> School
        </span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {['Routes & stops', 'Parent pickup alerts', 'Driver & attendant', 'Transport fees'].map((c) => (
          <span key={c} className="rounded-full border border-[#CFE3EC] bg-[#F4FAFC] px-2 py-0.5 text-[9.5px] font-semibold">
            {c}
          </span>
        ))}
      </div>
    </Win>
    <Win title="Buses today" right="All accounted">
      <div className="space-y-1.5">
        {[
          ['Route 4', 'KA-01-F-2231', 'On time', 'text-[#2F8A5B]'],
          ['Route 2', 'KA-01-F-1187', '5 min late', 'text-[#C98A1E]'],
          ['Route 7', 'KA-01-F-3302', 'At school', 'text-[#1E98B3]'],
        ].map(([r, b, s, c]) => (
          <div key={r} className="flex items-center gap-2 font-semibold">
            <Bus className="w-3.5 h-3.5 text-[#0D274D]" />
            {r}
            <span className="text-[#8A97A6] font-normal">{b}</span>
            <span className={`ml-auto text-[10px] font-bold ${c}`}>{s}</span>
          </div>
        ))}
      </div>
    </Win>
  </>
);

export const LibraryMock = () => (
  <>
    <Win title="Library Management" right="Today at a glance">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-md border border-[#9CCBEA] px-2 py-1 text-[10.5px] font-bold text-[#1E6FC0]">
          Library <ChevronDown className="w-3 h-3" />
        </span>
        <div className="flex rounded-md bg-[#F1F5F8] p-0.5">
          {['Dashboard', 'Desk', 'Reservations', 'Fines'].map((t, i) => (
            <span
              key={t}
              className={`rounded px-2 py-0.5 text-[10px] font-semibold ${i === 0 ? 'bg-white text-[#1E6FC0] shadow-sm' : 'text-[#4A5C70]'}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        <Kpi label="Issued" value="42" />
        <Kpi label="Returned" value="37" tone="text-[#2F8A5B]" />
        <Kpi label="Overdue" value="6" tone="text-[#C24848]" />
        <Kpi label="Fines" value="₹340" tone="text-[#C98A1E]" />
      </div>
    </Win>
    <Win title="At the desk" right="Issue & return">
      <div className="space-y-1.5">
        {[
          ['Wings of Fire', 'Aarav S. · 8A', 'Issued', 'bg-[#E4F4F8] text-[#1E98B3]'],
          ['The Jungle Book', 'Diya P. · 6B', 'Returned', 'bg-[#E3F6EC] text-[#2F8A5B]'],
          ['Panchatantra Tales', 'Kabir M. · 5A', 'Overdue 3 days', 'bg-[#FDE8E8] text-[#C24848]'],
          ['Malgudi Days', 'Meera R. · 9C', 'Reserved', 'bg-[#F1F4F7] text-[#5C6F84]'],
        ].map(([t, w, s, cls]) => (
          <div key={t} className="flex items-center gap-2">
            <Library className="w-3.5 h-3.5 text-[#1E98B3]" />
            <div className="leading-tight">
              <div className="font-semibold">{t}</div>
              <div className="text-[9.5px] text-[#8A97A6]">{w}</div>
            </div>
            <span className={`ml-auto rounded-full px-2 py-[1px] text-[9.5px] font-bold ${cls}`}>{s}</span>
          </div>
        ))}
      </div>
    </Win>
  </>
);

const ChatMock = () => (
  <Win title="Laya AI Assistant" right="Online">
    <div className="space-y-2.5">
      <div className="ml-auto w-fit max-w-[82%] rounded-2xl rounded-br-sm bg-[#0D274D] px-3 py-2 text-[11.5px] text-white">
        Which Class 8 students need remedial in fractions?
      </div>
      <div className="flex items-end gap-1.5">
        <LayaBot className="w-7 h-7 shrink-0" />
        <div className="w-fit max-w-[84%] rounded-2xl rounded-bl-sm bg-[#EEF5F9] px-3 py-2 text-[11.5px] leading-[1.45]">
          5 students scored below 50% in this week's CCQ:
          <div className="mt-1.5 flex flex-wrap gap-1">
            {['Rohan', 'Meera', 'Arjun', 'Sana', 'Kabir'].map((n) => (
              <span key={n} className="rounded-full bg-white px-2 py-[1px] text-[10px] font-semibold text-[#1E98B3]">
                {n}
              </span>
            ))}
          </div>
          <div className="mt-1.5">I've drafted a remedial plan for Thursday. Share it with the teacher?</div>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-[#1E98B3] px-2.5 py-0.5 text-[10px] font-bold text-white">Share plan</span>
            <span className="rounded-full border border-[#BFDCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#1E98B3]">View</span>
          </div>
        </div>
      </div>
      <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-[#0D274D] px-3 py-2 text-[11.5px] text-white">Share it.</div>
      <div className="flex items-end gap-1.5">
        <LayaBot className="w-7 h-7 shrink-0" />
        <div className="flex w-fit gap-1 rounded-2xl bg-[#EEF5F9] px-3 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#1E98B3] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-[#DCE7EE] px-3 py-1.5 text-[11px] text-[#8A97A6]">
        Ask Laya anything…
        <Send className="ml-auto w-3.5 h-3.5 text-[#1E98B3]" />
      </div>
    </div>
  </Win>
);

const TOC: { icon: LucideIcon; label: string; page: string }[] = [
  { icon: GitFork, label: 'Classroom Hub', page: '03' },
  { icon: Sparkles, label: 'AI Question Bank', page: '04' },
  { icon: CheckCircle2, label: 'Concept Clarity Quizzes', page: '05' },
  { icon: BarChart3, label: 'Curriculum Tracker', page: '06' },
  { icon: Briefcase, label: 'HRMS & Payroll', page: '07' },
  { icon: Filter, label: 'Admissions', page: '08' },
  { icon: IdCard, label: 'Student Management', page: '09' },
  { icon: Bus, label: 'Transport', page: '10' },
  { icon: Library, label: 'Library', page: '11' },
  { icon: Sparkles, label: 'Laya AI Assistant', page: '12' },
];

/* One picture laid across both pages of a spread. The whole picture is shown (nothing
   cropped); a soft blurred copy fills any space above and below it. */
const SpreadPicture: React.FC<{ src: string; half: 'left' | 'right'; alt: string }> = ({ src, half, alt }) => {
  const x = half === 'left' ? 'left-0' : 'left-[-100%]';
  return (
    <Paper>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`absolute top-0 ${x} h-full w-[200%] max-w-none object-cover blur-md scale-105 opacity-80`}
        draggable={false}
      />
      <img
        src={src}
        alt={alt}
        className={`absolute top-1/2 -translate-y-1/2 ${x} w-[200%] max-w-none h-auto`}
        draggable={false}
      />
    </Paper>
  );
};

/* ---------- the book's pages, in reading order (pairs = spreads) ---------- */

const PAGES: React.ReactNode[] = [
  /* 1 — where we begin */
  <Paper key="p1">
    <div className="h-full flex flex-col px-[8%] py-8">
      <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#8A97A6]">Chapter 01 · Where we begin</span>
      <h3 className="mt-4 font-display text-[32px] sm:text-[40px] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#0D274D]">
        From your own
        <br />
        <span className="text-[#6B7C8F]">traditional teaching…</span>
      </h3>
      <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#4A5C70]">
        Chalk, registers, paper and a lot of heart: the way every Indian school began.
      </p>
      <div className="mt-auto pt-4 flex-1 min-h-[120px] rounded-xl overflow-hidden">
        <img src={schoolGlobe} alt="A globe on a classroom table" className="w-full h-full object-cover object-[50%_45%]" draggable={false} />
      </div>
    </div>
  </Paper>,
  <Paper key="p2">
    <img src={indianClassroom} alt="A teacher with her class in an Indian school" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2240]/85 to-transparent px-6 pt-12 pb-5">
      <div className="text-[12px] font-bold tracking-[0.18em] uppercase text-white">Traditional teaching</div>
      <div className="mt-1 text-[13px] text-white/80">Every record on paper, every report by hand.</div>
    </div>
  </Paper>,

  /* 1b — classrooms with digital assistance: one picture across both pages */
  <SpreadPicture key="p2a" src={digitalClassroom} half="left" alt="Classrooms with digital assistance: a teacher using Elevate 360 on a smart board" />,
  <SpreadPicture key="p2b" src={digitalClassroom} half="right" alt="" />,

  /* 2 — to modern classes */
  <Paper key="p3">
    <div className="h-full flex flex-col justify-center px-[8%]">
      <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1E98B3]">Chapter 02 · The turn of the page</span>
      <h3 className="mt-4 font-display text-[32px] sm:text-[42px] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#0D274D]">
        …to modern classes,
        <br />
        <span className="bg-gradient-to-r from-[#0F8FB0] to-[#1E6FC0] bg-clip-text text-transparent">powered by Elevate.</span>
      </h3>
      <div className="mt-5 h-[3px] w-14 rounded-full bg-[#2BB3CF]" />
      <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#4A5C70]">
        Every lesson, quiz, report and record connected in one platform, so teachers teach and every child moves
        forward.
      </p>
    </div>
  </Paper>,
  <Paper key="p4" tone="ice">
    <div className="h-full flex flex-col justify-center px-[8%]">
      <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#5C6F84]">Inside this book</span>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {TOC.map(({ icon: Icon, label, page }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-xl bg-white border border-[#DCE7EE] px-3 py-2.5 shadow-[0_6px_16px_rgba(13,39,77,0.06)]"
          >
            <span className="w-8 h-8 shrink-0 rounded-lg bg-[#E4F4F8] text-[#1E98B3] flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </span>
            <span className="text-[12.5px] font-bold leading-[1.2] text-[#0D274D]">{label}</span>
            <span className="ml-auto font-display text-[11.5px] font-bold text-[#B4C0CC]">{page}</span>
          </div>
        ))}
      </div>
    </div>
  </Paper>,

  /* 3 — Classroom Hub */
  <Concept
    key="p5"
    chapter="03"
    kicker="Teaching & learning"
    icon={GitFork}
    title="Classroom Hub"
    lead="The teacher's day in one place: the school almanac, timetables and one-tap attendance."
    points={['School almanac & events', 'One-tap attendance', 'Lesson plans & timetables']}
  />,
  <Screens key="p6" label="Inside Elevate">
    <AlmanacMock />
    <AttendanceMock />
  </Screens>,

  /* 4 — AI Question Bank */
  <Concept
    key="p7"
    chapter="04"
    kicker="Assessment & quality"
    icon={Sparkles}
    title="AI Question Bank"
    lead="Pick the class, chapter and difficulty. Elevate's AI writes board-aligned questions in seconds."
    points={['MCQ, short & case-based questions', 'Aligned to your board & syllabus', 'Papers ready in minutes']}
  />,
  <Screens key="p8" label="Generating questions">
    <QuestionGenMock />
  </Screens>,

  /* 5 — CCQ */
  <Concept
    key="p9"
    chapter="05"
    kicker="Assessment & quality"
    icon={CheckCircle2}
    title={
      <>
        CCQ
        <span className="block text-[20px] sm:text-[22px] font-bold text-[#1E98B3]">Concept Clarity Quizzes</span>
      </>
    }
    lead="Short weekly quizzes that show which concepts landed, and which child needs help, before the exam does."
    points={['5-minute weekly quizzes', 'Instant class-wise clarity score', 'Gaps flow straight to remedial']}
  />,
  <Screens key="p10" label="A quiz in progress">
    <QuizMock />
    <QuizResultMock />
  </Screens>,

  /* 6 — Curriculum Tracker */
  <Concept
    key="p11"
    chapter="06"
    kicker="Teaching & learning"
    icon={BarChart3}
    title="Curriculum Tracker"
    lead="Planned against actual, for every class and subject, so nothing is rushed at the end of term."
    points={['Syllabus coverage at a glance', 'Early warning when a class falls behind', 'Chapter-by-chapter status']}
  />,
  <Screens key="p12" label="Tracking the syllabus">
    <TrackerMock />
  </Screens>,

  /* 7 — Administration, opening with HRMS & payroll */
  <Concept
    key="p13"
    chapter="07"
    kicker="Administration & operations"
    icon={Building2}
    title="Administration"
    lead="The engine room of the school: people, admissions, student records and daily operations, all in one system."
    points={['HRMS & payroll', 'Admissions from enquiry to enrolment', 'Student management', 'Operations']}
  />,
  <Screens key="p14" label="HRMS & payroll">
    <HrmsMock />
  </Screens>,

  /* 8 — Admissions */
  <Concept
    key="p15"
    chapter="08"
    kicker="Administration"
    icon={Filter}
    title="Admissions"
    lead="From the first enquiry to enrolment: the whole admission cycle set up and run in one place."
    chips={[{ items: ADMISSION_TABS.map(([t]) => t) }]}
  />,
  <Screens key="p16" label="Setting up the admission cycle">
    <AdmissionsMock />
  </Screens>,

  /* 9 — Student Management */
  <Concept
    key="p17"
    chapter="09"
    kicker="Administration"
    icon={IdCard}
    title="Student Management"
    lead="One record for every learner and their family, from admission day to the leaving certificate."
    features={STUDENT_FEATURES}
  />,
  <Screens key="p18" label="Every student, one record">
    <StudentsMock />
  </Screens>,

  /* 10 — Operations: transport */
  <Concept
    key="p19"
    chapter="10"
    kicker="Operations"
    icon={Bus}
    title="Operations"
    lead="The everyday services that keep the campus moving, run from the same platform."
    features={[
      { icon: Bus, label: 'Transport', color: '#E0A12E' },
      { icon: Library, label: 'Library Management', color: '#1E98B3' },
    ]}
    points={['Live bus tracking, routes & stops', 'Pickup alerts straight to parents']}
  />,
  <Screens key="p20" label="Transport on the move">
    <TransportMock />
  </Screens>,

  /* 11 — Library */
  <Concept
    key="p21"
    chapter="11"
    kicker="Operations"
    icon={Library}
    title="Library Management"
    lead="Every librarian function, grouped: the daily desk, the catalogue and the school."
    chips={[
      { title: 'Every day', items: ['Dashboard', 'Issue and return', 'Reservations', 'Fines'] },
      { title: 'Catalogue', items: ['Titles and copies', 'Add a book', 'Upload books from Excel', 'Stock-take'] },
      { title: 'School', items: ['Members', 'Setup'] },
    ]}
  />,
  <Screens key="p22" label="The library today">
    <LibraryMock />
  </Screens>,

  /* 12 — Laya AI */
  <Concept
    key="p23"
    chapter="12"
    kicker="Community & AI"
    iconNode={
      <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E8F6FB] to-[#CFE7F3] flex items-center justify-center shadow-[0_10px_22px_rgba(30,111,192,0.18)]">
        <LayaBot className="w-12 h-12" />
      </span>
    }
    title="Laya, your AI assistant"
    lead="Ask in plain words and get answers, reports and next steps from your school's own data."
    points={['Answers from live school data', 'Drafts plans, notices & reports', 'For teachers, leaders & parents']}
  />,
  <Screens key="p24" label="Chatting with Laya">
    <ChatMock />
  </Screens>,

  /* 13 — the end of the glance */
  <Paper key="p25" tone="navy">
    <div className="h-full flex flex-col justify-center px-[9%]">
      <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#5FE0F5]">That was just a glance</span>
      <h3 className="mt-4 font-display text-[40px] sm:text-[54px] font-extrabold leading-[1.02] tracking-[-0.025em]">
        Want to
        <br />
        see more…
      </h3>
    </div>
  </Paper>,
  <Paper key="p26" tone="navy">
    <div className="h-full flex flex-col justify-center items-start px-[9%]">
      <h3 className="font-display text-[44px] sm:text-[60px] font-extrabold leading-[1] tracking-[-0.03em] bg-gradient-to-r from-[#5FE0F5] to-[#7FB8FF] bg-clip-text text-transparent">
        Let's dig in.
      </h3>
      <p className="mt-4 text-[15px] leading-[1.55] text-white/75 max-w-[340px]">
        The pillars and building blocks behind every module, one page away.
      </p>
    </div>
  </Paper>,
];

/* subtle shadow toward the spine */
const SpineShade: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <div
    className="pointer-events-none absolute inset-0"
    style={{
      background: `linear-gradient(${side === 'left' ? 270 : 90}deg, rgba(13,39,77,0.14) 0%, rgba(13,39,77,0) 8%)`,
    }}
  />
);

export const PlatformFlipbook: React.FC<{
  mode: 'spread' | 'single';
  className?: string;
  onDigIn: () => void;
}> = ({ mode, className = '', onDigIn }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [view, setView] = useState(0);
  const [turn, setTurn] = useState<'next' | 'prev' | null>(null);

  const spread = mode === 'spread';
  const views = spread ? PAGES.length / 2 : PAGES.length;
  const last = views - 1;
  const hold = spread ? HOLD_SPREAD_MS : HOLD_SINGLE_MS;
  const atEnd = view >= last;
  const atStart = view === 0;

  // Forward arrow: turn the page, or from the last spread move on to the next slide
  // and put the book back at the start for the next read.
  const goNext = () => {
    if (turn) return;
    if (atEnd) {
      onDigIn();
      setView(0);
      return;
    }
    if (reduce) setView((v) => Math.min(v + 1, last));
    else setTurn('next');
  };

  // Back arrow: turn the page back.
  const goPrev = () => {
    if (turn || atStart) return;
    if (reduce) setView((v) => Math.max(v - 1, 0));
    else setTurn('prev');
  };

  // Turn on our own while the book is on screen. The last spread waits a little longer
  // (time to press the down arrow), then the book starts over from the beginning.
  useEffect(() => {
    if (!inView || turn) return;
    const t = window.setTimeout(
      () => {
        if (view >= last) setView(0);
        else if (reduce) setView((v) => Math.min(v + 1, last));
        else setTurn('next');
      },
      view >= last ? END_PAUSE_MS : hold,
    );
    return () => window.clearTimeout(t);
  }, [inView, turn, view, last, hold, reduce]);

  // Once the book has been read to the end and scrolled away, start it over next time.
  useEffect(() => {
    if (!inView && view >= last && !turn) setView(0);
  }, [inView, view, last, turn]);

  const left = (v: number) => PAGES[v * 2];
  const right = (v: number) => PAGES[v * 2 + 1];

  // What lies underneath the turning leaf, and what the leaf itself carries.
  const back = turn === 'prev';
  const leafView = back ? view - 1 : view; // the leaf always belongs to the earlier spread
  const staticLeft = spread ? left(back ? view - 1 : view) : null;
  const staticRight = spread
    ? right(turn === 'next' ? view + 1 : view)
    : turn === 'next'
      ? PAGES[view + 1]
      : PAGES[view];

  const arrowBtn =
    'group absolute bottom-3 z-30 w-10 h-10 rounded-full bg-[#0D274D] text-white ring-2 ring-white/90 shadow-[0_8px_18px_rgba(7,27,51,0.35)] flex items-center justify-center hover:bg-[#1E6FC0] transition-colors cursor-pointer';

  return (
    <div ref={ref} className={`relative rounded-[18px] bg-gradient-to-b from-[#0E3266] to-[#0A2246] p-2 shadow-[0_28px_60px_rgba(13,39,77,0.3)] ${className}`}>
      <div className="relative w-full h-full" style={{ perspective: 2400 }}>
        {spread ? (
          <>
            <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-[12px] overflow-hidden">
              {staticLeft}
              <SpineShade side="left" />
            </div>
            <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-[12px] overflow-hidden">
              {staticRight}
              <SpineShade side="right" />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 rounded-[12px] overflow-hidden">{staticRight}</div>
        )}

        {turn && (
          <motion.div
            key={`${turn}-${view}`}
            className={`absolute inset-y-0 right-0 z-10 ${spread ? 'w-1/2' : 'w-full'}`}
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            initial={{ rotateY: back ? -180 : 0 }}
            animate={{ rotateY: back ? 0 : -180 }}
            transition={{ duration: FLIP_S, ease: [0.645, 0.045, 0.355, 1] }}
            onAnimationComplete={() => {
              setView((v) => (back ? v - 1 : v + 1));
              setTurn(null);
            }}
          >
            <div
              className={`absolute inset-0 overflow-hidden [backface-visibility:hidden] ${
                spread ? 'rounded-r-[12px]' : 'rounded-[12px]'
              }`}
            >
              {spread ? right(leafView) : PAGES[leafView]}
              {spread && <SpineShade side="right" />}
            </div>
            {spread && (
              <div
                className="absolute inset-0 overflow-hidden rounded-l-[12px] [backface-visibility:hidden]"
                style={{ transform: 'rotateY(180deg)' }}
              >
                {left(leafView + 1)}
                <SpineShade side="left" />
              </div>
            )}
          </motion.div>
        )}

        {spread && (
          <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#0A2240]/25 z-20" />
        )}

        {/* corner arrows: back, and forward (or on to the next slide from the last spread) */}
        {!atStart && (
          <button type="button" onClick={goPrev} aria-label="Previous page" className={`${arrowBtn} left-3`}>
            <ArrowLeft className="w-[18px] h-[18px] group-hover:-translate-x-0.5 transition-transform" />
          </button>
        )}
        <button
          type="button"
          onClick={goNext}
          aria-label={atEnd ? 'Go to the next section' : 'Next page'}
          className={`${arrowBtn} right-3`}
        >
          {atEnd && <span className="absolute inset-0 rounded-full ring-2 ring-[#5FE0F5] animate-ping" />}
          {atEnd ? (
            <ArrowDown className="w-[18px] h-[18px]" />
          ) : (
            <ArrowRight className="w-[18px] h-[18px] group-hover:translate-x-0.5 transition-transform" />
          )}
        </button>
      </div>
    </div>
  );
};
