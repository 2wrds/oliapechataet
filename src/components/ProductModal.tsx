import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatPriceRub } from '../data/products';
import { Product, ProductColor } from '../types/shop';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  initialColor: ProductColor | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: ProductColor, quantity: number) => void;
}

export function ProductModal({
  product,
  initialColor,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor ?? product.colors[0]);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product, initialColor]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const activeColor = selectedColor ?? product?.colors[0] ?? null;

  const handleAdd = () => {
    if (!product || !activeColor) return;
    onAddToCart(product, activeColor, quantity);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {product && activeColor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F1B18]/45 backdrop-blur-[2px]"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно товара"
              className="absolute top-4 right-4 z-20 inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-full border border-[#E5DFD5] bg-[#FFFFFF]/95 text-[#1F1B18] transition-colors hover:border-[#2E2620] hover:bg-[#F3EFE8]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Gallery */}
              <div className="bg-[#EAE4DA] md:col-span-6">
                <div className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[440px]">
                  <ProductVisual
                    product={product}
                    selectedColor={activeColor}
                    interactiveHover={false}
                  />
                </div>
              </div>

              {/* Right Contiguous Purchase Module */}
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-6">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 pr-8 text-xs text-[#877E75]">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Срок печати: {product.printTime}</span>
                  </div>

                  <div>
                    <h2
                      id="product-modal-title"
                      className="font-display text-3xl leading-tight font-medium text-[#1F1B18]"
                    >
                      {product.name}
                    </h2>
                    <p className="tabular-nums mt-2 text-2xl font-semibold text-[#1F1B18]">
                      {formatPriceRub(product.price)}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#5C544D]">
                    {product.fullDescription}
                  </p>

                  {/* Specifications */}
                  <dl className="space-y-2 border-y border-[#E5DFD5] py-4 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#877E75]">Габариты</dt>
                      <dd className="tabular-nums font-medium text-[#1F1B18]">
                        {product.dimensions}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#877E75]">Материал</dt>
                      <dd className="text-right font-medium text-[#1F1B18]">
                        {product.material}
                      </dd>
                    </div>
                  </dl>

                  {/* Color Selector */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#1F1B18]">
                        Цвет изделия
                      </span>
                      <span className="text-xs text-[#5C544D]">
                        {activeColor.name}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {product.colors.map((color) => {
                        const isSelected = color.id === activeColor.id;
                        return (
                          <button
                            key={color.id}
                            type="button"
                            onClick={() => setSelectedColor(color)}
                            aria-pressed={isSelected}
                            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                              isSelected
                                ? 'border-[#2E2620] bg-[#FFFFFF] text-[#1F1B18]'
                                : 'border-[#E5DFD5] bg-transparent text-[#5C544D] hover:border-[#C9BFAF]'
                            }`}
                          >
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-[#CFC6B8]"
                              style={{ backgroundColor: color.hex }}
                              aria-hidden="true"
                            />
                            <span className="whitespace-nowrap">{color.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <div className="inline-flex min-h-[44px] items-center justify-between rounded-lg border border-[#D9D0C3] bg-[#FFFFFF] px-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Уменьшить количество"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#1F1B18] transition-colors hover:bg-[#F3EFE8]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="tabular-nums w-10 text-center text-sm font-semibold text-[#1F1B18]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Увеличить количество"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#1F1B18] transition-colors hover:bg-[#F3EFE8]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-medium transition-colors duration-150 ${
                      justAdded
                        ? 'bg-[#5E6D55] text-[#FAF8F5]'
                        : 'bg-[#2E2620] text-[#FAF8F5] hover:bg-[#1F1B18]'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Добавлено в корзину</span>
                      </>
                    ) : (
                      <span className="tabular-nums">
                        В корзину · {formatPriceRub(product.price * quantity)}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
