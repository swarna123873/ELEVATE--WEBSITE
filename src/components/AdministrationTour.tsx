import React from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Check,
  CheckCircle2,
  ClipboardList,
  Cpu,
  DoorOpen,
  FileSpreadsheet,
  FileText,
  Filter,
  GraduationCap,
  History,
  IdCard,
  LayoutGrid,
  Leaf,
  MessageCircle,
  Phone,
  PlusSquare,
  ScrollText,
  Settings,
  ShieldCheck,
  Upload,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import { motion } from 'motion/react';
import { GroupTag, type Mod, type TourConfig } from './SectionTour';

/* One line flashes in from the left; played once, in order, when the slide opens. */
const FLASH_STEP = 0.2;
/* The picture on the right fades in once the lines have arrived. */
const RIGHT_IN = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  transition: { delay: 0.15 + 5 * FLASH_STEP, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};
const FlashIn: React.FC<{ i: number; children: React.ReactNode; className?: string }> = ({ i, children, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, x: -70, filter: 'blur(6px)' }}
    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
    transition={{ delay: 0.15 + i * FLASH_STEP, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

/* =====================================================================
   ADMINISTRATION TOUR — content for the shared SectionTour.
   Wording comes from brochure pages 12–13 (and the flipbook's admin pages).
===================================================================== */

const ADMIN = { code: '04', label: 'Administration & operations' };

/* ---------- Admissions overview: the admission cycle as one simple loop ---------- */

type AdmIcon = React.ComponentType<{ className?: string }>;

/* the six stops on the loop, clockwise from the top */
const ADM_CYCLE: { icon: AdmIcon; title: string; line: string; stage?: 'first' | 'final' }[] = [
  { icon: UserPlus, title: 'Lead', line: 'Every source lands in one place', stage: 'first' },
  { icon: Phone, title: 'Enquiry', line: 'A counsellor calls within hours' },
  { icon: Building2, title: 'Campus visit', line: 'Booked, reminded, done' },
  { icon: FileText, title: 'Application', line: 'Forms & documents online' },
  { icon: Wallet, title: 'Offer', line: 'Fee paid = seat confirmed' },
  { icon: GraduationCap, title: 'Enrolled', line: 'Straight into the classroom', stage: 'final' },
];

/* the three things a school should remember */
const ADM_CRUX: [AdmIcon, string, string][] = [
  [Phone, 'No enquiry goes cold.', 'Auto-assigned, and passed on if nobody calls back.'],
  [Wallet, 'The fee confirms the seat.', 'From offer to admission without the paperwork.'],
  [Settings, 'Set up once, runs all year.', 'Seats, fees, forms and messages, ready per campus.'],
];

const ADM_W = 760;
const ADM_H = 540;
const ADM_CX = ADM_W / 2;
const ADM_CY = ADM_H / 2;
const ADM_RX = 268;
const ADM_RY = 212;
const ADM_NODE_W = 196;
const admAngle = (i: number) => -90 + i * 60;
/* after the loop and hub are in, the stops arrive one by one, clockwise from Lead */
const ADM_STOP_AT = 0.15 + 5 * FLASH_STEP + 0.5;
const ADM_STOP_STEP = 0.22;
const admStopAt = (i: number) => ADM_STOP_AT + i * ADM_STOP_STEP;
const admPoint = (deg: number) => [ADM_CX + ADM_RX * Math.cos((deg * Math.PI) / 180), ADM_CY + ADM_RY * Math.sin((deg * Math.PI) / 180)];
/* direction of travel (clockwise) along the oval at a given angle */
const admTangent = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return (Math.atan2(ADM_RY * Math.cos(a), -ADM_RX * Math.sin(a)) * 180) / Math.PI;
};

const AdmissionsSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-6 px-10">
      {/* left: heading + the crux */}
      <div className="w-full lg:w-[400px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        <FlashIn i={0}>
          <h2 className="mt-2 font-display text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2>
        </FlashIn>
        <FlashIn i={1} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          From first enquiry to first class — <span className="text-[#1E98B3]">in one flow.</span>
        </FlashIn>
        <div className="mt-6 space-y-2">
          {ADM_CRUX.map(([Icon, hook, text], ci) => (
            <FlashIn key={hook} i={2 + ci}>
            <div className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
              </span>
            </div>
            </FlashIn>
          ))}
        </div>
      </div>

      {/* right: the loop, shown once the lines have come in */}
      <motion.div
        className="w-full flex-1 min-w-0 flex justify-center overflow-x-auto lg:overflow-visible"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 + 5 * FLASH_STEP, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative shrink-0" style={{ width: ADM_W, height: ADM_H }}>
          <svg width={ADM_W} height={ADM_H} className="absolute inset-0" aria-hidden>
            <ellipse cx={ADM_CX} cy={ADM_CY} rx={ADM_RX} ry={ADM_RY} fill="none" stroke="#BFE3EC" strokeWidth="2.5" strokeDasharray="7 7" />
            {/* arrowheads between the stops, pointing clockwise */}
            {ADM_CYCLE.map((_, i) => {
              const deg = admAngle(i) + 30;
              const [x, y] = admPoint(deg);
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${admTangent(deg)})`}>
                  <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: admStopAt(i) + 0.14, duration: 0.25, ease: 'backOut' }}>
                    <circle r="13" fill="#FFFFFF" stroke="#BFE3EC" strokeWidth="1.5" />
                    <path d="M-3.5 -5.5 L5.5 0 L-3.5 5.5 Z" fill="#1E98B3" />
                  </motion.g>
                </g>
              );
            })}
          </svg>

          {/* hub */}
          <div
            className="absolute rounded-full flex flex-col items-center justify-center text-center text-white bg-gradient-to-br from-[#1E98B3] to-[#0D274D] shadow-[0_20px_44px_rgba(13,39,77,0.3)] ring-8 ring-white"
            style={{ width: 176, height: 176, left: ADM_CX - 88, top: ADM_CY - 88 }}
          >
            <Filter className="w-7 h-7 text-[#5FE0F5]" />
            <span className="mt-2 font-display text-[17px] font-extrabold leading-tight">
              Enquiry to
              <br />
              enrolment
            </span>
            <span className="mt-1 text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#BFE9F2]">One flow</span>
          </div>

          {/* the six stops */}
          {ADM_CYCLE.map((s, i) => {
            const [x, y] = admPoint(admAngle(i));
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: [0.6, 1.08, 1] }}
                transition={{ delay: admStopAt(i), duration: 0.45, ease: 'easeOut', opacity: { delay: admStopAt(i), duration: 0.2 } }}
                className={`absolute flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 shadow-[0_12px_26px_rgba(13,39,77,0.1)] ${
                  s.stage === 'final'
                    ? 'bg-[#EEF9F3] border-[#9ED8B9] shadow-[0_0_0_4px_rgba(31,157,107,0.1),0_12px_26px_rgba(13,39,77,0.1)]'
                    : s.stage === 'first'
                      ? 'bg-white border-[#9FD3E0] shadow-[0_0_0_4px_rgba(30,152,179,0.1),0_12px_26px_rgba(13,39,77,0.1)]'
                      : 'bg-white border-[#E3ECF2]'
                }`}
                style={{ width: ADM_NODE_W, left: x - ADM_NODE_W / 2, top: y - 32 }}
              >
                {s.stage && (
                  <span
                    className={`absolute -top-2.5 left-3 inline-flex items-center gap-1 rounded-full px-2 py-[2px] text-[9px] font-extrabold tracking-[0.12em] uppercase text-white shadow-[0_4px_10px_rgba(13,39,77,0.18)] ${
                      s.stage === 'final' ? 'bg-[#1F9D6B]' : 'bg-[#0D274D]'
                    }`}
                  >
                    {s.stage === 'final' ? '✓ Final stage' : '▶ First step'}
                  </span>
                )}
                <span
                  className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${
                    s.stage === 'final' ? 'bg-[#1F9D6B] text-white' : i % 2 ? 'bg-[#1E98B3] text-white' : 'bg-[#0D274D] text-white'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[9.5px] font-bold text-[#1E98B3]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="block text-[14.5px] font-extrabold leading-tight text-[#0D274D]">{s.title}</span>
                  <span className={`block text-[11px] font-semibold leading-snug ${s.stage === 'final' ? 'text-[#2E6B50]' : 'text-[#5C6F84]'}`}>{s.line}</span>
                </span>
              </motion.div>
            );
          })}

          {/* the loop closes: next year */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: admStopAt(ADM_CYCLE.length) + 0.1, duration: 0.3 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0D274D] px-2.5 py-[3px] text-[10px] font-bold text-white"
            style={{ left: admPoint(-120)[0] - 82, top: admPoint(-120)[1] }}
          >
            ↻ Next year’s cycle
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- Student Management overview: one profile, read by every module ---------- */

const STU_CRUX: [React.ElementType, string, string][] = [
  [PlusSquare, 'Enter once.', 'Typed at admission, never typed again.'],
  [Users, 'The whole family, linked.', 'Parents, siblings and medical alerts on one record.'],
  [ScrollText, 'Paperwork in a click.', 'ID cards and certificates straight from the profile.'],
];

const STU_W = 720;
const STU_H = 540;
const STU_CX = STU_W / 2;
const STU_CY = STU_H / 2;
const STU_RX = 262;
const STU_RY = 212;
const STU_TILE_W = 156;
const STU_USES: [React.ElementType, string][] = [
  [CheckCircle2, 'Attendance'],
  [Wallet, 'Fees'],
  [Bus, 'Transport'],
  [GraduationCap, 'Report card'],
  [BookOpen, 'Library'],
  [MessageCircle, 'Parent app'],
];
/* after the profile is in, each module is reached one by one, clockwise from Attendance */
const STU_USE_AT = 0.15 + 5 * FLASH_STEP + 0.55;
const STU_USE_STEP = 0.22;
const stuUseAt = (i: number) => STU_USE_AT + i * STU_USE_STEP;
const stuPoint = (i: number): [number, number] => {
  const a = ((-90 + 60 * i) * Math.PI) / 180;
  return [STU_CX + STU_RX * Math.cos(a), STU_CY + STU_RY * Math.sin(a)];
};

const StudentsSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-6 px-10">
      {/* left: the pitch */}
      <div className="w-full lg:w-[400px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        <FlashIn i={0}><h2 className="mt-2 font-display text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2></FlashIn>
        <FlashIn i={1} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          One student. One profile.<br /><span className="text-[#1E98B3]">Every module.</span>
        </FlashIn>
        <div className="mt-6 space-y-2">
          {STU_CRUX.map(([Icon, hook, text], ci) => (
            <FlashIn key={hook} i={2 + ci}>
            <div className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
              </span>
            </div>
            </FlashIn>
          ))}
        </div>
      </div>

      {/* right: one profile feeding every module */}
      <motion.div {...RIGHT_IN} className="w-full flex-1 min-w-0 flex justify-center overflow-x-auto lg:overflow-visible">
        <div className="relative shrink-0" style={{ width: STU_W, height: STU_H }}>
          <svg width={STU_W} height={STU_H} className="absolute inset-0" aria-hidden>
            <ellipse cx={STU_CX} cy={STU_CY} rx={STU_RX} ry={STU_RY} fill="none" stroke="#E2EEF3" strokeWidth="1.5" />
            {STU_USES.map((_, i) => {
              const [x, y] = stuPoint(i);
              // stop the line a little short of the tile, with a small arrowhead pointing out
              const ex = STU_CX + (x - STU_CX) * 0.78;
              const ey = STU_CY + (y - STU_CY) * 0.78;
              const ang = (Math.atan2(y - STU_CY, x - STU_CX) * 180) / Math.PI;
              return (
                <g key={i}>
                  <motion.line
                    x1={STU_CX}
                    y1={STU_CY}
                    initial={{ x2: STU_CX, y2: STU_CY }}
                    animate={{ x2: ex, y2: ey }}
                    transition={{ delay: stuUseAt(i), duration: 0.22, ease: 'easeOut' }}
                    stroke="#9FD3E0"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <g transform={`translate(${ex} ${ey}) rotate(${ang})`}>
                    <motion.path
                      d="M-5 -5 L5 0 L-5 5 Z"
                      fill="#1E98B3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: stuUseAt(i) + 0.2, duration: 0.1 }}
                    />
                  </g>
                </g>
              );
            })}
          </svg>

          {/* the one profile */}
          <div
            className="absolute rounded-[22px] bg-white border border-[#DCE8F0] p-4 shadow-[0_26px_56px_rgba(13,39,77,0.2)] ring-8 ring-white/70"
            style={{ width: 250, left: STU_CX - 125, top: STU_CY - 92 }}
          >
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-[#1E98B3] to-[#0D274D] text-white font-display text-[17px] font-extrabold flex items-center justify-center">
                AS
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[17px] font-extrabold leading-tight text-[#0D274D]">Aarav Sharma</span>
                <span className="block text-[11.5px] font-semibold text-[#5C6F84]">Grade 7 · B · Roll 12</span>
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Family linked', 'Blue House', 'ID ready'].map((c) => (
                <span key={c} className="inline-flex items-center gap-1 rounded-full bg-[#F1F7FA] px-2 py-0.5 text-[10.5px] font-bold text-[#0D274D]">
                  <Check className="w-3 h-3 text-[#2F8A5B]" /> {c}
                </span>
              ))}
            </div>
            <div className="mt-3 whitespace-nowrap rounded-xl bg-[#0D274D] px-2 py-1.5 text-center text-[10px] font-bold tracking-[0.08em] uppercase text-[#5FE0F5]">
              Enter once · Use everywhere
            </div>
          </div>

          {/* every module that reads from it */}
          {STU_USES.map(([Icon, label], i) => {
            const [x, y] = stuPoint(i);
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: [0.6, 1.08, 1] }}
                transition={{ delay: stuUseAt(i) + 0.2, duration: 0.45, ease: 'easeOut', opacity: { delay: stuUseAt(i) + 0.2, duration: 0.2 } }}
                className="absolute flex items-center gap-2.5 rounded-2xl bg-white border border-[#E3ECF2] px-3 py-2 shadow-[0_12px_26px_rgba(13,39,77,0.1)]"
                style={{ width: STU_TILE_W, left: x - STU_TILE_W / 2, top: y - 24 }}
              >
                <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-white ${i % 2 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'}`}>
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[14px] font-extrabold text-[#0D274D]">{label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- HRMS & Payroll overview: from joining day to payday ---------- */

const HR_CRUX: [React.ElementType, string, string][] = [
  [FileText, 'Every staff file, in one place.', 'Records, documents and contracts from day one.'],
  [CheckCircle2, 'Attendance that counts itself.', 'Synced from biometric devices or the portal.'],
  [Wallet, 'Payroll in one click.', 'Payslips, tax and deductions, done every month.'],
];

/* the five things HR handles, round one staff record, clockwise from the top */
const HR_BLOCKS: [React.ElementType, string, string][] = [
  [UserPlus, 'Joining', 'Onboarded on day one'],
  [CheckCircle2, 'Attendance', 'Auto-synced daily'],
  [Leaf, 'Leave management', 'Applied & approved fast'],
  [FileText, 'Documents', 'Every file, one place'],
  [Wallet, 'Payroll', 'Paid on time'],
];
const HR_W = 720;
const HR_H = 540;
const HR_CX = HR_W / 2;
const HR_CY = 284;
const HR_RX = 262;
const HR_RY = 214;
const HR_TILE_W = 212;
const HR_TILE_H = 56;
const HR_CARD_W = 256;
const HR_CARD_H = 196;
const hrPoint = (i: number): [number, number] => {
  const a = ((-90 + 72 * i) * Math.PI) / 180;
  return [HR_CX + HR_RX * Math.cos(a), HR_CY + HR_RY * Math.sin(a)];
};
/* the spoke runs from the card's edge to just short of the tile's edge */
const hrSpoke = (i: number) => {
  const [x, y] = hrPoint(i);
  const dx = x - HR_CX;
  const dy = y - HR_CY;
  const fit = (hw: number, hh: number) => Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
  const s0 = fit(HR_CARD_W / 2 + 6, HR_CARD_H / 2 + 6);
  const s1 = 1 - fit(HR_TILE_W / 2 + 10, HR_TILE_H / 2 + 10);
  return { x1: HR_CX + dx * s0, y1: HR_CY + dy * s0, x2: HR_CX + dx * s1, y2: HR_CY + dy * s1, ang: (Math.atan2(dy, dx) * 180) / Math.PI };
};
const HR_BLOCK_AT = 0.15 + 5 * FLASH_STEP + 0.55;
const HR_BLOCK_STEP = 0.24;
const hrBlockAt = (i: number) => HR_BLOCK_AT + i * HR_BLOCK_STEP;
const HrmsSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-6 px-10">
      {/* left: the pitch */}
      <div className="w-full lg:w-[400px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        <FlashIn i={0}><h2 className="mt-2 font-display text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2></FlashIn>
        <FlashIn i={1} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          From joining day
          <br />
          to <span className="text-[#1E98B3]">payday, sorted.</span>
        </FlashIn>
        <div className="mt-6 space-y-2">
          {HR_CRUX.map(([Icon, hook, text], ci) => (
            <FlashIn key={hook} i={2 + ci}>
            <div className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
              </span>
            </div>
            </FlashIn>
          ))}
        </div>
      </div>

      {/* right: one staff record at the centre, every HR task round it */}
      <motion.div {...RIGHT_IN} className="w-full flex-1 min-w-0 flex justify-center overflow-x-auto lg:overflow-visible">
        <div className="relative shrink-0" style={{ width: HR_W, height: HR_H }}>
          <svg width={HR_W} height={HR_H} className="absolute inset-0" aria-hidden>
            <ellipse cx={HR_CX} cy={HR_CY} rx={HR_RX} ry={HR_RY} fill="none" stroke="#E2EEF3" strokeWidth="1.5" />
            {HR_BLOCKS.map((_, i) => {
              const s = hrSpoke(i);
              return (
                <g key={i}>
                  <motion.line
                    x1={s.x1}
                    y1={s.y1}
                    initial={{ x2: s.x1, y2: s.y1 }}
                    animate={{ x2: s.x2, y2: s.y2 }}
                    transition={{ delay: hrBlockAt(i), duration: 0.22, ease: 'easeOut' }}
                    stroke="#9FD3E0"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <g transform={`translate(${s.x2} ${s.y2}) rotate(${s.ang})`}>
                    <motion.path
                      d="M-5 -5 L5 0 L-5 5 Z"
                      fill="#1E98B3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: hrBlockAt(i) + 0.2, duration: 0.1 }}
                    />
                  </g>
                </g>
              );
            })}
          </svg>

          {/* the one staff record */}
          <div
            className="absolute rounded-[22px] bg-white border border-[#DCE8F0] p-4 shadow-[0_26px_56px_rgba(13,39,77,0.2)] ring-8 ring-white/70"
            style={{ width: HR_CARD_W, left: HR_CX - HR_CARD_W / 2, top: HR_CY - HR_CARD_H / 2 }}
          >
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-[#1E98B3] to-[#0D274D] text-white font-display text-[17px] font-extrabold flex items-center justify-center">
                PN
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[17px] font-extrabold leading-tight text-[#0D274D]">Priya Nair</span>
                <span className="block text-[11.5px] font-semibold text-[#5C6F84]">Science teacher · EMP 0412</span>
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Onboarded', 'Docs verified', '8 leaves left'].map((c) => (
                <span key={c} className="inline-flex items-center gap-1 rounded-full bg-[#F1F7FA] px-2 py-0.5 text-[10.5px] font-bold text-[#0D274D]">
                  <Check className="w-3 h-3 text-[#1E98B3]" /> {c}
                </span>
              ))}
            </div>
            <div className="mt-3 whitespace-nowrap rounded-xl bg-[#0D274D] px-2 py-1.5 text-center text-[10px] font-bold tracking-[0.08em] uppercase text-[#5FE0F5]">
              One record · Joining to payday
            </div>
          </div>

          {/* every HR task that runs off it */}
          {HR_BLOCKS.map(([Icon, label, sub], i) => {
            const [x, y] = hrPoint(i);
            const last = i === HR_BLOCKS.length - 1;
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: [0.6, 1.08, 1] }}
                transition={{ delay: hrBlockAt(i) + 0.2, duration: 0.45, ease: 'easeOut', opacity: { delay: hrBlockAt(i) + 0.2, duration: 0.2 } }}
                className={`absolute flex items-center gap-2.5 rounded-2xl border px-3 shadow-[0_12px_26px_rgba(13,39,77,0.1)] ${
                  last ? 'bg-[#EEF9F3] border-[#9ED8B9]' : 'bg-white border-[#E3ECF2]'
                }`}
                style={{ width: HR_TILE_W, height: HR_TILE_H, left: x - HR_TILE_W / 2, top: y - HR_TILE_H / 2 }}
              >
                <span
                  className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-white ${
                    last ? 'bg-[#1F9D6B]' : i % 2 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-[14px] font-extrabold leading-tight text-[#0D274D]">{label}</span>
                  <span className={`block whitespace-nowrap text-[11px] font-semibold leading-snug ${last ? 'text-[#2E6B50]' : 'text-[#5C6F84]'}`}>{sub}</span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

/* ---------- Operations overview: four cards, each with a small picture of its dashboard ---------- */

const OpsPicTransport = () => (
  <div className="relative h-full rounded-xl bg-[#EEF5F0] overflow-hidden">
    <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
      {[30, 60, 90].map((y) => (
        <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#DCE9E1" strokeWidth="1" />
      ))}
      {[75, 150, 225].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="120" stroke="#DCE9E1" strokeWidth="1" />
      ))}
      <path d="M24 96 C70 90 80 40 130 44 S200 82 236 66 S270 30 284 28" fill="none" stroke="#9FD3E0" strokeWidth="9" strokeLinecap="round" />
      <path d="M24 96 C70 90 80 40 130 44 S200 82 236 66 S270 30 284 28" fill="none" stroke="#1E98B3" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
      {[
        [130, 44],
        [236, 66],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="#fff" stroke="#0D274D" strokeWidth="2.5" />
      ))}
      <circle cx="284" cy="28" r="6" fill="#fff" stroke="#0D274D" strokeWidth="3" />
    </svg>
    <span className="absolute left-2 bottom-2 w-7 h-6 rounded-md bg-[#F4B83A] text-[#0D274D] flex items-center justify-center shadow">
      <Bus className="w-4 h-4" />
    </span>
    <span className="absolute right-2 top-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#17839B] shadow-sm">6 buses on road</span>
  </div>
);

const OpsPicIt = () => (
  <div className="h-full rounded-xl bg-[#F4F8FB] p-2.5 flex gap-3">
    <div className="relative w-[78px] h-[78px] self-center shrink-0">
      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r="14" fill="none" stroke="#E2ECF2" strokeWidth="5" />
        <circle cx="18" cy="18" r="14" fill="none" stroke="#1E98B3" strokeWidth="5" strokeDasharray="82 88" strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display text-[16px] font-extrabold text-[#0D274D]">612</span>
        <span className="text-[8.5px] font-bold text-[#5C6F84]">devices</span>
      </span>
    </div>
    <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
      {(
        [
          ['Smart boards', 'In use', 'bg-[#2F8A5B]'],
          ['Laptops', 'In use', 'bg-[#2F8A5B]'],
          ['Projector', 'In repair', 'bg-[#E0A030]'],
        ] as [string, string, string][]
      ).map(([d, s, c]) => (
        <div key={d} className="flex items-center gap-2 rounded-md bg-white px-2 py-1 text-[10.5px] font-semibold text-[#0D274D]">
          <span className={`w-1.5 h-1.5 rounded-full ${c}`} />
          <span className="flex-1 truncate">{d}</span>
          <span className="text-[#5C6F84]">{s}</span>
        </div>
      ))}
    </div>
  </div>
);

const OpsPicLibrary = () => (
  <div className="h-full rounded-xl bg-[#F4F8FB] p-2.5 flex flex-col gap-2">
    {/* search */}
    <div className="flex items-center gap-1.5 rounded-lg bg-white border border-[#E3ECF2] px-2 py-1 text-[10px] font-semibold text-[#8A97A6]">
      <BookOpen className="w-3 h-3 text-[#1E98B3]" /> Search 12,400 books…
    </div>
    <div className="flex-1 min-h-0 flex gap-2">
      {/* book covers */}
      {(
        [
          ['Wings of Fire', 'from-[#F4B83A] to-[#E07B2B]', 'Issued'],
          ['Science · 7', 'from-[#1E98B3] to-[#0D3A6B]', 'In'],
          ['Maths · 7', 'from-[#2F8A5B] to-[#1D5E3D]', 'Due'],
        ] as [string, string, string][]
      ).map(([t, g, s]) => (
        <div key={t} className="w-[52px] shrink-0 flex flex-col">
          <div className={`flex-1 rounded-md bg-gradient-to-br ${g} p-1 flex items-end shadow-[0_4px_10px_rgba(13,39,77,0.18)]`}>
            <span className="text-[8px] font-extrabold leading-tight text-white">{t}</span>
          </div>
          <span
            className={`mt-1 text-center rounded-full py-[1px] text-[8.5px] font-bold ${
              s === 'Due' ? 'bg-[#FDF1DC] text-[#B7791F]' : s === 'In' ? 'bg-[#E1F5EC] text-[#2F8A5B]' : 'bg-[#E4F4F8] text-[#17839B]'
            }`}
          >
            {s}
          </span>
        </div>
      ))}
      {/* today */}
      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
        <div className="rounded-lg bg-white px-2 py-1">
          <div className="font-display text-[16px] font-extrabold leading-none text-[#0D274D]">48</div>
          <div className="text-[9.5px] font-semibold text-[#5C6F84]">issued today</div>
        </div>
        <div className="rounded-lg bg-white px-2 py-1">
          <div className="font-display text-[16px] font-extrabold leading-none text-[#B7791F]">6</div>
          <div className="text-[9.5px] font-semibold text-[#5C6F84]">due back</div>
        </div>
      </div>
    </div>
  </div>
);
const OpsPicInfirmary = () => (
  <div className="h-full rounded-xl bg-[#F4F8FB] p-2.5 flex flex-col gap-1.5">
    {(
      [
        ['Myra · 3B', 'Mild allergy', 'Parent informed', 'text-[#2F8A5B] bg-[#E1F5EC]'],
        ['Kabir · 8B', 'Minor scrape', 'Back to class', 'text-[#2F8A5B] bg-[#E1F5EC]'],
      ] as [string, string, string, string][]
    ).map(([n, d, s, c]) => (
      <div key={n} className="flex items-center gap-2 rounded-md bg-white px-2 py-1.5">
        <span className="w-6 h-6 shrink-0 rounded-full bg-[#E4F4F8] text-[#17839B] text-[9px] font-extrabold flex items-center justify-center">
          {n.slice(0, 1)}
        </span>
        <span className="flex-1 min-w-0 leading-tight">
          <span className="block text-[10.5px] font-bold text-[#0D274D]">{n}</span>
          <span className="block text-[9.5px] text-[#5C6F84]">{d}</span>
        </span>
        <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${c}`}>{s}</span>
      </div>
    ))}
    <div className="mt-auto flex items-center gap-1.5 rounded-md bg-[#FDE8E8] px-2 py-1 text-[10px] font-bold text-[#C24848]">
      <PlusSquare className="w-3 h-3" /> Allergy alert on record
    </div>
  </div>
);

const OPS_CARDS: [React.ElementType, string, string, React.FC][] = [
  [Bus, 'Transport', 'Every route, every rider.', OpsPicTransport],
  [Cpu, 'IT Assets', 'Every device accounted for.', OpsPicIt],
  [BookOpen, 'Library', 'Issues and returns, no ledgers.', OpsPicLibrary],
  [PlusSquare, 'Infirmary', 'Every visit, safely on record.', OpsPicInfirmary],
];

const OPS_CRUX: [React.ElementType, string, string][] = [
  [FileSpreadsheet, 'No more paper registers.', 'Routes, devices, books and visits, all logged.'],
  [ShieldCheck, 'A safer campus.', 'Health alerts where every staff member can see them.'],
  [BarChart3, 'No surprises.', 'Repairs and overdue returns flagged early.'],
];

/* the four cards zoom in one by one once the lines have come in */
const OPS_CARD_AT = 0.15 + 5 * FLASH_STEP;
const OperationsSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-8 px-10">
      {/* left: the pitch */}
      <div className="w-full lg:w-[380px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        <FlashIn i={0}><h2 className="mt-2 font-display text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2></FlashIn>
        <FlashIn i={1} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          Campus operations,
          <br />
          <span className="text-[#1E98B3]">quietly</span> under control.
        </FlashIn>
        <div className="mt-6 space-y-2">
          {OPS_CRUX.map(([Icon, hook, text], ci) => (
            <FlashIn key={hook} i={2 + ci}>
            <div
              key={hook}
              className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]"
            >
              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
              </span>
            </div>
            </FlashIn>
          ))}
        </div>
      </div>

      {/* right: four cards with a picture of each */}
      <div className="w-full flex-1 min-w-0 grid grid-cols-2 gap-4">
        {OPS_CARDS.map(([Icon, title, line, Pic], i) => (
          <motion.div
            key={title}
            className="relative hover:z-10"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: [0.6, 1.06, 1] }}
            transition={{ delay: OPS_CARD_AT + i * 0.25, duration: 0.45, ease: 'easeOut', opacity: { delay: OPS_CARD_AT + i * 0.25, duration: 0.2 } }}
          >
          <div
            className="relative h-full rounded-2xl bg-white border border-[#E3ECF2] p-3 shadow-[0_14px_30px_rgba(13,39,77,0.1)] transition-all duration-300 hover:z-10 hover:scale-[1.05] hover:border-[#1E98B3] hover:shadow-[0_0_0_5px_rgba(30,152,179,0.16),0_0_30px_rgba(30,152,179,0.35),0_26px_54px_rgba(13,39,77,0.2)]"
          >
            <div className="h-[128px]">
              <Pic />
            </div>
            <div className="mt-3 flex items-center gap-2.5">
              <span className="w-9 h-9 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block text-[15.5px] font-extrabold leading-tight text-[#0D274D]">{title}</span>
                <span className="block text-[12px] font-semibold text-[#5C6F84]">{line}</span>
              </span>
            </div>
          </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* ---------- Settings overview: one control panel, set up the school's way ---------- */

const SET_CRUX: [React.ElementType, string, string][] = [
  [LayoutGrid, 'Switch on what you need.', 'Turn modules on or off, any time.'],
  [ShieldCheck, 'The right access for everyone.', 'Roles decide who sees what.'],
  [History, 'Every action, on record.', 'Gate passes and activity logs, kept safe.'],
];

const SET_MODULES: [string, boolean][] = [
  ['Admissions', true],
  ['Fees', true],
  ['Transport', true],
  ['Library', true],
  ['Hostel', false],
  ['Infirmary', true],
];

const SET_ROLES: [string, string][] = [
  ['Principal', 'Everything'],
  ['Teacher', 'Own classes'],
  ['Accountant', 'Fees only'],
  ['Parent', 'Own child'],
];

/* the panel builds itself once the lines are in: frame, title, each module switching on,
   each role, the strip, then the extras */
const SET_AT = 0.15 + 5 * FLASH_STEP;
const SET_STEP = 0.1;
const setModAt = (k: number) => SET_AT + 0.45 + k * SET_STEP;
const setRoleAt = (k: number) => setModAt(6) + 0.1 + k * 0.12;
const SET_STRIP_AT = setRoleAt(5) + 0.1;
const setRise = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
});
const setZoom = (delay: number) => ({
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: [0.6, 1.05, 1] },
  transition: { delay, duration: 0.45, ease: 'easeOut' as const, opacity: { delay, duration: 0.2 } },
});
const SettingsSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-8 px-10">
      {/* left: the pitch */}
      <div className="w-full lg:w-[380px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        <FlashIn i={0}><h2 className="mt-2 font-display text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2></FlashIn>
        <FlashIn i={1} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          Your school, <span className="text-[#1E98B3]">your rules.</span>
        </FlashIn>
        <div className="mt-6 space-y-2">
          {SET_CRUX.map(([Icon, hook, text], ci) => (
            <FlashIn key={hook} i={2 + ci}>
            <div
              key={hook}
              className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]"
            >
              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              <span>
                <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
              </span>
            </div>
            </FlashIn>
          ))}
        </div>
      </div>

      {/* right: one control panel */}
      <div className="w-full flex-1 min-w-0 flex flex-col items-center">
        <motion.div {...setZoom(SET_AT)} className="w-full max-w-[640px]">
        <div className="w-full rounded-[24px] bg-white border border-[#DCE8F0] p-5 shadow-[0_26px_56px_rgba(13,39,77,0.16)] transition-all duration-300 hover:scale-[1.02] hover:border-[#1E98B3] hover:shadow-[0_0_0_5px_rgba(30,152,179,0.14),0_0_30px_rgba(30,152,179,0.3),0_26px_54px_rgba(13,39,77,0.2)]">
          <motion.div {...setRise(SET_AT + 0.25)} className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center">
              <Settings className="w-[18px] h-[18px]" />
            </span>
            <div>
              <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#1E98B3]">School settings</div>
              <div className="font-display text-[19px] font-extrabold leading-tight text-[#0D274D]">Set up once, your way</div>
            </div>
          </motion.div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {/* modules */}
            <div className="rounded-2xl bg-[#F4F8FB] p-3">
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#5C6F84]">Modules</div>
              <div className="mt-2 space-y-1.5">
                {SET_MODULES.map(([name, on], k) => (
                  <motion.div key={name} {...setRise(setModAt(k))} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5">
                    <span className={`text-[12.5px] font-semibold ${on ? 'text-[#0D274D]' : 'text-[#9AA8B6]'}`}>{name}</span>
                    <motion.span
                      className="relative w-8 h-[18px] rounded-full"
                      initial={{ backgroundColor: '#D5DEE6' }}
                      animate={{ backgroundColor: on ? '#1E98B3' : '#D5DEE6' }}
                      transition={{ delay: setModAt(k) + 0.2, duration: 0.25 }}
                    >
                      <motion.span
                        className="absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white shadow"
                        initial={{ left: 2 }}
                        animate={{ left: on ? 16 : 2 }}
                        transition={{ delay: setModAt(k) + 0.2, type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* roles */}
            <div className="rounded-2xl bg-[#F4F8FB] p-3">
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#5C6F84]">Who sees what</div>
              <div className="mt-2 space-y-1.5">
                {SET_ROLES.map(([role, access], k) => (
                  <motion.div key={role} {...setRise(setRoleAt(k))} className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-[#E4F4F8] text-[#17839B] text-[10px] font-extrabold flex items-center justify-center">
                      {role.slice(0, 1)}
                    </span>
                    <span className="flex-1 text-[12.5px] font-bold text-[#0D274D]">{role}</span>
                    <span className="rounded-full bg-[#E1F5EC] px-2 py-0.5 text-[10.5px] font-bold text-[#2F8A5B]">{access}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div {...setRise(setRoleAt(SET_ROLES.length))} className="mt-2 flex items-center gap-1.5 px-1 text-[11px] font-semibold text-[#5C6F84]">
                <History className="w-3.5 h-3.5 text-[#1E98B3]" /> Every change logged
              </motion.div>
            </div>
          </div>

          <motion.div {...setRise(SET_STRIP_AT)} className="mt-4 rounded-xl bg-[#0D274D] px-3 py-2 text-center text-[11px] font-bold tracking-[0.12em] uppercase text-[#5FE0F5]">
            Configured for your school before handover
          </motion.div>
        </div>
        </motion.div>

        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {(
            [
              [Upload, 'Excel imports'],
              [Bell, 'IVR & Email'],
              [BarChart3, 'Dashboards'],
              [DoorOpen, 'Gate passes'],
            ] as [React.ElementType, string][]
          ).map(([Icon, t], k) => (
            <motion.span key={t} {...setZoom(SET_STRIP_AT + 0.3 + k * 0.15)} className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#E3ECF2] px-4 py-1.5 text-[13.5px] font-semibold text-[#33475E] shadow-[0_6px_14px_rgba(13,39,77,0.06)]">
              <Icon className="w-4 h-4 text-[#1E98B3]" /> {t}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
};

const MODULES: Mod[] = [
  {
    key: 'admissions',
    group: ADMIN,
    icon: Filter,
    title: 'Admissions',
    headline: 'From first enquiry to first class — in one flow.',
    lead: 'From the first enquiry to enrolment: the whole admission cycle set up and run in one place.',
    render: AdmissionsSlide,
    feats: [
      { icon: UserPlus, title: 'Lead', desc: 'Every lead captured in one place — with where it came from.' },
      { icon: MessageCircle, title: 'Enquiry', desc: 'Calls, messages and campus visits followed up, so no enquiry goes cold.' },
      { icon: FileText, title: 'Application', desc: 'Online application forms with documents collected and verified.' },
      { icon: Wallet, title: 'Fee collection', desc: 'Admission fees collected and receipted the moment a seat is offered.' },
      { icon: GraduationCap, title: 'Into the classroom', desc: 'Confirmed admissions convert directly into active student profiles.' },
      { icon: ClipboardList, title: 'Setting up the cycle', desc: 'The admission cycle set up once for every year.' },
    ],
  },
  {
    key: 'students',
    group: ADMIN,
    icon: IdCard,
    title: 'Student Management',
    headline: 'One student. One profile. Every module.',
    lead: 'A single, class-wise record for every learner and their family: the profile every other module reads from.',
    render: StudentsSlide,
    feats: [
      { icon: Users, title: 'Class-wise database', desc: 'Every learner, class by class, in one searchable record.' },
      { icon: Users, title: 'Family records', desc: 'Parents, guardians and siblings linked to each child, with medical and emergency alerts.' },
      { icon: IdCard, title: 'ID cards', desc: 'Student ID cards printed straight from the record.' },
      { icon: ScrollText, title: 'Certificates', desc: 'Bonafide, transfer and character certificates generated from templates.' },
      { icon: LayoutGrid, title: 'Enter once. Use everywhere.', desc: 'The profile flows into classrooms, fees, transport, library and reports.' },
    ],
  },
  {
    key: 'hrms',
    group: ADMIN,
    icon: Briefcase,
    title: 'HRMS & Payroll',
    headline: 'From joining day to payday, sorted.',
    lead: 'The complete people workflow for teaching and non-teaching staff, from joining to payroll.',
    render: HrmsSlide,
    feats: [
      { icon: FileText, title: 'Staff records', desc: 'Every staff profile, document and contract, from joining onwards.' },
      { icon: CheckCircle2, title: 'Attendance', desc: 'Staff attendance synced from biometric devices or the portal.' },
      { icon: Leaf, title: 'Leave management', desc: 'Approval workflows for casual and earned leave.' },
      { icon: Wallet, title: 'Payroll', desc: 'Payslips, tax declarations and statutory deductions, every month.' },
    ],
  },
  {
    key: 'operations',
    group: ADMIN,
    icon: Bus,
    title: 'Operations',
    headline: 'Campus operations, quietly under control.',
    lead: 'Transport, IT assets, library and infirmary: the day-to-day running of the campus, in one place.',
    render: OperationsSlide,
    buildS: OPS_CARD_AT + OPS_CARDS.length * 0.25 + 0.8,
    feats: [
      { icon: Bus, title: 'Transport', desc: 'Bus routes, stops and riders, managed centrally.' },
      { icon: Cpu, title: 'IT Assets', desc: 'Devices and equipment tracked across campus.' },
      { icon: BookOpen, title: 'Library', desc: 'Catalogue, issue and returns in one place.' },
      { icon: PlusSquare, title: 'Infirmary', desc: 'Health visits and records, handled with care.' },
    ],
  },
  {
    key: 'control',
    group: ADMIN,
    icon: Settings,
    title: 'Settings',
    headline: 'Your school, your rules.',
    lead: 'Modules, roles, imports and school-wide settings, configured for each partner school before handover.',
    render: SettingsSlide,
    feats: [
      { icon: LayoutGrid, title: 'Module settings', desc: 'Switch modules on or off and set them up the way your school works.' },
      { icon: ShieldCheck, title: 'Manage roles', desc: 'Role-based access per campus and grade.' },
      { icon: Upload, title: 'Imports', desc: 'Bring students and staff in from Excel.' },
      { icon: History, title: 'Activity', desc: 'Gate passes, audit trails and security logs.' },
    ],
  },
];

export const ADMINISTRATION_TOUR: TourConfig = {
  title: 'Administration',
  tagline: 'The engine room',
  icon: Building2,
  groups: [ADMIN],
  modules: MODULES,
  welcomeSub: 'Every administrative workflow feeds the same student and staff records the classroom uses — so nothing is entered twice.',
  endLine: 'Less paperwork. More school.',
};
