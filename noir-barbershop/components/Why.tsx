import Photo from "./Photo";
import Reveal, { Line } from "./Reveal";
import { reasons } from "@/lib/data";
import { images } from "@/lib/images";

export default function Why() {
  return (
    <section id="why" className="bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-y-16 md:gap-x-10">
        <div className="col-span-12 md:col-span-7">
          <Reveal>
            <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold">05 — Почему NOIR</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mb-16 font-display text-5xl font-light leading-[1.02] md:mb-24 md:text-8xl">
              Пять <span className="italic text-gold">причин</span>
            </h2>
          </Reveal>

          <ol>
            {reasons.map((r, i) => (
              <li key={r.title}>
                <Line delay={i * 60} />
                <Reveal delay={i * 60}>
                  <div className="group grid grid-cols-[3rem_1fr] gap-x-4 py-7 md:grid-cols-[5rem_1fr] md:py-9">
                    <span className="pt-2 font-display text-xl text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-3xl font-light text-bone/80 transition-all duration-500 group-hover:translate-x-3 group-hover:text-bone md:text-5xl">
                        {r.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm text-bone/50 md:text-base">{r.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
            <li>
              <Line delay={400} />
            </li>
          </ol>
        </div>

        <div className="col-span-12 md:col-span-5">
          <div className="md:sticky md:top-28">
            <Reveal>
              <div className="relative">
                <div aria-hidden className="absolute -right-4 -top-4 hidden h-full w-full border border-gold/40 md:block" />
                <Photo
                  src={images.why}
                  alt="Чёрно-белое кресло барбера перед зеркалом"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  zoom
                  className="relative aspect-[3/4] w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
