import { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import './Navbar.css';

import entranceImg from '../../assets/images/entrance.webp';
import musicFile from '../../assets/music/music.mp3';

const NAV_LINKS = ['Home', 'Company', 'Careers', 'Journal'];

interface NavbarProps {
  animate?: boolean;
}

export default function Navbar({ animate = false }: NavbarProps) {
  const pillRef = useRef<HTMLDivElement>(null);
  const expandRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const featuredRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Entrance animation
  useEffect(() => {
    gsap.set(pillRef.current, { opacity: 0, y: -20 });
  }, []);

  useEffect(() => {
    if (!animate) return;
    gsap.to(pillRef.current, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.2,
    });
  }, [animate]);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const toggleMusic = useCallback(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const scrollTimeoutRef = useRef<number | null>(null);
  const isScrollingRef = useRef(false);

  // Hide on scroll, show on stop
  useEffect(() => {
    if (isOpen) return;

    const handleScroll = () => {
      // If we just started scrolling, trigger the hide animation exactly ONCE
      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        if (pillRef.current && !isOpen) {
          gsap.to(pillRef.current, { y: -100, opacity: 0, duration: 0.4, ease: 'power3.out', overwrite: true });
        }
      }

      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = window.setTimeout(() => {
        isScrollingRef.current = false;
        if (pillRef.current && !isOpen) {
          gsap.to(pillRef.current, { y: 0, opacity: 1, duration: 0.5, ease: 'power4.out', overwrite: true });
        }
      }, 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [isOpen]);

  // Expand/collapse
  useEffect(() => {
    if (tlRef.current) tlRef.current.kill();
    if (!expandRef.current || !pillRef.current) return;

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (isOpen) {
      const pillRect = pillRef.current.getBoundingClientRect();
      
      // Calculate the target height dynamically
      gsap.set(expandRef.current, {
        display: 'block',
        width: pillRect.width,
        height: 'auto',
        left: '50%',
        xPercent: -50,
        top: pillRect.top,
      });
      const targetHeight = expandRef.current.offsetHeight;

      // Reset to starting pill dimensions
      gsap.set(expandRef.current, {
        height: pillRect.height,
        borderRadius: window.innerWidth > 768 ? '0.75rem' : '0.8rem', // Matches md:rounded-xl and rounded-[0.8rem]
        opacity: 1,
      });

      tl.set(pillRef.current, { opacity: 0 })
        .to(expandRef.current, {
          height: targetHeight,
          borderRadius: window.innerWidth > 768 ? '1.5rem' : '1.2rem', // Smoother larger radius when expanded
          duration: 0.6,
          ease: 'power4.inOut', // Very smooth professional ease
        })
        .to(backdropRef.current, { opacity: 1, duration: 0.3 }, 0.2);

      // Stagger links
      linkRefs.current.forEach((link, i) => {
        if (link) {
          gsap.set(link, { opacity: 0, y: 20 });
          tl.to(link, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.3 + i * 0.05);
        }
      });

      if (featuredRef.current) {
        gsap.set(featuredRef.current, { opacity: 0, y: 20 });
        tl.to(featuredRef.current, { opacity: 1, y: 0, duration: 0.4 }, 0.4);
      }
      if (footerRef.current) {
        gsap.set(footerRef.current, { opacity: 0 });
        tl.to(footerRef.current, { opacity: 1, duration: 0.4 }, 0.45);
      }
    } else {
      const pillRect = pillRef.current.getBoundingClientRect();

      tl.to([...linkRefs.current.filter(Boolean), featuredRef.current, footerRef.current], {
        opacity: 0, y: -10, duration: 0.2, ease: 'power2.in',
      })
        .to(expandRef.current, {
          height: pillRect.height,
          borderRadius: window.innerWidth > 768 ? '0.75rem' : '0.8rem',
          duration: 0.5,
          ease: 'power4.inOut',
        })
        .to(backdropRef.current, { opacity: 0, duration: 0.3 }, '<')
        .set(expandRef.current, { display: 'none' })
        .set(pillRef.current, { opacity: 1 });
    }
  }, [isOpen]);

  return (
    <>
      <audio ref={audioRef} src={musicFile} loop preload="auto" />

      {/* Floating Pill / Bar */}
      <div
        ref={pillRef}
        className="navbar-pill fixed top-4 md:top-6 left-1/2 z-[201] flex items-center justify-between w-[92vw] lg:w-[96vw] max-w-[1400px] bg-white rounded-[0.8rem] md:rounded-xl px-4 py-3 md:px-6 md:py-3.5"
        style={{ transform: 'translateX(-50%)' }}
      >
        {/* Left Side */}
        <div className="flex items-center gap-6 lg:gap-10">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <span className="font-[var(--font-display)] text-lg md:text-2xl font-black tracking-wider uppercase text-black whitespace-nowrap mt-1">
              STUDIO
            </span>
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5 lg:gap-8">
          {/* Desktop Links (Right) */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Music Toggle */}
            <button
              onClick={toggleMusic}
              className="p-2 md:p-2.5 text-black hover:text-[var(--color-accent)] transition-colors"
              aria-label="Toggle music"
            >
              {isPlaying ? (
                <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              ) : (
                <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={toggleMenu}
              className="flex flex-col gap-[4px] md:gap-[5px] p-2 md:p-2.5 cursor-pointer flex-shrink-0 group"
              aria-label="Toggle menu"
              type="button"
            >
              <span className={`navbar-hamburger-line block w-4 md:w-5 h-[1.5px] bg-black transition-all duration-300 group-hover:bg-[var(--color-accent)] ${isOpen ? 'translate-y-[5.5px] md:translate-y-[6.5px] rotate-45' : ''}`} />
              <span className={`navbar-hamburger-line block w-4 md:w-5 h-[1.5px] bg-black transition-all duration-300 group-hover:bg-[var(--color-accent)] ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`navbar-hamburger-line block w-4 md:w-5 h-[1.5px] bg-black transition-all duration-300 group-hover:bg-[var(--color-accent)] ${isOpen ? '-translate-y-[5.5px] md:-translate-y-[6.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Expanding panel */}
      <div
        ref={expandRef}
        className="navbar-expand fixed z-[200] bg-white overflow-hidden hidden"
        style={{ boxShadow: '0 8px 60px rgba(0,0,0,0.2)' }}
      >
        {/* Header row (Perfectly matches pillRef layout) */}
        <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-3.5">
          <div className="flex items-center gap-6 lg:gap-10">
            <span className="font-[var(--font-display)] text-lg md:text-2xl font-black tracking-wider uppercase text-black whitespace-nowrap mt-1">
              STUDIO
            </span>
          </div>
          
          <div className="flex items-center gap-5 lg:gap-8">
            <div className="flex items-center gap-2 md:gap-4">
              {/* Music Toggle */}
              <button
                onClick={toggleMusic}
                className="p-2 md:p-2.5 text-black hover:text-[var(--color-accent)] transition-colors"
                aria-label="Toggle music"
              >
                {isPlaying ? (
                  <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </svg>
                )}
              </button>
              
              {/* Close Button */}
              <button onClick={closeMenu} className="flex flex-col gap-[4px] md:gap-[5px] p-2 md:p-2.5 cursor-pointer flex-shrink-0 group" aria-label="Close menu" type="button">
                <span className="block w-4 md:w-5 h-[1.5px] bg-black translate-y-[5.5px] md:translate-y-[6.5px] rotate-45 transition-transform duration-300 group-hover:scale-110" />
                <span className="block w-4 md:w-5 h-[1.5px] bg-black opacity-0" />
                <span className="block w-4 md:w-5 h-[1.5px] bg-black -translate-y-[5.5px] md:-translate-y-[6.5px] -rotate-45 transition-transform duration-300 group-hover:scale-110" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 pb-6 pt-4">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((label, i) => {
              const path = label === 'Home' ? '/' : `/${label.toLowerCase()}`;
              return (
                <Link
                  key={label}
                  to={path}
                  className="navbar-expand__link text-lg font-medium text-black py-2 hover:text-black/50 transition-colors duration-200"
                  onClick={closeMenu}
                  // We can't put ref directly on Link if it's not forwarded properly, 
                  // but React Router v6 Link supports refs. Wait, to be safe, wrap in a div or just use a normal ref.
                >
                  <span ref={(el) => { linkRefs.current[i] = el as unknown as HTMLAnchorElement; }}>
                    {label}
                  </span>
                </Link>
              );
            })}
          </div>

          <div ref={featuredRef} className="rounded-xl overflow-hidden relative hidden md:block" style={{ aspectRatio: '16/10' }}>
            <img src={entranceImg} alt="Our Story" className="media-fill" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full" />
              <span className="font-[var(--font-mono)] text-xs font-medium text-white tracking-wide">Our story</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div ref={footerRef} className="flex justify-between items-center px-8 py-4 border-t border-black/5">
          <span className="font-[var(--font-mono)] text-[0.65rem] text-black/40 tracking-wide">The creative digital studio</span>
          <span className="font-[var(--font-mono)] text-[0.65rem] text-black/40 tracking-wide hidden sm:block">Launching 2026</span>
          <span className="font-[var(--font-mono)] text-[0.65rem] text-black/40 tracking-wide">Beta Application</span>
        </div>
      </div>

      {/* Backdrop */}
      <div
        ref={backdropRef}
        className={`navbar-backdrop fixed inset-0 z-[199] bg-black/50 opacity-0 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        onClick={closeMenu}
      />
    </>
  );
}
