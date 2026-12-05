// Все фотографии собраны здесь, чтобы их было легко заменить.
// Источник: Unsplash (https://unsplash.com/license). Ссылка вида /photos/<id>/download
// отдаёт файл; next/image оптимизирует его и кэширует.
// Чтобы использовать свои снимки, положите их в /public/images и укажите
// пути вроде "/images/hero.jpg".

const u = (id: string, w = 1800) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

export const images = {
  hero: u("BBGyxhtPpC0", 2400),
  about: u("k6RsU8om2UE"),
  aboutSmall: u("dU6eE_j2My8", 1000),
  why: u("Xw1NnubpdPY"),
  works: [
    { src: u("ydd_DCROCTA"), alt: "Классическая мужская стрижка", caption: "Классика" },
    { src: u("6gs0o1G6-XM"), alt: "Моделирование бороды ножницами", caption: "Борода" },
    { src: u("PDDvMlScofU"), alt: "Барбер за работой", caption: "Контур" },
    { src: u("codY8UmLlu0"), alt: "Стрижка ножницами", caption: "Ножницы" },
    { src: u("I2qtMgu8IJA"), alt: "Моделирование бороды, чёрно-белое фото", caption: "Форма" },
    { src: u("Yb6tFZfh28Y"), alt: "Барбер стрижёт клиента", caption: "Ритуал" },
  ],
  masters: [
    u("codY8UmLlu0", 1400),
    u("I2qtMgu8IJA", 1400),
    u("PDDvMlScofU", 1400),
  ],
};
