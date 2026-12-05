import { useEffect, useCallback, useState, useRef } from 'react';
import type { ClientData } from '../data/portfolios';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

interface Props {
  client: ClientData;
  /** Photo URL -> small preview URL */
  thumbs: Record<string, string>;
  /** Photo URL -> large copy for the main view */
  large: Record<string, string>;
  onClose: () => void;
}

function getVideoEmbed(url: string): string | null {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

interface GalleryImage {
  src: string;
  width: number;
  height: number;
}

interface GalleryProps {
  images: GalleryImage[];
  thumbs: Record<string, string>;
  large: Record<string, string>;
  title: string;
  /** Listen for the arrow keys on the whole page. */
  useKeys: boolean;
}

const ARROW =
  'absolute top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/85';

function ImageGallery({ images, thumbs, large, title, useKeys }: GalleryProps) {
  const { lang } = useLang();
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const strip = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const touchDelta = useRef(0);
  const count = images.length;

  useEffect(() => {
    if (!useKeys || count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + count) % count);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % count);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [useKeys, count]);

  // Keep the active preview in view, without moving the page.
  useEffect(() => {
    const box = strip.current;
    const active = box?.children[index] as HTMLElement | undefined;
    if (box && active) {
      box.scrollTo({ left: active.offsetLeft - (box.clientWidth - active.clientWidth) / 2, behavior: 'smooth' });
    }
  }, [index]);

  // Load the photos on both sides early.
  useEffect(() => {
    if (count < 2) return;
    for (const step of [1, count - 1]) {
      const next = images[(index + step) % count].src;
      new Image().src = large[next] ?? next;
    }
  }, [index, images, count, large]);

  if (count === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
    touchDelta.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    touchDelta.current = e.touches[0].clientX - touchStart.current;
  };
  const onTouchEnd = () => {
    const threshold = 50;
    if (touchDelta.current > threshold) prev();
    else if (touchDelta.current < -threshold) next();
    touchStart.current = null;
    touchDelta.current = 0;
  };

  const current = images[index];
  // On a phone, the frame follows the shape of most photos.
  const tall = images.filter((image) => image.height > image.width).length;
  const phoneFrame = tall * 2 > count ? 'aspect-4/5' : tall > 0 ? 'aspect-square' : 'aspect-4/3';

  return (
    <div>
      <div
        className={`relative w-full ${phoneFrame} sm:aspect-video sm:max-h-[64vh] overflow-hidden rounded-2xl bg-neutral-950 touch-pan-y`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Blurred copy of the photo fills the empty sides */}
        <img
          key={`bg-${current.src}`}
          src={thumbs[current.src] ?? current.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl"
        />
        {failed.has(current.src) ? (
          <span className="absolute inset-0 flex items-center justify-center text-sm montserrat-400 text-white/80">
            {tx.portfolio.imageError[lang]}
          </span>
        ) : (
          <img
            key={current.src}
            src={large[current.src] ?? current.src}
            width={current.width}
            height={current.height}
            alt={`${title} — ${tx.portfolio.image[lang]} ${index + 1}`}
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-contain"
            onError={() => setFailed((old) => new Set(old).add(current.src))}
          />
        )}
        {count > 1 && (
          <>
            <button type="button" onClick={prev} className={`${ARROW} left-3`} aria-label={tx.portfolio.prevImage[lang]}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button type="button" onClick={next} className={`${ARROW} right-3`} aria-label={tx.portfolio.nextImage[lang]}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <span className="absolute right-3 bottom-3 rounded-full bg-black/65 px-3 py-1 text-xs montserrat-500 text-white tabular-nums">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div ref={strip} className="relative mt-3 flex gap-2 overflow-x-auto p-1 [scrollbar-width:thin]">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${tx.portfolio.image[lang]} ${i + 1}`}
              aria-current={i === index}
              className={`h-14 w-20 sm:h-16 sm:w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-base-300 transition ${
                i === index ? 'ring-2 ring-info' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={thumbs[image.src] ?? image.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function VideoPlayer({ url }: { url: string }) {
  const embedUrl = getVideoEmbed(url);

  if (embedUrl) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden ring-1 ring-base-content/10">
        <iframe
          src={embedUrl}
          title="Video"
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <video
      src={url}
      poster={url.replace(/\.mp4$/, '.webp')}
      controls
      playsInline
      className="w-full aspect-video object-contain rounded-2xl bg-black ring-1 ring-base-content/10"
      preload="none"
    >
      <track kind="captions" />
    </video>
  );
}

export default function PortfolioModal({ client, thumbs, large, onClose }: Props) {
  const { lang } = useLang();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const hasPortfolio = client.portfolio.length > 0 &&
    client.portfolio.some(p => p.images.length > 0 || (p.videos && p.videos.length > 0));

  const clientName = client.name[lang];
  const projectCount = client.portfolio.length;
  const projectLabel = projectCount === 1 ? tx.portfolio.project[lang] : tx.portfolio.projects[lang];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${clientName} portfolio`}
    >
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]" aria-hidden="true" />

      {/* Modal content */}
      <div
        className="relative w-full min-w-0 max-w-5xl mx-3 md:mx-8 my-4 md:my-8 animate-[modalIn_0.3s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-base-100 rounded-3xl shadow-2xl overflow-hidden ring-1 ring-base-content/10">

          {/* Hero Header */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ background: `linear-gradient(135deg, ${client.color}, transparent)` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-transparent to-transparent" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-base-100/80 backdrop-blur-sm ring-1 ring-base-content/10 flex items-center justify-center text-base-content/60 hover:text-base-content hover:bg-base-100 transition-all hover:scale-110 shadow-lg"
              aria-label={tx.portfolio.close[lang]}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative px-4 md:px-8 pt-5 md:pt-6 pb-2 pr-16 md:pr-20 flex items-center gap-4 md:gap-5">
              <div className="flex aspect-3/2 w-24 md:w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-black/10">
                {client.logo ? (
                  <img src={client.logo} alt="" width={480} height={240} className="w-full object-contain" />
                ) : (
                  <span
                    className="px-2 text-center text-sm montserrat-700 leading-tight"
                    style={{ color: `color-mix(in oklab, ${client.color} 75%, black)` }}
                  >
                    {clientName}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="text-xl md:text-2xl montserrat-700 text-base-content leading-tight">{clientName}</h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="inline-flex items-center gap-1 text-xs montserrat-500 px-2.5 py-1 rounded-full bg-base-content/10 text-base-content/80">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                      <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                    </svg>
                    Portfolio
                  </span>
                  {hasPortfolio && (
                    <span className="text-xs montserrat-400 text-base-content/65">
                      {projectCount} {projectLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="px-4 md:px-8 py-4 md:py-5">
            {!hasPortfolio ? (
              <div className="text-center py-16">
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-info/20 to-accent/20 animate-pulse" />
                  <div className="absolute inset-2 rounded-full bg-base-100 flex items-center justify-center">
                    <svg className="w-10 h-10 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                    </svg>
                  </div>
                </div>
                <p className="text-lg text-base-content/60 montserrat-500">{tx.portfolio.comingSoon[lang]}</p>
                <p className="text-sm text-base-content/30 montserrat-300 mt-2 max-w-xs mx-auto">
                  {tx.portfolio.comingSoonDesc[lang]}
                </p>
              </div>
            ) : (
              <div className="space-y-10">
                {client.portfolio.map((item, idx) => (
                  <div key={idx}>
                    {/* Media */}
                    <div className="space-y-4">
                      {item.images.length > 0 && (
                        <ImageGallery
                          images={item.images}
                          thumbs={thumbs}
                          large={large}
                          title={item.title[lang]}
                          useKeys={client.portfolio.length === 1}
                        />
                      )}

                      {item.videos && item.videos.length > 0 && (
                        <div>
                          <h4 className="mb-3 text-sm montserrat-600 text-base-content/75">
                            {tx.portfolio.videos[lang]}
                          </h4>
                          <div className={`grid gap-4 ${item.videos.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                            {item.videos.map((video) => (
                              <VideoPlayer key={video} url={video} />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Project header */}
                    <div className="flex items-start gap-3 mt-5">
                      {client.portfolio.length > 1 && (
                        <span className="shrink-0 w-7 h-7 rounded-lg text-white text-xs montserrat-600 flex items-center justify-center mt-0.5" style={{ backgroundColor: client.color }}>
                          {idx + 1}
                        </span>
                      )}
                      <div>
                        <h4 className="text-lg md:text-xl montserrat-600 text-base-content leading-snug">{item.title[lang]}</h4>
                        <p className="text-sm md:text-base text-base-content/75 montserrat-400 leading-relaxed mt-2 whitespace-pre-line">
                          {item.description[lang]}
                        </p>
                      </div>
                    </div>

                    {idx < client.portfolio.length - 1 && (
                      <div className="flex items-center gap-4 mt-10">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-base-300 to-transparent" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 md:px-8 py-4 border-t border-base-content/5 bg-base-200/30 flex items-center justify-between">
            <p className="min-w-0 text-sm montserrat-500 text-base-content/65">
              {clientName} &times; MotionSix Studio
            </p>
            <button
              onClick={onClose}
              className="btn btn-sm btn-ghost montserrat-400 gap-1 text-base-content/60 hover:text-base-content"
            >
              {tx.portfolio.close[lang]}
              <kbd className="hidden md:inline-flex kbd kbd-xs text-base-content/30">Esc</kbd>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
