import { STUDIO_IMAGES } from '../data/products';

const CRAFT_STEPS = [
  {
    step: '01',
    title: 'От эскиза к модели',
    description:
      'Проектируем геометрию с учётом толщины стенок, эргономики и того, как свет ложится на поверхность.',
  },
  {
    step: '02',
    title: 'Неспешная 3D-печать',
    description:
      'Печатаем на точных принтерах с мелкой высотой слоя, чтобы рельеф выглядел благородно и аккуратно.',
  },
  {
    step: '03',
    title: 'Ручная проверка',
    description:
      'Каждое изделие шлифуем, очищаем от поддержек, дополняем силиконовыми опорами и бережно упаковываем.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#E5DFD5] bg-[#F3EFE8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Workshop Photography */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] h-full w-full overflow-hidden rounded-xl border border-[#DFD7CA] bg-[#EAE4DA]">
              <img
                src={STUDIO_IMAGES.workshop}
                alt="Рабочее пространство мастерской Оля печатает: 3D-принтер, катушки матового пластика и готовые изделия"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Editorial Text */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-2">
            <div className="space-y-5">
              <p className="text-[13px] font-medium text-[#877E75]">
                О мастерской · Процесс и материалы
              </p>
              <h2 className="font-display text-3xl font-medium tracking-tight text-[#1F1B18] sm:text-4xl">
                Внимание к деталям в каждом слое
              </h2>
              <p className="text-base leading-relaxed text-[#3F3832] sm:text-[17px]">
                Оля печатает — это небольшая мастерская, где современные технологии
                помогают создавать интересные и полезные вещи. Мы любим красивые
                детали, продуманные решения и изделия, которые хочется использовать
                каждый день. Каждая модель проходит путь от цифровой идеи до
                готового изделия.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#DFD7CA] pt-7 sm:grid-cols-3">
              {CRAFT_STEPS.map((item) => (
                <div key={item.step} className="space-y-1.5">
                  <span className="font-display tabular-nums text-xl font-semibold text-[#9A7B5C]">
                    {item.step}.
                  </span>
                  <h3 className="text-sm font-semibold text-[#1F1B18]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5C544D]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
