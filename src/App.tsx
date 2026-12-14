/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { BoutiquesView } from './components/BoutiquesView';
import { CollectionsView } from './components/CollectionsView';
import { LookbookView } from './components/LookbookView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProductDetailView } from './components/ProductDetailView';
import { StorefrontView } from './components/StorefrontView';
import { AppRoute, TopNav } from './components/TopNav';
import { Product } from './data/catalog';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>('storefront');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);

  const bagCount = bagItems.reduce((total, item) => total + item.quantity, 0);

  const navigateTo = (route: AppRoute) => {
    setSelectedProduct(null);
    setActiveRoute(route);
    window.scrollTo({ top: 0 });
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0 });
  };

  const handleAddToBag = (product: Product, size: string) => {
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.size === size
      );
      if (existingIndex !== -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setBagOpen(true);
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setBagItems((prev) =>
      prev.filter((entry) => !(entry.product.id === productId && entry.size === size))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#111111]">
      <TopNav
        activeRoute={activeRoute}
        onNavigate={navigateTo}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
            onAddToBag={handleAddToBag}
            onBookBoutique={() => navigateTo('boutiques')}
          />
        ) : (
          <>
            {activeRoute === 'storefront' && (
              <StorefrontView onSelectProduct={openProduct} onNavigate={navigateTo} />
            )}
            {activeRoute === 'collections' && <CollectionsView onSelectProduct={openProduct} />}
            {activeRoute === 'lookbook' && <LookbookView onSelectProduct={openProduct} />}
            {activeRoute === 'boutiques' && <BoutiquesView />}
          </>
        )}
      </main>

      <footer className="border-t border-[#EAE6DF] bg-[#FAF9F7] pb-20 md:pb-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-sm font-medium text-[#111111]">L’Écrin Minimal</p>
            <p className="text-xs text-[#767676] mt-1">
              214 Rue Saint-Honoré, 75001 Paris · Complimentary Atelier Client Care
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5E5E5E]">
            <button
              type="button"
              onClick={() => navigateTo('collections')}
              className="hover:text-[#111111] cursor-pointer"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => navigateTo('lookbook')}
              className="hover:text-[#111111] cursor-pointer"
            >
              Lookbook
            </button>
            <button
              type="button"
              onClick={() => navigateTo('boutiques')}
              className="hover:text-[#111111] cursor-pointer"
            >
              Private Appointments
            </button>
            <span className="text-[#767676]">© 2026 L’Écrin Minimal</span>
          </div>
        </div>
      </footer>

      <MobileBottomNav
        activeRoute={activeRoute}
        onNavigate={navigateTo}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
