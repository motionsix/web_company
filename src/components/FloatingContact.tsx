import { useEffect, useState } from 'react';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

/** Shows after the hero, hides while the contact section is on screen. */
function FloatingContact() {
  const { lang } = useLang();
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const contact = document.getElementById('contact');
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting));
    if (contact) observer.observe(contact);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  if (!pastHero || atContact) return null;

  return (
    <a
      href="#contact"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-base-content px-5 py-3 text-sm montserrat-600 text-base-100 shadow-lg transition-transform hover:scale-105"
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5M4 5h16v12H9l-5 4V5z" />
      </svg>
      {tx.ctaBand.floating[lang]}
    </a>
  );
}

export default FloatingContact;
