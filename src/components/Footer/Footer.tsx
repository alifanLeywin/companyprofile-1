import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoImg from '../../assets/images/logo.png';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_LINKS = {
  Explore: ['Technology', 'Journal'],
  About: ['Company', 'Careers', 'Beta Program'],
  Social: ['Instagram', 'X (Twitter)', 'YouTube'],
};

export default function Footer() {
  const newsletterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (newsletterRef.current) {
        gsap.fromTo(newsletterRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0,
            scrollTrigger: { trigger: newsletterRef.current, start: 'top 90%', end: 'top 70%', scrub: 1 },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="theme-blue bg-[var(--color-bg)] transition-colors duration-700 rounded-b-[2rem]">
      {/* Newsletter bar */}
      <div ref={newsletterRef} className="border-t border-b border-[var(--color-border)] py-6 px-8 md:px-20 lg:px-28">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="font-[var(--font-display)] text-sm font-semibold text-[var(--color-text-primary)]">
            Get the latest in your inbox
          </span>
          <span className="text-sm text-[var(--color-text-muted)]">Sign up to our newsletter</span>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-medium tracking-wider uppercase border border-[var(--color-border)] text-[var(--color-text-primary)] px-5 py-2.5 rounded-full hover:bg-white/10 transition-colors duration-200"
          >
            Subscribe
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>
      </div>

      <footer className="py-12 md:py-16 px-8 md:px-20 lg:px-28">
        <div className="max-w-6xl mx-auto">
          {/* Top — brand + link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-7 h-7 rounded-md overflow-hidden">
                  <img src={logoImg} alt="Studio" className="w-full h-full object-cover" />
                </div>
                <span className="font-[var(--font-display)] text-sm font-bold tracking-[0.12em] uppercase text-[var(--color-text-primary)]">
                  STUDIO
                </span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] mt-2 max-w-[200px]">
                The creative digital studio
              </p>
            </div>

            {/* Link columns */}
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-[var(--font-mono)] text-xs font-semibold tracking-wider uppercase text-[var(--color-text-primary)] mb-4">
                  {title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-[var(--color-border)]">
            <span className="font-[var(--font-mono)] text-[0.65rem] text-[var(--color-text-muted)] tracking-wider">
              © 2026 STUDIO Inc
            </span>
            <div className="flex gap-6">
              <a href="#" className="text-[0.65rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-[0.65rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-200">
                Privacy and Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
