import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroVideo from '../../../assets/videos/hero-1.mp4';

gsap.registerPlugin(ScrollTrigger);

interface HomeHeroProps {
  animate?: boolean;
}

export default function HomeHero({ animate = false }: HomeHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const textWrapperRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  // 1. Entrance Animation
  useEffect(() => {
    if (animate && heroTitleRef.current) {
      gsap.fromTo(heroTitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.2 }
      );
      gsap.fromTo(subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 }
      );
      gsap.fromTo(videoBoxRef.current,
        { scale: 0.95, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.5 }
      );
    }
  }, [animate]);

  // 2. Scroll-driven Expand Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: pinRef.current,
          anticipatePin: 1,
        },
      });

      // Expand the video box to full screen
      tl.fromTo(videoBoxRef.current,
        { clipPath: 'inset(45% 5% -10% 5% round 48px)' }, // Starts as a rounded box at the bottom half
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'none' }
      );

      // Fade out the entire text wrapper while expanding
      if (textWrapperRef.current) {
        tl.to(textWrapperRef.current, { opacity: 0, y: -50, duration: 0.5, ease: 'none' }, 0);
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-[var(--color-bg)]">
      <div ref={pinRef} className="relative w-full h-screen overflow-hidden">

        {/* Texts container - Positioned at top center */}
        <div ref={textWrapperRef} className="absolute top-[18vh] md:top-[22vh] left-0 right-0 z-20 flex flex-col items-center px-6">
          <div ref={subtitleRef} className="text-center mb-6 opacity-0">
            <p className="font-[var(--font-primary)] text-sm md:text-base text-[var(--color-text-secondary)] font-medium">
              The creative digital studio
            </p>
            <p className="font-[var(--font-primary)] text-xs md:text-sm text-[var(--color-text-muted)]">
              Building the future since 2026
            </p>
          </div>

          <h1
            ref={heroTitleRef}
            className="font-[var(--font-primary)] text-[clamp(4rem,10vw,12rem)] font-medium text-[var(--color-text-primary)] leading-[0.9] tracking-tight text-center opacity-0"
          >
            Say hello to Studio
          </h1>
        </div>

        {/* Video Box (Starts clipped, expands to full) */}
        <div
          ref={videoBoxRef}
          className="absolute inset-0 w-full h-full bg-black z-10 opacity-0"
          style={{ clipPath: 'inset(45% 5% -10% 5% round 48px)' }}
        >
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={heroVideo}
            autoPlay muted loop playsInline
          />
          {/* Pill button stays centered near the bottom of the video */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30">
            <button className="bg-[var(--color-accent)] text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-[var(--font-primary)] font-medium text-sm md:text-base hover:scale-105 transition-transform duration-300">
              Play Showreel
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
