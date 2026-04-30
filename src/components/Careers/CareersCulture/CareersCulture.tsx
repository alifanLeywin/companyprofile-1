import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import cultureImg from '../../../assets/images/gallery-4.webp';

gsap.registerPlugin(ScrollTrigger);

export default function CareersCulture() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text
      gsap.fromTo(textRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      );

      // Animate image with a parallax effect
      gsap.fromTo(imgRef.current,
        { y: 100, scale: 1.1 },
        {
          y: 0,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24 md:py-40 px-6 bg-[var(--color-bg)]">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left: Text */}
        <div ref={textRef} className="flex-1 space-y-8">
          <h2 className="font-[var(--font-display)] text-4xl md:text-6xl lg:text-7xl font-bold text-white uppercase tracking-tight leading-[1.1]">
            More than <br /> just <span className="text-[var(--color-blue)]">work.</span>
          </h2>
          <div className="space-y-6 font-[var(--font-primary)] text-lg text-[var(--color-text-secondary)] max-w-xl">
            <p>
              At Studio, we believe that the best work comes from people who are supported, inspired, and given the freedom to explore their craziest ideas.
            </p>
            <p>
              We operate on a foundation of trust and autonomy. Whether you're working from our London hub, a cafe in Tokyo, or your living room, you have the flexibility to work where you feel most creative.
            </p>
          </div>

          {/* Perks list */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-white/10 text-white font-[var(--font-primary)] font-medium">
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              Remote-first culture
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              Unlimited learning budget
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              Mental health support
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              Annual global retreats
            </li>
          </ul>
        </div>

        {/* Right: Image */}
        <div className="flex-1 w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden relative">
          <div 
            ref={imgRef} 
            className="absolute inset-[-10%] w-[120%] h-[120%]"
          >
            <img 
              src={cultureImg} 
              alt="Studio Culture" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
