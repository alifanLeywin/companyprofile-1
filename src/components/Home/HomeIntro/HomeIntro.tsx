import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import introVideo from '../../../assets/videos/hero-2.mp4';

gsap.registerPlugin(ScrollTrigger);

export default function HomeIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (videoRef.current) {
        gsap.fromTo(videoRef.current,
          { scale: 0.95, opacity: 0, y: 40 },
          {
            scale: 1, opacity: 1, y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: videoRef.current,
              start: 'top 85%',
            }
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-20 z-10 relative flex flex-col items-center">
      <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
        <h2 className="font-[var(--font-primary)] text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-snug text-[var(--color-text-primary)]">
          Our <span className="underline decoration-1 underline-offset-4">Immersive Craft</span> enables Studio to distill millions of human emotions into its digital worlds, unlocking profound web experiences.
        </h2>
      </div>

      <div 
        ref={videoRef}
        className="w-full max-w-[1200px] aspect-[16/9] relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-black shadow-2xl"
      >
        <video 
          className="absolute inset-0 w-full h-full object-cover"
          src={introVideo}
          autoPlay muted loop playsInline
        />
        {/* Caption like in screenshot 2 */}
        <div className="absolute bottom-6 left-6 flex items-center gap-2 z-10 text-white/80">
          <span className="w-2 h-2 rounded-full bg-white/80"></span>
          <span className="font-[var(--font-primary)] text-sm font-medium">Digital Craft in action</span>
        </div>
      </div>
    </section>
  );
}
