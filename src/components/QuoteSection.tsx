import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/profile';

export function QuoteSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const authorRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sectionRect = sectionRef.current?.getBoundingClientRect();
      if (!sectionRect) return;

      const sectionHeight = sectionRef.current?.offsetHeight || 0;
      const viewportHeight = window.innerHeight;
      const scrollable = sectionHeight - viewportHeight;
      if (scrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -sectionRect.top / scrollable));
      const thresholds = [0.2, 0.4, 0.6];

      textRefs.current.forEach((ref, index) => {
        if (!ref) return;
        if (progress >= thresholds[index]) {
          ref.style.opacity = '1';
          ref.style.color = 'rgb(0, 255, 153)';
        } else {
          ref.style.opacity = '0.3';
          ref.style.color = 'rgba(255, 255, 255, 0.1)';
        }
      });
      if (authorRef.current) {
        if (progress >= 0.72) {
          authorRef.current.style.opacity = '1';
          authorRef.current.style.color = 'rgb(244, 246, 251)';
        } else {
          authorRef.current.style.opacity = '0.3';
          authorRef.current.style.color = 'rgba(255, 255, 255, 0.1)';
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={sectionRef} className="h-[180vh]">
      <div className="h-screen flex items-center justify-center bg-[#171526] font-medium text-3xl md:text-4xl xl:text-5xl p-4 md:pl-16 sticky top-0">
        <div className="max-w-4xl">
          {PROFILE.quoteParts.map((part, index) => (
            <span
              key={part}
              ref={(el) => {
                textRefs.current[index] = el;
              }}
              className="transition-all duration-700"
              style={{ opacity: 0.3, color: 'rgba(244, 246, 251, 0.3)' }}
            >
              {part}
            </span>
          ))}
          <p
            ref={authorRef}
            className="mt-8 font-mono text-lg md:text-xl font-normal transition-all duration-700"
            style={{ opacity: 0.3, color: 'rgba(244, 246, 251, 0.3)' }}
          >
            - Mahatma Gandhi
          </p>
        </div>
      </div>
    </div>
  );
}
