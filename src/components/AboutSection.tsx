import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { AvatarFrame } from './AvatarFrame';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16">
      <div className="relative font-mono">
        <div className="container mx-auto px-8 md:px-14 lg:px-12 pt-28 lg:pt-36 max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="text-4xl md:text-5xl font-bold mb-12 text-[#F4F6FB]"
          >
            <span className="wipe-heading" tabIndex={0}>
              <span className="wipe-heading-base">Hi, I&apos;m {PROFILE.firstName}!</span>
              <span className="wipe-heading-fill" aria-hidden="true">
                Hi, I&apos;m {PROFILE.firstName}!
              </span>
            </span>
          </motion.h2>

          {/* Circular avatar on top for small/medium screens */}
          <div className="block lg:hidden mb-10">
            <div className="flex justify-center">
              <AvatarFrame className="w-64 sm:w-72 md:w-80" />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-14 lg:gap-16 mb-16">
            {/* Bio text with #00ff99 highlights */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:max-w-2xl text-[#F4F6FB]"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-medium mb-4 leading-snug">
                  An emerging{' '}
                  <span className="text-[#00ff99]">software engineer</span> with a passion
                  to <span className="text-[#00ff99]">learn</span> and a{' '}
                  <span className="text-[#00ff99]">can-do attitude</span>.
                </h3>
                <p className="mb-6 text-sm md:text-base leading-relaxed text-[#F4F6FB]/90">
                  I am driven by <span className="text-[#00ff99]">curiosity</span> and a
                  commitment to building impactful software solutions. I thrive on tackling
                  complex problems and finding efficient ways to address them, continuously
                  seeking opportunities to improve my skills.
                </p>
              </div>

              <div className="space-y-4 text-sm md:text-base leading-relaxed text-[#F4F6FB]/90">
                {PROFILE.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Circular avatar on right for desktop */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="hidden lg:flex items-center justify-end shrink-0"
            >
              <AvatarFrame className="w-[22rem] xl:w-[25rem]" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Skills section */}
      <div className="container mx-auto px-8 md:px-14 lg:px-12 pb-24 max-w-7xl">
        <h3 className="text-center mb-9 text-xl md:text-2xl font-semibold text-[#F4F6FB]">
          Skills &amp; Technologies
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROFILE.skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl bg-[#171526] border border-white/10 p-5 space-y-3.5"
            >
              <p className="font-mono text-[15px] md:text-base font-semibold text-[#00ff99]">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-[#100e1b] font-mono text-[13px] text-[#F4F6FB]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
