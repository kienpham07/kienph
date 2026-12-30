import { PROFILE } from '../data/profile';

interface LogoProps {
  compact?: boolean;
  showDot?: boolean;
}

/**
 * Clean typographic wordmark: regular "Kien Pham" with an optional electric-mint dot.
 */
export function Logo({ compact = false, showDot = true }: LogoProps) {
  if (compact) {
    return (
      <span className="inline-flex items-baseline select-none font-mono font-semibold text-sm leading-none tracking-tight text-current">
        {PROFILE.brandShort}
        {showDot && (
          <span className="text-[#00ff99] group-hover:text-[#100e1b] transition-colors">.</span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-baseline select-none font-mono font-semibold text-2xl md:text-[1.85rem] tracking-tight text-[#F4F6FB] whitespace-nowrap">
      {PROFILE.fullName}
      {showDot && <span className="text-[#00ff99] ml-0.5">.</span>}
    </span>
  );
}
