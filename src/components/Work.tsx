import { useState } from 'react';
import { featuredWorks } from '../data/featured';
import type { FeaturedWork, WorkCategory } from '../data/featured';
import PortfolioModal from './PortfolioModal';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

type Filter = 'all' | WorkCategory;

const FILTERS: Filter[] = ['all', 'event', 'exhibition', 'tech'];
const PREVIEW_COUNT = 6;

interface WorkProps {
  covers: Record<string, string>;
  thumbs: Record<string, string>;
  large: Record<string, string>;
}

function Work({ covers, thumbs, large }: WorkProps) {
  const { lang } = useLang();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<FeaturedWork | null>(null);

  const matches = filter === 'all' ? featuredWorks : featuredWorks.filter((w) => w.category === filter);
  const collapsed = filter === 'all' && !expanded;
  const visible = collapsed ? matches.slice(0, PREVIEW_COUNT) : matches;

  return (
    <section id="work" className="bg-base-100 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl montserrat-700 text-base-content">
              {tx.work.titlePrefix[lang]}
              <span className="text-info">{tx.work.titleHighlight[lang]}</span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-base-content/65 montserrat-400">
              {tx.work.description[lang]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label={tx.work.filterLabel[lang]}>
            {FILTERS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm montserrat-500 transition-colors ${
                  filter === key
                    ? 'border-base-content bg-base-content text-base-100'
                    : 'border-base-content/20 text-base-content/75 hover:border-base-content/60'
                }`}
              >
                {tx.work.filters[key][lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((work) => (
            <button
              key={work.id}
              type="button"
              onClick={() => setSelected(work)}
              className="group flex cursor-pointer flex-col text-left"
            >
              <span className="relative block aspect-video w-full overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-base-content/10">
                <img
                  src={covers[work.id]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: work.focus }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-104 motion-reduce:transition-none"
                />
                {(work.item.videos?.length ?? 0) > 0 && (
                  <span className="absolute left-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-xs montserrat-500 text-white">
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6 4.2v15.6a1 1 0 0 0 1.5.86l13.2-7.8a1 1 0 0 0 0-1.72L7.5 3.34A1 1 0 0 0 6 4.2Z" />
                    </svg>
                    {tx.work.video[lang]}
                  </span>
                )}
                {work.item.images.length > 1 && (
                  <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-xs montserrat-500 text-white tabular-nums">
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7V4.5A1.5 1.5 0 0 1 8.5 3h11A1.5 1.5 0 0 1 21 4.5v11a1.5 1.5 0 0 1-1.5 1.5H17M4.5 7h11A1.5 1.5 0 0 1 17 8.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 19.5v-11A1.5 1.5 0 0 1 4.5 7Z" />
                    </svg>
                    {work.item.images.length}
                  </span>
                )}
              </span>

              <span className="mt-4 flex w-full items-start justify-between gap-4">
                <span className="min-w-0">
                  <span className="block text-base md:text-lg montserrat-600 leading-snug text-base-content transition-colors group-hover:text-info">
                    {work.item.title[lang]}
                  </span>
                  <span className="mt-1 block text-sm montserrat-400 text-base-content/65">
                    {work.client.name[lang]} · {work.kind}
                  </span>
                </span>
                <svg
                  className="mt-1 h-5 w-5 shrink-0 text-base-content/40 transition group-hover:translate-x-1 group-hover:text-info"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </span>
            </button>
          ))}
        </div>

        {collapsed && matches.length > PREVIEW_COUNT && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="btn rounded-full border-base-content/25 bg-transparent px-7 montserrat-500 text-base-content shadow-none hover:bg-base-content hover:text-base-100"
            >
              {tx.work.showAll[lang]} ({matches.length})
            </button>
          </div>
        )}
      </div>

      {selected && (
        <PortfolioModal
          client={{ ...selected.client, portfolio: [selected.item] }}
          thumbs={thumbs}
          large={large}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

export default Work;
