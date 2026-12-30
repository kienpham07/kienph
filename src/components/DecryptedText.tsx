import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  className?: string;
  delay?: number;
}

export function DecryptedText({
  text,
  speed = 42,
  className = '',
  delay = 0,
}: DecryptedTextProps) {
  const [displayed, setDisplayed] = useState(text);
  const timerRef = useRef<number | null>(null);

  const stop = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const runScramble = () => {
    stop();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayed(text);
      return;
    }

    let revealed = 0;
    timerRef.current = window.setInterval(() => {
      revealed += 0.65;
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '-') return char;
          if (idx < revealed) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setDisplayed(next);
      if (revealed >= text.length) {
        setDisplayed(text);
        stop();
      }
    }, speed);
  };

  useEffect(() => {
    const timeout = window.setTimeout(runScramble, delay);
    return () => {
      window.clearTimeout(timeout);
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, delay]);

  return (
    <span className={className} onMouseEnter={runScramble}>
      {displayed}
    </span>
  );
}
