"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { reviews } from "@/lib/data";

export default function Reviews() {
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="bg-graphite px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-gold">06 — Отзывы</p>
          <p className="mb-16 text-xs text-bone/40 md:mb-24">
            Примеры отзывов. Тексты демонстрационные и не являются настоящими отзывами клиентов.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative min-h-[16rem] md:min-h-[18rem]" aria-live="polite">
            {reviews.map((r, i) => (
              <figure
                key={r.author}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                  i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
                }`}
                aria-hidden={i !== active}
              >
                <span aria-hidden className="font-display text-7xl leading-none text-gold/60">“</span>
                <blockquote className="font-display text-3xl font-light leading-snug text-bone md:text-5xl">
                  {r.text}
                </blockquote>
                <figcaption className="mt-8 text-[11px] uppercase tracking-[0.3em] text-bone/50">
                  {r.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 flex items-center justify-center gap-4" role="tablist" aria-label="Выбор отзыва">
          {reviews.map((r, i) => (
            <button
              key={r.author}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Отзыв ${i + 1}`}
              onClick={() => setActive(i)}
              className="group py-3"
            >
              <span
                className={`block h-px transition-all duration-700 ${
                  i === active ? "w-16 bg-gold" : "w-8 bg-white/25 group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
