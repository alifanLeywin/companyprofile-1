import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JOB_CATEGORIES = [
  'Hardware',
  'Software',
  'Robotics',
  'Data Operations',
  'Manufacturing',
  'Marketing',
  'Machine Learning',
  'Product'
];

const JOBS = [
  { title: 'Mechanical Engineer', category: 'Hardware', location: 'Redwood City, CA' },
  { title: 'Electrical Engineer', category: 'Hardware', location: 'Redwood City, CA' },
  { title: 'Firmware Engineer - Motor Control', category: 'Hardware', location: 'Redwood City, CA' },
  { title: 'Senior Reliability and Test Engineer', category: 'Hardware', location: 'Redwood City, CA' },
  { title: 'Embedded Linux Software Engineer', category: 'Hardware', location: 'Redwood City, CA' },

  { title: 'Full Stack Software Engineer (Generalist)', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Software Engineer - Systems', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Full Stack Software Engineer, ML Data & Evaluations', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Full Stack Software Engineer, Data Operations Tooling', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Full Stack Software Engineer, Robot Fleet Management', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Infrastructure & Release Engineer', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Software Engineer, Human-Robot Interface (Unity)', category: 'Software', location: 'Redwood City, CA' },
  { title: 'Software Engineer, Robot Behaviors', category: 'Software', location: 'Redwood City, CA' },

  { title: 'Full Stack Robotics Software Engineer', category: 'Robotics', location: 'Redwood City, CA' },
  { title: 'Robotics Systems Engineer', category: 'Robotics', location: 'Redwood City, CA' },

  { title: 'Memory Developer (remote)', category: 'Data Operations', location: 'Remote' },
  { title: 'Memory Developer (in-house)', category: 'Data Operations', location: 'Redwood City, CA' },

  { title: 'Assembly Associate', category: 'Manufacturing', location: 'Redwood City, CA' },
  { title: 'Production Support Associate', category: 'Manufacturing', location: 'Redwood City, CA' },

  { title: 'Senior Social Media Manager', category: 'Marketing', location: 'Redwood City, CA' },
  { title: 'Creative Director', category: 'Marketing', location: 'Redwood City, CA' },
  { title: 'Video Producer', category: 'Marketing', location: 'Redwood City, CA' },
  { title: 'Community Lead', category: 'Marketing', location: 'Redwood City, CA' },

  { title: 'ML Infrastructure Engineer', category: 'Machine Learning', location: 'Redwood City, CA' },
  { title: 'Machine Learning Research Engineer/Scientist', category: 'Machine Learning', location: 'Redwood City, CA' },

  { title: 'Design Engineer', category: 'Product', location: 'Redwood City, CA' },
  { title: 'Senior Product Manager - Founding Family Beta Program', category: 'Product', location: 'Redwood City, CA' },
  { title: 'Associate Product Manager - Founding Family Beta Program', category: 'Product', location: 'Redwood City, CA' },
];

export default function CareersJobs() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 85%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const totalJobs = JOBS.length;

  const filteredCategories = activeFilter === 'All' 
    ? JOB_CATEGORIES 
    : [activeFilter];

  return (
    <section ref={sectionRef} className="bg-[var(--color-bg)] py-20 md:py-32 px-6 md:px-12 lg:px-20 transition-colors duration-700" id="jobs">
      
      {/* Massive Intro Text */}
      <div className="max-w-7xl mx-auto mb-20 md:mb-32">
        <h2 
          ref={textRef}
          className="font-[var(--font-primary)] text-3xl md:text-5xl lg:text-[3.5rem] font-medium text-[var(--color-text-primary)] leading-[1.2] tracking-tight"
        >
          The future of helpful homes is being shaped by a team thats turning academic breakthroughs into real products. We're looking for optimistic experts and pragmatic pioneers ready to tackle the hardest problems in robotics — and ship solutions that actually help people.
        </h2>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Mobile Filter Button (Floating Action Button) */}
        <div className="md:hidden fixed bottom-6 right-6 z-[90]">
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 font-[var(--font-mono)] text-sm font-medium border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] px-5 py-3 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:bg-[var(--color-text-primary)] hover:text-white transition-all"
          >
            <FilterIcon active={false} />
            Filters
          </button>
        </div>

        {/* Jobs List (Left Side) */}
        <div className="flex-1 order-3 md:order-1">
          {filteredCategories.map(category => {
            const categoryJobs = JOBS.filter(job => job.category === category);
            if (categoryJobs.length === 0) return null;

            return (
              <div key={category} className="mb-20">
                <h3 className="font-[var(--font-mono)] text-xs md:text-sm font-bold tracking-[0.1em] text-[var(--color-text-muted)] mb-8">
                  {category}
                </h3>
                <div className="flex flex-col">
                  {categoryJobs.map((job, idx) => (
                    <div 
                      key={idx} 
                      className="group flex flex-col sm:flex-row sm:items-center justify-between py-5 border-b border-[var(--color-border)] cursor-pointer hover:border-[var(--color-text-primary)] transition-colors duration-300"
                    >
                      <div className="flex flex-wrap items-center gap-2 pr-4">
                        <span className="font-[var(--font-primary)] text-base md:text-lg font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                          {job.title},
                        </span>
                        <span className="font-[var(--font-primary)] text-base md:text-lg font-medium text-[var(--color-text-muted)]">
                          {job.category}
                        </span>
                      </div>
                      <span className="font-[var(--font-primary)] text-sm md:text-base font-light text-[var(--color-text-secondary)] mt-2 sm:mt-0 whitespace-nowrap">
                        {job.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters Sidebar (Right Side - requested by user) */}
        <div className={`fixed inset-0 z-[100] md:static md:w-64 lg:w-72 shrink-0 order-2 transition-opacity duration-300 md:h-full ${isMobileFilterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'}`}>
          
          {/* Mobile Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 md:hidden" 
            onClick={() => setIsMobileFilterOpen(false)}
          />

          <div className={`absolute bottom-0 left-0 right-0 bg-[var(--color-bg)] rounded-t-2xl p-6 md:p-0 md:static md:bg-transparent md:block transition-transform duration-300 transform ${isMobileFilterOpen ? 'translate-y-0' : 'translate-y-full md:translate-y-0'}`}>
            <div className="md:sticky md:top-32">
              
              <div className="flex justify-between items-center mb-8 md:hidden">
                <h3 className="font-[var(--font-primary)] text-lg font-bold">Filters</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 text-[var(--color-text-primary)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <h3 className="hidden md:block font-[var(--font-mono)] text-xs md:text-sm font-bold tracking-[0.1em] text-[var(--color-text-primary)] mb-6">
                Filters ({totalJobs})
              </h3>
              <ul className="flex flex-col gap-3">
                <li>
                  <button 
                    onClick={() => { setActiveFilter('All'); setIsMobileFilterOpen(false); }}
                    className={`flex items-center gap-3 font-[var(--font-mono)] text-sm tracking-wide font-medium transition-colors hover:text-[var(--color-text-primary)] ${activeFilter === 'All' ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}
                  >
                    <FilterIcon active={activeFilter === 'All'} />
                    All
                  </button>
                </li>
                {JOB_CATEGORIES.map(category => (
                  <li key={category}>
                    <button 
                      onClick={() => { setActiveFilter(category); setIsMobileFilterOpen(false); }}
                      className={`flex items-center gap-3 font-[var(--font-mono)] text-sm tracking-wide font-medium transition-colors hover:text-[var(--color-text-primary)] ${activeFilter === category ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}
                    >
                      <FilterIcon active={activeFilter === category} />
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function FilterIcon({ active }: { active: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? "2.5" : "2"} strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
      {/* Top Left */}
      <path d="M8 4H4v4" />
      {/* Top Right */}
      <path d="M16 4h4v4" />
      {/* Bottom Left */}
      <path d="M8 20H4v-4" />
      {/* Bottom Right */}
      <path d="M16 20h4v-4" />
      {/* Center dot/circle */}
      <circle cx="12" cy="12" r="2" fill="currentColor" opacity={active ? 1 : 0} />
    </svg>
  );
}
