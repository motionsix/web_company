import { useState } from 'react';
import { clients } from '../data/portfolios';
import type { ClientData } from '../data/portfolios';
import PortfolioModal from './PortfolioModal';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

function Clients({ thumbs, large }: { thumbs: Record<string, string>; large: Record<string, string> }) {
  const [selectedClient, setSelectedClient] = useState<ClientData | null>(null);
  const [failedLogos, setFailedLogos] = useState<Set<string>>(new Set());
  const { lang } = useLang();
  const visibleClients = clients.filter((client) =>
    client.portfolio.some(
      (item) => item.images.length > 0 || (item.videos?.length ?? 0) > 0
    )
  );

  return (
    <section id="clients" className="relative bg-base-200/50 py-20 md:py-32 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-accent/4 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 z-10">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs montserrat-500 tracking-[0.2em] uppercase text-accent mb-3">
            {tx.clients.subtitle[lang]}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl montserrat-700 text-base-content">
            {tx.clients.titlePrefix[lang]} <span className="text-accent">{tx.clients.titleHighlight[lang]}</span>
          </h2>
          <div className="mt-4 h-1 w-16 md:w-20 bg-linear-to-r from-accent to-accent/30 mx-auto rounded-full" />
        </div>

        {/* Client grid */}
        <div className="mx-auto grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-7">
          {visibleClients.map((client) => {
            const name = client.name[lang];
            const showLogo = client.logo && !failedLogos.has(client.name.en);

            return (
              <button
                key={client.name.en}
                type="button"
                onClick={() => setSelectedClient(client)}
                aria-label={`${name} portfolio`}
                className="group flex cursor-pointer flex-col"
              >
                <span className="flex aspect-3/2 w-full items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-black/10 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl motion-reduce:transform-none">
                  {showLogo ? (
                    <img
                      src={client.logo}
                      alt=""
                      width={480}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-contain"
                      onError={() => setFailedLogos((prev) => new Set(prev).add(client.name.en))}
                    />
                  ) : (
                    <span
                      className="px-4 text-center text-xl montserrat-700 leading-tight"
                      style={{ color: `color-mix(in oklab, ${client.color} 75%, black)` }}
                    >
                      {name}
                    </span>
                  )}
                </span>
                <span className="mt-2.5 w-full px-1 text-center text-xs sm:text-sm montserrat-500 leading-snug text-base-content/75 text-balance transition-colors group-hover:text-base-content">
                  {name}
                </span>
              </button>
            );
          })}

          {/* Fills the last place in the grid */}
          <a href="#contact" className="group flex flex-col sm:col-span-2">
            <span className="flex aspect-3/2 sm:aspect-auto sm:flex-1 w-full items-center justify-center rounded-2xl border-2 border-dashed border-base-content/25 text-base montserrat-600 text-base-content/75 transition-colors group-hover:border-accent group-hover:text-accent">
              {tx.clients.yourBrand[lang]}
            </span>
            <span className="mt-2.5 w-full px-1 text-center text-xs sm:text-sm montserrat-500 text-accent">
              {tx.clients.yourBrandCta[lang]} <span aria-hidden="true">→</span>
            </span>
          </a>
        </div>

        {/* Hint text */}
        <div className="mt-10 md:mt-12 text-center">
          <p className="inline-flex items-center gap-2 text-base-content/65 montserrat-400 text-xs md:text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59" />
            </svg>
            {tx.clients.hint[lang]}
          </p>
        </div>
      </div>

      {selectedClient && (
        <PortfolioModal
          client={selectedClient}
          thumbs={thumbs}
          large={large}
          onClose={() => setSelectedClient(null)}
        />
      )}
    </section>
  );
}

export default Clients;
