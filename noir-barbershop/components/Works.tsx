import Photo from "./Photo";
import Reveal from "./Reveal";
import { images } from "@/lib/images";

// Разные пропорции и смещения для асимметричной композиции
const layout = [
  "md:col-span-7 aspect-[4/3]",
  "md:col-span-5 aspect-[3/4] md:mt-28",
  "md:col-span-4 aspect-[3/4]",
  "md:col-span-8 aspect-[16/10] md:mt-16",
  "md:col-span-5 aspect-square md:-mt-10",
  "md:col-span-7 aspect-[16/11] md:mt-10",
];

export default function Works() {
  return (
    <section id="works" className="bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold">03 — Наши работы</p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-5xl font-light leading-[1.02] md:text-8xl">
                Результат <span className="italic text-gold">говорит</span>
                <br className="hidden md:block" /> сам за себя
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
          {images.works.map((w, i) => (
            <Reveal key={w.src} delay={(i % 2) * 120} className={layout[i]}>
              <Photo
                src={w.src}
                alt={w.alt}
                sizes="(min-width: 768px) 55vw, 100vw"
                zoom
                className="h-full w-full"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <p className="absolute bottom-5 left-5 translate-y-3 text-[11px] uppercase tracking-[0.3em] text-bone opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                  {String(i + 1).padStart(2, "0")} — {w.caption}
                </p>
              </Photo>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
