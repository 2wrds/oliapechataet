import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CustomOrderSection } from './components/CustomOrderSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { ReviewsSection } from './components/ReviewsSection';
import { useCart } from './hooks/useCart';
import { Product, ProductColor } from './types/shop';

export default function App() {
  const {
    items,
    totalCount,
    totalPrice,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<{
    product: Product;
    color: ProductColor;
  } | null>(null);

  const handleOpenProduct = (product: Product, color: ProductColor) => {
    setModalProduct({ product, color });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1F1B18]">
        <Header
          cartCount={totalCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main className="flex-1">
          <Hero />
          <CatalogSection
            onAddToCart={(product, color) => addItem(product, color, 1)}
            onSelectProduct={handleOpenProduct}
          />
          <AboutSection />
          <CustomOrderSection />
          <ReviewsSection onSelectProduct={handleOpenProduct} />
        </main>

        <Footer />

        <ProductModal
          product={modalProduct?.product ?? null}
          initialColor={modalProduct?.color ?? null}
          onClose={() => setModalProduct(null)}
          onAddToCart={(product, color, qty) => addItem(product, color, qty)}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={items}
          totalCount={totalCount}
          totalPrice={totalPrice}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onClearCart={clearCart}
        />
      </div>
    </MotionConfig>
  );
}
