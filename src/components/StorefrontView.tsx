import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, Product, PRODUCTS } from '../data/catalog';
import { ProductTile } from './ProductTile';
import { ResilientImage } from './ResilientImage';
import { AppRoute } from './TopNav';

interface StorefrontViewProps {
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: AppRoute) => void;
}

export function StorefrontView({ onSelectProduct, onNavigate }: StorefrontViewProps) {
  const featuredProducts = PRODUCTS.slice(0, 3);
  const tailoringLook = PRODUCTS.find((p) => p.id === 'virgin-wool-atelier-blazer');
  const trouserLook = PRODUCTS.find((p) => p.id === 'pleated-wool-silk-trousers');

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pb-20 md:pb-24">
      {/* Section 1: Storefront Hero */}
      <section className="pt-8 sm:pt-10 pb-16 lg:pb-24 border-b border-[#EAE6DF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-8 lg:pb-10">
          <div className="lg:col-span-7">
            <p className="label-caps text-[#767676] mb-4">Autumn / Winter — Paris Atelier</p>
            <h1 className="display-lg text-[#111111] max-w-2xl">
              Quiet Architecture in Draped Cashmere
            </h1>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-5">
            <p className="text-[15px] leading-relaxed text-[#5E5E5E] max-w-md lg:text-right">
              Unlined double-faced coats, raw-edged wool tailoring, and architectural calfskin
              objects crafted in limited atelier runs.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="h-[52px] px-7 rounded-full bg-[#111111] text-white text-sm font-medium tracking-[0.02em] inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Explore Collection
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('lookbook')}
                className="h-[52px] px-6 rounded-full border border-[#111111] bg-transparent text-[#111111] text-sm font-medium tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F3F1EC] active:scale-[0.98] ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                View Lookbook
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-[0.5rem] bg-[#F4F3F1] border border-[#EAE6DF]">
          <ResilientImage
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            className="w-full h-full object-cover object-center"
            aspectClassName="w-full h-full"
          />
        </div>
      </section>

      {/* Section 2: Featured Collection (3-column grid) */}
      <section className="py-16 lg:py-24 border-b border-[#EAE6DF]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="label-caps text-[#767676] mb-2">Curated Editions</p>
            <h2 className="headline-lg text-[#111111]">Selected Silhouettes</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="text-sm font-medium text-[#111111] underline underline-offset-4 decoration-[#EAE6DF] hover:decoration-[#111111] ecrin-transition self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            View all six pieces
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 lg:gap-8">
          {featuredProducts.map((product) => (
            <ProductTile key={product.id} product={product} onSelect={onSelectProduct} />
          ))}
        </div>
      </section>

      {/* Section 3: Craftsmanship & Editorial Chapter */}
      <section className="pt-16 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[420px] aspect-[3/4] lg:aspect-auto overflow-hidden rounded-[0.5rem] bg-[#F4F3F1] border border-[#EAE6DF]">
              <ResilientImage
                src="/src/assets/images/lookbook_draped_silhouette_1795441563471.jpg"
                alt="Editorial portrait in charcoal virgin wool blazer and wide-leg pleated trousers"
                className="w-full h-full object-cover object-center"
                aspectClassName="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="label-caps text-[#767676] mb-3">01. Atelier Craftsmanship</p>
              <h2 className="headline-lg text-[#111111] mb-5 max-w-lg">
                Tailoring Reduced to Weight, Line, and Silence
              </h2>
              <p className="text-base leading-relaxed text-[#444748] max-w-xl mb-8">
                Every garment begins with raw undyed fibers milled in Biella, Hawick, and Inner
                Mongolia. Rather than concealing structure behind synthetic padding, our pattern
                cutters shape volume through hand-felled split seams and floating chest canvas.
              </p>

              {/* Quantitative Craftsmanship Metrics adjacent to claim */}
              <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#EAE6DF] mb-8">
                <div>
                  <p className="font-display text-2xl font-light tracking-[-0.03em] text-[#111111] tabular-nums">
                    24 hrs
                  </p>
                  <p className="text-xs text-[#767676] mt-1">Hand-felled seam finishing per coat</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-light tracking-[-0.03em] text-[#111111] tabular-nums">
                    720 gsm
                  </p>
                  <p className="text-xs text-[#767676] mt-1">Double-faced cashmere density</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-light tracking-[-0.03em] text-[#111111] tabular-nums">
                    6 salons
                  </p>
                  <p className="text-xs text-[#767676] mt-1">Global flagship ateliers</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="label-caps text-[#767676]">Featured in This Portrait</p>
              <div className="divide-y divide-[#EAE6DF] border-y border-[#EAE6DF]">
                {[tailoringLook, trouserLook].filter(Boolean).map((item) =>
                  item ? (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="w-full py-3.5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111]"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#111111] group-hover:underline underline-offset-4">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#767676]">{item.subtitle}</p>
                      </div>
                      <span className="text-xs font-medium text-[#111111] inline-flex items-center gap-1.5 whitespace-nowrap">
                        Inspect Piece
                        <ArrowRight size={13} strokeWidth={1.5} />
                      </span>
                    </button>
                  ) : null
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
