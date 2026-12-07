import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function Footer() {
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedContact(label);
    window.setTimeout(() => {
      setCopiedContact((prev) => (prev === label ? null : prev));
    }, 1800);
  };

  return (
    <footer
      id="contacts"
      className="border-t border-[#E5DFD5] bg-[#F3EFE8] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Description */}
          <div className="space-y-4 md:col-span-4">
            <a
              href="#"
              className="font-display inline-block text-2xl font-semibold text-[#1F1B18]"
            >
              Оля печатает
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[#5C544D]">
              Небольшая мастерская 3D-печати. Делаем минималистичные аксессуары для
              дома, рабочего стола, игр и особенных подарков.
            </p>
            <p className="text-xs leading-relaxed text-[#877E75]">
              Индивидуальные заказы принимаем по эскизам, фотографиям и готовым
              3D-моделям. Доставка по всей России.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3 md:col-span-2">
            <h3 className="text-sm font-semibold text-[#1F1B18]">Разделы</h3>
            <ul className="space-y-2.5 text-sm text-[#5C544D]">
              <li>
                <a href="#catalog" className="hover:text-[#1F1B18] hover:underline">
                  Каталог
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#1F1B18] hover:underline">
                  О мастерской
                </a>
              </li>
              <li>
                <a
                  href="#custom-order"
                  className="hover:text-[#1F1B18] hover:underline"
                >
                  Индивидуальный заказ
                </a>
              </li>
              <li>
                <a href="#contacts" className="hover:text-[#1F1B18] hover:underline">
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-[#1F1B18]">Контакты</h3>
            <ul className="space-y-2.5 text-sm text-[#5C544D]">
              <li>
                <button
                  type="button"
                  onClick={() => handleCopy('email', 'hello@olyaprints.ru')}
                  className="inline-flex cursor-pointer items-center gap-2 text-left hover:text-[#1F1B18]"
                >
                  <span>hello@olyaprints.ru</span>
                  {copiedContact === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-[#5E6D55]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#877E75]" />
                  )}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', '+7 (999) 412-08-35')}
                  className="tabular-nums inline-flex cursor-pointer items-center gap-2 text-left hover:text-[#1F1B18]"
                >
                  <span>+7 (999) 412-08-35</span>
                  {copiedContact === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-[#5E6D55]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#877E75]" />
                  )}
                </button>
              </li>
              <li className="text-xs text-[#877E75]">
                Пн–Сб, с 10:00 до 20:00 (МСК)
              </li>
            </ul>
          </div>

          {/* Socials & Custom orders */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-[#1F1B18]">
              Сообщество и связь
            </h3>
            <div className="flex flex-wrap gap-3 text-sm text-[#5C544D]">
              <button
                type="button"
                onClick={() => handleCopy('tg', '@olya_prints')}
                className="cursor-pointer rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#1F1B18] transition-colors hover:border-[#2E2620]"
              >
                {copiedContact === 'tg' ? 'Скопировано: @olya_prints' : 'Telegram · @olya_prints'}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('vk', 'vk.com/olya_prints')}
                className="cursor-pointer rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#1F1B18] transition-colors hover:border-[#2E2620]"
              >
                {copiedContact === 'vk' ? 'Ссылка скопирована' : 'ВКонтакте'}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('pin', 'pinterest.com/olyaprints')}
                className="cursor-pointer rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#1F1B18] transition-colors hover:border-[#2E2620]"
              >
                {copiedContact === 'pin' ? 'Ссылка скопирована' : 'Pinterest'}
              </button>
            </div>
            <p className="pt-1 text-xs leading-relaxed text-[#877E75]">
              Для индивидуального расчёта приложите эскиз в разделе{' '}
              <a href="#custom-order" className="underline hover:text-[#1F1B18]">
                «Индивидуальный заказ»
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#DFD7CA] pt-6 text-xs text-[#877E75] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} «Оля печатает». Мастерская 3D-печати.</p>
          <p>Демонстрационная витрина · Все цены указаны в рублях (₽)</p>
        </div>
      </div>
    </footer>
  );
}
