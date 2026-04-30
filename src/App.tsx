import { useState, useCallback, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './components/Loader/Loader';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import FooterReveal from './components/Footer/FooterReveal';

// Views
import Home from './views/Home';
import Company from './views/Company';
import Careers from './views/Careers';
import Journal from './views/Journal';

gsap.registerPlugin(ScrollTrigger);

// Helper component to reset scroll and update ScrollTrigger on route change
function ScrollToTop({ lenis }: { lenis: Lenis | null }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [pathname, lenis]);

  return null;
}

function AppContent() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
    requestAnimationFrame(() => {
      setLoaderVisible(false);
    });
  }, []);

  // Lenis smooth scrolling setup
  useEffect(() => {
    if (!loaderDone) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loaderDone]);

  return (
    <>
      <ScrollToTop lenis={lenisRef.current} />
      {loaderVisible && <Loader onComplete={handleLoaderComplete} />}
      <Navbar animate={loaderDone} />

      {/* Main content sits ON TOP */}
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home animate={loaderDone} />} />
          <Route path="/company" element={<Company animate={loaderDone} />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/journal" element={<Journal />} />
        </Routes>
      </div>

      {/* Footer + Reveal: white bg wrapper so rounded corners show white underneath */}
      <div className="relative z-10 bg-white">
        <Footer />
      </div>

      {/* Reveal section — sits behind, revealed as you scroll past */}
      <div className="sticky bottom-0 z-0">
        <FooterReveal />
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

