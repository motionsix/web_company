import { useEffect, useState } from 'react';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';
import type { Bilingual } from '../data/translations';

export interface HeroSlide {
  src: string;
  srcSet: string;
  label: Bilingual;
}

const SLIDE_MS = 6000;
const TECH = ['Interactive', 'Immersive', 'VR / AR', 'Game', 'Photo Booth'];

function Hero({ slides }: { slides: HeroSlide[] }) {
  const { lang } = useLang();
  const [index, setIndex] = useState(0);
  // Slides after the first load only once the page is running.
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setReady(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [paused, slides.length, index]);

  return (
    <section className="relative min-h-[calc(100svh-4.5rem)] flex items-center overflow-hidden bg-black text-white">
      {/* Project photos */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, i) =>
          i === 0 || ready ? (
            <img
              key={slide.src}
              src={slide.src}
              srcSet={slide.srcSet || undefined}
              sizes="100vw"
              alt=""
              fetchPriority={i === 0 ? 'high' : 'low'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
                i === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : null
        )}
        <div className="absolute inset-0 bg-black/55 md:bg-black/25" />
        <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/80 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-16 pb-28 md:pt-24 md:pb-32">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl montserrat-700 tracking-tight leading-[1.1]">
          BUILDING <span className="text-[#7fa8ff]">GAMES</span>,
          <br />
          <span className="text-[#6fdc85]">EVENTS</span>, AND
          <br />
          <span className="text-[#ff6bb0]">EXPERIENCES</span>
        </h1>

        <p className="mt-6 text-lg md:text-2xl montserrat-600">{tx.hero.tagline[lang]}</p>
        <p className="mt-3 max-w-xl text-base md:text-lg leading-relaxed text-white/80 montserrat-400">
          {tx.hero.intro[lang]}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {TECH.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/25 bg-black/30 px-3 py-1 text-xs md:text-sm montserrat-500 text-white/90"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3 md:gap-4">
          <a
            href="#contact"
            className="btn md:btn-lg rounded-full border-0 bg-white px-7 text-base montserrat-600 text-black shadow-none hover:bg-white/85"
          >
            {tx.hero.ctaStart[lang]}
          </a>
          <a
            href="#work"
            className="btn md:btn-lg rounded-full border border-white/50 bg-transparent px-7 text-base montserrat-600 text-white shadow-none hover:bg-white/15"
          >
            {tx.hero.ctaWork[lang]}
          </a>
        </div>
      </div>

      {/* Slide name and controls */}
      {slides.length > 0 && (
        <div className="absolute inset-x-0 bottom-6 z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4">
            <p className="min-w-0 truncate text-xs md:text-sm montserrat-500 text-white/80">
              {tx.hero.photoFrom[lang]} {slides[index].label[lang]}
            </p>
            <div className="flex shrink-0 items-center">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${tx.hero.slide[lang]} ${i + 1}`}
                  aria-current={i === index}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center"
                >
                  <span className={`h-1 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-4 bg-white/40'}`} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? tx.hero.play[lang] : tx.hero.pause[lang]}
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-white/80 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  {paused ? <path d="M6 4l10 6-10 6V4z" /> : <path d="M5 4h3.5v12H5V4zm6.5 0H15v12h-3.5V4z" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Hero;
