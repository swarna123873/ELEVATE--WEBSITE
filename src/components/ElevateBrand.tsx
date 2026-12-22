import React from 'react';
import { Sparkles } from 'lucide-react';
import elevate360Logo from '../assets/elevate360-logo.png';

/**
 * Official Elevate 360 logo (from the brand PDF, page 1).
 * Size it with a height class; width follows the logo's aspect ratio.
 * `onDark` places it on a white chip so the navy wordmark stays legible on dark backgrounds.
 */
export const ElevateLogo: React.FC<{
  className?: string;
  onDark?: boolean;
}> = ({ className = 'h-8', onDark = false }) => {
  const img = (
    <img
      src={elevate360Logo}
      alt="Elevate 360"
      className={`${className} w-auto select-none`}
      draggable={false}
    />
  );
  if (!onDark) return img;
  return (
    <span className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm">
      {img}
    </span>
  );
};

export const SpecialBadge: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF2DA] border border-[#F3E2B5] px-3 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-[#8B5D15]">
    <Sparkles className="w-3 h-3 text-[#C28624]" />
    {label}
  </span>
);

export const BrochurePageFooter: React.FC<{
  sectionLabel: string;
  pageNumber: string;
}> = ({ sectionLabel, pageNumber }) => (
  <div className="mt-14 pt-4 border-t border-[#DCE6EE] flex items-center justify-between text-[12px] text-[#64748B]">
    <div className="flex items-center gap-2">
      <ElevateLogo className="h-7" />
      <span className="text-[#94A3B8]">·</span>
      <span>{sectionLabel}</span>
    </div>
    <span className="font-semibold text-[#64748B] tabular-nums">{pageNumber}</span>
  </div>
);
