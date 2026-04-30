import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import img1 from '../../../assets/images/gallery-2.webp';
import img2 from '../../../assets/images/gallery-3.webp';
import img3 from '../../../assets/images/gallery-4.webp';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Stories', 'Research'];

const ARTICLES = [
  {
    id: 1,
    title: "Sunday's Series B: No More Demos",
    category: "Stories",
    date: "November 20, 2025",
    image: img1,
    linkText: "Read article",
    external: false,
  },
  {
    id: 2,
    title: "This Home Robot Clears Tables and Loads the Dishwasher All by Itself",
    category: "Stories",
    date: "November 20, 2025",
    image: null,
    isPromo: true, // For the solid color block (like WIRED logo in screenshot)
    promoText: "W I R E D",
    color: "bg-black",
    textColor: "text-white",
    external: true,
  },
  {
    id: 3,
    title: "ACT-1: A Robot Foundation Model Trained on Zero Robot Data",
    category: "Research",
    date: "November 20, 2025",
    image: img2,
    external: false,
  },
  {
    id: 4,
    title: "Building the Brain of the Future",
    category: "Research",
    date: "October 15, 2025",
    image: null,
    isPromo: true,
    promoText: "STUDIO",
    color: "bg-[#3a24f2]", // Custom purple/blue block
    textColor: "text-white",
    external: true,
  },
  {
    id: 5,
    title: "Designing for Human-Robot Interaction",
    category: "Stories",
    date: "September 02, 2025",
    image: img3,
    linkText: "Read article",
    external: false,
  },
];

export default function JournalGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter logic based on both category and search input
  const filteredArticles = ARTICLES.filter(a => {
    const matchesFilter = activeFilter === 'All' || a.category === activeFilter;
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (a.promoText && a.promoText.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    // Refresh scroll triggers when filter/search changes because height changes
    ScrollTrigger.refresh();
    
    // Animate cards on filter/search change
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.journal-card');
      if (cards.length > 0) {
        gsap.fromTo(cards, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out', clearProps: 'all' }
        );
      }
    }
  }, [activeFilter, searchQuery]);

  return (
    <section ref={sectionRef} className="w-full bg-white text-black py-20 px-6 min-h-screen">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-12 lg:gap-24 relative">
        
        {/* Mobile Filter Button (Floating Action Button) */}
        <div className="md:hidden fixed bottom-6 right-6 z-[90]">
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex items-center gap-2 font-[var(--font-primary)] text-sm font-medium bg-black text-white px-5 py-3 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:scale-105 transition-transform"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            Filters
          </button>
        </div>

        {/* Sidebar - Filters & Search */}
        <aside className={`fixed inset-0 z-[100] md:static md:w-48 lg:w-64 shrink-0 transition-opacity duration-300 md:h-full ${isMobileFilterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto'}`}>
          {/* Mobile Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 md:hidden" 
            onClick={() => setIsMobileFilterOpen(false)}
          />

          {/* Sidebar Content */}
          <div className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 md:p-0 md:static md:bg-transparent md:block transition-transform duration-300 transform ${isMobileFilterOpen ? 'translate-y-0' : 'translate-y-full md:translate-y-0'}`}>
            <div className="md:sticky md:top-32">
              
              <div className="flex justify-between items-center mb-8 md:hidden">
                <h3 className="font-[var(--font-primary)] text-lg font-bold">Filters</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Search Input */}
              <div className="mb-10 relative">
                <input 
                  type="text" 
                  placeholder="Search journal..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 pb-2 pl-8 outline-none focus:border-black transition-colors font-[var(--font-primary)] text-sm"
                />
                <svg className="absolute left-0 top-0.5 text-gray-400 w-5 h-5 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>

              <h3 className="hidden md:block font-[var(--font-primary)] text-sm font-semibold mb-6 text-gray-500 uppercase tracking-widest">
                Filters ({FILTERS.length})
              </h3>
              <ul className="flex flex-col gap-4 font-[var(--font-primary)] text-sm md:text-base">
                {FILTERS.map(filter => (
                  <li key={filter}>
                    <button
                      onClick={() => { setActiveFilter(filter); setIsMobileFilterOpen(false); }}
                      className={`flex items-center gap-3 transition-colors hover:text-black w-full text-left ${activeFilter === filter ? 'text-black font-semibold' : 'text-gray-400'}`}
                    >
                      <div className="relative w-4 h-4 flex items-center justify-center">
                        {/* Custom Icon mimicking the screenshot */}
                        {activeFilter === filter ? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19 12h2M3 12h2M12 3v2M12 19v2M16.24 7.76l1.42-1.42M6.34 17.66l1.42-1.42M16.24 16.24l1.42 1.42M6.34 6.34l1.42 1.42"></path>
                          </svg>
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16v16H4z"></path>
                          </svg>
                        )}
                      </div>
                      {filter}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Right Content - Article Grid */}
        <div ref={gridRef} className="flex-1">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {filteredArticles.map((article) => (
                <article key={article.id} className="journal-card group cursor-pointer flex flex-col">
                  
                  {/* Image / Promo Block */}
                  <div className={`relative w-full aspect-[4/3] rounded-2xl md:rounded-[2rem] overflow-hidden mb-6 ${article.isPromo ? article.color : 'bg-gray-100'}`}>
                    {article.image ? (
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className={`w-full h-full flex items-center justify-center ${article.textColor}`}>
                        <span className="font-[var(--font-display)] text-4xl md:text-6xl font-black tracking-widest text-center px-4">
                          {article.promoText}
                        </span>
                      </div>
                    )}
                    
                    {/* External Link Icon */}
                    {article.external && (
                      <div className={`absolute top-6 right-6 ${article.textColor || 'text-white'}`}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col flex-1">
                    <h2 className="font-[var(--font-primary)] text-2xl md:text-[1.75rem] font-medium leading-snug mb-4 text-black group-hover:text-[var(--color-accent)] transition-colors">
                      {article.title}
                    </h2>
                    
                    <div className="mt-auto pt-4 flex items-center gap-4 font-[var(--font-primary)] text-sm">
                      {article.linkText ? (
                        <div className="flex items-center gap-2 font-medium text-black">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                          {article.linkText}
                        </div>
                      ) : (
                        <>
                          <span className="font-semibold text-black">{article.category}</span>
                          <span className="text-gray-500">{article.date}</span>
                        </>
                      )}
                    </div>
                  </div>

                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400 text-center">
              <svg className="w-16 h-16 mb-4 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <p className="text-xl font-[var(--font-primary)] font-medium text-black mb-2">No articles found</p>
              <p className="text-sm">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
