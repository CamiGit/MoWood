const NavigationMenu = ({ items, isOpen, onToggle }) => {
  return (
    <nav>
      {/* Hamburger button — visible only on mobile */}
      <button
        className="md:hidden flex items-center justify-center p-2 rounded text-stone-200 hover:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 transition-colors duration-200"
        onClick={onToggle}
        aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          /* X icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          /* Hamburger icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Desktop links — horizontal row */}
      <ul className="hidden md:flex flex-row items-center gap-8">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-stone-200 hover:text-amber-400 font-sans text-sm tracking-wide uppercase transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-stone-900 rounded px-1"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile dropdown — column, shown when isOpen */}
      {isOpen && (
        <ul className="md:hidden absolute top-full left-0 right-0 bg-stone-900 border-t border-stone-700 flex flex-col py-4 shadow-lg">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onToggle}
                className="block px-6 py-3 text-stone-200 hover:text-amber-400 hover:bg-stone-800 font-sans text-sm tracking-wide uppercase transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default NavigationMenu;
