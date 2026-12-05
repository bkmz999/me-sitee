import Photo from "./Photo";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import type { CSSProperties } from "react";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      <Photo
        src={images.hero}
        alt="Интерьер премиального барбершопа NOIR"
        sizes="100vw"
        priority
        className="absolute inset-0"
        imageClassName="drift"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/45 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      {/* Тонкие декоративные линии */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-5 hidden w-px bg-white/10 md:left-10 md:block" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-5 hidden w-px bg-white/10 md:right-10 md:block" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-32 md:px-16 md:pb-14">
        <p className="rise mb-6 text-[11px] uppercase tracking-[0.35em] text-gold md:mb-8" style={d(300)}>
          Barbershop · {site.city}
        </p>

        <h1 className="font-display text-[clamp(2.6rem,10.5vw,9.5rem)] font-light uppercase leading-[0.92] tracking-tight text-bone">
          <span className="rise block" style={d(450)}>Стиль.</span>
          <span className="rise block italic text-gold" style={d(650)}>Характер.</span>
          <span className="rise block" style={d(850)}>Точность.</span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-end md:justify-between">
          <div className="rise max-w-md" style={d(1100)}>
            <p className="text-lg leading-relaxed text-bone/80 md:text-xl">
              Искусство мужской стрижки. Индивидуальный подход к каждому образу.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gold bg-gold px-8 py-4 text-[12px] font-medium uppercase tracking-wider2 text-ink transition-colors duration-500 hover:bg-transparent hover:text-gold"
              >
                Записаться
              </a>
              <a
                href="#services"
                className="border border-white/30 px-8 py-4 text-[12px] uppercase tracking-wider2 text-bone transition-colors duration-500 hover:border-bone hover:bg-bone hover:text-ink"
              >
                Наши услуги
              </a>
            </div>
          </div>

          <div className="rise border-l border-gold/50 pl-5 text-sm leading-relaxed text-bone/70" style={d(1300)}>
            <p className="text-bone">{site.city}, {site.address}</p>
            {site.hours.map((h) => (
              <p key={h.days}>
                {h.days} · {h.time}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-0 left-1/2 hidden h-14 w-px -translate-x-1/2 bg-gold md:block scroll-cue" />
    </section>
  );
}
