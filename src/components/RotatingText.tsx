import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

interface RotatingTextProps {
  texts: string[];
  rotationInterval?: number;
  className?: string;
}

export function RotatingText({
  texts,
  rotationInterval = 3400,
  className = '',
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const current = texts[index] ?? '';

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => window.clearInterval(id);
  }, [rotationInterval, texts.length]);

  const graphemes = useMemo(() => {
    if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
      const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });
      return Array.from(seg.segment(current), (s) => s.segment);
    }
    return Array.from(current);
  }, [current]);

  return (
    <span className={`relative inline-flex justify-center overflow-hidden ${className}`}>
      <span className="sr-only">{current}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          aria-hidden="true"
          className="inline-flex flex-wrap justify-center"
        >
          {graphemes.map((char, idx) => (
            <motion.span
              key={`${char}-${idx}`}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-115%', opacity: 0 }}
              transition={{
                type: 'spring',
                damping: 26,
                stiffness: 360,
                delay: idx * 0.028,
              }}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
