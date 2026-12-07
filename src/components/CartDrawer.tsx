import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatPriceRub } from '../data/products';
import { HydratedCartItem } from '../hooks/useCart';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: HydratedCartItem[];
  totalCount: number;
  totalPrice: number;
  onClose: () => void;
  onUpdateQuantity: (productId: string, colorId: string, delta: number) => void;
  onRemoveItem: (productId: string, colorId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  totalCount,
  totalPrice,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'cdek' | 'pickup'>('cdek');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderCode: string;
    total: number;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerContact.trim()) {
      setCheckoutError('Укажите имя и контакт для подтверждения заказа.');
      return;
    }

    setCheckoutError(null);
    const code = `ОП-${Math.floor(1000 + Math.random() * 8999)}`;
    setOrderConfirmed({
      orderCode: code,
      total: totalPrice,
      name: customerName.trim(),
    });
    onClearCart();
    setCustomerName('');
    setCustomerContact('');
  };

  const handleCloseDrawer = () => {
    setOrderConfirmed(null);
    setCheckoutError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Корзина покупок"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-[#1F1B18]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5DFD5] bg-[#FAF8F5] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5DFD5] px-6 py-4">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-2xl font-medium text-[#1F1B18]">
                  Корзина
                </h2>
                <span className="tabular-nums text-xs text-[#877E75]">
                  {totalCount} шт.
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Закрыть корзину"
                className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg text-[#5C544D] transition-colors hover:bg-[#F3EFE8] hover:text-[#1F1B18]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderConfirmed ? (
                <div className="space-y-5 rounded-xl border border-[#E5DFD5] bg-[#FFFFFF] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#5E6D55]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#5E6D55]">
                        Заявка № {orderConfirmed.orderCode} оформлена
                      </p>
                      <h3 className="font-display text-2xl font-medium text-[#1F1B18]">
                        Спасибо, {orderConfirmed.name}!
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5C544D]">
                    Мы получили ваш заказ на сумму{' '}
                    <span className="tabular-nums font-semibold text-[#1F1B18]">
                      {formatPriceRub(orderConfirmed.total)}
                    </span>
                    . Оплата не требуется сейчас — мастер свяжется с вами для
                    уточнения сроков печати и доставки.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="min-h-[42px] w-full cursor-pointer rounded-lg bg-[#2E2620] px-4 py-2 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#1F1B18]"
                  >
                    Вернуться в магазин
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E5DFD5] bg-[#FFFFFF] text-[#877E75]">
                    <ShoppingBag className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <p className="font-display text-2xl font-medium text-[#1F1B18]">
                    Корзина пока пуста
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#5C544D]">
                    Выберите понравившееся изделие и оттенок пластика в каталоге.
                  </p>
                  <a
                    href="#catalog"
                    onClick={handleCloseDrawer}
                    className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#2E2620] px-5 py-2 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#1F1B18]"
                  >
                    Перейти в каталог
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#E5DFD5]">
                    {items.map((item) => {
                      const colorObj =
                        item.product.colors.find((c) => c.id === item.colorId) ??
                        item.product.colors[0];

                      return (
                        <li
                          key={`${item.productId}-${item.colorId}`}
                          className="flex gap-4 py-4 first:pt-0"
                        >
                          <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#E5DFD5] bg-[#EAE4DA]">
                            <ProductVisual
                              product={item.product}
                              selectedColor={colorObj}
                              interactiveHover={false}
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate text-sm font-semibold text-[#1F1B18]">
                                  {item.product.name}
                                </h3>
                                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#5C544D]">
                                  <span
                                    className="h-3 w-3 shrink-0 rounded-full border border-[#CFC6B8]"
                                    style={{ backgroundColor: item.colorHex }}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{item.colorName}</span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  onRemoveItem(item.productId, item.colorId)
                                }
                                aria-label={`Удалить ${item.product.name} из корзины`}
                                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#877E75] transition-colors hover:bg-[#EAE4DA] hover:text-[#1F1B18]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-md border border-[#D9D0C3] bg-[#FFFFFF]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(item.productId, item.colorId, -1)
                                  }
                                  aria-label="Уменьшить количество"
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1F1B18] hover:bg-[#F3EFE8]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#1F1B18]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(item.productId, item.colorId, 1)
                                  }
                                  aria-label="Увеличить количество"
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1F1B18] hover:bg-[#F3EFE8]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <span className="tabular-nums text-sm font-semibold text-[#1F1B18]">
                                {formatPriceRub(item.lineTotal)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Quick Order Request Form */}
                  <form
                    id="cart-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    noValidate
                    className="space-y-3 rounded-xl border border-[#E5DFD5] bg-[#FFFFFF] p-4"
                  >
                    <p className="text-sm font-semibold text-[#1F1B18]">
                      Оформление заявки
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('cdek')}
                        className={`min-h-[38px] cursor-pointer rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                          deliveryMethod === 'cdek'
                            ? 'border-[#2E2620] bg-[#F3EFE8] text-[#1F1B18]'
                            : 'border-[#E5DFD5] text-[#5C544D]'
                        }`}
                      >
                        Доставка СДЭК
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('pickup')}
                        className={`min-h-[38px] cursor-pointer rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                          deliveryMethod === 'pickup'
                            ? 'border-[#2E2620] bg-[#F3EFE8] text-[#1F1B18]'
                            : 'border-[#E5DFD5] text-[#5C544D]'
                        }`}
                      >
                        Самовывоз
                      </button>
                    </div>

                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ваше имя"
                      aria-label="Ваше имя"
                      className="min-h-[40px] w-full rounded-lg border border-[#D9D0C3] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={customerContact}
                      onChange={(e) => setCustomerContact(e.target.value)}
                      placeholder="Телефон или Telegram для связи"
                      aria-label="Телефон или Telegram для связи"
                      className="min-h-[40px] w-full rounded-lg border border-[#D9D0C3] bg-[#FAF8F5] px-3 py-2 text-sm text-[#1F1B18] placeholder:text-[#877E75] focus:border-[#2E2620] focus:bg-[#FFFFFF] focus:outline-none"
                    />

                    {checkoutError && (
                      <p role="alert" className="text-xs text-[#8F3F2B]">
                        {checkoutError}
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && !orderConfirmed && (
              <div className="space-y-3 border-t border-[#E5DFD5] bg-[#FFFFFF] px-6 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#5C544D]">Итого</span>
                  <span className="tabular-nums text-xl font-semibold text-[#1F1B18]">
                    {formatPriceRub(totalPrice)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="cart-checkout-form"
                  className="min-h-[46px] w-full cursor-pointer rounded-lg bg-[#2E2620] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#1F1B18]"
                >
                  Оформить заявку
                </button>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="w-full cursor-pointer py-1 text-center text-xs text-[#877E75] transition-colors hover:text-[#1F1B18]"
                >
                  Очистить корзину
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
