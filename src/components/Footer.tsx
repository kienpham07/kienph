import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 text-center mt-2 relative">
      <hr className="border-t border-gray-300/60 mb-8" />
      <div className="mb-4 flex justify-center items-center px-4">
        <Logo showDot={false} />
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center mt-14 px-8 max-w-7xl mx-auto">
        <div className="md:text-left mb-4 md:mb-0">
          <p className="font-bold text-[#F4F6FB]">{PROFILE.fullName}</p>
          <p className="text-[#F4F6FB]/75 text-sm">
            © {year} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>
        <div className="md:text-right z-10 flex flex-col gap-2 min-w-[140px]">
          {PROFILE.socials.map((social) => (
            <div key={social.label} className="flex justify-between items-center group">
              <a
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                className="flex-1 text-left hover:text-[#00ff99] transition-colors"
              >
                {social.label}
              </a>
              <ArrowUpRight
                className="text-[#00ff99] transition-transform duration-300 group-hover:translate-x-1 ml-2"
                size={20}
              />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
