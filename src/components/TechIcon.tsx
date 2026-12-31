interface TechIconProps {
  name: string;
}

/**
 * Crisp inline brand SVG icons matching the reference black circular badges.
 * Zero external CDN dependencies so every icon loads reliably offline.
 */
export function TechIcon({ name }: TechIconProps) {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#61DAFB" strokeWidth="1.4">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <text
            x="12.5"
            y="16.8"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="10.5"
            fontWeight="800"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <text
            x="13"
            y="16.8"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="10.5"
            fontWeight="800"
            fill="#111111"
          >
            JS
          </text>
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path
            d="M12 2.2 20.5 7v9.8L12 21.8 3.5 16.8V7L12 2.2Z"
            fill="#539E43"
          />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="7.8"
            fontWeight="700"
            fill="#FFFFFF"
          >
            JS
          </text>
        </svg>
      );

    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path
            d="M12 3.5c-4.2 0-7.2 2.5-7.2 6.2 0 2.7 1.4 4.8 3.6 5.8-.1 1.6-.4 3.4.3 4.2.5.6 1.6.5 2-.5.2-.5.3-1.4.4-2.2h1.8c.1.8.2 1.7.4 2.2.4 1 1.5 1.1 2 .5.7-.8.4-2.6.3-4.2 2.2-1 3.6-3.1 3.6-5.8 0-3.7-3-6.2-7.2-6.2Z"
            fill="#336791"
          />
          <circle cx="9.6" cy="9.2" r="1" fill="#FFFFFF" />
          <circle cx="14.4" cy="9.2" r="1" fill="#FFFFFF" />
          <path d="M12 10.6v4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path
            d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.65 14.47 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 17.35 9.53 18.5 12 18.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.65 9.47 12.5 7 12.5Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path
            d="M11.9 3C8.5 3 8.7 4.5 8.7 4.5v1.6h3.3v.6H6.9S4.5 6.4 4.5 9.8s2.1 3.3 2.1 3.3h1.3v-1.6s-.1-2.1 2-2.1h3.5s1.9 0 1.9-1.9V4.9S15.6 3 11.9 3Zm-1.8 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c3.4 0 3.2-1.5 3.2-1.5v-1.6H12v-.6h5.1s2.4.3 2.4-3.1-2.1-3.3-2.1-3.3h-1.3v1.6s.1 2.1-2 2.1h-3.5s-1.9 0-1.9 1.9v2.6S8.4 21 12.1 21Zm1.8-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'Go':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="10.2"
            fontWeight="800"
            fontStyle="italic"
            fill="#00D9A6"
          >
            GO
          </text>
        </svg>
      );

    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13 5.5 7.5 13h4l-.5 5.5L16.5 11h-4l.5-5.5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#2496ED">
          <rect x="4" y="10" width="3" height="2.6" rx=".4" />
          <rect x="7.8" y="10" width="3" height="2.6" rx=".4" />
          <rect x="11.6" y="10" width="3" height="2.6" rx=".4" />
          <rect x="7.8" y="6.8" width="3" height="2.6" rx=".4" />
          <rect x="11.6" y="6.8" width="3" height="2.6" rx=".4" />
          <path d="M2.5 13.5h15.2c1.1 0 2.3-.5 3-1.4.4.9.1 2-.5 2.8-1.1 1.6-3.2 2.8-6.4 2.8H7.2c-3.1 0-4.7-1.6-4.7-4.2Z" />
        </svg>
      );

    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path d="m12 6 8.5 3.6L12 13.2 3.5 9.6 12 6Z" fill="#DC382D" />
          <path d="m3.5 12.6 8.5 3.6 8.5-3.6v2.1L12 18.3l-8.5-3.6v-2.1Z" fill="#A41E11" />
        </svg>
      );

    case 'Playwright':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path d="M4.5 9.5c0 4 2.3 7.5 5 7.5s5-3.5 5-7.5c-2.5.8-7.5.8-10 0Z" fill="#45BA4B" />
          <path d="M11 8c0 3.6 2 6.8 4.4 6.8s4.4-3.2 4.4-6.8c-2.2.7-6.6.7-8.8 0Z" fill="#E2574C" />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="6" y="4" width="2.4" height="7" fill="#FFFFFF" />
          <rect x="6" y="12.5" width="2.4" height="2.4" fill="#FFD43B" />
          <rect x="10.8" y="8" width="2.4" height="12" fill="#FFFFFF" />
          <rect x="15.6" y="4" width="2.4" height="7" fill="#FFFFFF" />
          <rect x="15.6" y="12.5" width="2.4" height="2.4" fill="#E70488" />
        </svg>
      );

    case 'scikit-learn':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <circle cx="9.5" cy="12" r="5" fill="#F89939" />
          <circle cx="15" cy="10.5" r="4" fill="#3499CD" fillOpacity="0.92" />
        </svg>
      );

    case 'Jupyter':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <ellipse cx="12" cy="12" rx="8" ry="3.2" stroke="#F37726" strokeWidth="1.8" />
          <circle cx="6.5" cy="6.2" r="1.5" fill="#767676" />
          <circle cx="18" cy="17.8" r="1.8" fill="#616161" />
        </svg>
      );

    case 'Matplotlib':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="12" r="8.2" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M12 12 12 4.5A7.5 7.5 0 0 1 18.5 8.5Z" fill="#38BDF8" />
          <path d="M12 12 18.5 14A7.5 7.5 0 0 1 12 19.5Z" fill="#F59E0B" />
        </svg>
      );

    case 'Vector DB':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M12 3.5 19.5 7.8v8.4L12 20.5 4.5 16.2V7.8L12 3.5Z" stroke="#6366F1" strokeWidth="1.6" />
          <path d="m12 3.5 0 17M4.5 7.8l7.5 4.2 7.5-4.2" stroke="#38BDF8" strokeWidth="1.2" />
        </svg>
      );

    case 'Shell':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 8 4 4-4 4" />
          <line x1="12" y1="16" x2="18" y2="16" />
        </svg>
      );

    case 'FFmpeg':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7h4l-4 4h6l-6 6h6l8-8v8" />
        </svg>
      );

    case 'Typer':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="#00ff99" fillOpacity="0.18" stroke="#00ff99" strokeWidth="1.2" />
          <text x="12" y="15.5" textAnchor="middle" fontFamily="monospace" fontSize="9.5" fontWeight="700" fill="#00ff99">
            &gt;_
          </text>
        </svg>
      );

    default:
      return (
        <span className="font-mono text-[10px] font-bold text-[#F4F6FB]">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
