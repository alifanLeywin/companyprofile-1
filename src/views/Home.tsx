import HomeHero from '../components/Home/HomeHero/HomeHero';
import HomeIntro from '../components/Home/HomeIntro/HomeIntro';
import HomeWorks from '../components/Home/HomeWorks/HomeWorks';
import HomeClients from '../components/Home/HomeClients/HomeClients';
import HomeCTA from '../components/Home/HomeCTA/HomeCTA';

interface HomeProps {
  animate?: boolean;
}

export default function Home({ animate = false }: HomeProps) {
  return (
    <main className="theme-light bg-[var(--color-bg)] min-h-screen transition-colors duration-700">
      <HomeHero animate={animate} />
      <HomeIntro />
      <HomeWorks />
      <HomeClients />
      <HomeCTA />
    </main>
  );
}

