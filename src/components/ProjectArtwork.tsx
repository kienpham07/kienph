import type { ProjectItem } from '../data/profile';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Clean abstract CSS/SVG artwork for placeholder project cards.
 * Replace with real project screenshots anytime inside /public.
 */
export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  switch (project.visualVariant) {
    case 'api':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#142322] via-[#121622] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute -bottom-16 -right-12 w-64 h-64 rounded-full bg-[#00ff99]/18 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-[#171526]/90 p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3 font-mono text-[10px]">
              <span className="text-[#9FA3B8]">REST / JSON</span>
              <span className="text-[#00ff99]">200 OK</span>
            </div>
            <div className="space-y-2 font-mono text-[11px]">
              <div className="flex items-center justify-between text-[#F4F6FB]/90">
                <span>
                  <span className="text-[#00ff99]">GET</span> /api/v1/health
                </span>
                <span className="text-[#9FA3B8]">14ms</span>
              </div>
              <div className="flex items-center justify-between text-[#F4F6FB]/90">
                <span>
                  <span className="text-[#38BDF8]">POST</span> /api/v1/auth
                </span>
                <span className="text-[#9FA3B8]">38ms</span>
              </div>
              <div className="flex items-center justify-between text-[#F4F6FB]/90">
                <span>
                  <span className="text-[#00ff99]">GET</span> /api/v1/metrics
                </span>
                <span className="text-[#9FA3B8]">21ms</span>
              </div>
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

    case 'infra':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#141f2e] via-[#121622] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[#38BDF8]/15 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-[#171526]/90 p-4 space-y-2.5">
            {[
              { label: 'aws_vpc.main', state: 'applied' },
              { label: 'aws_eks_cluster.prod', state: 'applied' },
              { label: 'aws_db_instance.pg', state: 'healthy' },
            ].map((node) => (
              <div
                key={node.label}
                className="flex items-center justify-between font-mono text-[10.5px] px-3 py-2 rounded-lg bg-[#100e1b]/90 border border-white/8"
              >
                <span className="text-[#F4F6FB]/90 truncate">{node.label}</span>
                <span className="text-[#00ff99] ml-2 shrink-0">{node.state}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'pipeline':
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#132224] via-[#121722] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[#00ff99]/15 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 space-y-2.5">
            {['lint & unit tests', 'docker build & push', 'deploy to staging'].map((step, idx) => (
              <div
                key={step}
                className={`rounded-xl border px-3.5 py-2.5 font-mono text-[11px] flex items-center justify-between ${
                  idx === 2
                    ? 'bg-[#00ff99]/12 border-[#00ff99]/40 text-[#F4F6FB]'
                    : 'bg-[#171526]/90 border-white/10 text-[#9FA3B8]'
                }`}
              >
                <span className="truncate">{step}</span>
                <span className="ml-2 shrink-0 text-[10px] text-[#00ff99]">PASS</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'telemetry':
    default:
      return (
        <div
          className={`relative w-full h-full bg-gradient-to-br from-[#1d1828] via-[#141222] to-[#0c0a15] overflow-hidden ${className}`}
        >
          <div className="absolute bottom-12 left-6 w-52 h-52 rounded-full bg-[#FF5F56]/18 blur-3xl" />
          <div className="absolute inset-x-6 bottom-8 rounded-2xl border border-white/10 bg-[#171526]/90 p-4">
            <div className="flex items-center justify-between mb-3 font-mono text-[10px]">
              <span className="text-[#9FA3B8]">cluster-metrics</span>
              <span className="text-[#00ff99]">99.98%</span>
            </div>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 18 }).map((_, idx) => (
                <span
                  key={idx}
                  className="flex-1 h-5 rounded-sm"
                  style={{
                    backgroundColor:
                      idx === 11 ? '#FF5F56' : idx === 12 ? '#FFBD2E' : '#00ff99',
                    opacity: idx === 11 || idx === 12 ? 0.95 : 0.65,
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
