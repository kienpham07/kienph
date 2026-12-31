import { useState } from 'react';
import { PROFILE, type ProjectItem } from '../data/profile';
import { PinCard } from './PinCard';
import { ProjectModal } from './ProjectModal';

export function FeaturedProjects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const featured = PROFILE.projects.slice(0, 4);

  return (
    <section className="flex flex-col items-center justify-center pt-20 lg:pt-24 pb-20 px-6 md:px-10">
      <h1 className="font-mono font-medium text-[26px] sm:text-[34px] md:text-[40px] text-[#F4F6FB] text-center mb-10 md:mb-14">
        A small selection of <span className="text-[#00ff99]">recent projects</span>
      </h1>

      {/* 2x2 interactive 3D pin card grid matching the exact reference proportions */}
      <div className="w-full max-w-[58rem] grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-12">
        {featured.map((project) => (
          <PinCard
            key={project.slug}
            project={project}
            onSelect={setSelected}
          />
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
