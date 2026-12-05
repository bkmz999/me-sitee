import { ArrowUpRight } from "lucide-react";
import Reveal, { Line } from "./Reveal";
import { services } from "@/lib/data";
import { site } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="bg-graphite px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-14 md:gap-x-10">
        <div className="col-span-12 md:col-span-4">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold">02 — Услуги</p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-5xl font-light leading-[1.02] md:text-7xl">
                Услуги <span className="italic text-gold">и цены</span>
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-8 max-w-xs text-bone/60">
                Каждый визит начинается с разговора. Цены демонстрационные.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="col-span-12 md:col-span-8">
          {services.map((s, i) => (
            <li key={s.name}>
              <Line delay={i * 80} />
              <Reveal delay={i * 80}>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 px-2 py-8 transition-colors duration-500 hover:bg-white/[0.03] md:grid-cols-[4rem_1fr_auto_2rem] md:gap-x-8 md:px-6 md:py-10"
                >
                  <span className="font-display text-xl text-gold/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="transition-transform duration-500 group-hover:translate-x-2">
                    <h3 className="font-display text-3xl font-light text-bone md:text-5xl">{s.name}</h3>
                    <p className="mt-2 max-w-md text-sm text-bone/55 md:text-base">{s.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl text-bone md:text-4xl">{s.price}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-bone/40">{s.duration}</p>
                  </div>
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.25}
                    className="hidden -translate-x-3 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block"
                  />
                </a>
              </Reveal>
            </li>
          ))}
          <li>
            <Line delay={450} />
          </li>
        </ul>
      </div>
    </section>
  );
}
