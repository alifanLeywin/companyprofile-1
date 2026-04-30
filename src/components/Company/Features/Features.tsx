import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import feature1 from '../../../assets/videos/feature-1.mp4';
import feature2 from '../../../assets/videos/feature-2.mp4';
import feature3 from '../../../assets/videos/feature-3.mp4';
import feature4 from '../../../assets/videos/feature-4.mp4';
import feature5 from '../../../assets/videos/feature-5.mp4';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  { video: feature1, tag: '01', title: 'Visionary concept design', collapsed: 'VISIONARY CONCEPT DESIGN', description: 'From initial sketches to polished concept art, we develop visual identities that define entire universes. Every detail is crafted to tell a story.' },
  { video: feature2, tag: '02', title: 'Fluid motion & animation', collapsed: 'FLUID MOTION & ANIMATION', description: 'We bring characters and environments to life with fluid animations that feel natural and expressive, pushing the boundaries of digital motion.' },
  { video: feature3, tag: '03', title: 'Cutting-edge interactivity', collapsed: 'CUTTING-EDGE INTERACTIVITY', description: 'Using the latest in real-time rendering and interactive technology, we create experiences that respond to every user action with precision.' },
  { video: feature4, tag: '04', title: 'Immersive world building', collapsed: 'IMMERSIVE WORLD BUILDING', description: 'We design expansive digital worlds with rich lore, atmospheric environments, and a sense of scale that draws players and viewers deeper.' },
  { video: feature5, tag: '05', title: 'Seamless user experiences', collapsed: 'SEAMLESS USER EXPERIENCES', description: 'Every interaction is intentional. We design intuitive interfaces and user flows that make complex experiences feel effortless.' },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inactiveRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      // First item active
      gsap.set(activeRefs.current[0], { height: 'auto', opacity: 1 });
      gsap.set(inactiveRefs.current[0], { height: 0, opacity: 0 });
      gsap.set(videoRefs.current[0], { opacity: 1, scale: 1 });
      
      // Rest inactive
      for (let i = 1; i < FEATURES.length; i++) {
        gsap.set(activeRefs.current[i], { height: 0, opacity: 0 });
        gsap.set(inactiveRefs.current[i], { height: 'auto', opacity: 1 });
        gsap.set(videoRefs.current[i], { opacity: 0, scale: 0.8 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=400%', 
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        }
      });

      // Scrubbing Sequence
      FEATURES.forEach((_, i) => {
        if (i === 0) return;
        
        // We use absolute pixel heights or GSAP auto height if possible. 
        // GSAP can animate to height: 'auto' natively!
        tl.to(activeRefs.current[i - 1], { height: 0, opacity: 0, duration: 1, ease: 'power2.inOut' }, `phase${i}`)
          .to(inactiveRefs.current[i - 1], { height: 24, opacity: 1, duration: 1, ease: 'power2.inOut' }, `phase${i}`)
          .to(videoRefs.current[i - 1], { opacity: 0, scale: 0.8, duration: 1, ease: 'power2.inOut' }, `phase${i}`)
          
          .to(inactiveRefs.current[i], { height: 0, opacity: 0, duration: 1, ease: 'power2.inOut' }, `phase${i}`)
          .to(activeRefs.current[i], { height: 140, opacity: 1, duration: 1, ease: 'power2.inOut' }, `phase${i}`)
          .to(videoRefs.current[i], { opacity: 1, scale: 1, duration: 1, ease: 'power2.inOut' }, `phase${i}`);
          
        tl.to({}, { duration: 0.2 }); // small pause
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="theme-light relative w-full h-screen bg-[var(--color-bg)] overflow-hidden transition-colors duration-700" id="features">
      
      <div className="absolute inset-0 w-full h-full p-6 md:p-12 lg:p-16 flex flex-col justify-between z-10">
        
        {/* Top Header - Massive Typography */}
        <div className="max-w-3xl pt-2 md:pt-4">
          <h2 className="font-[var(--font-display)] text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.9] tracking-tighter text-[var(--color-text-primary)] uppercase mb-6">
            The Symbiotic World<br />
            Powered by Studio
          </h2>
          <button className="bg-black text-white font-[var(--font-mono)] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase px-6 py-3 md:px-8 md:py-4 rounded-full hover:bg-[var(--color-accent)] hover:text-black transition-colors duration-300">
            Enter Vault
          </button>
        </div>

        {/* Bottom Left - Features List */}
        <div className="w-full lg:w-1/2 flex flex-col gap-2 md:gap-4 pb-8">
          {FEATURES.map((feature, i) => (
            <div key={i} className="flex items-start gap-4 md:gap-6">
              <div className="font-[var(--font-mono)] text-xs font-bold mt-1 text-[var(--color-text-secondary)]">
                {feature.tag}
              </div>
              
              <div className="flex flex-col w-full max-w-[320px]">
                {/* Inactive State */}
                <div 
                  ref={(el) => { inactiveRefs.current[i] = el; }}
                  className="font-[var(--font-mono)] text-xs md:text-sm font-semibold tracking-wider text-[var(--color-text-muted)] uppercase overflow-hidden"
                >
                  {feature.collapsed}
                </div>

                {/* Active State */}
                <div 
                  ref={(el) => { activeRefs.current[i] = el; }}
                  className="overflow-hidden"
                >
                  <h3 className="font-[var(--font-primary)] text-xl md:text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                    {feature.title}
                  </h3>
                  <div className="border-l border-[var(--color-text-primary)] pl-4">
                    <p className="font-[var(--font-mono)] text-[10px] md:text-xs text-[var(--color-text-secondary)] uppercase leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Right Content - Media Container */}
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[60vh] h-[60vh] lg:w-[80vh] lg:h-[80vh] z-0 opacity-30 lg:opacity-100 pointer-events-none">
        <div className="relative w-full h-full rounded-full overflow-hidden border-[16px] border-[var(--color-bg)] shadow-[0_0_50px_rgba(0,0,0,0.2)]">
          {FEATURES.map((feature, i) => (
            <video
              key={i}
              ref={(el) => { videoRefs.current[i] = el; }}
              className="absolute inset-0 w-full h-full object-cover"
              src={feature.video}
              autoPlay
              muted
              loop
              playsInline
            />
          ))}
        </div>
      </div>

    </section>
  );
}
