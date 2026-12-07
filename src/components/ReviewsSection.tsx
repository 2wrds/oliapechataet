import { DEMO_REVIEWS, PRODUCTS } from '../data/products';
import { Product, ProductColor } from '../types/shop';

interface ReviewsSectionProps {
  onSelectProduct: (product: Product, selectedColor: ProductColor) => void;
}

export function ReviewsSection({ onSelectProduct }: ReviewsSectionProps) {
  const handleOpenReviewedProduct = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      onSelectProduct(product, product.colors[0]);
    }
  };

  return (
    <section className="border-t border-[#E5DFD5] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-[13px] font-medium text-[#877E75]">
              Впечатления о вещах · Демонстрационные карточки
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-[#1F1B18] sm:text-4xl">
              Отзывы покупателей
            </h2>
          </div>
          <p className="text-xs text-[#877E75]">
            * Ниже представлены примеры оформления отзывов (демонстрационные данные, не
            реальные публикации).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {DEMO_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handleOpenReviewedProduct(review.productId)}
                    className="h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-[#E5DFD5] bg-[#EAE4DA]"
                    aria-label={`Открыть товар ${review.productName}`}
                  >
                    <img
                      src={review.image}
                      alt={review.productName}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div className="min-w-0">
                    <p className="text-xs text-[#877E75]">{review.dateLabel}</p>
                    <button
                      type="button"
                      onClick={() => handleOpenReviewedProduct(review.productId)}
                      className="mt-0.5 block truncate text-left text-sm font-semibold text-[#1F1B18] hover:underline"
                    >
                      {review.productName}
                    </button>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#3F3832]">
                  «{review.text}»
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E5DFD5] pt-4 text-xs text-[#5C544D]">
                <span className="font-semibold text-[#1F1B18]">
                  {review.authorName}
                </span>
                <span>{review.city}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
