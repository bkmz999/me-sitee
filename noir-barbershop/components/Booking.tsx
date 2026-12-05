import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import Reveal, { Line } from "./Reveal";
import { site } from "@/lib/site";

export default function Booking() {
  return (
    <section id="booking" className="relative overflow-hidden bg-ink px-5 py-28 md:px-10 md:py-44">
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(8rem,32vw,28rem)] font-light leading-none text-outline opacity-40"
      >
        NOIR
      </p>

      <div className="relative mx-auto max-w-[1440px]">
        <Reveal>
          <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold">07 — Запись</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="max-w-4xl font-display text-5xl font-light leading-[1.02] md:text-8xl">
            Ваш образ <span className="italic text-gold">начинается</span> здесь
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 inline-flex items-center gap-5 border border-gold bg-gold px-10 py-5 text-[13px] font-medium uppercase tracking-wider2 text-ink transition-colors duration-500 hover:bg-transparent hover:text-gold"
          >
            Записаться онлайн
            <ArrowRight size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-2" />
          </a>
        </Reveal>

        <div className="mt-24 md:mt-32">
          <Line />
          <div className="grid gap-12 pt-12 md:grid-cols-4">
            <Reveal>
              <Phone size={18} strokeWidth={1.25} className="mb-5 text-gold" />
              <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-bone/40">Телефон</p>
              <a href={site.phoneHref} className="font-display text-2xl transition-colors hover:text-gold">
                {site.phone}
              </a>
            </Reveal>
            <Reveal delay={100}>
              <MapPin size={18} strokeWidth={1.25} className="mb-5 text-gold" />
              <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-bone/40">Адрес</p>
              <p className="font-display text-2xl">
                {site.city},<br />
                {site.address}
              </p>
            </Reveal>
            <Reveal delay={200}>
              <Clock size={18} strokeWidth={1.25} className="mb-5 text-gold" />
              <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-bone/40">График</p>
              {site.hours.map((h) => (
                <p key={h.days} className="font-display text-2xl">
                  {h.days} <span className="text-bone/60">{h.time}</span>
                </p>
              ))}
            </Reveal>
            <Reveal delay={300}>
              <p className="mb-5 mt-[2.1rem] hidden md:block" />
              <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-bone/40">Соцсети</p>
              <ul className="space-y-1">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-2xl transition-colors hover:text-gold"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <p className="mt-12 text-xs text-bone/35">Контактные данные демонстрационные.</p>
        </div>
      </div>
    </section>
  );
}
