import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Manifesto.css';

import gallery1 from '../../../assets/images/gallery-1.webp';
import gallery2 from '../../../assets/images/gallery-2.webp';
import gallery3 from '../../../assets/images/gallery-3.webp';
import gallery5 from '../../../assets/images/gallery-5.webp';
import swordman from '../../../assets/images/swordman.webp';
import stones from '../../../assets/images/stones.webp';

gsap.registerPlugin(ScrollTrigger);

const CAROUSEL_IMAGES = [
  { src: gallery1, label: 'Character Design' },
  { src: stones, label: 'Texture Work' },
  { src: gallery2, label: 'Environment Art' },
  { src: swordman, label: 'Hero Concept' },
  { src: gallery3, label: 'VFX Compositing' },
  { src: gallery5, label: 'Final Render' },
];

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Large text scrubs in
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          scrollTrigger: { trigger: textRef.current, start: 'top 85%', end: 'top 35%', scrub: 1 },
        }
      );

      // Horizontal carousel scroll — scrubbed to vertical scroll
      if (trackRef.current && carouselRef.current) {
        const totalWidth = trackRef.current.scrollWidth - carouselRef.current.offsetWidth;
        gsap.to(trackRef.current, {
          x: -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 60%',
            end: `+=${totalWidth}`,
            scrub: 1.5,
            pin: false,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[var(--color-bg)] overflow-hidden transition-colors duration-700" id="manifesto">
      {/* Large manifesto text */}
      <div className="px-8 md:px-20 lg:px-28 max-w-6xl mx-auto mb-20 md:mb-28">
        <p
          ref={textRef}
          className="font-[var(--font-display)] text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] leading-snug tracking-tight"
        >
          While most studios chase trends, we're building the opposite — timeless
          digital craft that gives your brand a soul. We believe every project should feel
          like a masterpiece, filled with intention, creativity, and the details
          that make it unforgettable.
        </p>
      </div>

      {/* Horizontal scrolling image carousel */}
      <div ref={carouselRef} className="manifesto__carousel relative">
        <div ref={trackRef} className="manifesto__carousel-track flex gap-5 px-8 md:px-20 lg:px-28">
          {CAROUSEL_IMAGES.map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 relative rounded-xl overflow-hidden group"
              style={{ width: '300px', height: '380px' }}
            >
              <img src={img.src} alt={img.label} className="media-fill transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-[var(--font-mono)] text-xs tracking-wider uppercase text-white">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
