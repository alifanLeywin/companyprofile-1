import Hero from '../components/Company/Hero/Hero';
import About from '../components/Company/About/About';
import Manifesto from '../components/Company/Manifesto/Manifesto';
import Features from '../components/Company/Features/Features';
import Values from '../components/Company/Values/Values';
import Team from '../components/Company/Team/Team';
import Gallery from '../components/Company/Gallery/Gallery';
import Contact from '../components/Company/Contact/Contact';

interface CompanyProps {
  animate?: boolean;
}

export default function Company({ animate = false }: CompanyProps) {
  return (
    <main>
      <Hero animate={animate} />
      <About />
      <Manifesto />
      <Features />
      <Values />
      <Team />
      <Gallery />
      <Contact />
    </main>
  );
}
