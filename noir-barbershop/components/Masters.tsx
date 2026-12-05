import Photo from "./Photo";
import Reveal, { Line } from "./Reveal";
import { masters } from "@/lib/data";
import { images } from "@/lib/images";

export default function Masters() {
  return (
    <section id="masters" className="bg-graphite px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold">04 — Наши мастера</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="font-display text-5xl font-light leading-[1.02] md:text-8xl">
            Люди <span className="italic text-gold">за креслом</span>
          </h2>
        </Reveal>
        <p className="mt-6 text-sm text-bone/40">Имена и описания мастеров демонстрационные.</p>

        <div className="mt-20 space-y-24 md:mt-32 md:space-y-40">
          {masters.map((m, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={m.name} className="relative">
                <Line className="mb-12 md:mb-16" />
                <div className="grid grid-cols-12 items-center gap-y-10 md:gap-x-10">
                  <Reveal className={`col-span-12 md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}>
                    <Photo
                      src={images.masters[i]}
                      alt={`${m.name}, ${m.role}`}
                      sizes="(min-width: 768px) 40vw, 100vw"
                      grayscale
                      zoom
                      className="aspect-[4/5] w-full"
                    />
                  </Reveal>

                  <div className={`col-span-12 md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                    <Reveal>
                      <p className="font-display text-[clamp(5rem,14vw,11rem)] font-light leading-none text-outline">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                    </Reveal>
                    <Reveal delay={120}>
                      <h3 className="-mt-4 font-display text-4xl text-bone md:-mt-8 md:text-6xl">{m.name}</h3>
                      <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-gold">
                        {m.role} · {m.specialty}
                      </p>
                    </Reveal>
                    <Reveal delay={240}>
                      <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/65">{m.bio}</p>
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
