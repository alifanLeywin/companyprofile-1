import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

import gallery1 from '../../../assets/images/gallery-1.webp';
import gallery2 from '../../../assets/images/gallery-2.webp';
import gallery3 from '../../../assets/images/gallery-3.webp';
import gallery4 from '../../../assets/images/gallery-4.webp';
import gallery5 from '../../../assets/images/gallery-5.webp';
import swordman from '../../../assets/images/swordman.webp';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [
  { src: gallery4, label: 'World Design' },
  { src: gallery1, label: 'Character Art' },
  { src: swordman, label: 'Swordmaster' },
  { src: gallery2, label: 'Environments' },
  { src: gallery3, label: 'Concept Art' },
  { src: gallery5, label: 'Visual FX' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Epic text reveal for header
      gsap.fromTo(headerRef.current, 
        { y: 80, opacity: 0, scale: 0.95 }, 
        {
          y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power4.out",
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
        }
      );

      // Advanced Item reveal with clip-path
      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        
        gsap.fromTo(item,
          { clipPath: 'inset(20% 10% 20% 10% round 24px)', scale: 0.9 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 12px)',
            scale: 1,
            ease: "power3.inOut",
            scrollTrigger: { 
              trigger: item, 
              start: 'top 95%', 
              end: 'top 40%', 
              scrub: 1 
            },
          }
        );
      });

      // Internal Parallax for images
      imageRefs.current.forEach((img) => {
        if (!img) return;
        gsap.fromTo(img,
          { yPercent: -15, scale: 1.1 },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });

      // Liquid Distortion based on scroll velocity
      const feDisplacementMap = document.querySelector('#liquid-displacement');
      if (feDisplacementMap) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            // Cap velocity to avoid breaking the image entirely
            const strength = Math.min(Math.abs(velocity) / 200, 30);
            
            // Animate the scale of the displacement map
            gsap.to(feDisplacementMap, {
              attr: { scale: strength },
              duration: 0.2,
              ease: 'power2.out',
              overwrite: true,
            });

            // Return to 0 smoothly when scrolling stops
            gsap.to(feDisplacementMap, {
              attr: { scale: 0 },
              duration: 0.8,
              delay: 0.1, // only start decaying after a tiny delay
              ease: 'power2.out',
              overwrite: 'auto',
            });
          }
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 md:px-20 lg:px-28 bg-[var(--color-bg)] overflow-hidden transition-colors duration-700" id="gallery">
      {/* SVG Filter for Liquid Distortion */}
      <svg className="hidden">
        <defs>
          <filter id="liquid">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap id="liquid-displacement" in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div ref={headerRef} className="max-w-6xl mx-auto text-center mb-14 md:mb-20">
        <div className="font-[var(--font-mono)] text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4">
          Portfolio
        </div>
        <h2 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,5rem)] font-black text-[var(--color-text-primary)] leading-tight tracking-tighter uppercase">
          Selected works
        </h2>
      </div>

      {/* Row 1: large hero + 2 stacked */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div
          ref={(el) => { itemRefs.current[0] = el; }}
          className="gallery__item relative overflow-hidden cursor-pointer md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto group"
          style={{ minHeight: undefined }}
        >
          <img ref={(el) => { imageRefs.current[0] = el; }} src={GALLERY_ITEMS[0].src} alt={GALLERY_ITEMS[0].label} className="media-fill transition-transform duration-1000 group-hover:scale-105" style={{ filter: 'url(#liquid)' }} loading="lazy" />
          <div className="gallery__item-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-end p-8">
            <span className="font-[var(--font-display)] text-2xl font-bold tracking-wide uppercase text-white translate-y-4 transition-transform duration-500 group-hover:translate-y-0">{GALLERY_ITEMS[0].label}</span>
          </div>
        </div>
        <div
          ref={(el) => { itemRefs.current[1] = el; }}
          className="gallery__item relative overflow-hidden cursor-pointer aspect-[3/2] md:aspect-auto group"
          style={{ minHeight: undefined }}
        >
          <img ref={(el) => { imageRefs.current[1] = el; }} src={GALLERY_ITEMS[1].src} alt={GALLERY_ITEMS[1].label} className="media-fill transition-transform duration-1000 group-hover:scale-105" style={{ filter: 'url(#liquid)' }} loading="lazy" />
          <div className="gallery__item-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-end p-6">
            <span className="font-[var(--font-display)] text-xl font-bold tracking-wide uppercase text-white translate-y-4 transition-transform duration-500 group-hover:translate-y-0">{GALLERY_ITEMS[1].label}</span>
          </div>
        </div>
        <div
          ref={(el) => { itemRefs.current[2] = el; }}
          className="gallery__item relative overflow-hidden cursor-pointer aspect-[3/2] md:aspect-auto group"
          style={{ minHeight: undefined }}
        >
          <img ref={(el) => { imageRefs.current[2] = el; }} src={GALLERY_ITEMS[2].src} alt={GALLERY_ITEMS[2].label} className="media-fill transition-transform duration-1000 group-hover:scale-105" style={{ filter: 'url(#liquid)' }} loading="lazy" />
          <div className="gallery__item-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-end p-6">
            <span className="font-[var(--font-display)] text-xl font-bold tracking-wide uppercase text-white translate-y-4 transition-transform duration-500 group-hover:translate-y-0">{GALLERY_ITEMS[2].label}</span>
          </div>
        </div>
      </div>

      {/* Row 2: wide + single */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div
          ref={(el) => { itemRefs.current[3] = el; }}
          className="gallery__item relative overflow-hidden cursor-pointer md:col-span-2 aspect-[4/3] md:aspect-auto group"
          style={{ minHeight: undefined }}
        >
          <img ref={(el) => { imageRefs.current[3] = el; }} src={GALLERY_ITEMS[3].src} alt={GALLERY_ITEMS[3].label} className="media-fill transition-transform duration-1000 group-hover:scale-105" style={{ filter: 'url(#liquid)' }} loading="lazy" />
          <div className="gallery__item-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-end p-8">
            <span className="font-[var(--font-display)] text-2xl font-bold tracking-wide uppercase text-white translate-y-4 transition-transform duration-500 group-hover:translate-y-0">{GALLERY_ITEMS[3].label}</span>
          </div>
        </div>
        <div
          ref={(el) => { itemRefs.current[4] = el; }}
          className="gallery__item relative overflow-hidden cursor-pointer aspect-[3/2] md:aspect-auto group"
          style={{ minHeight: undefined }}
        >
          <img ref={(el) => { imageRefs.current[4] = el; }} src={GALLERY_ITEMS[4].src} alt={GALLERY_ITEMS[4].label} className="media-fill transition-transform duration-1000 group-hover:scale-105" style={{ filter: 'url(#liquid)' }} loading="lazy" />
          <div className="gallery__item-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-end p-6">
            <span className="font-[var(--font-display)] text-xl font-bold tracking-wide uppercase text-white translate-y-4 transition-transform duration-500 group-hover:translate-y-0">{GALLERY_ITEMS[4].label}</span>
          </div>
        </div>
      </div>

      {/* Row 3: single full width */}
      <div className="max-w-6xl mx-auto">
        <div
          ref={(el) => { itemRefs.current[5] = el; }}
          className="gallery__item relative overflow-hidden cursor-pointer aspect-video md:aspect-auto group"
          style={{ minHeight: undefined }}
        >
          <img ref={(el) => { imageRefs.current[5] = el; }} src={GALLERY_ITEMS[5].src} alt={GALLERY_ITEMS[5].label} className="media-fill transition-transform duration-1000 group-hover:scale-105" style={{ filter: 'url(#liquid)' }} loading="lazy" />
          <div className="gallery__item-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 flex items-end p-10">
            <span className="font-[var(--font-display)] text-3xl font-bold tracking-wide uppercase text-white translate-y-6 transition-transform duration-500 group-hover:translate-y-0">{GALLERY_ITEMS[5].label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
