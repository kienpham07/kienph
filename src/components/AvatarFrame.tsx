import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

interface AvatarFrameProps {
  className?: string;
}

/**
 * Exact vector trace of the user's sunglasses PNG (viewBox="0 0 832 160").
 * Draws solid black frame bands first so there are zero subpixel seams,
 * then places the 12 exact 32×32 white reflection squares cleanly on top.
 */
function SunglassesOverlay() {
  return (
    <svg
      viewBox="0 0 832 160"
      aria-hidden="true"
      className="w-full h-full block"
    >
      {/* Solid black frame (exact stepped silhouette) */}
      <g fill="#000000">
        <rect x="0" y="0" width="832" height="32" />
        <rect x="0" y="32" width="384" height="32" />
        <rect x="448" y="32" width="384" height="32" />
        <rect x="32" y="64" width="352" height="32" />
        <rect x="448" y="64" width="352" height="32" />
        <rect x="64" y="96" width="288" height="32" />
        <rect x="480" y="96" width="288" height="32" />
        <rect x="96" y="128" width="224" height="32" />
        <rect x="512" y="128" width="224" height="32" />
      </g>

      {/* Exact 12 white 32×32 reflection squares from the attached model */}
      <g fill="#ffffff">
        {/* Left lens */}
        <rect x="64" y="32" width="32" height="32" />
        <rect x="128" y="32" width="32" height="32" />
        <rect x="96" y="64" width="32" height="32" />
        <rect x="160" y="64" width="32" height="32" />
        <rect x="128" y="96" width="32" height="32" />
        <rect x="192" y="96" width="32" height="32" />

        {/* Right lens */}
        <rect x="516" y="32" width="32" height="32" />
        <rect x="580" y="32" width="32" height="32" />
        <rect x="548" y="64" width="32" height="32" />
        <rect x="612" y="64" width="32" height="32" />
        <rect x="580" y="96" width="32" height="32" />
        <rect x="644" y="96" width="32" height="32" />
      </g>
    </svg>
  );
}

/**
 * Refined circular avatar frame matching the reference:
 * - Subtle continuous inner ring with a gentle gradient sheen
 * - Single sparse clockwise-rotating outer orbit with delicate dashes and dots
 * - On hover: exact pixel-art sunglasses drop smoothly onto the eyes +
 *   compact "GLAD YOU'RE HERE" pill appears at the bottom edge
 */
export function AvatarFrame({ className = '' }: AvatarFrameProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative aspect-square select-none group cursor-default ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      aria-label={`${PROFILE.fullName} avatar`}
    >
      {/* Subtle inner gradient hairline ring (calm dim top, soft emerald sheen near bottom) */}
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id="avatar-inner-grad" x1="0%" y1="0%" x2="15%" y2="100%">
            <stop offset="0%" stopColor="#00ff99" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#00ff99" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#00ff99" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        <circle
          cx="120"
          cy="120"
          r="101.5"
          fill="none"
          stroke="url(#avatar-inner-grad)"
          strokeWidth="1.25"
        />
      </svg>

      {/* Single sparse, delicate clockwise-rotating outer dashed orbit */}
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none avatar-ring-rotate"
      >
        <defs>
          <filter id="avatar-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="120"
          cy="120"
          r="106"
          fill="none"
          stroke="#00d982"
          strokeOpacity={hovered ? '0.82' : '0.68'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="22 128 2 14 12 142 3 18 24 104 2 12 14 126 3 40.02"
          filter="url(#avatar-soft-glow)"
          className="transition-opacity duration-300"
        />
      </svg>

      {/* Circular photo tucked cleanly inside the thin inner ring */}
      <div className="absolute inset-[8%] rounded-full overflow-hidden bg-[#171526] ring-1 ring-[#100e1b]">
        <img
          src="/avatar.png"
          alt={PROFILE.fullName}
          className="w-full h-full object-cover object-center"
        />

        {/* Exact vector sunglasses drop smoothly onto eyes on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: '-220%' }}
              animate={{ opacity: 1, y: '0%' }}
              exit={{ opacity: 0, y: '-140%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: '18.05%',
                top: '49.9%',
                width: '11.19%',
                aspectRatio: '832 / 160',
              }}
              className="absolute z-10 pointer-events-none"
            >
              <SunglassesOverlay />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact, fully rounded hover pill */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-[10%] left-1/2 -translate-x-1/2 z-10 pointer-events-none"
            >
              <div className="inline-flex items-center gap-1 px-2.5 py-[3.5px] rounded-full bg-[#0b0a12]/72 backdrop-blur-md border border-white/10 shadow-sm whitespace-nowrap">
                <span className="font-sans text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.01em] leading-none text-[#F4F6FB]/95">
                  Cambridge, Massachusetts
                </span>
                <span aria-hidden="true" className="text-[12px] leading-none">
                  😎
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
