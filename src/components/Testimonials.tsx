import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const REVIEWS = [
  {
    quote:
      "Заказывали ворота с лисой и совой по мотивам наших семейных прозвищ. Мастерская по резке взяла файл и сделала без единой правки — настолько чисто он был подготовлен.",
    author: "Марина, частный дом, Тула",
  },
  {
    quote:
      "Присылаем «Резбайке» пожелания клиентов — получаем DXF под наш станок день в день с эскизом. Экономим на дизайнере в штате, клиенты в восторге от узоров.",
    author: "Игорь, мастерская «СтальАрт»",
  },
  {
    quote:
      "Фигурки жениха и невесты с реальным сходством и щепоткой юмора — гости обсуждали их весь вечер. Файлы прислали с запасом на печать в двух размерах.",
    author: "Алина, свадебное агентство «Клевер»",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          kicker="Отзывы"
          title="Что говорят те, кто уже забрал свой файл"
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.author} delay={i * 0.08} className="h-full">
              <figure className="glass flex h-full flex-col justify-between rounded-[1.5rem] p-7">
                <blockquote className="font-display text-lg leading-snug text-ink text-balance">
                  «{review.quote}»
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-ink-soft">
                  {review.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
