import React from 'react';
import {
  Bell,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Check,
  ClipboardSignature,
  Image,
  LifeBuoy,
  Lightbulb,
  Megaphone,
  Monitor,
  Wallet,
  Newspaper,
  PenLine,
  Phone,
  Radio,
  Send,
  Share2,
  Ticket,
  Users,
  Zap,
  Building,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { Bar, Kpi, LayaBot, Win } from './PlatformFlipbook';
import { motion } from 'motion/react';
import { Chip, GroupTag, Row, type Mod, type TourConfig } from './SectionTour';

/* =====================================================================
   COMMUNITY & INTELLIGENCE TOUR — content for the shared SectionTour.
   Wording comes from brochure page 14.
===================================================================== */

const COMMUNITY = { code: '05', label: 'Community & AI' };

/* ---------- screens: Parent Connect ---------- */

const AnnouncementScreen = () => (
  <div className="space-y-3">
    <Win title="New announcement" right="To: Grade 6–8 parents">
      <div className="rounded-lg border border-[#E3ECF2] bg-[#FAFCFD] px-3 py-2">
        <div className="font-bold">Annual Sports Day — Saturday, 27 June</div>
        <div className="mt-1 text-[10.5px] leading-[1.45] text-[#4A5C70]">
          Students report by 7:45 AM in house colours. Parents are welcome from 9:00 AM at the main ground.
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <Chip tone="grey">App</Chip>
        <Chip tone="grey">SMS</Chip>
        <Chip tone="grey">Email</Chip>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#0D274D] px-3 py-1 text-[10.5px] font-bold text-white">
          <Send className="w-3 h-3" /> Send
        </span>
      </div>
    </Win>
    <Win title="Sent this week" right="Read receipts">
      {(
        [
          ['PTM schedule for Term 1', 94],
          ['Uniform change from July', 88],
          ['Fee due reminder', 97],
        ] as const
      ).map(([t, r]) => (
        <div key={t} className="flex items-center gap-3 py-1.5">
          <Megaphone className="w-3.5 h-3.5 text-[#1E98B3]" />
          <span className="flex-1 font-semibold">{t}</span>
          <span className="w-24"><Bar pct={r} /></span>
          <span className="w-12 text-right text-[10px] font-bold text-[#2F8A5B]">{r}% read</span>
        </div>
      ))}
    </Win>
  </div>
);

const NewsletterScreen = () => (
  <Win title="Newsletter · June 2026" right="Sent to 1,962 families">
    <div className="rounded-lg overflow-hidden border border-[#E3ECF2] bg-white">
      <div className="h-[70px] bg-gradient-to-r from-[#0E3266] to-[#1E98B3] px-4 flex items-end pb-2">
        <span className="font-display text-[16px] font-extrabold text-white">The Elevate Times</span>
      </div>
      <div className="p-3 grid grid-cols-2 gap-3">
        {[
          ['Science fair winners', 'Grade 8 team builds a solar water heater.'],
          ['New library wing', '2,000 new titles for young readers.'],
          ['Inter-house quiz', 'Blue House takes the trophy.'],
          ['Coming up', 'Sports Day · PTM · Monsoon break.'],
        ].map(([h, b]) => (
          <div key={h}>
            <div className="h-10 rounded-md bg-[#E4F2F6]" />
            <div className="mt-1 font-bold">{h}</div>
            <div className="text-[10px] text-[#5C6F84]">{b}</div>
          </div>
        ))}
      </div>
    </div>
  </Win>
);

const ConsentScreen = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-3 gap-2">
      <Kpi label="Sent" value="162" />
      <Kpi label="Signed" value="148" tone="text-[#2F8A5B]" />
      <Kpi label="Awaiting" value="14" tone="text-[#C98A1E]" />
    </div>
    <Win title="Consent · Grade 8 field trip to the planetarium" right="Due Fri">
      {(
        [
          ['Aarav Sharma · 8A', 'Signed by Rajesh Sharma', true],
          ['Diya Patel · 8A', 'Signed by Meera Patel', true],
          ['Kabir Mehta · 8B', 'Reminder sent today', false],
          ['Sana Khan · 8C', 'Signed by Imran Khan', true],
        ] as const
      ).map(([n, d, ok]) => (
        <Row key={n}>
          <ClipboardSignature className="w-4 h-4 text-[#1E98B3]" />
          <span className="flex-1 leading-tight">
            <span className="block font-bold">{n}</span>
            <span className="block text-[10px] text-[#8A97A6]">{d}</span>
          </span>
          {ok ? <Chip tone="green"><Check className="w-3 h-3" /> Signed</Chip> : <Chip tone="amber">Awaiting</Chip>}
        </Row>
      ))}
    </Win>
  </div>
);

const MeetingsScreen = () => (
  <div className="grid grid-cols-[1fr_190px] gap-3">
    <Win title="Parent meetings · PTM, Sat 4 July" right="Ms. Menon · 8A">
      {(
        [
          ['09:00', 'Mr. & Mrs. Sharma', 'Aarav', 'Booked'],
          ['09:10', 'Mrs. Patel', 'Diya', 'Booked'],
          ['09:20', '—', '', 'Open'],
          ['09:30', 'Mr. Khan', 'Sana', 'Booked'],
        ] as const
      ).map(([t, p, c, s]) => (
        <Row key={t}>
          <span className="w-10 font-bold text-[#1E98B3]">{t}</span>
          <span className="flex-1 leading-tight">
            <span className={`block font-semibold ${s === 'Open' ? 'text-[#8A97A6]' : ''}`}>{s === 'Open' ? 'Open slot' : p}</span>
            {c && <span className="block text-[10px] text-[#8A97A6]">Parent of {c}</span>}
          </span>
          <Chip tone={s === 'Booked' ? 'green' : 'grey'}>{s}</Chip>
        </Row>
      ))}
    </Win>
    <Win title="Meeting notes">
      <div className="text-[10.5px] leading-[1.5] text-[#4A5C70]">
        <b className="text-[#0D274D]">Aarav:</b> strong in fractions; practise word problems at home. Follow-up in August.
      </div>
      <div className="mt-2"><Chip tone="teal"><CalendarDays className="w-3 h-3" /> Saved to record</Chip></div>
    </Win>
  </div>
);

const CallLogScreen = () => (
  <Win title="School call logs" right="On record">
    {(
      [
        ['Front office → Mrs. Reddy', 'Ishaan unwell, picked up at 11:15', '11:02', 'Outgoing'],
        ['Mr. Gupta → Admissions', 'Asked about transport routes', '10:20', 'Incoming'],
        ['Class teacher → Mr. Nair', 'Kavya’s project appreciation', '09:45', 'Outgoing'],
        ['IVR → 7B parents', 'Absence alert for 2 students', '08:50', 'Automated'],
      ] as const
    ).map(([w, d, t, k]) => (
      <Row key={w}>
        <Phone className="w-4 h-4 text-[#1E98B3]" />
        <span className="flex-1 leading-tight">
          <span className="block font-bold">{w}</span>
          <span className="block text-[10px] text-[#8A97A6]">{d}</span>
        </span>
        <span className="w-10 text-[10px] text-[#8A97A6]">{t}</span>
        <Chip tone={k === 'Automated' ? 'teal' : 'grey'}>{k}</Chip>
      </Row>
    ))}
  </Win>
);

/* ---------- screens: Helpdesk ---------- */

const TicketList: React.FC<{ title: string; rows: [string, string, string, 'Open' | 'In progress' | 'Resolved'][] }> = ({ title, rows }) => (
  <Win title={title} right={`${rows.filter((r) => r[3] !== 'Resolved').length} open`}>
    {rows.map(([id, t, desk, s]) => (
      <Row key={id}>
        <Ticket className="w-4 h-4 text-[#1E98B3]" />
        <span className="flex-1 leading-tight">
          <span className="block font-bold">{t}</span>
          <span className="block text-[10px] text-[#8A97A6]">
            {id} · routed to {desk}
          </span>
        </span>
        <Chip tone={s === 'Resolved' ? 'green' : s === 'In progress' ? 'teal' : 'amber'}>{s}</Chip>
      </Row>
    ))}
  </Win>
);

const StaffDeskScreen = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-3 gap-2">
      <Kpi label="Open" value="5" tone="text-[#C98A1E]" />
      <Kpi label="Resolved this week" value="38" tone="text-[#2F8A5B]" />
      <Kpi label="Avg. resolution" value="4.2 h" />
    </div>
    <TicketList
      title="Staff helpdesk"
      rows={[
        ['#2148', 'Login isn’t syncing', 'IT desk', 'In progress'],
        ['#2151', 'Smartboard in 7B not responding', 'IT desk', 'Open'],
        ['#2139', 'Payslip query for May', 'Accounts', 'Resolved'],
        ['#2135', 'Leave balance looks wrong', 'HR', 'Resolved'],
      ]}
    />
  </div>
);

const StudentDeskScreen = () => (
  <TicketList
    title="Student helpdesk"
    rows={[
      ['#S-412', 'Can’t open the CCQ on my phone', 'IT desk', 'In progress'],
      ['#S-409', 'Lost library card', 'Library', 'Open'],
      ['#S-405', 'Bus pass for new stop', 'Transport', 'Resolved'],
      ['#S-401', 'Marks missing in report', 'Exam cell', 'Resolved'],
    ]}
  />
);

const QuickSupportScreen = () => (
  <div className="space-y-3">
    <div className="grid grid-cols-3 gap-2">
      {(
        [
          [Zap, 'Reset my password'],
          [BookOpen, 'How do I mark attendance?'],
          [Bell, 'Change my notifications'],
        ] as const
      ).map(([Icon, t]) => (
        <div key={t} className="rounded-xl border border-[#DCE7EE] bg-white p-3">
          <Icon className="w-4 h-4 text-[#1E98B3]" />
          <div className="mt-1.5 font-bold leading-tight">{t}</div>
        </div>
      ))}
    </div>
    <Win title="Quick support" right="Answered in under a minute">
      <div className="space-y-2">
        <div className="ml-auto max-w-[75%] rounded-xl rounded-tr-sm bg-[#EAF4F7] px-3 py-2 text-[10.5px]">I forgot my password.</div>
        <div className="max-w-[80%] rounded-xl rounded-tl-sm bg-[#0D274D] px-3 py-2 text-[10.5px] text-white">
          A reset link has been sent to your school email. It works for 15 minutes.
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#2F8A5B]">
          <Check className="w-3 h-3" /> Solved — no ticket needed
        </div>
      </div>
    </Win>
  </div>
);

const OfficeScreen = () => (
  <div className="grid grid-cols-[1fr_190px] gap-3">
    <TicketList
      title="School office · requests"
      rows={[
        ['#O-88', 'Bonafide certificate for passport', 'School office', 'In progress'],
        ['#O-86', 'Change of address', 'School office', 'Open'],
        ['#O-83', 'Fee receipt copy', 'Accounts', 'Resolved'],
      ]}
    />
    <Win title="Desks">
      {(
        [
          [Building, 'School office', 2],
          [Briefcase, 'Accounts', 1],
          [GraduationCap, 'Exam cell', 0],
          [Users, 'HR', 0],
        ] as const
      ).map(([Icon, d, n]) => (
        <div key={d} className="flex items-center gap-2 py-1.5">
          <Icon className="w-3.5 h-3.5 text-[#1E98B3]" />
          <span className="flex-1 font-semibold">{d}</span>
          <span className={`text-[10px] font-bold ${n ? 'text-[#C98A1E]' : 'text-[#2F8A5B]'}`}>{n ? `${n} open` : 'Clear'}</span>
        </div>
      ))}
    </Win>
  </div>
);

/* ---------- screens: Laya AI Assistant ---------- */

const LayaChat: React.FC<{ msgs: [('user' | 'laya'), React.ReactNode][]; chips?: string[] }> = ({ msgs, chips }) => (
  <Win title="Laya · AI assistant for teachers & students" right="Online">
    <div className="space-y-2">
      {msgs.map(([from, text], i) =>
        from === 'user' ? (
          <div key={i} className="ml-auto max-w-[78%] rounded-xl rounded-br-sm bg-[#EAF4F7] px-3 py-2 text-[11px]">
            {text}
          </div>
        ) : (
          <div key={i} className="flex items-end gap-2">
            <LayaBot className="w-7 h-7 shrink-0" />
            <div className="max-w-[78%] rounded-xl rounded-bl-sm bg-[#0D274D] px-3 py-2 text-[11px] leading-[1.5] text-white">{text}</div>
          </div>
        ),
      )}
    </div>
    {chips && (
      <div className="mt-3 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <span key={c} className="rounded-full border border-[#8AC9D6] bg-[#F5FBFD] px-2.5 py-0.5 text-[10px] font-semibold text-[#1E98B3]">
            {c}
          </span>
        ))}
      </div>
    )}
    <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#DCE7EE] px-2.5 py-1.5 text-[10.5px] text-[#8A97A6]">
      Try asking Laya… <Send className="ml-auto w-3.5 h-3.5 text-[#1E98B3]" />
    </div>
  </Win>
);

const LayaGuidesScreen = () => (
  <LayaChat
    msgs={[
      ['user', 'Where do I publish weekly TP plans?'],
      ['laya', 'Go to Curriculum Performance → TP Curriculum Mapping → New week. Pick your class and subject, add the plan and press Release — your curriculum head is notified.'],
      ['user', 'And how do I mark attendance for 7B?'],
      ['laya', 'Open Classroom Hub → Attendance → 7B.'],
    ]}
    chips={['Guides', 'Reminders', 'Raises tickets']}
  />
);

const LayaRemindersScreen = () => (
  <LayaChat
    msgs={[
      ['user', 'How do I mark attendance for 7B?'],
      ['laya', 'Open Classroom Hub → Attendance → 7B. Want me to remind you at 8:45 every day?'],
      ['user', 'Yes please. And remind me before Grade 7 CCQ.'],
      [
        'laya',
        <>
          Done. <b>Daily 8:45 — mark 7B attendance</b> and <b>Thu 8:00 — Grade 7 CCQ</b> are set.
        </>,
      ],
    ]}
  />
);

const LayaTicketScreen = () => (
  <div className="space-y-3">
    <LayaChat
      msgs={[
        ['user', 'My login isn’t syncing.'],
        ['laya', 'I’ve raised ticket #2148 with the helpdesk for you.'],
        ['user', 'Also raise an IT ticket for the smartboard.'],
        ['laya', 'Done — ticket #2151 is with the IT desk. I’ll tell you when it’s fixed.'],
      ]}
    />
  </div>
);

/* ---------- screens: Aroh AI Social ---------- */

const ArohIdeasScreen = () => (
  <Win title="Aroh AI · content ideas for June" right="Based on the school calendar">
    {(
      [
        ['Sports Day highlights', 'Photo carousel · Sat 27 June', 'Event'],
        ['Science fair winners', 'Short video · Grade 8 solar heater', 'Achievement'],
        ['Meet the new library wing', 'Reel · 2,000 new titles', 'Campus'],
        ['Monsoon reading list', 'Post · librarian’s picks', 'Learning'],
      ] as const
    ).map(([t, d, k]) => (
      <Row key={t}>
        <Lightbulb className="w-4 h-4 text-[#E0A12E]" />
        <span className="flex-1 leading-tight">
          <span className="block font-bold">{t}</span>
          <span className="block text-[10px] text-[#8A97A6]">{d}</span>
        </span>
        <Chip tone="grey">{k}</Chip>
        <span className="rounded-full bg-[#1E98B3] px-2.5 py-[2px] text-[10px] font-bold text-white">Draft it</span>
      </Row>
    ))}
  </Win>
);

const ArohDraftScreen = () => (
  <div className="grid grid-cols-[1fr_180px] gap-3">
    <Win title="Draft · Science fair winners" right={<Chip tone="teal">Drafted</Chip>}>
      <div className="rounded-lg bg-[#E4F2F6] h-[110px] relative overflow-hidden">
        <svg viewBox="0 0 280 110" className="w-full h-full" preserveAspectRatio="none">
          <circle cx="212" cy="28" r="13" fill="#1E98B3" />
          <polygon points="0,110 95,38 185,110" fill="#B6DCE5" />
          <polygon points="105,110 198,48 280,110" fill="#97CEDC" />
        </svg>
        <Image className="absolute left-2 top-2 w-4 h-4 text-[#1E6FC0]" />
      </div>
      <p className="mt-2 text-[10.5px] leading-[1.5] text-[#33475E]">
        Proud moment! ☀️ Our Grade 8 team built a working solar water heater and won the district science fair. Congratulations, young
        innovators! #ElevateLearning #ScienceFair
      </p>
    </Win>
    <Win title="Voice check">
      {['On-brand tone', 'No student surnames', 'Hashtags added'].map((c) => (
        <div key={c} className="flex items-center gap-1.5 py-1 font-semibold">
          <Check className="w-3.5 h-3.5 text-[#2F8A5B]" /> {c}
        </div>
      ))}
      <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-[#1E98B3]">
        <PenLine className="w-3 h-3" /> Edit draft
      </div>
    </Win>
  </div>
);

const ArohScheduleScreen = () => (
  <Win title="Scheduled posts" right="Instagram · Facebook · LinkedIn">
    <div className="grid grid-cols-5 gap-1.5">
      {(
        [
          ['Mon', null],
          ['Tue', 'Monsoon reading list'],
          ['Wed', null],
          ['Thu', 'New library wing'],
          ['Fri', 'Science fair winners'],
        ] as const
      ).map(([d, p]) => (
        <div key={d} className={`h-[120px] rounded-lg border p-2 flex flex-col ${p ? 'border-[#1E98B3] bg-[#E8F6FA]' : 'border-[#E3ECF2] bg-[#FAFCFD]'}`}>
          <span className="text-[10px] font-bold text-[#1E98B3]">{d}</span>
          {p && (
            <>
              <span className="mt-1 text-[10.5px] font-semibold leading-[1.3]">{p}</span>
              <span className="mt-auto inline-flex items-center gap-1 text-[9.5px] font-bold text-[#0D274D]">
                <CalendarClock className="w-3 h-3" /> 10:00
              </span>
            </>
          )}
        </div>
      ))}
    </div>
    <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#F4FAFC] px-3 py-2 text-[10.5px] font-semibold">
      <Check className="w-3.5 h-3.5 text-[#2F8A5B]" /> Scheduled · Fri 10:00 — Science fair winners
    </div>
  </Win>
);

/* ---------- Parent Connect overview: the school reaching a parent's phone ---------- */

const PC_STEP = 0.2;
const PC_EASE = [0.22, 1, 0.36, 1] as const;
const PcFlash: React.FC<{ i: number; children: React.ReactNode; className?: string }> = ({ i, children, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, x: -70, filter: 'blur(6px)' }}
    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
    transition={{ delay: 0.15 + i * PC_STEP, duration: 0.5, ease: PC_EASE }}
  >
    {children}
  </motion.div>
);
const pcZoom = (delay: number) => ({
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: [0.6, 1.06, 1] },
  transition: { delay, duration: 0.45, ease: 'easeOut' as const, opacity: { delay, duration: 0.2 } },
});
const pcDrop = (delay: number) => ({
  initial: { opacity: 0, y: -18, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay, duration: 0.4, ease: PC_EASE },
});

const PC_CRUX: [React.ElementType, string, string][] = [
  [Megaphone, 'Every message, one channel.', 'Announcements and newsletters, straight to the parent’s phone.'],
  [ClipboardSignature, 'Signed in a tap.', 'Consent forms and meeting slots, no paper slips.'],
  [Phone, 'Every call on record.', 'School call logs, so nothing said gets lost.'],
];

const PC_NOTES: { icon: React.ElementType; kind: string; text: string; time: string; sign?: boolean }[] = [
  { icon: Megaphone, kind: 'Announcement', text: 'School closed Friday, Diwali break', time: '9:02' },
  { icon: Newspaper, kind: 'Newsletter', text: 'October newsletter is here', time: '9:15' },
  { icon: ClipboardSignature, kind: 'Consent form', text: 'Science trip · 14 Nov', time: '10:40', sign: true },
  { icon: Users, kind: 'Parent meeting', text: 'PTM slot booked · Sat 10:30', time: '11:05' },
  { icon: Phone, kind: 'Call log', text: 'Call from class teacher · logged', time: '12:20' },
];

const PC_RIGHT_AT = 0.15 + 5 * PC_STEP;
const PC_NOTE_AT = PC_RIGHT_AT + 0.75;
const PC_NOTE_STEP = 0.3;
const pcNoteAt = (k: number) => PC_NOTE_AT + k * PC_NOTE_STEP;
const PC_STRIP_AT = pcNoteAt(PC_NOTES.length) + 0.35;

const ParentConnectSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col lg:flex-row items-center gap-8 px-10">
      {/* left: the pitch */}
      <div className="w-full lg:w-[420px] shrink-0">
        <div className="flex items-center gap-3">
          <GroupTag g={mod.group} />
          <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
            Module {m + 1} of {tour.modules.length}
          </span>
        </div>
        <PcFlash i={0}>
          <h2 className="mt-2 font-display text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2>
        </PcFlash>
        <PcFlash i={1} className="mt-2 font-display text-[21px] font-bold leading-[1.25] text-[#33475E]">
          School to home. <span className="text-[#1E98B3]">Everyone in the loop.</span>
        </PcFlash>
        <div className="mt-6 space-y-2">
          {PC_CRUX.map(([Icon, hook, text], ci) => (
            <PcFlash key={hook} i={2 + ci}>
              <div className="group flex items-start gap-3 rounded-2xl border border-transparent px-2.5 py-2 -mx-2.5 transition-all duration-300 hover:scale-[1.04] hover:bg-white hover:border-[#BFE3EC] hover:shadow-[0_0_0_4px_rgba(30,152,179,0.12),0_16px_34px_rgba(13,39,77,0.14)]">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_8px_18px_rgba(13,39,77,0.18)] transition-colors group-hover:bg-[#1E98B3] group-hover:text-white">
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span>
                  <span className="block font-display text-[16px] font-extrabold leading-tight text-[#0D274D]">{hook}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-[#5C6F84]">{text}</span>
                </span>
              </div>
            </PcFlash>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ delay: PC_STRIP_AT, duration: 0.45, ease: PC_EASE }}
          className="mt-6 rounded-xl bg-[#0D274D] px-5 py-2.5 text-center text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#5FE0F5]"
        >
          School to home. Every word on record.
        </motion.div>
      </div>

      {/* right: the school sends, the parent's phone receives */}
      <div className="w-full flex-1 min-w-0 flex flex-col items-center">
        <div className="flex items-center">
          {/* the school */}
          <motion.div {...pcZoom(PC_RIGHT_AT)} className="flex flex-col items-center">
            <span className="w-[72px] h-[72px] rounded-2xl bg-[#0D274D] text-[#5FE0F5] flex items-center justify-center shadow-[0_16px_34px_rgba(13,39,77,0.25)]">
              <Building className="w-8 h-8" />
            </span>
            <span className="mt-2 text-[13px] font-extrabold text-[#0D274D]">Your school</span>
            <span className="text-[11px] font-semibold text-[#5C6F84]">App · SMS · Email</span>
          </motion.div>

          {/* the line from school to home */}
          <div className="relative w-[120px] h-6 mx-3">
            <motion.div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-0 border-t-[2.5px] border-dashed border-[#9FD3E0]"
              initial={{ width: 0 }}
              animate={{ width: 112 }}
              transition={{ delay: PC_RIGHT_AT + 0.3, duration: 0.35, ease: 'easeOut' }}
            />
            <motion.svg
              className="absolute right-0 top-1/2 -translate-y-1/2"
              width="12"
              height="14"
              viewBox="0 0 12 14"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: PC_RIGHT_AT + 0.62, duration: 0.1 }}
            >
              <path d="M0 0 L12 7 L0 14 Z" fill="#1E98B3" />
            </motion.svg>
          </div>

          {/* the parent's phone */}
          <motion.div
            {...pcZoom(PC_RIGHT_AT + 0.15)}
            className="w-[390px] rounded-[46px] bg-[#0D274D] p-3 shadow-[0_30px_60px_rgba(13,39,77,0.28)]"
          >
            <div className="rounded-[36px] bg-[#F4F8FB] px-4 pt-3 pb-4 h-[506px]">
              <div className="mx-auto w-20 h-[5px] rounded-full bg-[#D5DEE6]" />
              <div className="mt-3 flex items-center gap-2 px-1">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1E98B3] to-[#0D274D] text-white text-[13px] font-extrabold flex items-center justify-center">
                  AS
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-extrabold leading-tight text-[#0D274D]">Aarav’s parent</span>
                  <span className="block text-[11.5px] font-semibold text-[#5C6F84]">Grade 7 · B · Today</span>
                </span>
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#E4F4F8] px-2.5 py-1 text-[11px] font-bold text-[#17839B]">
                  <Bell className="w-3.5 h-3.5" /> {PC_NOTES.length} new
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {PC_NOTES.map((n, k) => {
                  const Icon = n.icon;
                  return (
                    <motion.div
                      key={n.kind}
                      {...pcDrop(pcNoteAt(k))}
                      className="flex items-center gap-3 rounded-2xl bg-white border border-[#E3ECF2] px-3 py-3 shadow-[0_8px_18px_rgba(13,39,77,0.07)]"
                    >
                      <span
                        className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-white ${k % 2 ? 'bg-[#1E98B3]' : 'bg-[#0D274D]'}`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between">
                          <span className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#1E98B3]">{n.kind}</span>
                          <span className="text-[10.5px] font-semibold text-[#8A97A6]">{n.time}</span>
                        </span>
                        <span className="block whitespace-nowrap text-[14px] font-bold leading-snug text-[#0D274D]">{n.text}</span>
                        {n.sign && (
                          <span className="relative mt-1 block h-[20px]">
                            <motion.span
                              className="absolute left-0 top-0 inline-flex items-center gap-1 rounded-full bg-[#0D274D] px-2.5 py-[3px] text-[10px] font-bold text-white"
                              initial={{ opacity: 1 }}
                              animate={{ opacity: 0, scale: 0.8 }}
                              transition={{ delay: pcNoteAt(k) + 0.55, duration: 0.2 }}
                            >
                              <PenLine className="w-3 h-3" /> Sign
                            </motion.span>
                            <motion.span
                              className="absolute left-0 top-0 inline-flex items-center gap-1 rounded-full bg-[#E1F5EC] px-2.5 py-[3px] text-[10px] font-bold text-[#1F7A55]"
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: [0.6, 1.12, 1] }}
                              transition={{ delay: pcNoteAt(k) + 0.7, duration: 0.35, opacity: { delay: pcNoteAt(k) + 0.7, duration: 0.15 } }}
                            >
                              <Check className="w-3 h-3" /> Signed
                            </motion.span>
                          </span>
                        )}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

/* ---------- Helpdesk & AI overview: three helpers on one screen ---------- */

const SUP_HD_TRACK: [string, string][] = [
  ['Raised', '9:10 · by Ms. Rao'],
  ['Assigned', 'IT desk · auto-routed'],
  ['Resolved', '11:05 · under 2 hrs'],
];
const SUP_DESKS: [React.ElementType, string][] = [
  [Monitor, 'IT'],
  [Users, 'HR'],
  [Wallet, 'Accounts'],
  [Building, 'Office'],
];
const SUP_CHAT: ['me' | 'laya', string][] = [
  ['me', 'How do I mark attendance for 7B?'],
  ['laya', 'Classroom Hub → Attendance → 7B. Remind you daily at 8:45?'],
  ['me', 'Yes. Also, my login isn’t syncing.'],
  ['laya', 'Done. Ticket #2148 raised with the helpdesk.'],
];
const SUP_AROH: [React.ElementType, string, string][] = [
  [Lightbulb, 'Ideas', 'Sports Day'],
  [PenLine, 'Drafting', 'School’s voice'],
  [CalendarClock, 'Scheduled', 'Fri 10:00'],
];

/* build order: heading, the three cards, then each card's own story in turn */
const SUP_CARD_AT = 0.5;
const supCardAt = (c: number) => SUP_CARD_AT + c * 0.15;
const SUP_HD_AT = SUP_CARD_AT + 0.6;
const supHdAt = (k: number) => SUP_HD_AT + k * 0.25;
const SUP_DESK_AT = supHdAt(SUP_HD_TRACK.length);
const SUP_CHAT_AT = SUP_DESK_AT + 0.55;
const supChatAt = (k: number) => SUP_CHAT_AT + k * 0.28;
const SUP_POST_AT = supChatAt(SUP_CHAT.length) + 0.1;
const supArohAt = (k: number) => SUP_POST_AT + 0.35 + k * 0.22;
const SUP_PILL_AT = supArohAt(SUP_AROH.length) + 0.1;
const SUP_STRIP_AT = SUP_PILL_AT + 0.5;
const supRise = (delay: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.28, ease: PC_EASE },
});

const SupCard: React.FC<{ at: number; icon: React.ElementType; iconClass: string; title: string; sub: string; pills: [React.ElementType, string][]; children: React.ReactNode }> = ({
  at,
  icon: Icon,
  iconClass,
  title,
  sub,
  pills,
  children,
}) => (
  <motion.div
    {...pcZoom(at)}
    className="rounded-[22px] bg-white border border-[#DCE8F0] p-4 shadow-[0_22px_48px_rgba(13,39,77,0.12)] flex flex-col"
  >
    <div className="flex items-center gap-3">
      <span className={`w-10 h-10 shrink-0 rounded-full text-white flex items-center justify-center ${iconClass}`}>
        <Icon className="w-5 h-5" />
      </span>
      <span>
        <span className="block font-display text-[18px] font-extrabold leading-tight text-[#0D274D]">{title}</span>
        <span className="block text-[11.5px] font-semibold text-[#5C6F84]">{sub}</span>
      </span>
    </div>
    <div className="mt-3 flex-1">{children}</div>
    <div className="mt-3 flex gap-1.5">
      {pills.map(([PIcon, label], k) => (
        <motion.span
          key={label}
          {...pcZoom(SUP_PILL_AT + k * 0.1)}
          className="flex-1 inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[#F1F7FA] border border-[#DCE8F0] px-1.5 py-1.5 text-[11.5px] font-bold text-[#0D274D]"
        >
          <PIcon className="w-3.5 h-3.5 text-[#1E98B3]" /> {label}
        </motion.span>
      ))}
    </div>
  </motion.div>
);

const SupportSlide: React.FC<{ m: number; tour: TourConfig }> = ({ m, tour }) => {
  const mod = tour.modules[m];
  return (
    <div className="h-full flex flex-col justify-center px-10">
      {/* heading */}
      <div className="flex items-center gap-3">
        <GroupTag g={mod.group} />
        <span className="whitespace-nowrap text-[11.5px] font-bold text-[#8A97A6]">
          Module {m + 1} of {tour.modules.length}
        </span>
      </div>
      <div className="mt-1 flex items-end gap-6">
        <PcFlash i={0}>
          <h2 className="font-display text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0D274D]">{mod.title}</h2>
        </PcFlash>
        <PcFlash i={1} className="pb-1.5 font-display text-[19px] font-bold leading-[1.25] text-[#33475E]">
          Help on hand. <span className="text-[#1E98B3]">The routine, taken care of.</span>
        </PcFlash>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {/* Helpdesk */}
        <SupCard
          at={supCardAt(0)}
          icon={LifeBuoy}
          iconClass="bg-[#0D274D]"
          title="Helpdesk"
          sub="Raised, routed, resolved"
          pills={[
            [Briefcase, 'Staff'],
            [GraduationCap, 'Students'],
            [Zap, 'Quick support'],
          ]}
        >
          <motion.div {...supRise(SUP_HD_AT - 0.2)} className="rounded-2xl bg-[#F4F8FB] border border-[#E3ECF2] px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F4F8] px-2 py-0.5 text-[10px] font-bold text-[#17839B]">
                <Ticket className="w-3 h-3" /> #2148
              </span>
              <span className="text-[10px] font-semibold text-[#8A97A6]">Today</span>
            </div>
            <div className="mt-1 text-[14px] font-extrabold leading-tight text-[#0D274D]">Login not syncing</div>
            <div className="mt-2">
              {SUP_HD_TRACK.map(([step, note], k) => {
                const last = k === SUP_HD_TRACK.length - 1;
                return (
                  <div key={step} className="flex gap-2">
                    <div className="flex flex-col items-center">
                      <motion.span
                        initial={{ scale: 0.4, backgroundColor: '#D5DEE6' }}
                        animate={{ scale: [0.4, 1.2, 1], backgroundColor: last ? '#1F9D6B' : '#1E98B3' }}
                        transition={{ delay: supHdAt(k), duration: 0.32 }}
                        className="w-5 h-5 rounded-full flex items-center justify-center text-white"
                      >
                        <Check className="w-3 h-3" />
                      </motion.span>
                      {!last && (
                        <motion.span
                          className="w-[2px] bg-[#BFE3EC]"
                          initial={{ height: 0 }}
                          animate={{ height: 14 }}
                          transition={{ delay: supHdAt(k) + 0.18, duration: 0.12 }}
                        />
                      )}
                    </div>
                    <motion.div {...supRise(supHdAt(k))} className="pb-1 leading-tight">
                      <span className={`text-[12px] font-extrabold ${last ? 'text-[#1F7A55]' : 'text-[#0D274D]'}`}>{step}</span>
                      <span className="ml-1.5 text-[10.5px] font-semibold text-[#5C6F84]">{note}</span>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </motion.div>
          <div className="mt-2.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[#8A97A6]">Routed to</div>
          <div className="mt-1 grid grid-cols-4 gap-1.5">
            {SUP_DESKS.map(([Icon, label], k) => (
              <motion.span
                key={label}
                {...pcZoom(SUP_DESK_AT + k * 0.08)}
                className={`flex flex-col items-center gap-0.5 rounded-xl border py-1.5 text-[10.5px] font-bold ${
                  k === 0 ? 'bg-[#E4F4F8] border-[#1E98B3] text-[#0D274D]' : 'bg-white border-[#E3ECF2] text-[#33475E]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#1E98B3]" />
                {label}
              </motion.span>
            ))}
          </div>
        </SupCard>

        {/* Laya */}
        <SupCard
          at={supCardAt(1)}
          icon={LayaBot}
          iconClass="bg-[#0D274D]"
          title="Laya AI"
          sub="For teachers & students"
          pills={[
            [BookOpen, 'Guides'],
            [Bell, 'Reminders'],
            [Ticket, 'Tickets'],
          ]}
        >
          <div className="space-y-2.5">
            {SUP_CHAT.map(([who, text], k) => (
              <motion.div key={k} {...supRise(supChatAt(k))} className={`flex ${who === 'me' ? 'justify-end' : 'justify-start'}`}>
                <span
                  className={`max-w-[88%] px-3.5 py-2 text-[12.5px] leading-snug ${
                    who === 'me'
                      ? 'rounded-2xl rounded-br-md bg-[#E8F2F6] text-[#0D274D]'
                      : 'rounded-2xl rounded-bl-md bg-[#0D274D] text-white'
                  }`}
                >
                  {text}
                </span>
              </motion.div>
            ))}
          </div>
        </SupCard>

        {/* Aroh */}
        <SupCard
          at={supCardAt(2)}
          icon={Share2}
          iconClass="bg-[#1E98B3]"
          title="Aroh AI"
          sub="For the school’s social media"
          pills={[
            [Lightbulb, 'Ideas'],
            [PenLine, 'Drafts'],
            [CalendarClock, 'Schedule'],
          ]}
        >
          <motion.div {...supRise(SUP_POST_AT)} className="flex gap-2.5 rounded-2xl bg-[#F4F8FB] border border-[#E3ECF2] p-2.5">
            <div className="relative w-[110px] h-[104px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#1E98B3] to-[#0D274D]">
              <svg viewBox="0 0 92 84" className="absolute inset-0 w-full h-full" aria-hidden>
                <circle cx="74" cy="18" r="8" fill="#5FE0F5" opacity="0.7" />
                <path d="M0 84 L30 46 L52 68 L68 54 L92 84 Z" fill="#FFFFFF" opacity="0.16" />
                <path d="M36 22 h20 v8 a10 10 0 0 1 -20 0 z" fill="#FFD43B" />
                <rect x="43" y="40" width="6" height="7" fill="#FFD43B" />
                <rect x="38" y="47" width="16" height="4" rx="1.5" fill="#FFD43B" />
              </svg>
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="text-[9.5px] font-bold tracking-[0.1em] uppercase text-[#1E98B3]">Post preview</span>
              <span className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[#0D274D]">Our young champions gave it everything today! 🏅</span>
              <span className="mt-auto text-[10px] font-semibold text-[#5C6F84]">#SportsDay</span>
            </div>
          </motion.div>
          <div className="mt-2.5 flex items-stretch gap-1">
            {SUP_AROH.map(([Icon, label, sub], k) => (
              <React.Fragment key={label}>
                <motion.span
                  {...pcZoom(supArohAt(k))}
                  className={`flex-1 flex flex-col items-center rounded-xl border px-1 py-2.5 text-center ${
                    k === SUP_AROH.length - 1 ? 'bg-[#E4F4F8] border-[#9FD3E0]' : 'bg-white border-[#E3ECF2]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#1E98B3]" />
                  <span className="text-[11px] font-bold text-[#0D274D]">{label}</span>
                  <span className="text-[9.5px] font-semibold text-[#5C6F84]">{sub}</span>
                </motion.span>
                {k < SUP_AROH.length - 1 && (
                  <motion.span {...supRise(supArohAt(k) + 0.12)} className="self-center text-[12px] font-bold text-[#1E98B3]">
                    →
                  </motion.span>
                )}
              </React.Fragment>
            ))}
          </div>
        </SupCard>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -60, filter: 'blur(6px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ delay: SUP_STRIP_AT, duration: 0.45, ease: PC_EASE }}
        className="mt-4 rounded-xl bg-[#0D274D] px-6 py-2.5 text-center text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#5FE0F5]"
      >
        Every request tracked. Every routine handled. Nothing falls through.
      </motion.div>
    </div>
  );
};
/* =====================================================================
   CONTENT
===================================================================== */

const MODULES: Mod[] = [
  {
    key: 'parent-connect',
    group: COMMUNITY,
    icon: Radio,
    title: 'Parent Connect',
    headline: 'Everyone in the loop.',
    lead: 'A dedicated channel between school and home, with every communication on record.',
    render: ParentConnectSlide,
    feats: [
      { icon: Megaphone, title: 'Announcements', desc: 'School news sent to the right families by app, SMS or email — with read receipts.', url: 'parent-connect/announcements', screen: AnnouncementScreen },
      { icon: Newspaper, title: 'Newsletters', desc: 'A school newsletter every family actually sees.', url: 'parent-connect/newsletters', screen: NewsletterScreen },
      { icon: ClipboardSignature, title: 'Consent forms', desc: 'Consent collected online, with reminders for anyone who hasn’t signed.', url: 'parent-connect/consent', screen: ConsentScreen },
      { icon: Users, title: 'Parent meetings', desc: 'Meeting slots booked by parents, with notes saved to the child’s record.', url: 'parent-connect/meetings', screen: MeetingsScreen },
      { icon: Phone, title: 'School call logs', desc: 'Every call between school and home kept on record.', url: 'parent-connect/call-logs', screen: CallLogScreen },
    ],
  },
  {
    key: 'support',
    group: COMMUNITY,
    icon: LifeBuoy,
    title: 'Helpdesk & AI',
    headline: 'Help on hand. The routine, taken care of.',
    lead: 'A helpdesk that routes every request, plus two AI assistants: Laya for teachers & students, Aroh for social media.',
    render: SupportSlide,
    buildS: SUP_STRIP_AT + 1,
    feats: [
      { icon: Briefcase, title: 'Staff helpdesk', desc: 'Staff requests routed to IT, HR or accounts and tracked to resolution.', url: 'helpdesk/staff', screen: StaffDeskScreen },
      { icon: GraduationCap, title: 'Student helpdesk', desc: 'Students raise requests and see exactly where they stand.', url: 'helpdesk/students', screen: StudentDeskScreen },
      { icon: Zap, title: 'Quick support', desc: 'Common questions answered instantly — no ticket needed.', url: 'helpdesk/quick', screen: QuickSupportScreen },
      { icon: Building, title: 'School office', desc: 'Certificates, records and office requests handled through one desk.', url: 'helpdesk/office', screen: OfficeScreen },
      { icon: BookOpen, title: 'Guides', desc: 'Ask how to do anything in Elevate and Laya walks you through it.', url: 'laya/guides', screen: LayaGuidesScreen },
      { icon: Bell, title: 'Reminders', desc: 'Laya sets reminders for the things you do every day.', url: 'laya/reminders', screen: LayaRemindersScreen },
      { icon: Ticket, title: 'Raises tickets', desc: 'Something not working? Laya raises the helpdesk ticket for you.', url: 'laya/tickets', screen: LayaTicketScreen },
      { icon: Lightbulb, title: 'Content ideas', desc: 'Story ideas drawn from what is happening at school this month.', url: 'aroh/ideas', screen: ArohIdeasScreen },
      { icon: PenLine, title: 'Drafting', desc: 'Posts drafted in the school’s own voice, ready for review.', url: 'aroh/drafts', screen: ArohDraftScreen },
      { icon: CalendarClock, title: 'Scheduling', desc: 'Approved posts scheduled across channels.', url: 'aroh/schedule', screen: ArohScheduleScreen },
    ],
  },
];

export const COMMUNITY_TOUR: TourConfig = {
  title: 'Community & Intelligence',
  tagline: 'The connected layer',
  icon: Users,
  groups: [COMMUNITY],
  modules: MODULES,
  welcomeSub: 'Families stay close to learning, issues are resolved quickly, and two specialised AI assistants take care of the routine.',
  endLine: 'Everyone connected. Nothing missed.',
};
