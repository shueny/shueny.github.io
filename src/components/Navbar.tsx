import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { SectionId } from '../types';
import { useLanguage, LanguageProvider } from '../contexts/LanguageContext';

// Inline SVG icons to avoid pulling lucide-react into the critical path
const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
  </svg>
);

const MenuIcon: React.FC<{ open: boolean; className?: string }> = ({ open, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {open ? (
      <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>
    ) : (
      <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>
    )}
  </svg>
);

const NavbarContent: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [showLangMenu, setShowLangMenu] = useState(false);
  // Phones get a menu button instead of the inline links, which used to
  // overflow the screen (seven links + logo + language do not fit < 768px).
  const [mobileOpen, setMobileOpen] = useState(false);
  // 用於判斷目前是否在 Blog 頁面 (Active 狀態用)
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname);
    }
  }, []);

  const navLinks = useMemo(
    () => [
      { label: t.nav.work, href: SectionId.PROJECTS },
      { label: t.nav.services, href: SectionId.SERVICES },
      { label: t.nav.skills, href: SectionId.SKILLS },
      { label: t.nav.about, href: SectionId.ABOUT },
      { label: t.nav.experience, href: '/experience' },
      { label: t.nav.blog, href: '/blog' },
      { label: t.nav.contact, href: SectionId.CONTACT },
    ],
    [t]
  );

  // ... (Click Outside 的 useEffect 保持不變) ...
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showLangMenu) {
        const target = e.target as HTMLElement;
        if (!target.closest('.language-switcher')) {
          setShowLangMenu(false);
        }
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showLangMenu]);

  // Close the mobile menu on outside click, Escape, or when widening to desktop.
  useEffect(() => {
    if (!mobileOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.site-nav')) setMobileOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = () => mq.matches && setMobileOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [mobileOpen]);

  // ... (Hash Scroll 的 useEffect 保持不變) ...
  useEffect(() => {
    const { hash } = window.location;
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Use requestAnimationFrame to avoid forced reflow
        requestAnimationFrame(() => {
          setTimeout(() => {
            requestAnimationFrame(() => {
              const offset = 80;
              const elementPosition = element.getBoundingClientRect().top;
              const offsetPosition = elementPosition + window.pageYOffset - offset;
              window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
              setActiveSection(id as SectionId);
            });
          }, 100);
        });
      }
    }
  }, []);

  // ... (Scroll Observer 的 useEffect 保持不變) ...
  useEffect(() => {
    const sections = Object.values(SectionId);
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };
    const observers: IntersectionObserver[] = [];
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(sectionId);
          });
        }, observerOptions);
        observer.observe(element);
        observers.push(observer);
      }
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      if (
        window.scrollY < 100 &&
        window.location.pathname === '/' &&
        !window.location.hash
      ) {
        setActiveSection(SectionId.HERO);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  // ... (handleNavClick 保持不變) ...
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      const element = document.getElementById(href);
      if (element) {
        e.preventDefault();
        const offset = 80;
        requestAnimationFrame(() => {
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        });
      }
      // 如果 element 不存在 (例如點擊 Blog 或在 Blog 頁點擊 Projects)，
      // 就不會執行 preventDefault，讓瀏覽器執行原本的跳轉 (href)
      setMobileOpen(false);
    },
    []
  );

  return (
    <nav className="site-nav fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-2 sm:px-4 pointer-events-none" aria-label="Main">
      <div
        className={`
        pointer-events-auto relative
        flex items-center justify-between gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-3 transition-all duration-500 ease-out
        ${
          scrolled || mobileOpen
            ? 'w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-[850px] lg:max-w-[950px] bg-white/70 backdrop-blur-xl shadow-lg shadow-orange-900/5 border border-white/40 rounded-full'
            : 'w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-7xl bg-transparent'
        }
      `}
      >
        <a
          href="/"
          onClick={(e) => handleNavClick(e, SectionId.HERO)}
          className="group flex items-center gap-1 sm:gap-2 flex-shrink-0"
        >
          <div
            className="w-7 h-7 sm:w-8 sm:h-8 text-white rounded-full flex items-center justify-center font-serif font-bold text-base sm:text-lg group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/30 flex-shrink-0"
            style={{ backgroundColor: 'hsl(var(--accent))' }}
          >
            S
          </div>
          <span
            className={`font-medium tracking-tight text-xs sm:text-sm ${
              scrolled
                ? 'hidden lg:block text-primary'
                : 'block text-primary'
            }`}
          >
            Shueny
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 min-w-0">
          {/* Inline links from md up; phones use the menu button below. */}
          <div className="hidden md:flex items-center md:gap-0 lg:gap-2 xl:gap-4 min-w-0">
            {navLinks.map((link) => {
              // 👇 1. 判斷是否為跨頁連結 (Blog)
              const isPageLink = link.href.startsWith('/');

              // 👇 2. 建構正確的 href
              // 如果是 Blog -> '/blog'
              // 如果是 Section -> '/#projects'
              const finalHref = isPageLink ? link.href : `/#${link.href}`;

              // 👇 3. 判斷 Active 狀態
              // 如果是 Blog -> 檢查網址路徑是否包含 '/blog'
              // 如果是 Section -> 檢查 activeSection 狀態
              const isActive = isPageLink
                ? currentPath.startsWith(link.href)
                : activeSection === link.href;

              return (
                <a
                  key={link.label}
                  href={finalHref}
                  onClick={(e) => handleNavClick(e, link.href)}
                  // Accessibility: Minimum touch target size 44x44px (WCAG 2.1)
                  // Increased font size and padding for better accessibility
                  className={`text-[13px] lg:text-sm font-medium transition-colors px-2 lg:px-3 py-2.5 relative group font-sans whitespace-nowrap flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                    isActive ? 'text-accent' : 'text-primary hover:text-accent'
                  }`}
                  aria-label={link.label}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-1/2 h-0.5 bg-accent transition-all duration-300 ${
                      isActive
                        ? 'w-full -translate-x-1/2'
                        : 'w-0 group-hover:w-1/2 group-hover:-translate-x-1/2'
                    }`}
                  ></span>
                </a>
              );
            })}
          </div>

          <div className="hidden md:block w-px h-5 bg-stone-300/50 flex-shrink-0"></div>

          <div className="relative language-switcher flex-shrink-0">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              // Accessibility: Minimum touch target size 44x44px and better contrast
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-2.5 sm:py-2.5 text-xs sm:text-sm font-medium text-stone-800 hover:text-accent transition-colors whitespace-nowrap min-h-[44px] min-w-[44px]"
              title={t.common.changeLanguage}
              aria-label={t.common.changeLanguage}
              aria-expanded={showLangMenu}
              aria-haspopup="true"
            >
              <GlobeIcon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span>{language}</span>
            </button>

            {showLangMenu && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-stone-200 rounded-lg shadow-lg py-1 min-w-[100px] z-50">
                {(['EN', 'DE', 'ZH'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setShowLangMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                      language === lang
                        ? 'text-accent font-semibold bg-orange-50'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    {lang === 'EN' && 'English'}
                    {lang === 'DE' && 'Deutsch'}
                    {lang === 'ZH' && '繁體中文'}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full text-stone-800 hover:text-accent transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
          >
            <MenuIcon open={mobileOpen} className="w-6 h-6" />
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="md:hidden absolute left-0 right-0 top-full mt-2 rounded-3xl bg-white/95 backdrop-blur-xl shadow-xl shadow-orange-900/10 border border-stone-100 p-2"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const isPageLink = link.href.startsWith('/');
                const finalHref = isPageLink ? link.href : `/#${link.href}`;
                const isActive = isPageLink
                  ? currentPath.startsWith(link.href)
                  : activeSection === link.href;
                return (
                  <li key={link.label}>
                    <a
                      href={finalHref}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center min-h-[48px] px-5 rounded-2xl text-base font-medium transition-colors ${
                        isActive ? 'text-accent bg-orange-50' : 'text-stone-800 hover:bg-stone-50'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

const Navbar: React.FC = () => {
  return (
    <LanguageProvider>
      <NavbarContent />
    </LanguageProvider>
  );
};

export default Navbar;
