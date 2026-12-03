import { MAIN_PHONE } from '../data/contact';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

function CtaBand() {
  const { lang } = useLang();

  return (
    <section className="bg-[#1d2a52] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-3xl montserrat-700 leading-snug">{tx.ctaBand.title[lang]}</h2>
          <p className="mt-3 text-sm md:text-base text-white/80 montserrat-400">{tx.ctaBand.text[lang]}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href="#contact"
            className="btn rounded-full border-0 bg-white px-7 montserrat-600 text-black shadow-none hover:bg-white/85"
          >
            {tx.ctaBand.button[lang]}
          </a>
          <a
            href={MAIN_PHONE.href}
            className="btn rounded-full border border-white/50 bg-transparent px-7 montserrat-600 text-white shadow-none hover:bg-white/15"
          >
            {MAIN_PHONE.label}
          </a>
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
