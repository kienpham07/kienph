import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RotatingText } from '../components/RotatingText';

const CONTACT_DESCRIPTIONS: Record<string, string> = {
  LinkedIn: 'Connect with me',
  GitHub: 'Check out my code repositories',
  Email: "Reach out to me",
};

export function ContactPage() {
  return (
    <main className="flex flex-col items-center justify-center pt-28 lg:pt-36 pb-20 px-4">
      <h1 className="font-bold text-[30px] text-[#F4F6FB]">MY CONTACT</h1>
      <h2 className="font-semibold text-base sm:text-lg font-mono text-[#00ff99] flex flex-wrap items-center justify-center gap-2 mt-1 mb-12 text-center">
        <span>SHOOT ME</span>
        <RotatingText
          texts={[
            'A LINKEDIN CONNECTION',
            'AN EMAIL',
            'AN OPPORTUNITY',
            'A COLLAB INVITE',
          ]}
          rotationInterval={3000}
          className="px-2.5 bg-[#00ff99] text-[#100e1b] py-1 md:py-1.5 rounded-lg"
        />
      </h2>

      {/* Contact Links Menu matching repo */}
      <div className="w-full max-w-2xl px-2">
        {PROFILE.socials.map((contact, index) => (
          <motion.a
            key={contact.label}
            href={contact.href}
            target={contact.href.startsWith('http') ? '_blank' : undefined}
            rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="group block border-b border-gray-200/70 py-6 transition-all duration-300"
          >
            <div className="flex justify-between items-center transition-colors duration-300">
              <div>
                <h3 className="text-xl font-semibold text-[#F4F6FB] group-hover:text-[#00ff99] transition-colors duration-300">
                  {contact.label}
                </h3>
                <p className="text-[#F4F6FB]/70 font-mono mt-1 group-hover:text-[#00ff99] transition-colors duration-300">
                  {CONTACT_DESCRIPTIONS[contact.label] ?? contact.handle}
                </p>
              </div>
              <div className="text-[#00ff99] group-hover:translate-x-3 group-hover:-translate-y-3 transition-transform duration-300">
                <ArrowUpRight size={40} />
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Spread the Word Section matching repo */}
      <div className="w-full max-w-2xl px-4 mt-20 flex flex-col items-center justify-center text-center">
        <h1 className="font-bold text-[30px] text-[#F4F6FB]">THANKS FOR VISITING!</h1>
        <h2 className="font-semibold text-base sm:text-lg font-mono text-[#00ff99] mt-1">
          INTERESTED? SHARE MY PORTFOLIO!
        </h2>
      </div>
    </main>
  );
}
