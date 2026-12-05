import { useState } from 'react';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

// Class names are written in full so Tailwind can find them.
const servicesMeta = [
  {
    image: '/services/immersive.webp',
    position: '50% 40%',
    fallback: 'from-info/60 to-info/10',
    dot: 'bg-info',
    text: 'text-info',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
      </svg>
    ),
  },
  {
    image: '/services/interactive.webp',
    position: '50% 75%',
    fallback: 'from-accent/60 to-accent/10',
    dot: 'bg-accent',
    text: 'text-accent',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59" />
      </svg>
    ),
  },
  {
    image: '/services/digital.webp',
    position: '60% 45%',
    fallback: 'from-secondary/60 to-secondary/10',
    dot: 'bg-secondary',
    text: 'text-secondary',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
      </svg>
    ),
  },
] as const;

type Meta = (typeof servicesMeta)[number];

interface ServiceCardProps {
  index: number;
  title: string;
  tagline: string;
  description: string;
  capabilities: readonly string[];
  meta: Meta;
  ask: string;
}

function ServiceCard({ index, title, tagline, description, capabilities, meta, ask }: ServiceCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href="#contact"
      className="group flex flex-col overflow-hidden rounded-2xl bg-base-200/60 ring-1 ring-base-content/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:ring-base-content/20"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-base-300">
        {!imgFailed ? (
          <img
            src={meta.image}
            alt={title}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: meta.position }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className={`absolute inset-0 bg-linear-to-br ${meta.fallback}`} />
        )}
        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 md:p-5 text-white">
          <span className="montserrat-600 text-sm tracking-[0.2em]">{String(index + 1).padStart(2, '0')}</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/30 backdrop-blur-sm">
            {meta.icon}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-7">
        <span className={`text-sm montserrat-600 ${meta.text}`}>{tagline}</span>
        <h3 className="mt-2 text-xl md:text-2xl montserrat-700 text-base-content">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed montserrat-400 text-base-content/70">{description}</p>

        <ul className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {capabilities.map((cap) => (
            <li
              key={cap}
              className="inline-flex items-center gap-1.5 rounded-full border border-base-content/15 px-2.5 py-1 text-xs montserrat-500 text-base-content/80"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
              {cap}
            </li>
          ))}
        </ul>

        <span className="mt-auto flex items-center justify-between border-t border-base-content/10 pt-5 text-sm montserrat-600 text-base-content">
          {ask}
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-base-content text-base-100 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </span>
      </div>
    </a>
  );
}

function Services() {
  const { lang } = useLang();

  return (
    <section id="services" className="bg-base-100 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <span className="inline-block text-xs montserrat-500 tracking-[0.2em] uppercase text-info mb-3">
              {tx.services.subtitle[lang]}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl montserrat-700 text-base-content">
              {tx.services.titlePrefix[lang]} <span className="text-info">{tx.services.titleHighlight[lang]}</span>
            </h2>
          </div>
          <p className="max-w-xl text-balance text-sm md:text-base text-base-content/65 montserrat-400 md:text-right">
            {tx.services.description[lang]}
          </p>
        </div>

        <div className="mt-10 md:mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tx.services.items.map((item, i) => (
            <ServiceCard
              key={item.title}
              index={i}
              title={item.title}
              tagline={item.tagline[lang]}
              description={item.description[lang]}
              capabilities={item.capabilities}
              meta={servicesMeta[i]}
              ask={tx.services.ask[lang]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
