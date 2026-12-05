import Photo from "./Photo";
import Reveal, { Line } from "./Reveal";
import { images } from "@/lib/images";

export default function About() {
  return (
    <section id="about" className="relative bg-ink px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1440px]">
        <Line />
        <div className="mt-16 grid grid-cols-12 gap-y-16 md:mt-24 md:gap-x-10">
          {/* Фотографии */}
          <div className="relative col-span-12 md:col-span-7">
            <Reveal>
              <Photo
                src={images.about}
                alt="Интерьер барбершопа: кирпичная стена и деревянный пол"
                sizes="(min-width: 768px) 58vw, 100vw"
                zoom
                className="aspect-[4/5] w-full md:w-[88%]"
              />
            </Reveal>
            <Reveal delay={200} className="absolute -bottom-10 right-0 w-[48%] md:-bottom-16 md:right-0 md:w-[42%]">
              <Photo
                src={images.aboutSmall}
                alt="Кресло барбера перед зеркалом"
                sizes="(min-width: 768px) 24vw, 48vw"
                zoom
                className="aspect-[3/4] w-full border-[6px] border-ink md:border-[10px]"
              />
            </Reveal>
          </div>

          {/* Текст */}
          <div className="col-span-12 flex flex-col justify-center md:col-span-5 md:pl-6">
            <Reveal>
              <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold">01 — О барбершопе</p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-5xl font-light leading-[1.02] text-bone md:text-7xl">
                Классика <span className="italic text-gold">встречает</span> современность
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-10 max-w-md text-lg leading-relaxed text-bone/70">
                NOIR — пространство, где классика встречается с современным стилем.
                Мы уделяем внимание каждой детали, создавая образ, который
                подчёркивает индивидуальность.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <a
                href="#works"
                className="group mt-10 inline-flex items-center gap-4 text-[12px] uppercase tracking-wider2 text-bone"
              >
                Смотреть работы
                <span className="h-px w-12 bg-gold transition-all duration-500 group-hover:w-24" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
