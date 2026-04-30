import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JOBS = [
  {
    id: 1,
    title: 'Senior Creative Developer',
    department: 'Engineering',
    location: 'Remote / London',
    type: 'Full-time',
    span: 'md:col-span-2 md:row-span-2',
    color: 'bg-[#c8ff00]', // Neon Lime
    text: 'text-black',
    featured: true,
  },
  {
    id: 2,
    title: 'Art Director',
    department: 'Design',
    location: 'Tokyo, Japan',
    type: 'Full-time',
    span: 'col-span-1 row-span-1',
    color: 'bg-[#1a1a1a]', // Dark Grey
    text: 'text-white',
    featured: false,
  },
  {
    id: 3,
    title: '3D Motion Designer',
    department: 'Motion',
    location: 'Remote',
    type: 'Contract',
    span: 'col-span-1 row-span-1',
    color: 'bg-[#1a1a1a]',
    text: 'text-white',
    featured: false,
  },
  {
    id: 4,
    title: 'Technical Artist',
    department: 'Engineering',
    location: 'New York, USA',
    type: 'Full-time',
    span: 'md:col-span-2 row-span-1',
    color: 'bg-[#3a24f2]', // Vibrant Blue
    text: 'text-white',
    featured: true,
  },
  {
    id: 5,
    title: 'Producer',
    department: 'Management',
    location: 'London, UK',
    type: 'Full-time',
    span: 'col-span-1 row-span-1',
    color: 'bg-[#1a1a1a]',
    text: 'text-white',
    featured: false,
  },
];

export default function CareersBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.bento-card');
      
      gsap.fromTo(cards, 
        { y: 100, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24 md:py-40 px-6 bg-[var(--color-bg)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16 md:mb-24">
          <h2 className="font-[var(--font-display)] text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tight">
            Open <span className="text-[var(--color-accent)]">Positions</span>
          </h2>
          <p className="font-[var(--font-primary)] text-[var(--color-text-secondary)] text-lg md:text-xl max-w-2xl">
            We are always looking for exceptional talent to join our global team. 
            Don't see your perfect role? Send us an open application.
          </p>
        </div>

        {/* Bento Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[minmax(200px,auto)]"
        >
          {JOBS.map((job) => (
            <div
              key={job.id}
              className={`bento-card relative rounded-3xl p-8 flex flex-col justify-between group overflow-hidden cursor-pointer ${job.span} ${job.color} ${job.text} transition-transform duration-500 hover:scale-[1.02]`}
            >
              {/* Optional Hover Overlay for Dark Cards */}
              {!job.featured && (
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              )}

              <div className="flex items-start justify-between z-10">
                <div className="space-y-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${job.text === 'text-black' ? 'bg-black/10' : 'bg-white/10'}`}>
                    {job.department}
                  </span>
                  {job.featured && (
                    <span className={`inline-block ml-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${job.text === 'text-black' ? 'bg-black text-white' : 'bg-white text-black'}`}>
                      Featured
                    </span>
                  )}
                </div>
                
                <div className={`p-3 rounded-full transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1 group-hover:translate-x-1 ${job.text === 'text-black' ? 'bg-black/10' : 'bg-white/10'}`}>
                  {/* Inline SVG instead of react-icons to avoid Vite resolve issues */}
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-5 h-5 md:w-6 md:h-6"
                  >
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </div>

              <div className="mt-12 z-10">
                <h3 className="font-[var(--font-display)] text-3xl md:text-4xl font-bold mb-4 tracking-tight leading-none">
                  {job.title}
                </h3>
                <div className="flex items-center gap-4 text-sm font-medium opacity-80">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {job.type}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
