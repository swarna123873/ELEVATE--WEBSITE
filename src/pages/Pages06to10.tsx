import React, { useState } from 'react';
import {
  BookOpen,
  Eye,
  Users,
  BarChart2,
  BarChart3,
  Calendar,
  FileText,
  Lightbulb,
  RefreshCw,
  BookMarked,
  Layers,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  IdCard,
  TrendingUp,
  Lock,
} from 'lucide-react';
import { SpecialBadge, BrochurePageFooter } from '../components/ElevateBrand';
import { PortalMockup, type PortalKey } from '../components/PortalMockup';

interface PageProps {
  onNavigatePage: (pageId: string) => void;
  onOpenPortal: (key: PortalKey) => void;
  onBookDemo: () => void;
}

/* ===========================
   PAGE 06 — CURRICULUM PERFORMANCE
=========================== */
export const Page06Curriculum: React.FC<PageProps> = ({ onOpenPortal }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: 'Plan',
      desc: "Teacher releases the week's teaching plan",
      icon: BookOpen,
      dark: true,
    },
    {
      num: '02',
      title: 'Review',
      desc: 'Curriculum head reviews and comments',
      icon: Eye,
      dark: false,
    },
    {
      num: '03',
      title: 'Discuss',
      desc: 'Face-to-face session on progress',
      icon: Users,
      dark: true,
    },
    {
      num: '04',
      title: 'Track',
      desc: 'Coverage tracked against the map',
      icon: BarChart2,
      dark: false,
    },
    {
      num: '05',
      title: 'Audit',
      desc: 'Programme-level reports for leadership',
      icon: BarChart3,
      dark: true,
    },
  ];

  return (
    <section
      id="page-06"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SpecialBadge label="SIGNATURE MODULE" />
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
            CURRICULUM PERFORMANCE
          </span>
        </div>

        <h2 className="mt-4 font-display text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
          Know exactly where every
          <br />
          syllabus stands. <span className="text-[#1E98B3]">Every week.</span>
        </h2>

        <p className="mt-4 text-[15px] leading-[1.68] text-[#4A5C70] max-w-[840px]">
          The Curriculum Tracker and TP (Teaching Plan) Curriculum Mapping turn the
          syllabus into a living plan that is released, reviewed, discussed and audited —
          so leaders can track and prove programme delivery, not assume it.
        </p>

        {/* 5-step Connected Process */}
        <div className="relative mt-10">
          <div className="hidden md:block absolute top-7 left-[10%] right-[10%] border-t-2 border-dashed border-[#6AB7C7] pointer-events-none" />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <div
                    className={`w-14 h-14 rounded-full bg-white border-2 flex items-center justify-center shadow-sm transition-all ${
                      isSelected
                        ? 'border-[#1E98B3] scale-105 shadow-[0_6px_18px_rgba(30,152,179,0.22)]'
                        : 'border-[#CFE3EA] group-hover:border-[#1E98B3]'
                    }`}
                  >
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center text-white ${
                        step.dark ? 'bg-[#0D274D]' : 'bg-[#1E98B3]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="mt-2.5 text-[11px] font-bold text-[#1E98B3]">
                    {step.num}
                  </div>
                  <div className="text-[14px] font-bold text-[#0D274D] mt-0.5">
                    {step.title}
                  </div>
                  <p className="mt-1 text-[11.5px] leading-[1.45] text-[#5C6F84] max-w-[140px]">
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two Portal Frames */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <PortalMockup
              portalKey="curriculum-tracker"
              url="app.elevate-edu.in/curriculum/tracker"
              title="Curriculum Tracker — coverage dashboard"
              subtitle="Screenshot from live portal · #curriculum-tracker"
              compact
              onOpenPortal={onOpenPortal}
            />
            <p className="mt-3 text-[12.5px] leading-[1.55] text-[#4A5C70]">
              <strong className="text-[#0D274D]">Curriculum Tracker.</strong> Coverage
              by grade, subject and teacher against the plan.
            </p>
          </div>

          <div>
            <PortalMockup
              portalKey="tp-curriculum-mapping"
              url="app.elevate-edu.in/curriculum/tp-mapping"
              title="TP Curriculum Mapping — weekly plan review"
              subtitle="Screenshot from live portal · #tp-curriculum-mapping"
              compact
              onOpenPortal={onOpenPortal}
            />
            <p className="mt-3 text-[12.5px] leading-[1.55] text-[#4A5C70]">
              <strong className="text-[#0D274D]">TP Curriculum Mapping.</strong> Weekly
              plans, reviewer feedback and sign-off in one thread.
            </p>
          </div>
        </div>

        {/* Bottom Navy Audit Callout */}
        <div className="mt-8 brochure-card-navy rounded-2xl px-6 py-4.5 text-white flex items-center gap-4">
          <BarChart3 className="w-5 h-5 text-[#2BB3CF] shrink-0" />
          <p className="text-[13px] leading-[1.55] text-[#DCE8F2]">
            <strong className="text-white">Built for audit.</strong> Every plan, review
            and session leaves a trail — giving management a defensible view of how the
            programme is delivered across the school.
          </p>
        </div>

        <BrochurePageFooter sectionLabel="Teaching & Learning" pageNumber="06" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 07 — TEACHER RESOURCES & KNOWLEDGE HUB
=========================== */
export const Page07Resources: React.FC<PageProps> = ({
  onOpenPortal,
  onBookDemo,
}) => {
  const [activeCard, setActiveCard] = useState<number>(0);

  const cards = [
    {
      title: 'Planners',
      desc: 'Term and weekly planners that connect straight to the Curriculum Tracker.',
      icon: Calendar,
      bg: 'bg-[#0D274D]',
      portal: 'teacher-planner' as PortalKey,
    },
    {
      title: 'Lesson Plans',
      desc: 'Structured, curriculum-mapped lesson plans teachers can adapt for their class.',
      icon: FileText,
      bg: 'bg-[#0D274D]',
      portal: 'lesson-plan' as PortalKey,
    },
    {
      title: 'Knowledge Hub',
      desc: 'A shared space where teachers and students upload, study and exchange documents and insights.',
      icon: Lightbulb,
      bg: 'bg-[#1E98B3]',
      portal: 'lesson-plan' as PortalKey,
    },
  ];

  return (
    <section
      id="page-07"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
          TEACHER RESOURCES & KNOWLEDGE HUB
        </div>

        <h2 className="mt-3 font-display text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
          Great teaching, <span className="text-[#1E98B3]">ready</span>
          <br />
          before the bell rings.
        </h2>

        <p className="mt-4 text-[15px] leading-[1.68] text-[#4A5C70] max-w-[820px]">
          Elevate comes with a curated library of teacher resources — planners and lesson
          plans aligned to the curriculum map — so teachers start from a strong,
          consistent baseline and spend their energy on the classroom.
        </p>

        {/* 3 Resource Cards */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            const isActive = activeCard === idx;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setActiveCard(idx)}
                onDoubleClick={() => onOpenPortal(card.portal)}
                className={`text-left rounded-2xl p-6 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#E9F5F8] border-[#1E98B3] shadow-sm'
                    : 'brochure-card-ice hover:border-[#8BC9D6]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl ${card.bg} text-white flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-display text-[17px] font-bold text-[#0D274D]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.58] text-[#4A5C70]">
                  {card.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Two Portal Frames */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <PortalMockup
            portalKey="teacher-planner"
            url="app.elevate-edu.in/resources/planner"
            title="Teacher Resources — planner"
            subtitle="Planner preview · #teacher-planner"
            compact
            onOpenPortal={onOpenPortal}
          />
          <PortalMockup
            portalKey="lesson-plan"
            url="app.elevate-edu.in/resources/lesson-plans"
            title="Teacher Resources — lesson plan"
            subtitle="Lesson plan preview · #lesson-plan"
            compact
            onOpenPortal={onOpenPortal}
          />
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex items-center gap-2 rounded-full bg-[#EBF5F8] hover:bg-[#DCEEF4] border border-[#D4E9EF] px-4 py-1.5 text-[12px] font-semibold text-[#0D274D] transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[#1E98B3]" />
            Resource library previewed in a live demo
          </button>
        </div>

        <BrochurePageFooter sectionLabel="Teaching & Learning" pageNumber="07" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 08 — 03 CCQ
=========================== */
const WEEKLY_CCQ_DATA: Record<
  string,
  { fractions: number; photo: number; tenses: number; map: number; flagged: number }
> = {
  W1: { fractions: 82, photo: 78, tenses: 69, map: 84, flagged: 4 },
  W2: { fractions: 85, photo: 80, tenses: 72, map: 79, flagged: 3 },
  W3: { fractions: 79, photo: 75, tenses: 66, map: 83, flagged: 5 },
  W4: { fractions: 84, photo: 72, tenses: 64, map: 80, flagged: 5 },
  W5: { fractions: 87, photo: 76, tenses: 61, map: 82, flagged: 6 },
  W6: { fractions: 83, photo: 71, tenses: 58, map: 78, flagged: 7 },
  W7: { fractions: 86, photo: 73, tenses: 55, map: 80, flagged: 8 },
  W8: { fractions: 89, photo: 77, tenses: 59, map: 83, flagged: 7 },
  W9: { fractions: 88, photo: 74, tenses: 52, map: 81, flagged: 9 },
};

export const Page08CCQ: React.FC<PageProps> = ({
  onOpenPortal,
  onNavigatePage,
}) => {
  const [selectedWeek, setSelectedWeek] = useState<string>('W9');
  const current = WEEKLY_CCQ_DATA[selectedWeek] || WEEKLY_CCQ_DATA.W9;

  const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];

  return (
    <section
      id="page-08"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex items-start gap-5">
          <div className="outline-section-num text-[52px] sm:text-[62px]">03</div>
          <div>
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
              ASSESSMENT & QUALITY
            </div>
            <h2 className="mt-1 font-display text-[32px] sm:text-[40px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
              CCQ — Concept Clarity Checks
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5C70] max-w-[680px]">
              A short, focused check every week, in every subject — so gaps are found
              while they are small, not at the end of term.
            </p>
          </div>
        </div>

        <hr className="my-7 border-[#DCE6EE]" />

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <SpecialBadge label="MOST-LOVED MODULE" />
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4A5C70]">
              CCQ is Elevate’s weekly heartbeat. After each week of teaching, students
              take a concept clarity test for every subject. Results flow instantly to
              teachers, curriculum heads and parents — and feed the remedial workflow
              automatically.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { title: 'Weekly', sub: 'rhythm' },
                { title: 'All', sub: 'subjects' },
                { title: 'Topic-level', sub: 'insight' },
              ].map((tile) => (
                <div
                  key={tile.title}
                  className="brochure-card-ice rounded-2xl p-4 text-center"
                >
                  <div className="font-display text-[17px] font-extrabold text-[#0D274D] leading-tight">
                    {tile.title}
                  </div>
                  <div className="text-[11.5px] text-[#5C6F84] mt-1">{tile.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Concept Clarity Card */}
          <div className="lg:col-span-7 brochure-card-white rounded-2xl p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#1E98B3]">
                CONCEPT CLARITY · GRADE 6 · TERM 2
              </div>
              <span className="text-[11px] font-semibold text-[#64748B]">
                Viewing {selectedWeek}
              </span>
            </div>

            {/* 12-Week Matrix */}
            <div className="mt-4 grid grid-cols-12 gap-1.5">
              {weeks.map((w, idx) => {
                const isDone = idx < 9;
                const isSelected = selectedWeek === w;
                return (
                  <button
                    key={w}
                    type="button"
                    disabled={!isDone}
                    onClick={() => isDone && setSelectedWeek(w)}
                    className={`flex flex-col items-center gap-1 rounded-md py-1 transition-all ${
                      isDone ? 'cursor-pointer hover:bg-[#F1F8FA]' : 'cursor-default'
                    } ${isSelected ? 'ring-1 ring-[#1E98B3] bg-[#F1F8FA]' : ''}`}
                    title={isDone ? `Inspect ${w} topic clarity` : `${w} upcoming`}
                  >
                    <span className="text-[9.5px] font-semibold text-[#64748B]">{w}</span>
                    <span
                      className={`w-full h-2.5 rounded-[3px] ${
                        isDone ? 'bg-[#0D274D]' : 'bg-[#E2E8F0]'
                      }`}
                    />
                    <span
                      className={`w-full h-2.5 rounded-[3px] ${
                        isDone ? 'bg-[#1E98B3]' : 'bg-[#E2E8F0]'
                      }`}
                    />
                    <span
                      className={`w-full h-2.5 rounded-[3px] ${
                        isDone ? 'bg-[#36AEC7]' : 'bg-[#E2E8F0]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Topic Progress Bars */}
            <div className="mt-5 space-y-3">
              {[
                { name: 'Fractions', val: current.fractions, warn: false },
                { name: 'Photosynthesis', val: current.photo, warn: false },
                { name: 'Tenses', val: current.tenses, warn: true },
                { name: 'Map reading', val: current.map, warn: false },
              ].map((topic) => (
                <div key={topic.name} className="flex items-center gap-3 text-[12.5px]">
                  <span className="w-28 shrink-0 text-[#4A5C70] font-medium">
                    {topic.name}
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-[#EAF1F5] overflow-hidden">
                    <div
                      style={{ width: `${topic.val}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        topic.warn
                          ? 'bg-gradient-to-r from-[#D9821E] to-[#F4B956]'
                          : 'bg-gradient-to-r from-[#0E3158] to-[#2BB3CF]'
                      }`}
                    />
                  </div>
                  <span
                    className={`w-9 text-right font-bold tabular-nums ${
                      topic.warn ? 'text-[#C27816]' : 'text-[#0D274D]'
                    }`}
                  >
                    {topic.val}%
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigatePage('page-10')}
              className="mt-5 w-full rounded-xl bg-[#FDF5E2] border border-[#F5E1B5] hover:border-[#E5B85C] px-4 py-2.5 flex items-center gap-2.5 text-[12.5px] text-[#784F10] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#C28624] shrink-0" />
              <span>
                {current.flagged} learners flagged for remedial on{' '}
                <strong>Tenses</strong>
              </span>
            </button>
          </div>
        </div>

        {/* Two Portal Frames */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <PortalMockup
              portalKey="ccq-test"
              url="app.elevate-edu.in/assessment/ccq"
              title="CCQ — student test view"
              subtitle="Screenshot from live portal · #ccq-test"
              compact
              onOpenPortal={onOpenPortal}
            />
            <p className="mt-3 text-[12.5px] text-[#4A5C70]">
              <strong className="text-[#0D274D]">Take the check.</strong> Quick, focused,
              mobile-friendly.
            </p>
          </div>

          <div>
            <PortalMockup
              portalKey="ccq-reports"
              url="app.elevate-edu.in/assessment/ccq/reports"
              title="CCQ Reports — class & topic analysis"
              subtitle="Screenshot from live portal · #ccq-reports"
              compact
              onOpenPortal={onOpenPortal}
            />
            <p className="mt-3 text-[12.5px] text-[#4A5C70]">
              <strong className="text-[#0D274D]">CCQ reports.</strong> By student, class,
              topic and week.
            </p>
          </div>
        </div>

        <BrochurePageFooter sectionLabel="Assessment & Quality" pageNumber="08" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 09 — AI-POWERED QUESTION BANK
=========================== */
export const Page09AssessmentCentre: React.FC<PageProps> = ({ onOpenPortal }) => {
  const [selectedSource, setSelectedSource] = useState<string>('Topic');
  const [selectedOutput, setSelectedOutput] = useState<string>('MCQ');

  const sampleQuestions: Record<string, string> = {
    MCQ: 'Sample MCQ: Which organelle captures sunlight during photosynthesis? (A) Mitochondria (B) Chloroplast (C) Ribosome (D) Nucleus',
    'Short answer':
      'Sample Short Answer (3 marks): Explain why stomata remain open during daylight and how guard cells regulate gas exchange.',
    'Case-based':
      'Sample Case-Based: A student keeps a potted plant in darkness for 48 hours before testing a leaf with iodine. Predict and explain the color change.',
  };

  return (
    <section
      id="page-09"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SpecialBadge label="AI-POWERED" />
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
            ASSESSMENT CENTRE
          </span>
        </div>

        <h2 className="mt-4 font-display text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
          From syllabus to question paper
          <br />
          <span className="text-[#1E98B3]">in minutes.</span>
        </h2>

        <p className="mt-4 text-[15px] leading-[1.68] text-[#4A5C70] max-w-[840px]">
          The AI Question Bank generates questions from your own subjects, chapters,
          topics, subtopics and uploaded PDFs, stores them for reuse, and powers both CCQs
          and formal question papers.
        </p>

        {/* Interactive AI Flow Diagram */}
        <div className="mt-8 brochure-card-ice rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Left Source Stack */}
            <div className="md:col-span-4 space-y-2">
              {[
                { label: 'Subject', icon: BookMarked },
                { label: 'Chapter', icon: Layers },
                { label: 'Topic', icon: Target },
                { label: 'Subtopic', icon: Sparkles },
                { label: 'Your PDFs', icon: FileText },
              ].map((item) => {
                const Icon = item.icon;
                const active = selectedSource === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedSource(item.label)}
                    className={`w-full flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 text-[13px] font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'border-[#1E98B3] text-[#0D274D] shadow-sm'
                        : 'border-[#DCE7EE] text-[#0D274D] hover:border-[#8CCBD8]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#0D274D]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Center Elevate AI Node */}
            <div className="md:col-span-3 flex flex-col items-center justify-center gap-3">
              <div className="hidden md:flex items-center text-[#1E98B3]">
                <span className="w-12 h-[2px] bg-[#1E98B3]" />
                <ArrowRight className="w-5 h-5 -ml-1" />
              </div>
              <button
                type="button"
                onClick={() =>
                  setSelectedOutput((prev) =>
                    prev === 'MCQ'
                      ? 'Short answer'
                      : prev === 'Short answer'
                      ? 'Case-based'
                      : 'MCQ'
                  )
                }
                className="w-28 h-28 rounded-2xl brochure-card-navy text-white flex flex-col items-center justify-center gap-2 shadow-lg hover:scale-105 transition-transform cursor-pointer"
                title="Click to cycle generated question format"
              >
                <Sparkles className="w-6 h-6 text-[#2BB3CF]" />
                <span className="text-[12.5px] font-bold">Elevate AI</span>
              </button>
            </div>

            {/* Right Output Cards */}
            <div className="md:col-span-5 space-y-2.5">
              {['MCQ', 'Short answer', 'Case-based'].map((fmt) => {
                const active = selectedOutput === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSelectedOutput(fmt)}
                    className={`w-full text-left rounded-xl bg-white p-3.5 border transition-all cursor-pointer ${
                      active
                        ? 'border-[#1E98B3] shadow-sm'
                        : 'border-[#DCE7EE] hover:border-[#8CCBD8]'
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#E7F4F7] px-2.5 py-0.5 text-[11px] font-bold text-[#1E98B3]">
                      {fmt}
                    </span>
                    <div className="mt-2 h-2 w-11/12 rounded-full bg-[#E1E9F0]" />
                    <div className="mt-1.5 h-2 w-3/4 rounded-full bg-[#EDF2F7]" />
                  </button>
                );
              })}
              <div className="text-[11.5px] italic text-[#5C6F84] pt-0.5">
                Saved to Question Bank · ready for CCQ or exam paper
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-white/90 border border-[#D4E9EF] px-4 py-2.5 text-[12px] text-[#0D274D]">
            <strong className="text-[#1E98B3]">From {selectedSource}:</strong>{' '}
            {sampleQuestions[selectedOutput]}
          </div>
        </div>

        {/* Portal Frame */}
        <div className="mt-7">
          <PortalMockup
            portalKey="question-generator"
            url="app.elevate-edu.in/assessment/question-bank"
            title="Question Paper Generator"
            subtitle="Screenshot from live portal · #question-generator"
            onOpenPortal={onOpenPortal}
          />
        </div>

        {/* Formal Examinations End to End */}
        <div className="mt-8">
          <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#1E98B3]">
            FORMAL EXAMINATIONS, END TO END
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {[
              { label: 'Exam paper setup', icon: FileText },
              { label: 'Marks entry', icon: CheckCircle2 },
              { label: 'Report cards', icon: IdCard },
              { label: 'Progress path', icon: TrendingUp },
              { label: 'Reports', icon: BarChart3 },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="brochure-card-white rounded-2xl p-4 flex flex-col items-center text-center"
                >
                  <div className="w-9 h-9 rounded-full bg-[#EAF4F7] flex items-center justify-center text-[#0D274D]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="mt-2.5 text-[12.5px] font-bold text-[#0D274D]">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <BrochurePageFooter sectionLabel="Assessment & Quality" pageNumber="09" />
      </div>
    </section>
  );
};

/* ===========================
   PAGE 10 — REMEDIAL WORKFLOW
=========================== */
export const Page10Remedial: React.FC<PageProps> = ({ onOpenPortal }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      num: '01',
      title: 'Identify',
      desc: 'CCQ and exam results suggest who needs remedial — and on which topic.',
      dark: true,
    },
    {
      num: '02',
      title: 'Conduct',
      desc: 'Teachers run the remedial session and mark it as conducted.',
      dark: false,
    },
    {
      num: '03',
      title: 'Retest',
      desc: 'Remedial students take a focused retest on the same concept.',
      dark: true,
    },
    {
      num: '04',
      title: 'Report',
      desc: 'Remedial reports close the loop for teachers and leaders.',
      dark: false,
    },
  ];

  return (
    <section
      id="page-10"
      className="brochure-light-bg py-16 sm:py-20 border-b border-[#E7EEF3]"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SpecialBadge label="SIGNATURE MODULE" />
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1E98B3]">
            REMEDIAL WORKFLOW
          </span>
        </div>

        <h2 className="mt-4 font-display text-[34px] sm:text-[42px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0D274D]">
          Find the gap. Close the gap.
          <br />
          <span className="text-[#1E98B3]">Prove</span> it closed.
        </h2>

        <p className="mt-4 text-[15px] leading-[1.68] text-[#4A5C70] max-w-[820px]">
          Most schools know which students are struggling. Elevate makes sure something
          happens next — and records that it did.
        </p>

        {/* Cycle Diagram + 4 Numbered Cards */}
        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Circular Loop */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[270px] h-[270px] flex items-center justify-center">
              {/* Outer Dashed Ring */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#6AB7C7]" />
              {/* Center Circle */}
              <div className="w-28 h-28 rounded-full bg-[#EAF4F7] border border-[#D4E9EF] flex flex-col items-center justify-center text-center px-3">
                <span className="font-display text-[13px] font-extrabold text-[#0D274D] leading-tight">
                  No child
                  <br />
                  left behind
                </span>
              </div>

              {/* Top: Identify */}
              <button
                type="button"
                onClick={() => setActiveStep(0)}
                className={`absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full text-[11.5px] font-bold text-white shadow-md transition-transform cursor-pointer ${
                  activeStep === 0 ? 'scale-110 ring-4 ring-[#1E98B3]/30' : ''
                } bg-[#0D274D]`}
              >
                Identify
              </button>

              {/* Right: Conduct */}
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className={`absolute right-0 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full text-[11.5px] font-bold text-white shadow-md transition-transform cursor-pointer ${
                  activeStep === 1 ? 'scale-110 ring-4 ring-[#0D274D]/25' : ''
                } bg-[#1E98B3]`}
              >
                Conduct
              </button>

              {/* Bottom: Retest */}
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full text-[11.5px] font-bold text-white shadow-md transition-transform cursor-pointer ${
                  activeStep === 2 ? 'scale-110 ring-4 ring-[#1E98B3]/30' : ''
                } bg-[#0D274D]`}
              >
                Retest
              </button>

              {/* Left: Report */}
              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className={`absolute left-0 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full text-[11.5px] font-bold text-white shadow-md transition-transform cursor-pointer ${
                  activeStep === 3 ? 'scale-110 ring-4 ring-[#0D274D]/25' : ''
                } bg-[#1E98B3]`}
              >
                Report
              </button>
            </div>
          </div>

          {/* 4 Stacked Step Cards */}
          <div className="lg:col-span-7 space-y-3">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left rounded-2xl px-5 py-4 border transition-all flex items-start gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#E9F5F8] border-[#1E98B3] shadow-sm'
                      : 'brochure-card-ice hover:border-[#8BC9D6]'
                  }`}
                >
                  <span className="font-display text-[17px] font-extrabold text-[#1E98B3] shrink-0 pt-0.5">
                    {step.num}
                  </span>
                  <div>
                    <div className="font-display text-[15.5px] font-bold text-[#0D274D]">
                      {step.title}
                    </div>
                    <p className="mt-1 text-[13px] text-[#4A5C70]">{step.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two Portal Frames */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <PortalMockup
              portalKey="remedial-workflow"
              url="app.elevate-edu.in/remedial/workflow"
              title="Remedial — suggested learners & topics"
              subtitle="Screenshot from live portal · #remedial-workflow"
              compact
              onOpenPortal={onOpenPortal}
            />
            <p className="mt-3 text-[12.5px] text-[#4A5C70]">
              <strong className="text-[#0D274D]">Remedial workflow.</strong>{' '}
              Suggestions, sessions conducted and retests.
            </p>
          </div>

          <div>
            <PortalMockup
              portalKey="remedial-reports"
              url="app.elevate-edu.in/remedial/reports"
              title="Remedial Reports — before & after"
              subtitle="Screenshot from live portal · #remedial-reports"
              compact
              onOpenPortal={onOpenPortal}
            />
            <p className="mt-3 text-[12.5px] text-[#4A5C70]">
              <strong className="text-[#0D274D]">Remedial reports.</strong> Impact of
              every remedial cycle.
            </p>
          </div>
        </div>

        <BrochurePageFooter sectionLabel="Assessment & Quality" pageNumber="10" />
      </div>
    </section>
  );
};
