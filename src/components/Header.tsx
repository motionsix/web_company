import { useState, useCallback, useRef, useEffect } from 'react';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';
import { MAIN_PHONE } from '../data/contact';

const LOGO_DARK = "/Logo/Logo_W.svg";
const LOGO_LIGHT = "/Logo/Logo_B.svg";

const isBrowser = typeof window !== 'undefined';

function Header() {
  // Default to 'dark' on the server so SSR output is deterministic.
  // The inline init script in Layout.astro sets the real value on <html>
  // before hydration, so this just re-syncs on mount.
  const [theme, setTheme] = useState('dark');
  const btnRef = useRef<HTMLButtonElement>(null);
  const { lang, toggleLang } = useLang();

  useEffect(() => {
    if (!isBrowser) return;
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    if (current !== theme) setTheme(current);
  }, [theme]);

  const applyTheme = useCallback((next: string) => {
    if (!isBrowser) return;
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';

    if (!isBrowser || !document.startViewTransition || !btnRef.current) {
      applyTheme(next);
      return;
    }

    const btn = btnRef.current;
    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(next);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  }, [theme, applyTheme]);

  const isDark = theme === 'dark';
  const logoSrc = isDark ? LOGO_DARK : LOGO_LIGHT;

  const LangToggle = () => (
    <button
      onClick={toggleLang}
      className="btn btn-ghost btn-sm montserrat-500 text-xs px-2 text-base-content/70 hover:text-base-content"
      aria-label="Toggle language"
    >
      <span className={lang === 'th' ? 'text-base-content' : 'text-base-content/30'}>TH</span>
      <span className="text-base-content/20 mx-0.5">/</span>
      <span className={lang === 'en' ? 'text-base-content' : 'text-base-content/30'}>EN</span>
    </button>
  );

  const ThemeToggle = ({ refProp }: { refProp?: React.RefObject<HTMLButtonElement | null> }) => (
    <button
      ref={refProp}
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle btn-sm text-base-content"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );

  return (
    <>
    <a
      href="#work"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-999 focus:px-4 focus:py-2 focus:bg-info focus:text-white focus:rounded-lg focus:montserrat-500 focus:text-sm focus:shadow-lg"
    >
      {lang === 'th' ? 'ข้ามไปยังเนื้อหา' : 'Skip to content'}
    </a>
    <header className="sticky top-0 bg-base-100/90 backdrop-blur border-b border-base-300 z-50 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center" aria-label="MOTIONSIX STUDIO home">
          <img
            src={logoSrc}
            alt="MOTIONSIX STUDIO logo"
            className="h-8 md:h-12 w-auto"
            height={48}
          />
        </a>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <LangToggle />
          <ThemeToggle refProp={btnRef} />
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle text-base-content hover:bg-base-content/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow-xl bg-base-200 border border-base-300 rounded-lg w-52">
              <li>
                <a href="#work" className="text-base-content hover:bg-info/20 hover:text-info montserrat-500 py-3">
                  {tx.nav.work[lang]}
                </a>
              </li>
              <li>
                <a href="#services" className="text-base-content hover:bg-info/20 hover:text-info montserrat-500 py-3">
                  {tx.nav.services[lang]}
                </a>
              </li>
              <li>
                <a href="#about" className="text-base-content hover:bg-accent/20 hover:text-accent montserrat-500 py-3">
                  {tx.nav.about[lang]}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-base-content hover:bg-secondary/20 hover:text-secondary montserrat-500 py-3">
                  {tx.nav.contact[lang]}
                </a>
              </li>
              <li>
                <a href={MAIN_PHONE.href} className="text-base-content montserrat-500 py-3">
                  {MAIN_PHONE.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <nav className="flex gap-6 montserrat-500 text-base">
            <a href="#work" className="text-base-content hover:text-info transition-colors">{tx.nav.work[lang]}</a>
            <a href="#services" className="text-base-content hover:text-info transition-colors">{tx.nav.services[lang]}</a>
            <a href="#about" className="text-base-content hover:text-accent transition-colors">{tx.nav.about[lang]}</a>
          </nav>
          <a href={MAIN_PHONE.href} className="hidden lg:inline montserrat-500 text-sm text-base-content/75 hover:text-base-content">
            {MAIN_PHONE.label}
          </a>
          <div className="flex items-center gap-1">
            <LangToggle />
            <ThemeToggle refProp={btnRef} />
          </div>
          <a
            href="#contact"
            className="btn btn-sm rounded-full border-0 bg-base-content px-5 montserrat-600 text-base-100 shadow-none hover:bg-base-content/85"
          >
            {tx.nav.contact[lang]}
          </a>
        </div>
      </div>
    </header>
    </>
  );
}

export default Header;
