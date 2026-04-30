import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Values.css';

gsap.registerPlugin(ScrollTrigger);

const VALUES = [
  {
    title: 'Craft over convention',
    description: 'We challenge the ordinary. Every project is an opportunity to push creative limits and deliver something that has never been seen before.',
  },
  {
    title: 'Stories that resonate',
    description: 'Great design begins with a great narrative. We embed meaning into every pixel, every frame, and every interaction to create lasting emotional impact.',
  },
  {
    title: 'Technology as art',
    description: "We don't just use technology — we wield it as a creative instrument. Real-time engines, AI, and interactive code become our paintbrushes.",
  },
  {
    title: 'Collaboration first',
    description: 'We share a vision. We exist to help each other get unblocked, move faster, and make better-informed creative decisions together.',
  },
  {
    title: 'Relentless quality',
    description: 'If it were easy, everyone would do it. Persistence through hard creative challenges will define our legacy and our success.',
  },
];

export default function Values() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'power4.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
        }
      );

      // Each value row (Staggered epic reveal)
      itemRefs.current.forEach((item, i) => {
        if (!item) return;
        gsap.fromTo(item,
          { opacity: 0, y: 50, rotateX: 10 },
          {
            opacity: 1, y: 0, rotateX: 0, duration: 1, ease: 'power3.out', delay: i * 0.1,
            scrollTrigger: { trigger: item, start: 'top 95%' },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-40 px-8 md:px-20 lg:px-28 bg-[var(--color-bg)] transition-colors duration-700" id="values">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-20 md:mb-32">
          <h2 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,5rem)] font-black text-[var(--color-text-primary)] leading-[1] tracking-tighter uppercase max-w-3xl">
            What we care about
          </h2>
          <div className="w-16 h-1 bg-[var(--color-accent)] mt-8" />
        </div>

        {/* Values list */}
        <div className="flex flex-col group/list">
          {VALUES.map((value, i) => (
            <div
              key={i}
              ref={(el) => { itemRefs.current[i] = el; }}
              className="values__item relative grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-4 md:gap-16 py-10 md:py-16 border-t border-[var(--color-border)] group cursor-pointer overflow-hidden hover:border-[var(--color-accent)] transition-colors duration-500"
            >
              {/* Animated Background on Hover */}
              <div className="absolute inset-0 bg-[var(--color-accent)]/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
              
              <div className="relative z-10 flex items-start gap-4 md:gap-8">
                <span className="font-[var(--font-mono)] text-sm md:text-base font-bold text-[var(--color-accent)] mt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                  0{i + 1}
                </span>
                <h3 className="font-[var(--font-display)] text-2xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-none uppercase tracking-tight group-hover:translate-x-4 transition-transform duration-500 ease-out">
                  {value.title}
                </h3>
              </div>
              <p className="relative z-10 text-base md:text-lg font-light leading-relaxed text-[var(--color-text-secondary)] md:group-hover:text-[var(--color-text-primary)] transition-colors duration-500 max-w-md">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
