import React, { useState } from 'react';
import {
  BarChart3,
  Eye,
  CheckCircle2,
  Target,
  Users,
  Filter,
  MessageCircle,
  FileText,
  Briefcase,
  Building2,
  IdCard,
  GitFork,
  Bus,
  Cpu,
  BookOpen,
  PlusSquare,
  Settings,
  Radio,
  LifeBuoy,
  Mail,
  Phone,
  Globe,
  MapPin,
  Send,
  Check,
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
  onBookDemo: () => void;
}

/* ===========================
   PAGE 11 — REPORTS & PD
=========================== */
export const Page11ReportsPD: React.FC<PageProps> = ({
  onOpenPortal,
  onOpenChipModal,
}) => {
  const [activePD, setActivePD] = useState<string>('Classroom Observation');

  const pdItems = [
    { label: 'Classroom Observation', icon: Eye },
    { label: 'SPA Observation', icon: Eye },
    { label: 'Role Fitment', icon: CheckCircle2 },
    { label: 'Goal Tracker', icon: Target },
    { label: 'Observation Reports', icon: BarChart3 },
  ];

  return (
    <section
      id="page-11"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
          REPORTS & PROFESSIONAL DEVELOPMENT
        </div>

        <h2 className="mt-3 font-display text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
          One view of learning.
          <br />
          One view of <span className="text-[#1E98B3]">teaching.</span>
        </h2>

        {/* Two Large Ice Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Performance Reports */}
          <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="w-5 h-5 text-[#1E98B3]" />
              <h3 className="font-display text-[19px] font-bold text-[#0D274D]">
                Performance Reports
              </h3>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.62] text-[#4A5C70]">
              CCQ and formal assessment results come together — by student, class,
              subject and term — with a progress path that shows each learner’s journey
              over time.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'CCQ performance',
                'Formal assessments',
                'Progress path',
                'Report cards',
              ].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                >
                  {chip}
                </span>
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenChipModal({
                    title: 'Performance Reports — Additional Views',
                    subtitle: 'Reports & Analytics',
                    items: [
                      'Term-over-term cohort comparison',
                      'Subject & skill mastery heatmaps',
                      'Parent-ready downloadable PDF report cards',
                      'Remedial impact delta overlay',
                    ],
                  })
                }
                className="rounded-full border border-dashed border-[#7AC2D1] bg-[#F4FBFD] px-3 py-1 text-[11.5px] font-semibold text-[#1E98B3] hover:bg-[#E4F5F9] cursor-pointer"
              >
                + more
              </button>
            </div>
          </div>

          {/* Professional Development */}
          <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[19px] font-bold text-[#0D274D]">
                Professional Development
              </h3>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.62] text-[#4A5C70]">
              Structured classroom observations help leaders support and grow every
              teacher — with goals and follow-ups tracked, not forgotten.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {pdItems.map((item) => {
                const Icon = item.icon;
                const active = activePD === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActivePD(item.label)}
                    className={`flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-left text-[12px] font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'border-[#1E98B3] text-[#0D274D] shadow-sm'
                        : 'border-[#DCE7EE] text-[#0D274D] hover:border-[#8CCBD8]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#1E98B3] shrink-0" />
                    <span className="leading-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Two Portal Frames */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
          <PortalMockup
            portalKey="performance-reports"
            url="app.elevate-edu.in/reports/performance"
            title="Performance Reports — CCQ + formal assessment"
            subtitle="Screenshot from live portal · #performance-reports"
            compact
            onOpenPortal={onOpenPortal}
          />
          <PortalMockup
            portalKey="classroom-observation"
            url="app.elevate-edu.in/pd/classroom-observation"
            title="Classroom Observation — observation form"
            subtitle="Screenshot from live portal · #classroom-observation"
            compact
            onOpenPortal={onOpenPortal}
          />
        </div>

        {/* Bottom Navy Bar */}
        <div className="mt-8 brochure-card-navy rounded-2xl px-6 py-4.5 text-white flex items-center gap-4">
          <Users className="w-5 h-5 text-[#2BB3CF] shrink-0" />
          <p className="text-[13px] leading-[1.55] text-[#DCE8F2]">
            <strong className="text-white">Learning and teaching, side by side.</strong>{' '}
            When student results and classroom observations live in the same platform,
            leaders can see what’s working — and coach where it isn’t.
          </p>
        </div>

        <BrochurePageFooter sectionLabel="Assessment & Quality" pageNumber="11" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 12 — 04 ADMINISTRATION
=========================== */
export const Page12Administration: React.FC<PageProps> = ({ onOpenChipModal }) => {
  const [activePipeline, setActivePipeline] = useState<number>(0);
  const [activeSpoke, setActiveSpoke] = useState<string>('Admissions');

  const admissionsSteps = [
    { label: 'Lead', icon: Filter, dark: true },
    { label: 'Enquiry', icon: MessageCircle, dark: false },
    { label: 'Application', icon: FileText, dark: true },
    { label: 'Fee collection', icon: Briefcase, dark: false },
    { label: 'Into the classroom', icon: Building2, dark: true },
  ];

  const spokeNotes: Record<string, string> = {
    Admissions: 'Confirmed admissions convert directly into active student profiles.',
    Classroom: 'Section, house, subjects & teacher allotment sync automatically.',
    Fees: 'Fee schedules, concessions & receipts tie to the same student ID.',
    Transport: 'Bus route, pickup stop & guardian contacts stay updated.',
    Library: 'Book issues, returns & reading logs track on the learner profile.',
    Reports: 'Attendance, CCQ & term reports pull from one unified record.',
  };

  return (
    <section
      id="page-12"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex items-start gap-5">
          <div className="outline-section-num text-[52px] sm:text-[62px]">04</div>
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
              ADMINISTRATION & OPERATIONS
            </div>
            <h2 className="mt-1 font-display text-[32px] sm:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
              The engine room, fully connected.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5C70] max-w-[680px]">
              Every administrative workflow feeds the same student and staff records the
              classroom uses — so nothing is entered twice.
            </p>
          </div>
        </div>

        <hr className="my-7 border-[#DCE6EE]" />

        {/* Admissions Pipeline Card */}
        <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Filter className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[18px] font-bold text-[#0D274D]">
                Admissions
              </h3>
            </div>
            <span className="text-[12.5px] italic text-[#5C6F84]">
              From first enquiry to first class — in one flow.
            </span>
          </div>

          <div className="relative mt-7">
            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] border-t-2 border-dashed border-[#6AB7C7]" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative z-10">
              {admissionsSteps.map((step, idx) => {
                const Icon = step.icon;
                const active = activePipeline === idx;
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setActivePipeline(idx)}
                    className="flex flex-col items-center text-center group cursor-pointer"
                  >
                    <span
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105 ${
                        step.dark ? 'bg-[#0D274D]' : 'bg-[#1E98B3]'
                      } ${active ? 'ring-4 ring-[#1E98B3]/25 scale-105' : ''}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="mt-2.5 text-[12.5px] font-bold text-[#0D274D]">
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Student Management & HRMS */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Student Management */}
          <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <IdCard className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[18px] font-bold text-[#0D274D]">
                Student Management
              </h3>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4A5C70]">
              A single, class-wise record for every learner and their family — the
              profile every other module reads from.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Class-wise database', 'Family records', 'ID cards', 'Certificates'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                  >
                    {chip}
                  </span>
                )
              )}
              <button
                type="button"
                onClick={() =>
                  onOpenChipModal({
                    title: 'Student Management — Full Record Scope',
                    subtitle: '04 · Settings',
                    items: [
                      'Transfer certificates & bonafide generation',
                      'Sibling linking & guardian authorization',
                      'House, roll number & section promotion tools',
                      'Medical & emergency alert integration',
                    ],
                  })
                }
                className="rounded-full border border-dashed border-[#7AC2D1] bg-[#F4FBFD] px-3 py-1 text-[11.5px] font-semibold text-[#1E98B3] hover:bg-[#E4F5F9] cursor-pointer"
              >
                + more
              </button>
            </div>
          </div>

          {/* HRMS */}
          <div className="brochure-card-ice rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[18px] font-bold text-[#0D274D]">
                HRMS
              </h3>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4A5C70]">
              The complete people workflow for teaching and non-teaching staff, from
              joining to payroll.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'Staff records',
                'Payroll',
                'Fee payment',
                'Leave management',
                'Attendance',
              ].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                >
                  {chip}
                </span>
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenChipModal({
                    title: 'HRMS & Payroll — Additional Capabilities',
                    subtitle: '04 · Settings',
                    items: [
                      'Payslips, tax declarations & statutory deductions',
                      'Biometric / portal staff attendance sync',
                      'Approval workflows for casual & earned leave',
                      'Contract renewal & onboarding checklists',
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

        {/* One Record Everywhere Hub */}
        <div className="mt-6 brochure-card-ice rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#1E98B3]">
                ONE RECORD, EVERYWHERE
              </div>
              <h3 className="mt-2 font-display text-[26px] sm:text-[28px] font-extrabold leading-[1.16] text-[#0D274D]">
                Enter once. Use everywhere.
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.65] text-[#4A5C70]">
                The moment an admission is confirmed, the learner’s profile flows into
                classrooms, fees, transport, library and reports — and stays in sync for
                their whole journey at school.
              </p>

              <div className="mt-4 rounded-xl bg-white border border-[#D4E9EF] px-3.5 py-2.5 text-[12px] text-[#0D274D]">
                <strong className="text-[#1E98B3]">{activeSpoke}:</strong>{' '}
                {spokeNotes[activeSpoke]}
              </div>
            </div>

            {/* Interactive Hub & Spoke Diagram */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="relative w-full max-w-[380px] h-[255px]">
                <svg
                  viewBox="0 0 380 255"
                  className="w-full h-full pointer-events-none"
                  fill="none"
                >
                  {/* Spokes to center (190, 128) */}
                  <line x1="190" y1="30" x2="190" y2="128" stroke="#6AB7C7" strokeWidth="1.8" strokeDasharray="4 4" />
                  <line x1="312" y1="74" x2="190" y2="128" stroke="#6AB7C7" strokeWidth="1.8" strokeDasharray="4 4" />
                  <line x1="312" y1="184" x2="190" y2="128" stroke="#6AB7C7" strokeWidth="1.8" strokeDasharray="4 4" />
                  <line x1="190" y1="226" x2="190" y2="128" stroke="#6AB7C7" strokeWidth="1.8" strokeDasharray="4 4" />
                  <line x1="68" y1="184" x2="190" y2="128" stroke="#6AB7C7" strokeWidth="1.8" strokeDasharray="4 4" />
                  <line x1="68" y1="74" x2="190" y2="128" stroke="#6AB7C7" strokeWidth="1.8" strokeDasharray="4 4" />
                </svg>

                {/* Center Hub */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[104px] h-[104px] rounded-full bg-[#BCE1E9] flex items-center justify-center">
                  <div className="w-[82px] h-[82px] rounded-full bg-[#0D274D] text-white flex flex-col items-center justify-center text-center shadow-md">
                    <IdCard className="w-4 h-4 text-[#2BB3CF] mb-1" />
                    <span className="text-[11px] font-bold leading-tight">
                      Student
                      <br />
                      record
                    </span>
                  </div>
                </div>

                {[
                  { label: 'Admissions', icon: Filter, pos: 'top-1 left-1/2 -translate-x-1/2' },
                  { label: 'Classroom', icon: GitFork, pos: 'top-[52px] right-1' },
                  { label: 'Fees', icon: Briefcase, pos: 'bottom-[48px] right-3' },
                  { label: 'Transport', icon: Bus, pos: 'bottom-1 left-1/2 -translate-x-1/2' },
                  { label: 'Library', icon: BookOpen, pos: 'bottom-[48px] left-3' },
                  { label: 'Reports', icon: BarChart3, pos: 'top-[52px] left-2' },
                ].map((spoke) => {
                  const Icon = spoke.icon;
                  const active = activeSpoke === spoke.label;
                  return (
                    <button
                      key={spoke.label}
                      type="button"
                      onClick={() => setActiveSpoke(spoke.label)}
                      className={`absolute ${spoke.pos} inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold border shadow-sm transition-all cursor-pointer ${
                        active
                          ? 'border-[#1E98B3] text-[#1E98B3] scale-105'
                          : 'border-[#D4E6EE] text-[#0D274D] hover:border-[#1E98B3]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{spoke.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <BrochurePageFooter sectionLabel="Administration" pageNumber="12" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 13 — OPERATIONS & ADMINISTRATION
=========================== */
export const Page13Operations: React.FC<PageProps> = ({ onOpenChipModal }) => {
  const [busStopIndex, setBusStopIndex] = useState<number>(2); // Between Stop 2 & 3 by default

  const stops = [
    { name: 'Stop 1', x: 12, y: 74, info: 'Oakridge Gate · 07:35 AM · 8 riders boarded' },
    { name: 'Stop 2', x: 34, y: 58, info: 'Green Park · 07:48 AM · 11 riders boarded' },
    { name: 'En Route', x: 52, y: 46, info: 'Bus 04 · On schedule · 19 riders on board' },
    { name: 'Stop 3', x: 70, y: 58, info: 'Lakeview Cross · ETA 07:58 AM · 6 riders waiting' },
    { name: 'School', x: 89, y: 74, info: 'Harvest Campus · Arrival ETA 08:12 AM' },
  ];

  const activeBus = stops[busStopIndex];

  return (
    <section
      id="page-13"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
          OPERATIONS & ADMINISTRATION
        </div>

        <h2 className="mt-3 font-display text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
          Campus operations,
          <br />
          <span className="text-[#1E98B3]">quietly</span> under control.
        </h2>

        {/* Transport Management Map Card */}
        <div className="mt-8 brochure-card-ice rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Bus className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[17px] font-bold text-[#0D274D]">
                Transport Management
              </h3>
            </div>
            <span className="text-[12.5px] italic text-[#5C6F84]">
              Know where every bus — and every child — is.
            </span>
          </div>

          {/* Interactive Bus Route Curve */}
          <div className="relative mt-6 h-[155px] w-full select-none">
            <svg
              viewBox="0 0 800 150"
              className="w-full h-full pointer-events-none"
              fill="none"
            >
              <path
                d="M 96 112 Q 400 26 712 112"
                stroke="#3EA6BA"
                strokeWidth="3.2"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
            </svg>

            {/* Stops */}
            {[
              { label: 'Stop 1', idx: 0, left: '12%', top: '72%' },
              { label: 'Stop 2', idx: 1, left: '33%', top: '52%' },
              { label: 'Stop 3', idx: 3, left: '70%', top: '52%' },
              { label: 'School', idx: 4, left: '89%', top: '72%' },
            ].map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setBusStopIndex(s.idx)}
                style={{ left: s.left, top: s.top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white border-[3px] transition-transform group-hover:scale-110 ${
                    busStopIndex === s.idx
                      ? 'border-[#1E98B3] scale-110'
                      : 'border-[#0D274D]'
                  }`}
                />
                <span className="mt-1.5 text-[11.5px] font-medium text-[#5C6F84]">
                  {s.label}
                </span>
              </button>
            ))}

            {/* Animated Bus Icon */}
            <button
              type="button"
              onClick={() => setBusStopIndex(2)}
              style={{
                left: `${activeBus.x}%`,
                top: `${activeBus.y - 16}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 cursor-pointer"
              title="Click stops to preview live bus route"
            >
              <div className="w-16 h-11 rounded-xl bg-[#0D274D] border-2 border-white shadow-md flex flex-col items-center justify-center p-1">
                <div className="w-full flex gap-1 px-0.5">
                  <span className="h-3 flex-1 rounded-sm bg-[#67C6DA]" />
                  <span className="h-3 flex-1 rounded-sm bg-[#67C6DA]" />
                  <span className="h-3 flex-1 rounded-sm bg-[#67C6DA]" />
                </div>
                <div className="w-full flex justify-between px-2 mt-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E98B3]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E98B3]" />
                </div>
              </div>
            </button>
          </div>

          <div className="mt-1 text-center text-[11.5px] text-[#4A5C70]">
            <strong className="text-[#0D274D]">{activeBus.name}:</strong> {activeBus.info}
          </div>
        </div>

        {/* 4 Operations Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Transport',
              desc: 'Bus routes, stops and riders, managed centrally.',
              icon: Bus,
            },
            {
              title: 'IT Assets',
              desc: 'Devices and equipment tracked across campus.',
              icon: Cpu,
            },
            {
              title: 'Library',
              desc: 'Catalogue, issue and returns in one place.',
              icon: BookOpen,
            },
            {
              title: 'Infirmary',
              desc: 'Health visits and records, handled with care.',
              icon: PlusSquare,
            },
          ].map((op) => {
            const Icon = op.icon;
            return (
              <div key={op.title} className="brochure-card-white rounded-2xl p-5">
                <div className="w-9 h-9 rounded-xl bg-[#EAF4F7] text-[#0D274D] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="mt-4 font-display text-[15.5px] font-bold text-[#0D274D]">
                  {op.title}
                </h4>
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#5C6F84]">
                  {op.desc}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-[11.5px] text-[#64748B]">
          More operations modules are on the roadmap.
        </p>

        {/* Settings Navy Card */}
        <div className="mt-5 brochure-card-navy rounded-2xl p-6 sm:p-7 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Settings className="w-5 h-5 text-[#2BB3CF]" />
              <h3 className="font-display text-[18px] font-bold">Settings</h3>
            </div>
            <span className="text-[12.5px] italic text-[#9AB4CD]">
              Your school, your rules.
            </span>
          </div>

          <p className="mt-3 text-[13.5px] leading-[1.6] text-[#DCE8F2]">
            Roles, permissions, integrations and school-wide settings — so each partner
            school runs Elevate exactly its own way, securely.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              'Module settings',
              'Manage roles',
              'Imports',
              'IVR setup',
              'Email',
              'Question types',
              'AI & library settings',
              'Dashboards',
              'Gate passes & logs',
              'Activity',
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full bg-[#1C3F68] border border-white/10 px-3 py-1 text-[11.5px] font-medium text-[#E2EDF7]"
              >
                {pill}
              </span>
            ))}
            <button
              type="button"
              onClick={() =>
                onOpenChipModal({
                  title: 'Settings — Capabilities',
                  subtitle: '04 · Settings',
                  items: [
                    'Granular role-based access per campus & grade',
                    'Audit activity trails & security logs',
                    'Automated SMS / Email / IVR notification templates',
                    'Custom academic calendar & holiday overrides',
                  ],
                })
              }
              className="rounded-full border border-dashed border-[#4FAEC2] px-3 py-1 text-[11.5px] font-semibold text-[#3CC2DF] hover:bg-white/10 cursor-pointer"
            >
              + more
            </button>
          </div>
        </div>

        {/* Bottom Navy Bar */}
        <div className="mt-4 brochure-card-navy rounded-2xl px-6 py-4 text-white flex items-center gap-4">
          <Settings className="w-5 h-5 text-[#2BB3CF] shrink-0" />
          <p className="text-[12.5px] leading-[1.55] text-[#DCE8F2]">
            <strong className="text-white">Configured per school.</strong> Every partner
            school receives Elevate tailored to its own requirements before handover —
            modules, roles and workflows included.
          </p>
        </div>

        <BrochurePageFooter sectionLabel="Administration" pageNumber="13" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 14 — 05 COMMUNITY & INTELLIGENCE
=========================== */
export const Page14CommunityAI: React.FC<PageProps> = () => {
  const [messages, setMessages] = useState([
    { from: 'user', text: 'How do I mark attendance for 7B?' },
    {
      from: 'laya',
      text: 'Open Classroom Hub → Attendance → 7B. Want me to remind you at 8:45 every day?',
    },
    { from: 'user', text: "Yes please. Also, my login isn't syncing." },
    {
      from: 'laya',
      text: "Reminder set. I've raised ticket #2148 with the helpdesk for you.",
    },
  ]);
  const [draftPrompt, setDraftPrompt] = useState('');
  const [arohStage, setArohStage] = useState<'Drafted' | 'Scheduled'>('Scheduled');

  const handleLayaSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftPrompt.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      {
        from: 'laya',
        text: 'Got it — I checked your Classroom Hub & Helpdesk permissions and queued that action for you.',
      },
    ]);
    setDraftPrompt('');
  };

  return (
    <section
      id="page-14"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex items-start gap-5">
          <div className="outline-section-num text-[52px] sm:text-[62px]">05</div>
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
              COMMUNITY & INTELLIGENCE
            </div>
            <h2 className="mt-1 font-display text-[32px] sm:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
              Everyone in the loop. AI on hand.
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5C70] max-w-[680px]">
              Families stay close to learning, issues are resolved quickly, and two
              specialised AI assistants take care of the routine.
            </p>
          </div>
        </div>

        <hr className="my-7 border-[#DCE6EE]" />

        {/* Parent Connect & Helpdesk */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="brochure-card-ice rounded-2xl p-6">
            <div className="flex items-center gap-2.5">
              <Radio className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[18px] font-bold text-[#0D274D]">
                Parent Connect
              </h3>
            </div>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4A5C70]">
              A dedicated channel between school and home, with every communication on
              record.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'Announcements',
                'Newsletters',
                'Consent forms',
                'Parent meetings',
                'School call logs',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="brochure-card-ice rounded-2xl p-6">
            <div className="flex items-center gap-2.5">
              <LifeBuoy className="w-5 h-5 text-[#0D274D]" />
              <h3 className="font-display text-[18px] font-bold text-[#0D274D]">
                Helpdesk
              </h3>
            </div>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4A5C70]">
              Requests from staff and students routed to the right desk and tracked to
              resolution.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'Staff helpdesk',
                'Student helpdesk',
                'Quick support',
                'School office',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white border border-[#DAE7EE] px-3 py-1 text-[11.5px] font-semibold text-[#0D274D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Laya & Aroh AI Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Laya */}
          <div className="brochure-card-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#0D274D] text-white font-display font-bold text-[16px] flex items-center justify-center shrink-0">
                  L
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-bold text-[#0D274D]">
                    Laya
                  </h3>
                  <div className="text-[12px] text-[#64748B]">
                    AI assistant for teachers & students
                  </div>
                </div>
              </div>

              <div data-lenis-prevent className="mt-5 space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                {messages.map((msg, idx) =>
                  msg.from === 'user' ? (
                    <div key={idx} className="flex justify-end">
                      <div className="rounded-2xl rounded-br-sm bg-[#EAF4F7] text-[#0D274D] px-4 py-2.5 text-[12.5px] max-w-[85%]">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={idx} className="flex justify-start">
                      <div className="rounded-2xl rounded-bl-sm bg-[#0D274D] text-white px-4 py-2.5 text-[12.5px] leading-[1.5] max-w-[85%]">
                        {msg.text}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EDF2F7] space-y-2.5">
              <form onSubmit={handleLayaSend} className="flex items-center gap-2">
                <input
                  type="text"
                  value={draftPrompt}
                  onChange={(e) => setDraftPrompt(e.target.value)}
                  placeholder="Try asking Laya..."
                  className="flex-1 rounded-lg border border-[#DCE6EE] bg-[#F8FBFD] px-3 py-1.5 text-[12px] text-[#0D274D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E98B3]"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#0D274D] hover:bg-[#1E98B3] text-white p-1.5 transition-colors cursor-pointer"
                  aria-label="Send message to Laya"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              <div className="flex flex-wrap gap-2">
                {['Guides', 'Reminders', 'Raises tickets'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      setDraftPrompt(
                        chip === 'Guides'
                          ? 'Where do I publish weekly TP plans?'
                          : chip === 'Reminders'
                          ? 'Remind me before Grade 7 CCQ'
                          : 'Raise IT ticket for smartboard'
                      )
                    }
                    className="rounded-full border border-[#8AC9D6] bg-[#F5FBFD] px-3 py-0.5 text-[11px] font-semibold text-[#1E98B3] hover:bg-[#E7F5F8] cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Aroh AI */}
          <div className="brochure-card-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#1E98B3] text-white font-display font-bold text-[16px] flex items-center justify-center shrink-0">
                  A
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-bold text-[#0D274D]">
                    Aroh AI
                  </h3>
                  <div className="text-[12px] text-[#64748B]">
                    AI for the school’s social media
                  </div>
                </div>
              </div>

              {/* Social Preview Card matching PDF */}
              <div className="mt-5 rounded-xl border border-[#DCE7EE] bg-[#F4F9FB] p-4">
                <div className="rounded-lg bg-[#E4F2F6] h-32 relative overflow-hidden flex items-end justify-center">
                  <svg viewBox="0 0 280 120" className="w-full h-full" preserveAspectRatio="none">
                    <circle cx="212" cy="30" r="14" fill="#1E98B3" />
                    <polygon points="0,120 95,42 185,120" fill="#B6DCE5" />
                    <polygon points="105,120 198,52 280,120" fill="#97CEDC" />
                  </svg>
                </div>

                <div className="mt-3.5 space-y-2">
                  <div className="h-2.5 w-4/5 rounded-full bg-[#D8E7EE]" />
                  <div className="h-2.5 w-3/5 rounded-full bg-[#E4EFF4]" />
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] font-bold">
                  <span
                    className={
                      arohStage === 'Drafted' ? 'text-[#1E98B3]' : 'text-[#0D274D]'
                    }
                  >
                    Drafted
                  </span>
                  <span className="text-[#1E98B3]">
                    {arohStage === 'Scheduled'
                      ? 'Scheduled · Fri 10:00'
                      : 'Ready for review'}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4A5C70]">
                Plans, drafts and schedules school stories across social channels — so
                the school’s voice stays consistent.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['Content ideas', 'Drafting', 'Scheduling'] as const).map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setArohStage(chip === 'Drafting' ? 'Drafted' : 'Scheduled')
                  }
                  className="rounded-full border border-[#8AC9D6] bg-[#F5FBFD] px-3 py-0.5 text-[11px] font-semibold text-[#1E98B3] hover:bg-[#E7F5F8] cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Navy Bar */}
        <div className="mt-6 brochure-card-navy rounded-2xl px-6 py-4.5 text-white flex items-center gap-4">
          <Users className="w-5 h-5 text-[#2BB3CF] shrink-0" />
          <p className="text-[13px] leading-[1.55] text-[#DCE8F2]">
            <strong className="text-white">
              Teachers, students, parents, staff and management
            </strong>{' '}
            — every stakeholder sees what they need, in one place, with the right
            permissions.
          </p>
        </div>

        <BrochurePageFooter sectionLabel="Community & Intelligence" pageNumber="14" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 15 — CLOSING & DEMO
=========================== */
export const Page15Closing: React.FC<PageProps> = ({ onBookDemo }) => {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 1800);
  };

  return (
    <section
      id="page-15"
      className="brochure-navy-bg text-white min-h-[800px] flex flex-col justify-between"
    >
      <div className="max-w-[1000px] w-full mx-auto px-6 sm:px-10 pt-12 pb-8 flex-1 flex flex-col justify-between">
        {/* Top Logo */}
        <div className="flex items-center gap-3">
          <ElevateLogo onDark className="h-16" />
          <div className="text-[9px] font-semibold tracking-[0.2em] uppercase text-[#9AB0C7]">
            SCHOOL ERP + LMS
          </div>
        </div>

        {/* Headline */}
        <div className="mt-14">
          <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#8EA7C2]">
            WHY SCHOOLS CHOOSE ELEVATE
          </div>
          <h2 className="mt-3 font-display text-[40px] sm:text-[52px] font-extrabold leading-[1.06] tracking-[-0.03em]">
            Ready to <span className="text-[#2BB3CF]">elevate</span>
            <br />
            your school?
          </h2>
        </div>

        {/* 2x2 Value Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {[
            {
              num: '01',
              title: 'Academic-first',
              desc: 'Built around curriculum, CCQ and remediation — not bolted on to a fee system.',
            },
            {
              num: '02',
              title: 'Proven in a real school',
              desc: 'Designed and refined inside Harvest International School.',
            },
            {
              num: '03',
              title: 'Tailored to you',
              desc: 'Configured to your board, structure and workflows before handover.',
            },
            {
              num: '04',
              title: 'Audit-ready',
              desc: 'Every plan, test and intervention leaves a clear, reportable trail.',
            },
          ].map((item) => (
            <div key={item.num} className="pt-4 border-t border-white/20">
              <div className="text-[11px] font-bold tracking-[0.14em] text-[#2BB3CF]">
                {item.num}
              </div>
              <h3 className="mt-2 font-display text-[18px] font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#B8C7D9]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Book a Live Demo Glass Card */}
        <div className="mt-12 rounded-2xl bg-white/8 border border-white/15 p-7 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <h3 className="font-display text-[22px] font-bold text-white">
              Book a live demo
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#B8C7D9]">
              See the full platform — including the parts we keep out of brochures —
              configured with your school’s own structure.
            </p>
            <button
              type="button"
              onClick={onBookDemo}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1E98B3] hover:bg-[#25ACC9] text-white px-5 py-2.5 text-[13px] font-semibold transition-colors cursor-pointer shadow-lg"
            >
              Book a live demo →
            </button>
          </div>

          <div className="md:col-span-6 space-y-3.5 text-[13.5px] text-[#DCE7F2]">
            <button
              type="button"
              onClick={() => handleCopy('email', 'hello@elevate-edu.in')}
              className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer text-left"
            >
              <Mail className="w-4 h-4 text-[#2BB3CF] shrink-0" />
              <span>hello@elevate-edu.in</span>
              {copiedLabel === 'email' && (
                <span className="inline-flex items-center gap-1 text-[11px] text-[#2BB3CF]">
                  <Check className="w-3 h-3" /> Copied
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('phone', '+91 98765 43210')}
              className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer text-left"
            >
              <Phone className="w-4 h-4 text-[#2BB3CF] shrink-0" />
              <span>+91 98765 43210</span>
              {copiedLabel === 'phone' && (
                <span className="inline-flex items-center gap-1 text-[11px] text-[#2BB3CF]">
                  <Check className="w-3 h-3" /> Copied
                </span>
              )}
            </button>

            <a
              href="#page-01"
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4 text-[#2BB3CF] shrink-0" />
              <span>www.elevate-edu.in</span>
            </a>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#2BB3CF] shrink-0 mt-0.5" />
              <span>
                Elevate EdTech, Harvest Campus, Sector 00,
                <br />
                City 000000, India
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Attribution */}
        <footer className="mt-12 pt-5 border-t border-white/15 flex flex-wrap items-center justify-end gap-4">
          <div className="text-[11.5px] leading-[1.5] text-[#8EA7C0] sm:text-right">
            © 2027 Elevate. Features shown are indicative and are
            <br className="hidden sm:block" /> configured per partner school.
          </div>
        </footer>
      </div>
    </section>
  );
};
