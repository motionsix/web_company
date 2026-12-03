import { createContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

export type Lang = 'th' | 'en';

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: 'th',
  toggleLang: () => {},
});

const isBrowser = typeof window !== 'undefined';

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start with 'th' on the server so SSR output is deterministic.
  // The browser then syncs with localStorage in an effect after hydration.
  const [lang, setLang] = useState<Lang>('th');

  useEffect(() => {
    if (!isBrowser) return;
    const stored = (localStorage.getItem('lang') as Lang | null);
    if (stored && stored !== lang) {
      setLang(stored);
      document.documentElement.lang = stored;
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'th' ? 'en' : 'th';
      if (isBrowser) {
        localStorage.setItem('lang', next);
        document.documentElement.lang = next;
      }
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
