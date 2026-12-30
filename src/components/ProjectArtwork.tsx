import type { ProjectItem } from '../data/profile';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Bespoke CSS/SVG editorial artwork for each project card so cards look
 * crisp and distinctive without relying on external stock photo URLs.
 */
export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  switch (project.visualVariant) {
    case 'pantry':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#1a172b] via-[#141222] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute -bottom-16 -right-12 w-64 h-64 rounded-full bg-[#00ff99]/20 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-[#1f1c32]/90 p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#9FA3B8]">
                Stock Queue
              </span>
              <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
            </div>
            <div className="space-y-2.5">
              {[
                { label: 'Sterile Gloves', pct: '84%', color: '#00ff99' },
                { label: 'First Aid Kits', pct: '62%', color: '#FFBD2E' },
                { label: 'Surgical Masks', pct: '93%', color: '#27C93F' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-[#F4F6FB]">
                    <span>{row.label}</span>
                    <span>{row.pct}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: row.pct, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="absolute -top-6 -right-10 w-56 h-56 opacity-[0.07]"
            fill="none"
          >
            <circle cx="120" cy="120" r="88" stroke="#F4F6FB" strokeWidth="1" />
            <circle cx="120" cy="120" r="62" stroke="#00ff99" strokeWidth="1" />
            <path d="M120 32v176M32 120h176" stroke="#F4F6FB" strokeWidth="1" />
          </svg>
        </div>
      );

    case 'books':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#1c1a2e] via-[#141222] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[#FFBD2E]/15 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-[#171526]/90 p-4">
            <div className="flex items-end justify-between gap-2 h-28 pt-2">
              {[38, 62, 48, 79, 58, 92, 74, 86].map((bar, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-md transition-all"
                  style={{
                    height: `${bar}%`,
                    background:
                      idx === 5
                        ? 'linear-gradient(to top, #00ff99, #FFBD2E)'
                        : 'rgba(214,210,189,0.2)',
                  }}
                />
              ))}
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] text-[#9FA3B8]">
              <span>R² = 0.87</span>
              <span className="text-[#FFBD2E]">+24% lift</span>
            </div>
          </div>
        </div>
      );

    case 'pdf':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#132224] via-[#121722] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[#27C93F]/15 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 space-y-2.5">
            {['lecture_01_intro.pptx', 'week_04_notes.md', 'final_digest.pdf'].map((file, idx) => (
              <div
                key={file}
                className={`rounded-xl border px-3.5 py-2.5 font-mono text-[11px] flex items-center justify-between ${
                  idx === 2
                    ? 'bg-[#27C93F]/15 border-[#27C93F]/40 text-[#F4F6FB]'
                    : 'bg-[#171526]/90 border-white/10 text-[#9FA3B8]'
                }`}
              >
                <span className="truncate">{file}</span>
                <span className="ml-2 shrink-0 text-[10px]">
                  {idx === 2 ? 'DONE' : '→'}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'rag':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#152126] via-[#131222] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute bottom-10 right-4 w-56 h-56 rounded-full bg-[#00ff99]/25 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 space-y-3">
            <div className="ml-6 rounded-2xl rounded-br-sm bg-[#221f36] border border-white/10 px-3.5 py-2.5 font-mono text-[11px] text-[#F4F6FB]">
              Summarize section 3.2 citations
            </div>
            <div className="mr-4 rounded-2xl rounded-bl-sm bg-[#171526]/95 border border-[#00ff99]/35 px-3.5 py-3 space-y-2">
              <div className="h-1.5 w-5/6 rounded-full bg-[#F4F6FB]/35" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#F4F6FB]/20" />
              <div className="pt-1 flex gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-[#00ff99]/20 text-[#00ff99] font-mono text-[9px]">
                  [p.14]
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-[#9FA3B8] font-mono text-[9px]">
                  [notes.md]
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'telemetry':
    default:
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#1d1828] via-[#141222] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute bottom-12 left-6 w-52 h-52 rounded-full bg-[#FF5F56]/20 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-[#171526]/90 p-4">
            <div className="flex items-center justify-between mb-3 font-mono text-[10px]">
              <span className="text-[#9FA3B8]">api-gateway</span>
              <span className="text-[#27C93F]">99.98%</span>
            </div>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 18 }).map((_, idx) => (
                <span
                  key={idx}
                  className="flex-1 h-5 rounded-sm"
                  style={{
                    backgroundColor:
                      idx === 11 ? '#FF5F56' : idx === 12 ? '#FFBD2E' : '#27C93F',
                    opacity: idx === 11 || idx === 12 ? 0.95 : 0.72,
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between font-mono text-[10px] text-[#9FA3B8]">
              <span>p95: 42ms</span>
              <span>err: 0.02%</span>
            </div>
          </div>
        </div>
      );
  }
}
