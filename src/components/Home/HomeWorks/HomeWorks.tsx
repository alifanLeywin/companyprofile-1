import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import proj1 from '../../../assets/images/gallery-1.webp';
import proj2 from '../../../assets/images/gallery-2.webp';
import proj3 from '../../../assets/images/gallery-3.webp';
import proj4 from '../../../assets/images/gallery-5.webp';
import proj5 from '../../../assets/images/swordman.webp';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { img: proj1, title: 'Odyssey', category: 'Game Environment' },
  { img: proj2, title: 'Neon Core', category: 'Concept Art' },
  { img: proj3, title: 'Starlight', category: 'VFX & Motion' },
  { img: proj4, title: 'Echoes', category: '3D World' },
  { img: proj5, title: 'The Wanderer', category: 'Character Design' },
];

export default function HomeWorks() {
  const horizontalRef = useRef<HTMLDivElement>(null);
  const horizontalWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (horizontalRef.current && horizontalWrapperRef.current) {
        const sections = gsap.utils.toArray('.horizontal-panel');
        
        // Ensure smooth horizontal scroll across the panels
        const totalWidth = horizontalRef.current.scrollWidth - window.innerWidth;
        const totalScrollDistance = totalWidth * 1.5;

        gsap.to(sections, {
          x: () => -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: horizontalWrapperRef.current,
            pin: true,
            scrub: 1,
            end: () => `+=${totalScrollDistance}`,
          }
        });
      }
    }, horizontalWrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={horizontalWrapperRef} className="overflow-hidden bg-[var(--color-bg)] py-20">
      
      {/* Title above the scroll */}
      <div className="px-6 md:px-12 lg:px-20 mb-12 text-center">
        <h2 className="font-[var(--font-primary)] text-[clamp(3rem,8vw,8rem)] font-medium text-[var(--color-text-primary)] leading-[0.9] tracking-tight">
          Designed for real use
        </h2>
      </div>

      <div ref={horizontalRef} className="flex h-[60vh] md:h-[70vh] items-center px-6 md:px-12 lg:px-20 gap-6 md:gap-10 w-max">
        
        {/* Project Panels */}
        {PROJECTS.map((proj, i) => (
          <div key={i} className="horizontal-panel w-[85vw] md:w-[45vw] h-full flex-shrink-0 relative group rounded-[2rem] overflow-hidden shadow-xl bg-black">
            <img 
              src={proj.img} 
              alt={proj.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
            
            {/* Content inside the card */}
            <div className="absolute top-0 left-0 p-8 w-full">
              <span className="font-[var(--font-primary)] font-semibold text-white mb-2 block">
                {proj.title}
              </span>
              <p className="font-[var(--font-primary)] text-sm text-white/80 max-w-[280px]">
                We leverage {proj.category.toLowerCase()} to create unforgettable digital experiences.
              </p>
            </div>
            
            {/* Optional indicator */}
            <div className="absolute bottom-8 right-8">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
