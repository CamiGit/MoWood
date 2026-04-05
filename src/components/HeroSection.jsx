import { useState, useEffect } from 'react';

const HERO_BG_URL =
  'https://res.cloudinary.com/diq2bkb49/image/upload/v1775354159/banner_m255fk.png';

const HeroSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-stone-800"
      style={{
        backgroundImage: `url(${HERO_BG_URL})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 hero-content ${visible ? 'hero-content--visible' : ''}`}
      >
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-amber-100 tracking-widest mb-4">
          Mowood
        </h1>
        <p className="font-sans text-lg md:text-2xl text-stone-200 mb-10 tracking-wide">
          Muebles que cuentan historias
        </p>
        <a
          href="#projects"
          className="inline-block bg-amber-500 hover:bg-amber-400 text-stone-900 font-sans font-semibold text-base md:text-lg px-10 py-4 rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-stone-900"
        >
          Ver Proyectos
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
