import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';

const NAV_LINKS = [
  { to: '/#about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => {
    if (to === '/#about') return pathname === '/' && hash === '#about';
    if (to === '/projects') return pathname.startsWith('/projects');
    return pathname === to;
  };

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (hash) {
        window.history.replaceState(null, '', '/');
      }
    } else {
      navigate('/');
    }
  };

  const handleAboutClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (pathname === '/') {
      const target = document.getElementById('about');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', '/#about');
      }
    } else {
      navigate('/#about');
    }
  };

  const renderLinks = (scrolledStyle: boolean) =>
    NAV_LINKS.map((link) => {
      const active = isActive(link.to);
      const sizeClass = scrolledStyle ? 'text-sm px-4 py-1.5' : 'font-mono text-base md:text-[1.05rem] px-5 py-2';
      const activeClass = scrolledStyle
        ? active
          ? 'bg-[#00ff99] text-[#100e1b]'
          : ''
        : active
          ? 'text-[#00ff99] hover:text-[#100e1b]'
          : '';

      if (link.to === '/#about') {
        return (
          <a
            key={link.to}
            href="/#about"
            onClick={handleAboutClick}
            className={`nav-item ${sizeClass} ${activeClass}`}
          >
            {link.label}
          </a>
        );
      }

      return (
        <Link key={link.to} to={link.to} className={`nav-item ${sizeClass} ${activeClass}`}>
          {link.label}
        </Link>
      );
    });

  return (
    <header>
      {/* Desktop full-width top bar */}
      <div
        className={`fixed top-0 w-full z-50 transition-all duration-300 hidden md:block ${
          scrolled ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="w-full px-6 md:px-16 py-5 flex justify-between items-center">
          <Link to="/" onClick={handleHomeClick} aria-label="Home">
            <Logo />
          </Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-4">
            {renderLinks(false)}
          </nav>
        </div>
      </div>

      {/* Desktop centered frosted-glass pill on scroll */}
      <div
        className={`fixed top-3 w-full z-50 transition-all duration-300 hidden md:flex justify-center items-center ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        <div className="backdrop-blur rounded-full">
          <nav
            aria-label="Primary scrolled"
            className="flex items-center gap-1 p-1 rounded-full bg-white/20 text-[#F4F6FB]"
          >
            <Link
              to="/"
              onClick={handleHomeClick}
              aria-label="Home"
              className="group nav-item pl-5 pr-3 py-1.5 inline-flex items-center justify-center"
            >
              <Logo compact />
            </Link>
            {renderLinks(true)}
          </nav>
        </div>
      </div>

      {/* Mobile top centered logo */}
      <div
        className={`fixed top-0 w-full z-50 flex justify-center items-center md:hidden transition-all duration-300 ${
          scrolled ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100'
        }`}
      >
        <Link to="/" onClick={handleHomeClick} aria-label="Home" className="py-4">
          <Logo />
        </Link>
      </div>

      {/* Mobile centered frosted-glass pill on scroll */}
      <div
        className={`fixed top-3 w-full z-50 flex justify-center items-center md:hidden transition-all duration-300 ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        <div className="backdrop-blur rounded-full">
          <nav
            aria-label="Mobile primary"
            className="flex items-center gap-1 p-1 rounded-full bg-white/20 text-[#F4F6FB]"
          >
            <Link
              to="/"
              onClick={handleHomeClick}
              aria-label="Home"
              className="group nav-item pl-5 pr-3 py-1.5 inline-flex items-center justify-center"
            >
              <Logo compact />
            </Link>
            {renderLinks(true)}
          </nav>
        </div>
      </div>
    </header>
  );
}
