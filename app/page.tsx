'use client';

import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import VideoSection from './components/VideoSection';
import AboutSection from './components/AboutSection';
import HistorySection from './components/HistorySection';
import ProductsSection from './components/ProductsSection';
import { Product } from './components/ProductsSection';
import RecipesSection from './components/RecipesSection';
import BlogSection from './components/BlogSection';
import ReviewsSection from './components/ReviewsSection';
import GallerySection from './components/GallerySection';
import CartDrawer from './components/CartDrawer';
import FooterSection from './components/FooterSection';

interface CartItem extends Product {
  quantity: number;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleRemove = useCallback((id: number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleUpdateQty = useCallback((id: number, qty: number) => {
    setCartItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  }, []);

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  return (
    <main>
      {/* Fixed Navigation */}
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      {/* Cart Drawer */}
      <CartDrawer
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={handleRemove}
        onUpdateQty={handleUpdateQty}
      />

      {/* Hero Section - Firefly.jpg with scroll zoom */}
      <HeroSection />

      {/* Scroll-driven Video Section - mp222.mp4 plays on scroll */}
      <VideoSection />

      {/* About / Description */}
      <AboutSection />

      {/* History Timeline */}
      <HistorySection />

      {/* Products */}
      <ProductsSection onAddToCart={handleAddToCart} />

      {/* Recipes */}
      <RecipesSection />

      {/* Blog/Stories */}
      <BlogSection />

      {/* Reviews */}
      <ReviewsSection />

      {/* Gallery */}
      <GallerySection />

      {/* Footer (Contact + Links — appears at end of scroll journey) */}
      <FooterSection />
    </main>
  );
}
