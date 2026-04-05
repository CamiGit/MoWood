import { useState, useEffect } from 'react';
import NavigationMenu from './NavigationMenu';
import { navItems } from '../../data/navigation';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggle = () => setMenuOpen((prev) => !prev);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-900 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="font-serif text-2xl font-bold tracking-widest text-amber-100 hover:text-amber-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 rounded"
        >
          Mowood
        </a>

        {/* Navigation */}
        <NavigationMenu
          items={navItems}
          isOpen={menuOpen}
          onToggle={handleToggle}
        />
      </div>
    </header>
  );
};

export default Header;
