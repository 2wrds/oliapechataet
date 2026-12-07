import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#about', label: 'О мастерской' },
  { href: '#custom-order', label: 'Индивидуальный заказ' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#"
          className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#1F1B18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E2620]"
        >
          Оля печатает
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-7 text-sm font-medium text-[#5C544D] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#1F1B18] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E2620]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action (Cart) + mobile drawer trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Открыть корзину, товаров: ${cartCount}`}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#1F1B18] transition-colors duration-150 hover:border-[#2E2620] hover:bg-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620]"
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span>Корзина</span>
            <span className="tabular-nums text-xs font-semibold text-[#5C544D]">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-[#1F1B18] transition-colors hover:bg-[#F3EFE8] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Мобильное меню"
          className="border-t border-[#E5DFD5] bg-[#FAF8F5] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#1F1B18] transition-colors hover:bg-[#F3EFE8]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
