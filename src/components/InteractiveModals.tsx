import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  BookOpen,
  Sparkles,
  ArrowRight,
  Check,
} from 'lucide-react';
import type { PortalKey } from './PortalMockup';

interface PortalData {
  title: string;
  url: string;
  badge: string;
  description: string;
  stats: { label: string; value: string; accent?: string }[];
  rows: { col1: string; col2: string; status: string; tone: 'teal' | 'navy' | 'amber' }[];
}

const PORTAL_PREVIEW_DATA: Record<PortalKey, PortalData> = {
  'classroom-hub-today': {
    title: 'Classroom Hub — Today view',
    url: 'app.elevate-edu.in/classroom-hub/today',
    badge: 'Live Teacher Workspace',
    description:
      'A teacher’s complete daily command center: timetable slots, one-tap attendance, Almanac notes, and parent messages.',
    stats: [
      { label: 'Classes Today', value: '5 Periods' },
      { label: 'Attendance Marked', value: '3 / 5', accent: 'text-[#1E98B3]' },
      { label: 'Parent Messages', value: '4 Unread' },
    ],
    rows: [
      { col1: '08:45 · Grade 7B · Science', col2: 'Photosynthesis Lab', status: 'Attendance Done', tone: 'teal' },
      { col1: '09:40 · Grade 6A · Science', col2: 'Light & Shadows', status: 'In Progress', tone: 'navy' },
      { col1: '11:15 · Grade 7A · Science', col2: 'CCQ Review + Almanac', status: 'Scheduled', tone: 'amber' },
    ],
  },
  'curriculum-tracker': {
    title: 'Curriculum Tracker — coverage dashboard',
    url: 'app.elevate-edu.in/curriculum/tracker',
    badge: 'Weekly Coverage',
    description:
      'Real-time syllabus progress by grade, subject, and teacher measured against the approved academic map.',
    stats: [
      { label: 'School Coverage', value: '84%', accent: 'text-[#1E98B3]' },
      { label: 'On-Schedule Plans', value: '42 / 46' },
      { label: 'Audit Trail', value: '100% Logged' },
    ],
    rows: [
      { col1: 'Grade 7 · Science', col2: 'Week 14 · Term 2', status: '92% Covered', tone: 'teal' },
      { col1: 'Grade 6 · Mathematics', col2: 'Week 14 · Term 2', status: '88% Covered', tone: 'teal' },
      { col1: 'Grade 6 · English', col2: 'Tenses Unit', status: 'Review Needed', tone: 'amber' },
    ],
  },
  'tp-curriculum-mapping': {
    title: 'TP Curriculum Mapping — weekly plan review',
    url: 'app.elevate-edu.in/curriculum/tp-mapping',
    badge: 'Plan · Review · Sign-off',
    description:
      'Weekly Teaching Plans submitted by educators, reviewed by curriculum heads, discussed, and signed off in one thread.',
    stats: [
      { label: 'Plans Submitted', value: '18 / 18' },
      { label: 'Reviewed', value: '16 Approved', accent: 'text-[#1E98B3]' },
      { label: 'Sessions Logged', value: '14 Meetings' },
    ],
    rows: [
      { col1: 'TP-W15 · Grade 7 Science', col2: 'Reviewed by Ms. Nair', status: 'Signed Off', tone: 'teal' },
      { col1: 'TP-W15 · Grade 6 Maths', col2: 'Fractions Word Problems', status: 'Discussed', tone: 'navy' },
      { col1: 'TP-W15 · Grade 8 History', col2: 'Awaiting HOD Sign-off', status: 'In Review', tone: 'amber' },
    ],
  },
  'teacher-planner': {
    title: 'Teacher Resources — planner',
    url: 'app.elevate-edu.in/resources/planner',
    badge: 'Term & Weekly Planners',
    description:
      'Curated term and weekly planners linked directly to the Curriculum Tracker so teachers start from a proven baseline.',
    stats: [
      { label: 'Term Plans', value: '24 Active' },
      { label: 'Mapped Objectives', value: '310+' },
      { label: 'Board Sync', value: 'CBSE / IB', accent: 'text-[#1E98B3]' },
    ],
    rows: [
      { col1: 'Term 2 · Science Planner', col2: '14 Weeks Mapped', status: 'Connected', tone: 'teal' },
      { col1: 'Term 2 · Maths Planner', col2: '14 Weeks Mapped', status: 'Connected', tone: 'teal' },
      { col1: 'Term 2 · Humanities', col2: '12 Weeks Mapped', status: 'Adapted', tone: 'navy' },
    ],
  },
  'lesson-plan': {
    title: 'Teacher Resources — lesson plan',
    url: 'app.elevate-edu.in/resources/lesson-plans',
    badge: 'Adaptable Lesson Library',
    description:
      'Structured lesson plans with warm-ups, concept checks, and class activities that teachers adapt for their own sections.',
    stats: [
      { label: 'Ready Lessons', value: '1,240' },
      { label: 'Avg Prep Saved', value: '4.5 hrs/wk', accent: 'text-[#1E98B3]' },
      { label: 'Shared Docs', value: '86 PDFs' },
    ],
    rows: [
      { col1: 'Photosynthesis & Stomata', col2: '40 min · Lab + Quiz', status: 'Ready to Teach', tone: 'teal' },
      { col1: 'Fractions on Number Line', col2: '40 min · Visual Deck', status: 'Adapted', tone: 'navy' },
      { col1: 'Active & Passive Tenses', col2: '35 min · Practice Sheet', status: 'Remedial Pack', tone: 'amber' },
    ],
  },
  'ccq-test': {
    title: 'CCQ — student test view',
    url: 'app.elevate-edu.in/assessment/ccq',
    badge: 'Weekly Concept Check',
    description:
      'Short, focused weekly checks taken on any device so concept gaps are detected immediately while still small.',
    stats: [
      { label: 'Duration', value: '12 mins' },
      { label: 'Questions', value: '10 Focused' },
      { label: 'Auto-Graded', value: 'Instant', accent: 'text-[#1E98B3]' },
    ],
    rows: [
      { col1: 'Q1–Q4 · Core Concept', col2: 'MCQ · 4 marks', status: 'Completed', tone: 'teal' },
      { col1: 'Q5–Q7 · Application', col2: 'Short Answer · 3 marks', status: 'Completed', tone: 'teal' },
      { col1: 'Q8–Q10 · Case Reasoning', col2: 'Scenario · 3 marks', status: 'Submitted', tone: 'navy' },
    ],
  },
  'ccq-reports': {
    title: 'CCQ Reports — class & topic analysis',
    url: 'app.elevate-edu.in/assessment/ccq/reports',
    badge: 'Topic-Level Insight',
    description:
      'Instant heatmap across student, class, topic, and week — feeding the remedial workflow automatically.',
    stats: [
      { label: 'Grade 6 Avg', value: '79%', accent: 'text-[#1E98B3]' },
      { label: 'Highest Topic', value: 'Fractions 88%' },
      { label: 'Remedial Trigger', value: '9 Learners' },
    ],
    rows: [
      { col1: 'Fractions · Grade 6', col2: '34 / 38 mastered', status: '88% Clarity', tone: 'teal' },
      { col1: 'Map Reading · Grade 6', col2: '31 / 38 mastered', status: '81% Clarity', tone: 'teal' },
      { col1: 'Tenses · Grade 6', col2: '9 students below 60%', status: '52% · Flagged', tone: 'amber' },
    ],
  },
  'question-generator': {
    title: 'Question Paper Generator',
    url: 'app.elevate-edu.in/assessment/question-bank',
    badge: 'AI Question Bank',
    description:
      'Select Subject, Chapter, Topic, Subtopic, or uploaded PDFs — Elevate AI builds reusable MCQs, short answers, and case questions.',
    stats: [
      { label: 'Bank Size', value: '14,800 Qs' },
      { label: 'Paper Assembly', value: '< 3 mins', accent: 'text-[#1E98B3]' },
      { label: 'Formats', value: 'MCQ / Case' },
    ],
    rows: [
      { col1: 'Section A · 10 MCQs', col2: 'Bloom: Remember & Understand', status: 'Generated', tone: 'teal' },
      { col1: 'Section B · 6 Short Answer', col2: 'Bloom: Apply', status: 'Generated', tone: 'teal' },
      { col1: 'Section C · 2 Case-Based', col2: 'From Uploaded PDF Ch.4', status: 'Saved to Bank', tone: 'navy' },
    ],
  },
  'remedial-workflow': {
    title: 'Remedial — suggested learners & topics',
    url: 'app.elevate-edu.in/remedial/workflow',
    badge: 'Identify · Conduct · Retest',
    description:
      'Automatically surfaces students who need targeted support on a topic, tracks the remedial class, and schedules the retest.',
    stats: [
      { label: 'Suggested Cohort', value: '12 Learners' },
      { label: 'Sessions Conducted', value: '4 This Week', accent: 'text-[#1E98B3]' },
      { label: 'Retests Scheduled', value: 'Friday 10:30' },
    ],
    rows: [
      { col1: 'Grade 6 · English · Tenses', col2: '9 learners · Ms. Kapoor', status: 'Session Done', tone: 'teal' },
      { col1: 'Grade 7 · Science · Acids', col2: '12 learners · Mr. Rao', status: 'Retest Scheduled', tone: 'navy' },
      { col1: 'Grade 8 · Maths · Linear Eq.', col2: '6 learners · Pending', status: 'Action Required', tone: 'amber' },
    ],
  },
  'remedial-reports': {
    title: 'Remedial Reports — before & after',
    url: 'app.elevate-edu.in/remedial/reports',
    badge: 'Measurable Closure',
    description:
      'Compares initial CCQ mastery against post-remedial retest scores to prove every learning gap actually closed.',
    stats: [
      { label: 'Pre-Remedial Avg', value: '48%' },
      { label: 'Post-Retest Avg', value: '84%', accent: 'text-[#1E98B3]' },
      { label: 'Loop Closed', value: '91% Students' },
    ],
    rows: [
      { col1: 'Grade 6 · Tenses Retest', col2: '52% → 83% (+31 pts)', status: 'Gap Closed', tone: 'teal' },
      { col1: 'Grade 7 · Fractions Retest', col2: '56% → 89% (+33 pts)', status: 'Gap Closed', tone: 'teal' },
      { col1: 'Grade 7 · Optics Retest', col2: '59% → 74% (+15 pts)', status: 'Follow-up', tone: 'amber' },
    ],
  },
  'performance-reports': {
    title: 'Performance Reports — CCQ + formal assessment',
    url: 'app.elevate-edu.in/reports/performance',
    badge: 'Unified Learner Profile',
    description:
      'Brings weekly CCQs and formal examinations together in one longitudinal progress path per learner, class, and term.',
    stats: [
      { label: 'CCQ + Exam Sync', value: '100%' },
      { label: 'Report Cards', value: 'Board-Ready', accent: 'text-[#1E98B3]' },
      { label: 'Parent Access', value: 'Live Portal' },
    ],
    rows: [
      { col1: 'Aarav Menon · Grade 7B', col2: 'CCQ 86% · Term Exam 89%', status: 'Rising Path', tone: 'teal' },
      { col1: 'Diya Sharma · Grade 7B', col2: 'CCQ 92% · Term Exam 94%', status: 'Consistent', tone: 'teal' },
      { col1: 'Kabir Verma · Grade 7B', col2: 'CCQ 68% · Remedial +18%', status: 'Improving', tone: 'navy' },
    ],
  },
  'classroom-observation': {
    title: 'Classroom Observation — observation form',
    url: 'app.elevate-edu.in/pd/classroom-observation',
    badge: 'Professional Development',
    description:
      'Structured Classroom & SPA Observations linked to Role Fitment and Goal Trackers so coaching is continuous and documented.',
    stats: [
      { label: 'Observations Term 2', value: '38 Done' },
      { label: 'Active Goals', value: '24 Tracked', accent: 'text-[#1E98B3]' },
      { label: 'Follow-up Rate', value: '96%' },
    ],
    rows: [
      { col1: 'Classroom Observation · 7B', col2: 'Concept Check & Pacing: 4.6/5', status: 'Shared', tone: 'teal' },
      { col1: 'SPA Observation · Lab', col2: 'Student Inquiry Engagement', status: 'Goal Linked', tone: 'navy' },
      { col1: 'Follow-up Coaching Note', col2: 'Scheduled for Next Tuesday', status: 'Pending', tone: 'amber' },
    ],
  },
};

export const PortalPreviewModal: React.FC<{
  portalKey: PortalKey | null;
  onClose: () => void;
  onBookDemo: () => void;
}> = ({ portalKey, onClose, onBookDemo }) => {
  if (!portalKey) return null;
  const data = PORTAL_PREVIEW_DATA[portalKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/65 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#DCE6EE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-lg text-[#64748B] hover:text-[#0D274D] hover:bg-[#E7F3F6] transition-colors cursor-pointer"
          aria-label="Close portal preview"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F4F7] text-[#1E98B3] px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase">
                <Sparkles className="w-3 h-3" /> {data.badge}
              </span>
              <h3 className="text-xl font-bold text-[#0D274D] mt-2">{data.title}</h3>
              <p className="text-sm text-[#4A5C70] mt-1">{data.description}</p>
            </div>
          </div>

          {/* Interactive Stats */}
          <div className="grid grid-cols-3 gap-3">
            {data.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#E2EAF0] bg-[#F8FBFD] p-3.5"
              >
                <div className="text-[11px] font-medium text-[#64748B]">{s.label}</div>
                <div className={`text-lg font-extrabold mt-0.5 ${s.accent || 'text-[#0D274D]'}`}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Rows */}
          <div className="rounded-xl border border-[#E2EAF0] divide-y divide-[#EDF2F7] overflow-hidden">
            {data.rows.map((row) => (
              <div
                key={row.col1}
                className="px-4 py-3 flex items-center justify-between gap-3 bg-white hover:bg-[#F7FBFC] transition-colors"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0D274D]">{row.col1}</div>
                  <div className="text-xs text-[#64748B]">{row.col2}</div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                    row.tone === 'teal'
                      ? 'bg-[#E6F5F8] text-[#17829A]'
                      : row.tone === 'amber'
                      ? 'bg-[#FDF3DC] text-[#9A6715]'
                      : 'bg-[#EAF0F6] text-[#0D274D]'
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#64748B]">
              Interactive brochure preview · Configured per partner school
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookDemo();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D274D] hover:bg-[#133863] text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              Book Live Walkthrough <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export interface ChipModalInfo {
  title: string;
  subtitle: string;
  items: string[];
}

export const ChipDetailModal: React.FC<{
  info: ChipModalInfo | null;
  onClose: () => void;
}> = ({ info, onClose }) => {
  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/55 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white border border-[#DCE6EE] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#1E98B3]">
              {info.subtitle}
            </span>
            <h3 className="text-lg font-bold text-[#0D274D] mt-1">{info.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0D274D] hover:bg-[#EFF6F8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="mt-4 space-y-2.5">
          {info.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-xl bg-[#F4F9FB] border border-[#E1EEF2] px-3.5 py-2.5 text-sm text-[#0D274D]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#1E98B3] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-[#0D274D] text-white py-2.5 text-sm font-semibold hover:bg-[#14396B] transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export const DemoBookingModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [schoolName, setSchoolName] = useState('');
  const [email, setEmail] = useState('');
  const [board, setBoard] = useState('CBSE');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const boards = ['CBSE', 'ICSE', 'Cambridge', 'IB', 'State boards'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setSchoolName('');
    setEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/70 backdrop-blur-sm p-4 animate-fade-in"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl brochure-navy-bg border border-[#244874] text-white shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#2BB3CF]">
              Elevate · Live Walkthrough
            </span>
            <h3 className="text-2xl font-extrabold mt-1">Book a live demo</h3>
            <p className="text-sm text-[#B8C7D9] mt-1">
              Configured around your school’s board, structure, and workflows.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl bg-white/10 border border-white/15 p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#1E98B3]/25 border border-[#2BB3CF] flex items-center justify-center mx-auto">
              <Check className="w-6 h-6 text-[#2BB3CF]" />
            </div>
            <h4 className="text-lg font-bold">Demo request previewed!</h4>
            <p className="text-sm text-[#CBD5E1]">
              We’ve prepared a tailored {board} walkthrough for{' '}
              <span className="font-semibold text-white">
                {schoolName || 'your school'}
              </span>
              . Reach us directly at{' '}
              <span className="text-[#2BB3CF]">support@elevate360india.com</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 rounded-xl bg-[#1E98B3] hover:bg-[#24A9C6] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Back to Brochure
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#B8C7D9] mb-1.5">
                School Name
              </label>
              <input
                type="text"
                required
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="e.g. Harvest International School"
                className="w-full rounded-xl bg-[#091E38] border border-[#274B77] px-3.5 py-2.5 text-sm text-white placeholder:text-[#647B96] focus:outline-none focus:border-[#2BB3CF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#B8C7D9] mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="principal@yourschool.edu"
                className="w-full rounded-xl bg-[#091E38] border border-[#274B77] px-3.5 py-2.5 text-sm text-white placeholder:text-[#647B96] focus:outline-none focus:border-[#2BB3CF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#B8C7D9] mb-1.5">
                Academic Board
              </label>
              <div className="flex flex-wrap gap-2">
                {boards.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBoard(b)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      board === b
                        ? 'bg-[#1E98B3] text-white'
                        : 'bg-[#12335C] text-[#B8C7D9] hover:bg-[#194375]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#2BB3CF]" /> 30-min tour
                </span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-[#2BB3CF]" /> {board} setup
                </span>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#1E98B3] hover:bg-[#24A9C6] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Request Live Demo
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
