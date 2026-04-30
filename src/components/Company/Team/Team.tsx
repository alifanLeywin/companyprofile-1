import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Team.css';

import contact1 from '../../../assets/images/contact-1.webp';
import contact2 from '../../../assets/images/contact-2.webp';
import swordmanPartial from '../../../assets/images/swordman-partial.webp';

gsap.registerPlugin(ScrollTrigger);

const TEAM_MEMBERS = [
  {
    name: 'Akira Tanaka',
    role: 'Creative Director',
    image: contact1,
    bio: 'With over a decade of experience in concept art and visual storytelling, Akira leads the creative vision behind every project. Previously at major animation studios, he brings cinematic thinking to interactive experiences.',
  },
  {
    name: 'Maya Chen',
    role: 'Technical Lead',
    image: contact2,
    bio: 'A pioneer in real-time rendering and interactive technology. Maya architects the technical foundations that bring impossible visions to life, bridging the gap between art and engineering.',
  },
  {
    name: 'Kenji Mori',
    role: 'Art Director',
    image: swordmanPartial,
    bio: 'Kenji\'s eye for detail and mastery of digital painting define our visual language. His work spans character design, environment art, and brand identity — always pushing for the extraordinary.',
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoImgRef = useRef<HTMLImageElement>(null);
  const memberRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Epic Reveal
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.5, ease: 'power4.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
        }
      );

      // Team photo Container Reveal
      gsap.fromTo(photoRef.current,
        { clipPath: 'inset(20% 10% 20% 10% round 32px)', scale: 0.9 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 32px)', scale: 1, duration: 1.5, ease: 'power3.inOut',
          scrollTrigger: { trigger: photoRef.current, start: 'top 90%', end: 'top 40%', scrub: 1 },
        }
      );

      // Team photo internal parallax
      gsap.fromTo(photoImgRef.current,
        { scale: 1.15, yPercent: -15 },
        {
          yPercent: 15, ease: 'none',
          scrollTrigger: { trigger: photoRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );

      // Members stagger reveal
      memberRefs.current.forEach((member, i) => {
        if (!member) return;
        const imgContainer = member.querySelector('.member-img-container');
        
        gsap.fromTo(member,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: i * 0.15,
            scrollTrigger: { trigger: member, start: 'top 90%' },
          }
        );

        if (imgContainer) {
          gsap.fromTo(imgContainer,
            { clipPath: 'inset(100% 0% 0% 0% round 12px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 12px)', duration: 1.2, ease: 'power3.inOut', delay: i * 0.15,
              scrollTrigger: { trigger: member, start: 'top 90%' },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="theme-red py-24 md:py-32 bg-[var(--color-bg)] transition-colors duration-700" id="team">
      
      {/* Header */}
      <div className="max-w-6xl mx-auto px-8 md:px-20 lg:px-28 mb-12 md:mb-16">
        <div ref={headerRef} className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-8 items-start">
          <div>
            <h2 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,4.5rem)] font-black text-[var(--color-text-primary)] leading-[0.9] tracking-tighter uppercase">
              Led by visionaries
            </h2>
            <p className="font-[var(--font-mono)] text-sm text-[var(--color-accent)] tracking-[0.2em] uppercase mt-6">
              Team
            </p>
          </div>
          <div className="hidden md:block" />
        </div>
      </div>

      {/* Team photo (INSET BOXED CONTAINER) */}
      <div className="w-full flex justify-center mb-12 md:mb-32">
        <div
          ref={photoRef}
          className="relative rounded-2xl md:rounded-[2rem] overflow-hidden w-[calc(100vw-2rem)] md:w-[calc(100vw-4rem)] aspect-[4/3] md:aspect-auto md:h-[calc(100vh-4rem)] group cursor-pointer"
        >
          <img
            ref={photoImgRef}
            src={contact1}
            alt="The Studio team"
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-[1.05]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          
          <span className="absolute bottom-6 left-6 md:bottom-12 md:left-12 font-[var(--font-mono)] text-xs md:text-sm tracking-[0.3em] uppercase text-white font-bold">
            Studio HQ &mdash; Tokyo
          </span>
        </div>
      </div>

      {/* Team members grid */}
      <div className="max-w-6xl mx-auto px-6 md:px-20 lg:px-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {TEAM_MEMBERS.map((member, i) => (
            <div
              key={i}
              ref={(el) => { memberRefs.current[i] = el; }}
              className="team__member flex flex-row md:flex-col gap-6 md:gap-0 group cursor-pointer"
            >
              {/* Member image */}
              <div className="member-img-container relative rounded-xl overflow-hidden mb-0 md:mb-8 w-28 h-28 md:w-full md:h-auto shrink-0" style={{ aspectRatio: undefined }}>
                <div className="md:hidden w-full h-full">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover team__member-img rounded-xl transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" loading="lazy" />
                </div>
                <div className="hidden md:block" style={{ aspectRatio: '3/4' }}>
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover team__member-img transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" loading="lazy" />
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col justify-center">
                <h3 className="font-[var(--font-display)] text-xl md:text-2xl font-bold text-[var(--color-text-primary)] mb-1 uppercase tracking-tight group-hover:text-[var(--color-accent)] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="font-[var(--font-mono)] text-xs text-[var(--color-text-muted)] tracking-widest uppercase mb-2 md:mb-5">
                  {member.role}
                </p>
                <p className="text-sm font-light leading-relaxed text-[var(--color-text-secondary)] hidden md:block">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
