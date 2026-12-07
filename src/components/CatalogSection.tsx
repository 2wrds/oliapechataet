import { useMemo, useState } from 'react';
import { ArrowUpDown, Check, Search, X } from 'lucide-react';
import { CATEGORIES, formatPriceRub, PRODUCTS } from '../data/products';
import { CategoryId, Product, ProductColor, SortOrder } from '../types/shop';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  onAddToCart: (product: Product, color: ProductColor) => void;
  onSelectProduct: (product: Product, selectedColor: ProductColor) => void;
}

export function CatalogSection({
  onAddToCart,
  onSelectProduct,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, string>>({});
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortOrder]);

  const getSelectedColor = (product: Product): ProductColor => {
    const savedId = selectedColorMap[product.id];
    return product.colors.find((c) => c.id === savedId) ?? product.colors[0];
  };

  const handleSelectColor = (productId: string, colorId: string) => {
    setSelectedColorMap((prev) => ({ ...prev, [productId]: colorId }));
  };

  const handleAdd = (product: Product) => {
    const color = getSelectedColor(product);
    onAddToCart(product, color);
    setAddedFeedbackId(`${product.id}-${color.id}`);
    window.setTimeout(() => {
      setAddedFeedbackId((prev) =>
        prev === `${product.id}-${color.id}` ? null : prev,
      );
    }, 1400);
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortOrder('default');
  };

  return (
    <section id="catalog" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="text-[13px] font-medium text-[#877E75]">
              Коллекция изделий · 5 направлений
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#1F1B18] sm:text-4xl">
              Каталог мастерской
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C544D]">
            Каждое изделие печатается в выбранном вами оттенке из матового или
            шелковистого PLA-пластика и проверяется вручную.
          </p>
        </div>

        {/* Filter bar: Categories + Search + Price sort */}
        <div className="mb-10 space-y-4 border-b border-[#E5DFD5] pb-6">
          <div
            role="tablist"
            aria-label="Фильтр по категориям"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620] ${
                    isActive
                      ? 'bg-[#2E2620] text-[#FAF8F5]'
                      : 'border border-[#E5DFD5] bg-[#FFFFFF] text-[#5C544D] hover:border-[#C9BFAF] hover:text-[#1F1B18]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search input */}
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#877E75]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по названию или назначению..."
                aria-label="Поиск товаров"
                className="min-h-[42px] w-full rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] py-2 pr-9 pl-10 text-sm text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистить поиск"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-1 text-[#877E75] hover:text-[#1F1B18]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="tabular-nums text-xs text-[#877E75]">
                Найдено: {filteredProducts.length}
              </span>

              <div className="relative flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#877E75]"
                  aria-hidden="true"
                />
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  aria-label="Сортировка по цене"
                  className="min-h-[42px] cursor-pointer appearance-none rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] py-2 pr-8 pl-9 text-sm font-medium text-[#1F1B18] focus:border-[#2E2620] focus:outline-none"
                >
                  <option value="default">По умолчанию</option>
                  <option value="price-asc">Сначала дешевле</option>
                  <option value="price-desc">Сначала дороже</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#E5DFD5] bg-[#FFFFFF] px-6 py-16 text-center">
            <p className="font-display text-2xl font-medium text-[#1F1B18]">
              Ничего не нашлось
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C544D]">
              Попробуйте изменить запрос или сбросить фильтры — мы также можем
              напечатать нужное изделие по вашему индивидуальному описанию.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[42px] cursor-pointer rounded-lg bg-[#2E2620] px-5 py-2 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#1F1B18]"
              >
                Сбросить фильтры
              </button>
              <a
                href="#custom-order"
                className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D9D0C3] px-5 py-2 text-sm font-medium text-[#1F1B18] transition-colors hover:bg-[#F3EFE8]"
              >
                Оставить индивидуальный запрос
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const selectedColor = getSelectedColor(product);
              const isJustAdded =
                addedFeedbackId === `${product.id}-${selectedColor.id}`;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-[#FFFFFF] p-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-12px_rgba(31,27,24,0.12)]"
                >
                  <div>
                    {/* Product Media Stage */}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, selectedColor)}
                      className="block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-[#EAE4DA] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620]"
                      aria-label={`Открыть подробности товара ${product.name}`}
                    >
                      <ProductVisual
                        product={product}
                        selectedColor={selectedColor}
                      />
                    </button>

                    {/* Unboxed Metadata */}
                    <div className="mt-4 flex items-center gap-2 text-xs text-[#877E75]">
                      <span>{product.categoryLabel}</span>
                      {product.tag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#9A7B5C]">
                            {product.tag}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Title & Price */}
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <h3 className="text-base leading-snug font-semibold text-[#1F1B18]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product, selectedColor)}
                          className="cursor-pointer text-left transition-colors hover:text-[#5C544D]"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <span className="tabular-nums shrink-0 text-[15px] font-semibold text-[#1F1B18]">
                        {formatPriceRub(product.price)}
                      </span>
                    </div>

                    {/* Brief description */}
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C544D]">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Color swatches + Actions */}
                  <div className="mt-5 space-y-4 border-t border-[#F0EAE0] pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-2"
                        role="group"
                        aria-label={`Выбор цвета для ${product.name}`}
                      >
                        {product.colors.map((color) => {
                          const active = color.id === selectedColor.id;
                          return (
                            <button
                              key={color.id}
                              type="button"
                              onClick={() => handleSelectColor(product.id, color.id)}
                              title={color.name}
                              aria-label={`Цвет: ${color.name}`}
                              aria-pressed={active}
                              className={`h-6 w-6 cursor-pointer rounded-full border transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620] ${
                                active
                                  ? 'scale-110 border-[#2E2620] ring-2 ring-[#2E2620]/20'
                                  : 'border-[#CFC6B8] hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.hex }}
                            />
                          );
                        })}
                      </div>
                      <span className="truncate text-xs text-[#877E75]">
                        {selectedColor.name}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620] ${
                          isJustAdded
                            ? 'bg-[#5E6D55] text-[#FAF8F5]'
                            : 'bg-[#2E2620] text-[#FAF8F5] hover:bg-[#1F1B18]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Добавлено</span>
                          </>
                        ) : (
                          <span>В корзину</span>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product, selectedColor)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#D9D0C3] bg-transparent px-3 py-2 text-sm font-medium text-[#1F1B18] transition-colors duration-150 hover:border-[#2E2620] hover:bg-[#F3EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2620]"
                      >
                        Подробнее
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
