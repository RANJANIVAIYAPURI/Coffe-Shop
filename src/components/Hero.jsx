import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title fade-in-up">Start Your Day with the Perfect Cup</h1>
        <p className="hero-subtitle fade-in-up stagger-1">
          Experience the finest sustainably sourced coffee, expertly crafted to awaken your senses.
        </p>
        <div className="hero-actions fade-in-up stagger-2">
          <a href="#menu" className="btn btn-primary">
            View Our Menu
            <ArrowRight size={20} className="btn-icon" />
          </a>
          <a href="#location" className="btn btn-secondary">
            Find Us
          </a>
        </div>
      </div>
    </section>
  );
}
