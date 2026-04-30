import { Link } from 'react-router-dom';

export default function HomeCTA() {
  return (
    <section className="theme-blue py-32 px-8 md:px-20 lg:px-28 bg-[var(--color-bg)] flex items-center justify-center min-h-[70vh] transition-colors duration-700">
      <div className="text-center">
        <h2 className="font-[var(--font-display)] text-5xl md:text-8xl font-bold text-[var(--color-text-primary)] mb-8">
          Ready to <br/> collaborate?
        </h2>
        <Link to="/contact" className="inline-flex items-center gap-2 font-[var(--font-mono)] text-base font-bold tracking-wider uppercase text-black bg-[var(--color-accent)] px-10 py-5 rounded-full hover:scale-105 transition-transform duration-300">
          Start a Project
        </Link>
      </div>
    </section>
  );
}
