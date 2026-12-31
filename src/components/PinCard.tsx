import { useState } from 'react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '../data/profile';
import { ProjectArtwork } from './ProjectArtwork';
import { TechIcon } from './TechIcon';

interface PinCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Exact 3D perspective pin card matching the reference screenshots:
 * - Deep near-canvas surface (#0e0d1a) with crisp subtle white/12 border
 * - Slightly tilted large thumbnail inside the card
 * - Pure white bold monospace title + high-contrast #BEC1DD monospace description
 * - Pure black circular real brand tech-stack icons on the bottom left
 * - Mint #00ff99 "Check Site" / "Github" label + solid white paper-airplane icon
 * - On hover: tilts backward (rotateX 40deg) with glowing cyan/mint pin stem & URL pill
 */
export function PinCard({ project, onSelect }: PinCardProps) {
  const [hovered, setHovered] = useState(false);

  const tooltipLabel = project.liveUrl ?? project.githubUrl ?? project.title;
  const actionLabel = project.liveUrl ? 'Check Site' : 'Github';
  const actionHref = project.liveUrl ?? project.githubUrl;

  return (
    <div
      className="relative group/pin cursor-pointer flex items-center justify-center py-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      {/* Flat-at-rest, backward-tilting 3D card container */}
      <div style={{ perspective: '1000px' }} className="w-full">
        <div
          style={{
            transform: hovered
              ? 'rotateX(40deg) scale(0.84)'
              : 'rotateX(0deg) scale(1)',
            transformStyle: 'preserve-3d',
            transition:
              'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 550ms ease',
          }}
          className={`w-full rounded-2xl p-4 sm:p-5 bg-[#0e0d1a] border ${
            hovered
              ? 'border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.75)]'
              : 'border-white/[0.12] shadow-[0_8px_20px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Large slightly tilted thumbnail matching the reference card */}
          <div className="relative h-56 sm:h-64 w-full flex items-center justify-center overflow-hidden rounded-xl">
            <div
              className={`w-full h-full rounded-lg overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'rotate-0 scale-100' : '-rotate-[1deg] scale-[0.98]'
              }`}
            >
              <ProjectArtwork project={project} />
            </div>
          </div>

          {/* Crisp pure-white monospace title & high-contrast description */}
          <div className="mt-5 text-left px-0.5">
            <h3 className="font-mono text-[1.28rem] sm:text-[1.45rem] font-bold tracking-tight text-white leading-snug line-clamp-1">
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-[0.9rem] sm:text-[0.96rem] text-[#BEC1DD] leading-relaxed line-clamp-2 min-h-[3.1rem]">
              {project.tagline}
            </p>
          </div>

          {/* Bottom row: pure black brand icon circles left + mint label & solid white paper airplane right */}
          <div className="mt-6 pb-1 flex items-center justify-between gap-4 px-0.5">
            <div className="flex items-center -space-x-2">
              {project.tech.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  title={tech}
                  className="w-9 h-9 rounded-full bg-black border border-white/[0.18] flex items-center justify-center shrink-0"
                >
                  <TechIcon name={tech} />
                </span>
              ))}
            </div>

            <a
              href={actionHref}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-3 font-mono text-[0.95rem] font-medium text-[#00ff99] hover:text-[#00e086] transition-colors whitespace-nowrap"
            >
              <span>{actionLabel}</span>
              {/* Solid white paper-airplane icon matching the reference */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-3.5 h-3.5 fill-white shrink-0"
              >
                <path d="M21.4 2.6a.75.75 0 0 0-.8-.17L2.6 9.3a.75.75 0 0 0 .06 1.42l7.12 2.26 2.26 7.12a.75.75 0 0 0 1.42.06l6.87-18a.75.75 0 0 0-.17-.8Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Floating dark URL pill + glowing cyan-mint vertical pin stem + dot */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 z-20 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Tooltip pill rising above card center */}
          <motion.div
            animate={hovered ? { y: -162, opacity: 1 } : { y: -128, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <div className="relative flex items-center justify-center rounded-full bg-[#09090d] px-5 py-1.5 ring-1 ring-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.7)]">
              <span className="font-mono text-xs font-semibold text-white whitespace-nowrap max-w-[280px] truncate">
                {tooltipLabel}
              </span>
              {/* Subtle glowing cyan-mint bottom hairline */}
              <span
                aria-hidden="true"
                className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-[#34d399]/0 via-[#34d399]/90 to-[#34d399]/0"
              />
            </div>
          </motion.div>

          {/* Subtle expanding circular spotlight ripple beneath the pin dot */}
          {hovered && (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0.25, scale: 0.4 }}
              animate={{ opacity: [0.25, 0.4, 0], scale: [0.4, 1.1, 1.3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              style={{ transform: 'rotateX(70deg)' }}
              className="absolute w-32 h-32 rounded-full bg-[#0ea5e9]/15"
            />
          )}

          {/* Crisp vertical cyan-mint pin stem */}
          <span
            aria-hidden="true"
            className={`w-px bg-gradient-to-b from-transparent via-[#22d3ee]/70 to-[#22d3ee] absolute bottom-1/2 left-1/2 -translate-x-1/2 transition-all duration-500 ${
              hovered ? 'h-[144px]' : 'h-0'
            }`}
          />
          {/* Crisp pinpoint glow dot */}
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#22d3ee] blur-[2px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          <span
            aria-hidden="true"
            className="w-1 h-1 rounded-full bg-[#cffafe] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        </div>
      </div>
    </div>
  );
}
