import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Reuse one of the high-quality cinematic videos for maximum impact
import careersBgVideo from '../../../assets/videos/hero-2.mp4';

gsap.registerPlugin(ScrollTrigger);

interface CareersHeroProps {
  animate?: boolean;
}

export default function CareersHero({ animate = false }: CareersHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial hidden states
    gsap.set('.hero-word', { y: 150, opacity: 0, rotate: 10 });
    gsap.set(marqueeRef.current, { opacity: 0 });
    gsap.set(videoRef.current, { scale: 1.2 });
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
      .to(marqueeRef.current, { opacity: 1, duration: 1 }, '-=0.5');

    // Infinite Marquee Animation
    gsap.to('.marquee-track', {
      xPercent: -50,
      ease: 'none',
      duration: 15,
      repeat: -1,
    });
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
          src={careersBgVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Dynamic Vibrant Overlay - Mixing Deep Blue and Violet for Careers branding */}
        <div 
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-t from-black via-[#1a0b2e]/40 to-black/60 mix-blend-multiply" 
        />
        {/* Grain overlay for premium texture */}
        <div className="absolute inset-0 bg-black/20" style={{ backdropFilter: 'contrast(1.1) brightness(0.9)' }} />
      </div>

      {/* 2. Infinite Marquee Background (Behind Main Text) */}
      <div ref={marqueeRef} className="absolute top-1/3 left-0 w-full overflow-hidden z-10 opacity-30 pointer-events-none transform -rotate-2">
        <div className="marquee-track flex whitespace-nowrap w-max font-[var(--font-display)] text-[10vw] font-black text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)' }}>
          <span>JOIN THE REVOLUTION &nbsp;&bull;&nbsp; BUILD THE FUTURE &nbsp;&bull;&nbsp; JOIN THE REVOLUTION &nbsp;&bull;&nbsp; BUILD THE FUTURE &nbsp;&bull;&nbsp;</span>
          <span>JOIN THE REVOLUTION &nbsp;&bull;&nbsp; BUILD THE FUTURE &nbsp;&bull;&nbsp; JOIN THE REVOLUTION &nbsp;&bull;&nbsp; BUILD THE FUTURE &nbsp;&bull;&nbsp;</span>
        </div>
      </div>

      {/* 3. Massive Foreground Typography */}
      <div ref={titleContainerRef} className="relative z-20 px-6 max-w-[1400px] w-full mx-auto">
        <div className="overflow-hidden">
          <h1 className="hero-word font-[var(--font-display)] text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter text-white uppercase font-black origin-bottom-left">
            SHAPE
          </h1>
        </div>
        <div className="overflow-hidden flex items-center gap-4 md:gap-8">
          <h1 className="hero-word font-[var(--font-display)] text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter text-[var(--color-accent)] uppercase font-black origin-bottom-left">
            THE
          </h1>
          {/* Animated decorative line */}
          <div className="hero-word hidden md:block h-[10px] bg-white flex-1 max-w-sm rounded-full mt-4" />
        </div>
        <div className="overflow-hidden">
          <h1 className="hero-word font-[var(--font-display)] text-[clamp(4rem,10vw,12rem)] leading-[0.85] tracking-tighter text-white uppercase font-black origin-bottom-left">
            FUTURE.
          </h1>
        </div>

        <div className="overflow-hidden mt-8 max-w-xl">
          <p className="hero-word font-[var(--font-primary)] text-lg md:text-2xl text-white/80 font-light leading-relaxed">
            We don't just write code and push pixels. We build immersive worlds, design digital symphonies, and engineer the impossible.
          </p>
        </div>
      </div>

    </section>
  );
}
