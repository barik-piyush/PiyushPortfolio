import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PORTFOLIO_CONFIG } from '../../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.sectionId);
        if (!el) return { id: item.sectionId, top: Infinity };
        return { id: item.sectionId, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C5D0DC]/10 bg-[#05080D]/80 py-3.5 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group flex items-center gap-3"
          aria-label="Piyush Barik Home"
        >
          <span className="font-display text-lg font-bold tracking-wider text-[#F5F7FA] transition-colors group-hover:text-[#43D9FF]">
            {PORTFOLIO_CONFIG.identity.monogram}
          </span>
          <span className="hidden h-4 w-[1px] bg-[#C5D0DC]/20 sm:inline-block" />
          <span className="font-mono-tech hidden text-[11px] tracking-[0.22em] text-[#8D9AAA] sm:inline-block">
            {PORTFOLIO_CONFIG.identity.upperName}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-[#F5F7FA]' : 'text-[#8D9AAA] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-3.5 bottom-1 left-3.5 h-[1.5px] bg-gradient-to-r from-[#1677FF] to-[#43D9FF]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="hidden items-center gap-1.5 border border-[#1677FF]/60 bg-[#1677FF]/12 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#F5F7FA] uppercase transition-all hover:border-[#43D9FF] hover:bg-[#1677FF]/25 hover:shadow-[0_0_24px_-6px_rgba(67,217,255,0.5)] sm:inline-flex"
          >
            <span>LET&apos;S CONNECT</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#43D9FF]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C5D0DC]/15 bg-[#101B2B]/70 text-[#F5F7FA] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-4.25rem)] overflow-y-auto border-b border-[#C5D0DC]/12 bg-[#05080D]/95 px-5 pt-4 pb-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`flex items-center justify-between border-l-2 px-3 py-2.5 text-sm tracking-[0.12em] uppercase ${
                    isActive
                      ? 'border-[#43D9FF] bg-[#101B2B]/60 text-[#F5F7FA]'
                      : 'border-transparent text-[#8D9AAA]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[10px] text-[#43D9FF]/70">→</span>
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="mt-3 flex items-center justify-center gap-2 border border-[#1677FF] bg-[#1677FF]/20 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase"
            >
              <span>LET&apos;S CONNECT</span>
              <ArrowUpRight className="h-4 w-4 text-[#43D9FF]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
