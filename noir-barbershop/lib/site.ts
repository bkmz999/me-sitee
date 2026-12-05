// Единое место для контактов и ссылок. Все данные демонстрационные.
export const site = {
  name: "NOIR BARBERSHOP",
  // На Vercel адрес подставится автоматически; свой домен можно задать
  // переменной NEXT_PUBLIC_SITE_URL в настройках проекта.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // Замените на реальную ссылку онлайн-записи (YCLIENTS, Dikidi, Altegio и т.п.)
  bookingUrl: "https://example.com/booking",
  phone: "+7 (900) 000-00-00",
  phoneHref: "tel:+79000000000",
  email: "hello@noir-barbershop.example",
  city: "Москва",
  address: "ул. Демонстрационная, 12",
  hours: [
    { days: "Пн — Пт", time: "10:00 — 21:00" },
    { days: "Сб — Вс", time: "11:00 — 20:00" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Telegram", href: "https://t.me/" },
    { label: "VK", href: "https://vk.com/" },
  ],
};

export const nav = [
  { label: "Услуги", href: "#services" },
  { label: "О нас", href: "#about" },
  { label: "Работы", href: "#works" },
  { label: "Контакты", href: "#booking" },
];
