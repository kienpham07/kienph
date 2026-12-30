import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { SquaresGrid } from './SquaresGrid';
import { RotatingText } from './RotatingText';
import { DecryptedText } from './DecryptedText';

export function HeroSection() {
  const jsonData = {
    about_me: {
      name: PROFILE.fullName,
      'career-in-progress': PROFILE.roleInProgress,
      'current-career-focus': PROFILE.currentFocus,
    },
  };

  const jsonString = JSON.stringify(jsonData, null, 2);
  const animatedValues = [
    jsonData.about_me.name,
    jsonData.about_me['career-in-progress'],
    jsonData.about_me['current-career-focus'],
  ];

  const formattedJsonString = jsonString
    .replace(jsonData.about_me.name, '___NAME___')
    .replace(jsonData.about_me['career-in-progress'], '___CAREER_IN_PROGRESS___')
    .replace(jsonData.about_me['current-career-focus'], '___CURRENT_CAREER_FOCUS___');

  return (
    <section className="relative pt-28 md:pt-36 min-h-dvh xl:max-w-[2560px] mx-auto overflow-hidden flex flex-col justify-between">
      {/* Diagonal moving grid background */}
      <div className="absolute inset-0 z-0 opacity-[0.14]">
        <SquaresGrid
          speed={0.5}
          squareSize={42}
          direction="diagonal"
          borderColor="#6c6996"
          hoverFillColor="#1c2430"
        />
      </div>

      {/* Subtle cool ambient corner glows matching the midnight palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#3a3f66]/20 blur-[120px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-24 w-[420px] h-[420px] rounded-full bg-[#00ff99]/[0.06] blur-[120px] z-0"
      />

      <div className="relative z-10 flex flex-col items-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 120, scale: 1.05 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <RotatingText
            texts={PROFILE.greetings}
            rotationInterval={4000}
            className="text-5xl md:text-6xl lg:text-[4.25rem] font-semibold text-[#00ff99] py-8 md:py-10 font-sans leading-tight"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 140, scale: 1.05 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 110, damping: 18, delay: 0.08 }}
          className="mt-2 md:mt-4"
        >
          <div className="bg-[#171526] rounded-[10px] pt-4 pb-5 inline-block relative shadow-2xl shadow-black/40 hover:shadow-black/55 transition-shadow duration-200 max-w-full overflow-x-auto">
            {/* macOS window controls */}
            <div className="absolute top-3 left-4 flex space-x-2" aria-hidden="true">
              <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full bg-[#27C93F]" />
            </div>

            <pre className="text-[0.8rem] sm:text-[0.95rem] md:text-[1.12rem] lg:text-[1.32rem] leading-[1.58] font-mono mt-6 pl-5 pr-8 md:pl-7 md:pr-12 text-[#F4F6FB]">
              {formattedJsonString.split(/(___.*?___)/).map((part, index) => {
                if (part.startsWith('___') && part.endsWith('___')) {
                  const valueIndex = [
                    '___NAME___',
                    '___CAREER_IN_PROGRESS___',
                    '___CURRENT_CAREER_FOCUS___',
                  ].indexOf(part);
                  const value = animatedValues[valueIndex] ?? '';
                  return (
                    <DecryptedText
                      key={index}
                      text={value}
                      className="text-[#00ff99] text-[0.8rem] sm:text-[0.95rem] md:text-[1.12rem] lg:text-[1.32rem] font-mono"
                      speed={75}
                      delay={200 + valueIndex * 180}
                    />
                  );
                }
                return part;
              })}
            </pre>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="relative z-10 flex justify-center pb-6 pt-32 md:pt-44"
      >
        <motion.a
          href="#about"
          aria-label="Scroll down to About section"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-[#00ff99] text-4xl leading-none"
        >
          ↓
        </motion.a>
      </motion.div>

      {/* Subtle bottom fade into #100e1b */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#100e1b] to-transparent pointer-events-none"
      />
    </section>
  );
}
