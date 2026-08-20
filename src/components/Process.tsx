import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { LaserDivider } from "./LaserDivider";

const STEPS = [
  {
    n: "01",
    title: "Заявка и идея",
    text: "Рассказываете, что хотите: забор с характером, светильник в подарок или фигурку по фото. Присылаете референсы — даже на салфетке.",
  },
  {
    n: "02",
    title: "Эскиз за 2–4 дня",
    text: "Рисуем 1–2 варианта в вашей стилистике, обсуждаем детали и юмор — насколько сказочно, насколько по-настоящему.",
  },
  {
    n: "03",
    title: "Правки без счётчика",
    text: "Уточняем пропорции, размеры под ваш станок или принтер, проверяем технологичность — пока файл не сядет идеально.",
  },
  {
    n: "04",
    title: "Готовый файл",
    text: "Отдаём DXF/AI или STL/OBJ с комментариями по резке или печати. Файл — ваш, используйте хоть в трёх мастерских.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <SectionHeading
          kicker="Как мы работаем"
          title="От идеи до файла, готового к резке или печати"
          description="Прозрачный процесс без сюрпризов — вы видите эскиз до того, как что-то режется или печатается."
        />

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08} className="relative">
              <span className="font-display text-5xl font-semibold text-amber-soft">
                {step.n}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                {step.text}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <LaserDivider />
        </div>
      </div>
    </section>
  );
}
