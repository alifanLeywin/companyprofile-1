import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import journalVideo from '../../../assets/videos/hero-3.mp4';

gsap.registerPlugin(ScrollTrigger);

interface JournalHeroProps {
  animate?: boolean;
}

export default function JournalHero({ animate = false }: JournalHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial hidden states
    gsap.set('.hero-word', { y: 150, opacity: 0, rotate: 10 });
    gsap.set(videoRef.current, { scale: 1.2 });
    gsap.set(bottomNavRef.current, { y: 20, opacity: 0 });
  }, []);

  useEffect(() => {
    if (!animate) return;
    
    const tl = gsap.timeline();
    // Epic cinematic entrance
    tl.to(videoRef.current, { scale: 1, duration: 2, ease: 'power3.out' })
      .to('.hero-word', { 
        y: 0, 
        opacity: 1, 
        rotate: 0, 
        duration: 1.2, 
        stagger: 0.15, 
        ease: 'back.out(1.2)' 
      }, '-=1.5')
      .to(bottomNavRef.current, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.8');
  }, [animate]);

  // Scroll Parallax & Zoom Effects
  useEffect(() => {
    const ctx = gsap.context(() => {
      // As user scrolls down, video scales up and darkens
      gsap.to(videoRef.current, {
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(overlayRef.current, {
        opacity: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Text moves up faster than scroll (Parallax)
      gsap.to(titleContainerRef.current, {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen flex flex-col justify-end overflow-hidden bg-black pb-20 md:pb-32">
      
      {/* 1. Epic Cinematic Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-80"
          src={journalVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dynamic Vibrant Overlay */}
        <div 
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-t from-black via-[#0a0f1a]/40 to-black/60 mix-blend-multiply" 
        />
        {/* Grain overlay for premium texture */}
        <div className="absolute inset-0 bg-black/20" style={{ backdropFilter: 'contrast(1.1) brightness(0.9)' }} />
      </div>

      {/* 2. Massive Foreground Typography */}
      <div ref={titleContainerRef} className="relative z-20 px-6 max-w-[1400px] w-full mx-auto">
        <div className="overflow-hidden">
          <h1 className="hero-word font-[var(--font-display)] text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter text-[var(--color-accent)] uppercase font-black origin-bottom-left">
            THE
          </h1>
        </div>
        <div className="overflow-hidden flex items-center gap-4 md:gap-8">
          <h1 className="hero-word font-[var(--font-display)] text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter text-white uppercase font-black origin-bottom-left">
            DIGITAL
          </h1>
        </div>
        <div className="overflow-hidden flex items-center gap-4 md:gap-8">
          <h1 className="hero-word font-[var(--font-display)] text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter text-white uppercase font-black origin-bottom-left">
            JOURNAL.
          </h1>
          {/* Animated decorative line */}
          <div className="hero-word hidden md:block h-[10px] bg-[var(--color-accent)] flex-1 max-w-[200px] rounded-full mt-4" />
        </div>

        <div className="overflow-hidden mt-8 max-w-xl">
          <p className="hero-word font-[var(--font-primary)] text-lg md:text-2xl text-white/80 font-light leading-relaxed">
            Exploring how AI, design, and engineering are reshaping the way humans interact with tomorrow.
          </p>
        </div>
      </div>

      {/* 3. Bottom Information */}
      <div 
        ref={bottomNavRef}
        className="absolute bottom-0 left-0 right-0 z-20 flex flex-col md:flex-row justify-between items-start md:items-end p-8 md:p-12 font-[var(--font-mono)] text-xs tracking-wider uppercase text-white/50"
      >
        <div className="flex flex-col gap-2 mb-6 md:mb-0">
          <span className="text-[var(--color-accent)] font-bold">Featured Insights</span>
          <span className="text-white">Curated Articles</span>
        </div>
        <div className="flex flex-col gap-2 md:text-right">
          <span className="text-[var(--color-accent)] font-bold">Updated</span>
          <span className="text-white">Monthly</span>
        </div>
      </div>

    </section>
  );
}

