import { useEffect, useState } from 'react';
import JournalHero from '../components/Journal/JournalHero/JournalHero';
import JournalGrid from '../components/Journal/JournalGrid/JournalGrid';

export default function Journal() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <JournalHero animate={animate} />
      <JournalGrid />
    </main>
  );
}
