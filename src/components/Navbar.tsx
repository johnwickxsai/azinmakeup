import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTENT, Language, STUDIO_CONFIG } from '../data/studioContent';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = CONTENT[lang].nav;

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#gallery', label: t.gallery },
    { href: '#about', label: t.about },
    { href: '#reviews', label: t.reviews },
    { href: '#contact', label: t.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/92 backdrop-blur-md border-b border-gold-line/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display-brand text-xl sm:text-2xl font-medium tracking-wide text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 rounded-sm"
        >
          {STUDIO_CONFIG.brandName}
        </a>

        {/* Zone 2: Clean single-line navigation links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-ink-muted"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-ink transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: MY | EN Language Toggle (+ mobile menu icon on small screens) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-md bg-cream-soft border border-gold-line p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => onChangeLang('my')}
              aria-pressed={lang === 'my'}
              className={`px-2.5 py-1.5 min-h-[32px] rounded-[5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 ${
                lang === 'my'
                  ? 'bg-rose text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              MY
            </button>
            <span className="text-gold-soft px-0.5 select-none" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 min-h-[32px] rounded-[5px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50 ${
                lang === 'en'
                  ? 'bg-rose text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={t.menuLabel}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-ink hover:bg-blush-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.7} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-gold-line/70 bg-cream px-4 py-3"
        >
          <div className="flex flex-col divide-y divide-gold-line/40">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-sm font-medium text-ink hover:text-rose transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
