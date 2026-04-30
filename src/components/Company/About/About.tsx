import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

import aboutImg from '../../../assets/images/about.webp';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          scrub: 0.8,
          pin: pinRef.current,
          anticipatePin: 1,
        },
      });

      // Phase 1: Reveal image from clip-path box → full viewport
      // Image is always full-size behind the clip mask
      tl.fromTo(imageBoxRef.current,
        { clipPath: 'inset(35% 20% 0% 20% round 24px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'none' }
      );

      // Fade text out as image expands
      tl.to(eyebrowRef.current, {
        opacity: 0, y: -20, duration: 0.35, ease: 'none',
      }, 0);
      tl.to(headingRef.current, {
        opacity: 0, y: -20, duration: 0.35, ease: 'none',
      }, 0.05);

      // Phase 2: After image fills, show stats + desc
      tl.fromTo(descRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'none' },
        0.7
      );
      tl.fromTo(statsRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'none' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="theme-light about-section relative bg-[var(--color-bg)] transition-colors duration-700" id="about">
      <div ref={pinRef} className="relative w-full h-screen overflow-hidden">
        {/* Text above image — visible initially */}
        <div className="absolute top-[8vh] md:top-[12vh] left-0 right-0 text-center z-10 px-8 pointer-events-none">
          <div
            ref={eyebrowRef}
            className="font-[var(--font-mono)] text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-accent)] mb-4"
          >
            About Us
          </div>
          <h2
            ref={headingRef}
            className="font-[var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] leading-tight tracking-tight max-w-3xl mx-auto"
          >
            We bring imagination to life
          </h2>
        </div>

        {/* Full-size image with clip-path mask (Zentry-style) */}
        <div
          ref={imageBoxRef}
          className="about__expand-img absolute inset-0"
          style={{ clipPath: 'inset(35% 20% 0% 20% round 24px)' }}
        >
          <img
            src={aboutImg}
            alt="Our world"
            className="media-fill"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

          {/* Tag */}
          <span className="absolute top-5 left-5 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full font-[var(--font-mono)] text-[0.7rem] tracking-[0.1em] uppercase text-white z-10">
            Our World
          </span>

          {/* Bottom content (appears after expand) */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-16 z-10 pointer-events-none">
            <p
              ref={descRef}
              className="text-sm md:text-base font-light leading-relaxed text-white/80 max-w-lg mb-8"
              style={{ opacity: 0 }}
            >
              We are a creative digital studio pushing the boundaries of interactive
              storytelling, immersive visuals, and cutting-edge technology. From concept
              art to full-scale digital experiences, we craft worlds that captivate and inspire.
            </p>

            <div ref={statsRef} className="flex gap-12 md:gap-16" style={{ opacity: 0 }}>
              {[
                { num: '150+', label: 'Projects Delivered' },
                { num: '98%', label: 'Client Satisfaction' },
                { num: '12', label: 'Awards Won' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-[var(--font-display)] text-2xl md:text-3xl font-bold text-white leading-none mb-1.5">
                    {stat.num}
                  </div>
                  <div className="font-[var(--font-mono)] text-[0.6rem] md:text-[0.65rem] tracking-[0.12em] uppercase text-white/50">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
