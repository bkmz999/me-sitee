import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-14 md:px-10">
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <a href="#top" className="font-display text-3xl tracking-[0.32em] text-bone">
            NOIR
          </a>
          <p className="mt-4 max-w-xs text-sm text-bone/45">
            Стиль. Характер. Точность. Премиальный барбершоп.
          </p>
        </div>

        <nav aria-label="Навигация в подвале">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">Навигация</p>
          <ul className="space-y-2 text-sm text-bone/70">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">Контакты</p>
          <ul className="space-y-2 text-sm text-bone/70">
            <li>
              <a href={site.phoneHref} className="transition-colors hover:text-gold">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold">
                {site.email}
              </a>
            </li>
            <li>
              {site.city}, {site.address}
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">Соцсети</p>
          <ul className="space-y-2 text-sm text-bone/70">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1440px] flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-bone/35 md:flex-row">
        <p>© {new Date().getFullYear()} NOIR BARBERSHOP. Все права защищены.</p>
        <p>Демонстрационный сайт: цены, контакты и отзывы примерные.</p>
      </div>
    </footer>
  );
}
