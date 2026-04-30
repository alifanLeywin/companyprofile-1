import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

import contact1 from '../../../assets/images/contact-1.webp';
import contact2 from '../../../assets/images/contact-2.webp';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageInnerRefs = useRef<(HTMLImageElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Images slide in with clip-path
      imageRefs.current.forEach((img, i) => {
        if (!img) return;
        const innerImg = imageInnerRefs.current[i];
        
        gsap.fromTo(img,
          { clipPath: i === 0 ? 'inset(0% 100% 0% 0% round 16px)' : 'inset(0% 0% 0% 100% round 16px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            duration: 1.5,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: img, start: 'top 85%' },
          }
        );

        if (innerImg) {
          gsap.fromTo(innerImg,
            { scale: 1.2 },
            {
              scale: 1,
              duration: 1.5,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: img, start: 'top 85%' },
            }
          );
        }
      });

      // Epic CTA reveal
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 95%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="theme-blue bg-[var(--color-bg)] overflow-hidden transition-colors duration-700" id="contact">
      {/* Hero CTA */}
      <div className="py-24 md:py-32 px-8 md:px-20 lg:px-28">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-20 md:mb-32">
            <div ref={(el) => { imageRefs.current[0] = el; }} className="overflow-hidden" style={{ aspectRatio: '16/10' }}>
              <img ref={(el) => { imageInnerRefs.current[0] = el; }} src={contact1} alt="Studio workspace" className="media-fill rounded-2xl" loading="lazy" />
            </div>
            <div ref={(el) => { imageRefs.current[1] = el; }} className="overflow-hidden" style={{ aspectRatio: '16/10' }}>
              <img ref={(el) => { imageInnerRefs.current[1] = el; }} src={contact2} alt="Creative process" className="media-fill rounded-2xl" loading="lazy" />
            </div>
          </div>

          <div ref={ctaRef} className="text-center max-w-3xl mx-auto">
            <h2 className="font-[var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-black text-[var(--color-text-primary)] leading-[0.9] tracking-tighter uppercase mb-8">
              Shape the future of digital craft
            </h2>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <span className="font-[var(--font-mono)] text-xs md:text-sm tracking-widest uppercase text-[var(--color-text-secondary)]">Join the team</span>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs md:text-sm font-bold tracking-widest uppercase text-black bg-[var(--color-accent)] px-8 py-4 rounded-full hover:scale-110 hover:bg-white transition-all duration-300"
              >
                Careers
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
