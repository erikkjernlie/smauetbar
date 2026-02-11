import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bar-green-darker/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
      aria-label="Hovednavigasjon"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" className="flex items-center gap-2 shrink-0" aria-label="Smauet Bar - Gå til forsiden">
            <img
              src="/logo.jpg"
              alt="Smauet Bar logo"
              className="h-10 md:h-12 w-auto rounded"
              width="48"
              height="48"
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#apningstider"
              className="text-bar-cream/80 hover:text-bar-gold transition-colors font-medium"
            >
              Åpningstider
            </a>
            <a
              href="#kontakt"
              className="text-bar-cream/80 hover:text-bar-gold transition-colors font-medium"
            >
              Kontakt
            </a>
            <a
              href="https://www.facebook.com/smauetbar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !py-2 !px-6 text-sm"
              aria-label="Besøk Smauet Bar på Facebook"
            >
              Facebook
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-bar-cream p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Lukk meny" : "Åpne meny"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-bar-green-darker/98 backdrop-blur-md border-t border-bar-green-light/30" role="menu">
          <div className="px-4 py-6 space-y-4">
            <a
              href="#apningstider"
              className="block text-bar-cream/80 hover:text-bar-gold transition-colors font-medium"
              onClick={() => setMenuOpen(false)}
              role="menuitem"
            >
              Åpningstider
            </a>
            <a
              href="#kontakt"
              className="block text-bar-cream/80 hover:text-bar-gold transition-colors font-medium"
              onClick={() => setMenuOpen(false)}
              role="menuitem"
            >
              Kontakt
            </a>
            <a
              href="https://www.facebook.com/smauetbar"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !py-2 !px-6 text-sm inline-block"
              onClick={() => setMenuOpen(false)}
              role="menuitem"
            >
              Facebook
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
