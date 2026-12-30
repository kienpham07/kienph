import { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { PROFILE } from '../data/profile';

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  const mod = (((value - min) % range) + range) % range;
  return mod + min;
}

interface MarqueeRowProps {
  text: string;
  baseVelocity: number;
}

function MarqueeRow({ text, baseVelocity }: MarqueeRowProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });

  const copyRef = useRef<HTMLSpanElement | null>(null);
  const [copyWidth, setCopyWidth] = useState(0);
  const directionFactor = useRef(1);

  useLayoutEffect(() => {
    const measure = () => {
      if (copyRef.current) {
        setCopyWidth(copyRef.current.offsetWidth);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [text]);

  const x = useTransform(baseX, (v) => {
    if (copyWidth === 0) return '0px';
    return `${wrap(-copyWidth, 0, v)}px`;
  });

  useAnimationFrame((_, delta) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * vf;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="parallax">
      <motion.div style={{ x }} className="scroller text-[#F4F6FB]">
        {Array.from({ length: 6 }).map((_, idx) => (
          <span key={idx} ref={idx === 0 ? copyRef : undefined} className="pr-8">
            {text}&nbsp;
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee() {
  return (
    <section aria-label="Tech stack" className="pt-10 md:pt-14">
      {PROFILE.marqueeRows.map((row, idx) => (
        <MarqueeRow
          key={row}
          text={row}
          baseVelocity={idx % 2 !== 0 ? -80 : 80}
        />
      ))}
    </section>
  );
}
