import React from 'react';
import { FileText } from 'lucide-react';

export type PortalKey =
  | 'classroom-hub-today'
  | 'curriculum-tracker'
  | 'tp-curriculum-mapping'
  | 'teacher-planner'
  | 'lesson-plan'
  | 'ccq-test'
  | 'ccq-reports'
  | 'question-generator'
  | 'remedial-workflow'
  | 'remedial-reports'
  | 'performance-reports'
  | 'classroom-observation';

interface PortalMockupProps {
  portalKey: PortalKey;
  /** Kept for callers; no address bar is drawn any more. */
  url?: string;
  title: string;
  subtitle: string;
  compact?: boolean;
  onOpenPortal: (key: PortalKey) => void;
}

const barHeightsLarge = [32, 46, 36, 62, 54, 86, 66];
const barHeightsCompact = [34, 48, 38, 66, 56, 86, 64];

export const PortalMockup: React.FC<PortalMockupProps> = ({
  portalKey,
  title,
  subtitle,
  compact = false,
  onOpenPortal,
}) => {
  const heights = compact ? barHeightsCompact : barHeightsLarge;

  return (
    <button
      type="button"
      onClick={() => onOpenPortal(portalKey)}
      className="group w-full text-left rounded-2xl border border-[#DAE5EE] bg-white shadow-[0_10px_28px_rgba(13,39,77,0.06)] hover:shadow-[0_16px_38px_rgba(30,152,179,0.14)] hover:border-[#7AC2D1] transition-all duration-300 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E98B3]"
      title={`Click to open interactive preview: ${title}`}
    >
      {/* Portal Skeleton Interior matching PDF */}
      <div className="flex bg-white">
        {/* Left Sidebar */}
        <div
          className={`${
            compact ? 'w-[18%] p-3 space-y-2' : 'w-[17%] p-4 space-y-2.5'
          } border-r border-[#E8EFF4] bg-[#FBFCFE] shrink-0`}
        >
          <div className="h-2.5 w-4/5 rounded-sm bg-[#274469]" />
          <div className="h-2 w-full rounded-sm bg-[#E2EAF0]" />
          <div className="h-2.5 w-full rounded-sm bg-[#96CCD8]" />
          <div className="h-2.5 w-11/12 rounded-sm bg-[#96CCD8]" />
          <div className="h-2 w-4/5 rounded-sm bg-[#E2EAF0]" />
          <div className="h-2 w-3/4 rounded-sm bg-[#E2EAF0]" />
        </div>

        {/* Main Workspace */}
        <div className={`flex-1 ${compact ? 'p-3.5 space-y-3' : 'p-4 sm:p-5 space-y-3.5'}`}>
          {/* Header Row */}
          <div className="flex items-center justify-between gap-4">
            <div className="h-3.5 w-[44%] rounded-md bg-[#E6EDF3]" />
            <div className="h-3.5 w-[13%] rounded-md bg-[#E6EDF3]" />
          </div>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`${
                  compact ? 'h-9' : 'h-12'
                } rounded-lg border border-[#E6EEF4] bg-[#FBFCFE]`}
              />
            ))}
          </div>

          {/* Chart / Content Container with Floating Callout */}
          <div
            className={`relative rounded-xl border border-[#E4EDF3] bg-[#FCFEFF] ${
              compact ? 'h-48 px-3 pt-4 pb-2.5' : 'h-60 sm:h-64 px-5 pt-5 pb-3'
            } flex items-end`}
          >
            {/* 7 Gradient Bars */}
            <div className="w-full h-full flex items-end gap-2 sm:gap-3">
              {heights.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-md brochure-bar-gradient transition-transform duration-300 group-hover:scale-y-[1.03] origin-bottom"
                />
              ))}
            </div>

            {/* Dashed Floating Label Box matching PDF */}
            <div
              className={`absolute ${
                compact
                  ? 'left-[22%] right-[8%] top-[24%] p-3'
                  : 'left-[26%] right-[16%] top-[34%] px-4 py-3.5'
              } rounded-xl bg-white/95 backdrop-blur-sm border border-dashed border-[#6AB7C7] shadow-[0_6px_18px_rgba(13,39,77,0.06)] flex items-start gap-2.5 group-hover:border-[#1E98B3] group-hover:shadow-[0_8px_24px_rgba(30,152,179,0.16)] transition-all`}
            >
              <div className="w-7 h-7 rounded-lg bg-[#E7F4F7] border border-[#CFE7ED] flex items-center justify-center shrink-0 mt-0.5">
                <FileText className="w-3.5 h-3.5 text-[#1E98B3]" />
              </div>
              <div className="min-w-0">
                <div className="text-[12px] sm:text-[13px] font-bold text-[#0D274D] leading-snug">
                  {title}
                </div>
                <div className="text-[10.5px] sm:text-[11px] text-[#64748B] mt-0.5 leading-snug">
                  {subtitle}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};
