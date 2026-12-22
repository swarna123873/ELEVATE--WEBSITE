import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  X,
  ArrowUp,
  ChevronDown,
  Menu,
  LayoutGrid,
  GraduationCap,
  ChartLine,
  ClipboardCheck,
  Sparkles,
  Rocket,
  School,
  Bus,
  MessagesSquare,
  UserCog,
  Users,
  HeartHandshake,
  type LucideIcon,
} from 'lucide-react';
import { ElevateLogo } from './ElevateBrand';
import { PILLAR_PAGE_META } from '../pages/PillarPages';

export interface BrochurePageMeta {
  id: string;
  num: string;
  title: string;
  section: string;
}

export const BROCHURE_PAGES: BrochurePageMeta[] = [
  { id: 'page-01', num: '01', title: 'Where every classroom rises', section: 'Cover' },
  { id: 'page-02', num: '02', title: 'One unified platform', section: 'About' },
  { id: 'page-03', num: '03', title: 'The platform at a glance', section: 'Platform' },
  { id: 'page-03-pillars', num: '03', title: 'Pillars & building blocks', section: 'Platform' },
  ...PILLAR_PAGE_META,
  { id: 'page-15', num: String(4 + PILLAR_PAGE_META.length).padStart(2, '0'), title: 'Ready to elevate your school?', section: 'Book Demo' },
];

interface NavMenuItem {
  label: string;
  desc: string;
  target: string;
  icon: LucideIcon;
}

interface NavMenuGroup {
  heading: string;
  items: NavMenuItem[];
}

const PLATFORM_MENU: NavMenuGroup[] = [
  {
    heading: 'Teaching & Learning',
    items: [
      { label: 'Classroom Hub', desc: 'Lesson plans, timetables & daily teaching', target: 'page-hub', icon: GraduationCap },
      { label: 'Curriculum Performance', desc: 'Track syllabus coverage by subject', target: 'page-curriculum', icon: ChartLine },
      { label: 'Teacher Resources', desc: 'Shared knowledge hub for staff', target: 'page-hub', icon: BookOpen },
    ],
  },
  {
    heading: 'Assessment & Quality',
    items: [
      { label: 'Concept Clarity Checks', desc: 'Weekly CCQ to catch learning gaps', target: 'page-ccq', icon: ClipboardCheck },
      { label: 'AI Question Bank & Exams', desc: 'Generate papers and run exams', target: 'page-qb', icon: Sparkles },
      { label: 'Remedial Workflow', desc: 'Re-teach, retest and close gaps', target: 'page-remedial', icon: Rocket },
    ],
  },
  {
    heading: 'Administration',
    items: [
      { label: 'Admissions, Students & HR', desc: 'Enquiry to enrolment, staff records', target: 'page-admissions', icon: School },
      { label: 'Campus Operations', desc: 'Transport, settings & facilities', target: 'page-operations', icon: Bus },
    ],
  },
  {
    heading: 'Community & AI',
    items: [
      { label: 'Parent Connect & AI', desc: 'Helpdesk, Laya & Aroh AI assistants', target: 'page-parent-connect', icon: MessagesSquare },
    ],
  },
];

const SOLUTIONS_MENU: NavMenuItem[] = [
  { label: 'Principals & Management', desc: 'School-wide reports and quality at a glance', target: 'page-curriculum', icon: UserCog },
  { label: 'Teachers', desc: 'Plan, teach and check in one place', target: 'page-hub', icon: GraduationCap },
  { label: 'Admin Staff', desc: 'Admissions, records, HR and operations', target: 'page-admissions', icon: Users },
  { label: 'Parents', desc: 'Progress updates and a direct line to school', target: 'page-parent-connect', icon: HeartHandshake },
];

const PLATFORM_PAGES = PLATFORM_MENU.flatMap((g) => g.items.map((i) => i.target));

type MenuKey = 'platform' | 'solutions';

const SIMPLE_LINKS: { label: string; target: string; match: string[] }[] = [
  { label: 'Why Elevate', target: 'page-03', match: ['page-03', 'page-03-pillars'] },
  { label: 'About', target: 'page-02', match: ['page-02'] },
  { label: 'Contact', target: 'page-15', match: ['page-15'] },
];

const MenuItemButton: React.FC<{ item: NavMenuItem; onSelect: (id: string) => void }> = ({
  item,
  onSelect,
}) => {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(item.target)}
      className="group w-full text-left flex items-start gap-3 rounded-xl px-2.5 py-2 hover:bg-[#F1F8FA] transition-colors cursor-pointer"
    >
      <span className="mt-0.5 shrink-0 w-8 h-8 rounded-lg bg-[#E7F4F7] text-[#17829A] flex items-center justify-center group-hover:bg-[#1E98B3] group-hover:text-white transition-colors">
        <Icon className="w-4 h-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold text-[#0D274D]">{item.label}</span>
        <span className="block text-[11.5px] leading-snug text-[#64748B]">{item.desc}</span>
      </span>
    </button>
  );
};

export const StickyTopNav: React.FC<{
  visible: boolean;
  activePageId: string;
  onNavigatePage: (id: string) => void;
  onOpenIndex: () => void;
  onBookDemo: () => void;
}> = ({ visible, activePageId, onNavigatePage, onOpenIndex, onBookDemo }) => {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // Close menus on outside click / Escape, and when the bar hides.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      setOpenMenu(null);
      setMobileOpen(false);
    }
  }, [visible]);

  const go = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigatePage(id);
  };

  const hoverOpen = (key: MenuKey) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const linkClass = (active: boolean) =>
    `inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
      active
        ? 'bg-[#E7F4F7] text-[#17829A]'
        : 'text-[#4A5C70] hover:text-[#0D274D] hover:bg-[#F3F8FA]'
    }`;

  const dropdownTrigger = (key: MenuKey, label: string, active: boolean) => (
    <button
      type="button"
      aria-haspopup="true"
      aria-expanded={openMenu === key}
      onClick={() => setOpenMenu(openMenu === key ? null : key)}
      className={linkClass(active || openMenu === key)}
    >
      {label}
      <ChevronDown
        className={`w-3.5 h-3.5 transition-transform ${openMenu === key ? 'rotate-180' : ''}`}
      />
    </button>
  );

  return (
    <header
      ref={navRef}
      className={`fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[1100px] transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="relative rounded-2xl bg-white/95 backdrop-blur-md border border-[#DCE6EE] shadow-[0_10px_30px_rgba(11,37,69,0.1)] px-4 py-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go('page-01')}
          className="flex items-center shrink-0 cursor-pointer"
          aria-label="Elevate 360 — back to top"
        >
          <ElevateLogo className="h-10" />
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
          <div onMouseEnter={() => hoverOpen('platform')} onMouseLeave={hoverClose}>
            {dropdownTrigger('platform', 'Platform', PLATFORM_PAGES.includes(activePageId))}
          </div>
          <div onMouseEnter={() => hoverOpen('solutions')} onMouseLeave={hoverClose}>
            {dropdownTrigger('solutions', 'Solutions', false)}
          </div>
          {SIMPLE_LINKS.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => go(l.target)}
              className={linkClass(l.match.includes(activePageId))}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenIndex}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4A5C70] hover:text-[#17829A] hover:bg-[#F3F8FA] transition-colors cursor-pointer"
            title="All sections"
            aria-label="All sections"
          >
            <LayoutGrid className="w-[18px] h-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen(false);
              onBookDemo();
            }}
            className="rounded-lg bg-[#0D274D] hover:bg-[#1E98B3] text-white px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer"
          >
            Book Demo
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#0D274D] hover:bg-[#F3F8FA] cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop dropdown panels */}
        {openMenu === 'platform' && (
          <div
            onMouseEnter={() => hoverOpen('platform')}
            onMouseLeave={hoverClose}
            className="hidden lg:block absolute inset-x-0 mx-auto top-full mt-2 w-[min(880px,calc(100vw-48px))] rounded-2xl bg-white border border-[#DCE6EE] shadow-[0_20px_50px_rgba(11,37,69,0.18)] p-4 animate-fade-in"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {PLATFORM_MENU.map((group) => (
                <div key={group.heading}>
                  <div className="px-2.5 pb-1 text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#1E98B3]">
                    {group.heading}
                  </div>
                  {group.items.map((item) => (
                    <MenuItemButton key={item.target} item={item} onSelect={go} />
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-[#E8EFF4] flex items-center justify-between px-2.5">
              <span className="text-[12px] text-[#64748B]">16 modules · 5 stakeholders · one platform</span>
              <button
                type="button"
                onClick={() => go('page-03')}
                className="text-[12.5px] font-semibold text-[#17829A] hover:text-[#0D274D] cursor-pointer"
              >
                Platform overview →
              </button>
            </div>
          </div>
        )}

        {openMenu === 'solutions' && (
          <div
            onMouseEnter={() => hoverOpen('solutions')}
            onMouseLeave={hoverClose}
            className="hidden lg:block absolute inset-x-0 mx-auto top-full mt-2 w-[440px] rounded-2xl bg-white border border-[#DCE6EE] shadow-[0_20px_50px_rgba(11,37,69,0.18)] p-3 animate-fade-in"
          >
            <div className="px-2.5 pb-1 text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#1E98B3]">
              Built for everyone in your school
            </div>
            {SOLUTIONS_MENU.map((item) => (
              <MenuItemButton key={item.label} item={item} onSelect={go} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div data-lenis-prevent className="lg:hidden mt-2 rounded-2xl bg-white border border-[#DCE6EE] shadow-[0_20px_50px_rgba(11,37,69,0.18)] p-3 max-h-[calc(100vh-110px)] overflow-y-auto animate-fade-in">
          {(
            [
              ['platform', 'Platform'],
              ['solutions', 'Solutions'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="border-b border-[#EEF3F6]">
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === key ? null : key)}
                className="w-full flex items-center justify-between px-2.5 py-3 text-[14px] font-semibold text-[#0D274D] cursor-pointer"
                aria-expanded={mobileSection === key}
              >
                {label}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileSection === key ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileSection === key && (
                <div className="pb-2">
                  {key === 'platform'
                    ? PLATFORM_MENU.map((group) => (
                        <div key={group.heading} className="mb-1">
                          <div className="px-2.5 pt-1 pb-0.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[#1E98B3]">
                            {group.heading}
                          </div>
                          {group.items.map((item) => (
                            <MenuItemButton key={item.target} item={item} onSelect={go} />
                          ))}
                        </div>
                      ))
                    : SOLUTIONS_MENU.map((item) => (
                        <MenuItemButton key={item.label} item={item} onSelect={go} />
                      ))}
                </div>
              )}
            </div>
          ))}
          {SIMPLE_LINKS.map((l) => (
            <button
              key={l.label}
              type="button"
              onClick={() => go(l.target)}
              className="w-full text-left px-2.5 py-3 border-b border-[#EEF3F6] text-[14px] font-semibold text-[#0D274D] cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenIndex();
            }}
            className="w-full flex items-center gap-2 px-2.5 py-3 border-b border-[#EEF3F6] text-[14px] font-semibold text-[#0D274D] cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4 text-[#1E98B3]" />
            All sections
          </button>
        </div>
      )}
    </header>
  );
};

export const RightPageRail: React.FC<{
  activePageId: string;
  onNavigatePage: (id: string) => void;
}> = ({ activePageId, onNavigatePage }) => (
  <aside
    aria-label="Brochure pages"
    className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5"
  >
    {BROCHURE_PAGES.map((p) => {
      const isActive = activePageId === p.id;
      return (
        <button
          key={p.id}
          type="button"
          onClick={() => onNavigatePage(p.id)}
          className="group flex items-center gap-2 py-0.5 cursor-pointer"
          title={`${p.num} · ${p.title}`}
        >
          <span
            className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-[#0D274D] text-white shadow transition-all ${
              isActive
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none'
            }`}
          >
            {p.num} · {p.section}
          </span>
          <span
            className={`rounded-full transition-all ${
              isActive
                ? 'w-2.5 h-2.5 bg-[#1E98B3] ring-4 ring-[#1E98B3]/20'
                : 'w-2 h-2 bg-[#9FB3C8]/60 group-hover:bg-[#1E98B3]'
            }`}
          />
        </button>
      );
    })}
  </aside>
);

export const BrochureIndexModal: React.FC<{
  open: boolean;
  activePageId: string;
  onClose: () => void;
  onNavigatePage: (id: string) => void;
}> = ({ open, activePageId, onClose, onNavigatePage }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/65 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#DCE6EE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#F4F9FB] border-b border-[#DCE6EE] flex items-center justify-between">
          <div>
            <div className="text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#1E98B3]">
              BROCHURE · 2027
            </div>
            <h3 className="font-display text-lg font-extrabold text-[#0D274D]">
              All Brochure Pages
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0D274D] hover:bg-[#E4F1F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div data-lenis-prevent className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[70vh] overflow-y-auto">
          {BROCHURE_PAGES.map((page) => {
            const isActive = activePageId === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => {
                  onNavigatePage(page.id);
                  onClose();
                }}
                className={`text-left rounded-xl p-3 border transition-all flex items-start gap-3 cursor-pointer ${
                  isActive
                    ? 'bg-[#E9F5F8] border-[#1E98B3]'
                    : 'bg-white border-[#E2EAF0] hover:border-[#8BC9D6] hover:bg-[#F9FCFD]'
                }`}
              >
                <span
                  className={`font-display text-sm font-extrabold px-2 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-[#1E98B3] text-white'
                      : 'bg-[#EFF6F8] text-[#0D274D]'
                  }`}
                >
                  {page.num}
                </span>
                <div className="min-w-0">
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#1E98B3]">
                    {page.section}
                  </div>
                  <div className="text-[13px] font-semibold text-[#0D274D] truncate">
                    {page.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="px-6 py-3 bg-[#F8FBFD] border-t border-[#E2EAF0] flex items-center justify-between text-xs text-[#64748B]">
          <span>Click any page to jump directly</span>
          <button
            type="button"
            onClick={() => {
              onNavigatePage('page-01');
              onClose();
            }}
            className="inline-flex items-center gap-1 font-semibold text-[#0D274D] hover:text-[#1E98B3] cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" /> Back to Cover
          </button>
        </div>
      </div>
    </div>
  );
};
