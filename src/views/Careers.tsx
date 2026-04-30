import { useEffect, useState } from 'react';
import CareersHero from '../components/Careers/CareersHero/CareersHero';
import CareersCulture from '../components/Careers/CareersCulture/CareersCulture';
import CareersJobs from '../components/Careers/CareersJobs/CareersJobs';
import CareersBento from '../components/Careers/CareersBento/CareersBento';

export default function Careers() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Small delay to allow initial layout to settle before animating hero
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <CareersHero animate={animate} />
      <CareersCulture />
      <CareersJobs />
      <CareersBento />
    </main>
  );
}
