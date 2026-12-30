import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/profile';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

export function FeaturedProjects() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const checkScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 0);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="flex flex-col items-center justify-center pt-28 lg:pt-32 pb-12">
      <h1 className="font-bold text-[30px] text-[#F4F6FB]">FEATURED PROJECTS</h1>
      <h2 className="font-semibold text-lg font-mono text-[#00ff99]">
        EXPLORE MY WORK
      </h2>

      <div className="relative w-full">
        <div
          ref={scrollerRef}
          onScroll={checkScroll}
          className="flex w-full overflow-x-scroll overscroll-x-auto py-10 md:py-20 scroll-smooth no-scrollbar"
        >
          <div className="flex flex-row justify-start gap-4 pl-4 md:pl-16 mx-auto relative">
            {PROFILE.projects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: 0.12 * idx, ease: 'easeOut' }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`last:pr-[5%] md:last:pr-[20%] rounded-3xl transition duration-200 ease-in-out ${
                  hoveredIdx !== null && hoveredIdx !== idx ? 'blur-[3px]' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setHoveredIdx(null);
                    setSelected(project);
                  }}
                  className="rounded-3xl bg-neutral-900 h-80 w-56 md:h-[40rem] md:w-96 overflow-hidden flex flex-col items-start justify-start relative z-10 cursor-pointer border border-white/10"
                >
                  <div className="absolute h-full top-0 inset-x-0 bg-gradient-to-b from-black/60 via-transparent to-transparent z-30 pointer-events-none" />
                  <div className="relative z-40 p-8">
                    <p className="text-sm md:text-base font-medium font-mono text-left text-[#F4F6FB]">
                      {project.category.toUpperCase()}
                    </p>
                    <p className="text-xl md:text-3xl font-semibold max-w-xs text-left [text-wrap:balance] font-sans mt-2 text-[#F4F6FB]">
                      {project.title}
                    </p>
                  </div>
                  <div className="absolute z-10 inset-0">
                    <ProjectArtwork project={project} />
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Arrow controls matching the repo */}
        <div className="flex justify-end gap-2 mr-10">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Scroll projects left"
            className="relative z-40 h-10 w-10 rounded-full bg-[#171526] border border-[#00ff99]/35 text-[#00ff99] hover:bg-[#00ff99] hover:text-[#100e1b] flex items-center justify-center disabled:opacity-35 disabled:hover:bg-[#171526] disabled:hover:text-[#00ff99] transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Scroll projects right"
            className="relative z-40 h-10 w-10 rounded-full bg-[#171526] border border-[#00ff99]/35 text-[#00ff99] hover:bg-[#00ff99] hover:text-[#100e1b] flex items-center justify-center disabled:opacity-35 disabled:hover:bg-[#171526] disabled:hover:text-[#00ff99] transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
