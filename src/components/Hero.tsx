import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_IMAGES } from '../data/products';

export function Hero() {
  return (
    <section className="border-b border-[#E5DFD5] bg-[#FAF8F5]">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5 lg:py-4"
          >
            <div className="space-y-6">
              <p className="text-[13px] font-medium tracking-wide text-[#877E75]">
                Мастерская 3D-печати · Натуральная палитра
              </p>

              <h1 className="font-display text-4xl leading-[1.08] font-medium tracking-tight text-[#1F1B18] sm:text-5xl lg:text-[54px]">
                Вещи, которые делают жизнь интереснее
              </h1>

              <p className="max-w-md text-base leading-relaxed text-[#5C544D] sm:text-[17px]">
                Создаём необычные и полезные вещи с помощью 3D-печати
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#catalog"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#2E2620] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-150 hover:bg-[#1F1B18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620]"
                >
                  <span>Смотреть каталог</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#custom-order"
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-[#D4CBBF] bg-transparent px-6 py-3 text-sm font-medium text-[#1F1B18] transition-colors duration-150 hover:border-[#2E2620] hover:bg-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620]"
                >
                  Индивидуальный заказ
                </a>
              </div>
            </div>

            {/* Quiet studio facts row */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E5DFD5] pt-6">
              <div>
                <p className="font-display tabular-nums text-2xl font-semibold text-[#1F1B18]">
                  14+
                </p>
                <p className="mt-0.5 text-xs text-[#5C544D]">Авторских моделей</p>
              </div>
              <div>
                <p className="font-display tabular-nums text-2xl font-semibold text-[#1F1B18]">
                  2–3 дня
                </p>
                <p className="mt-0.5 text-xs text-[#5C544D]">Печать и обработка</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#1F1B18]">
                  PLA
                </p>
                <p className="mt-0.5 text-xs text-[#5C544D]">Матовый биопластик</p>
              </div>
            </div>
          </motion.div>

          {/* Right showcase photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/3] h-full w-full overflow-hidden rounded-xl border border-[#E5DFD5] bg-[#EAE4DA] lg:min-h-[460px]">
              <img
                src={STUDIO_IMAGES.hero}
                alt="Эстетичная композиция из 3D-печатных изделий мастерской Оля печатает на травертине"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
