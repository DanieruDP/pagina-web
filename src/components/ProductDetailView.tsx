import { ArrowLeft, Check, ChevronDown, MapPin } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onBookBoutique: () => void;
}

export function ProductDetailView({
  product,
  onBack,
  onAddToBag,
  onBookBoutique,
}: ProductDetailViewProps) {
  const firstAvailableSize =
    product.sizes.find((s) => s.available)?.label ?? product.sizes[0]?.label ?? 'OS';

  const [selectedSize, setSelectedSize] = useState(firstAvailableSize);
  const [activeImage, setActiveImage] = useState(product.image);
  const [showStock, setShowStock] = useState(false);
  const [openSection, setOpenSection] = useState<'composition' | 'care' | null>('composition');
  const [justAdded, setJustAdded] = useState(false);

  const gallery = product.secondaryImage
    ? [product.image, product.secondaryImage]
    : [product.image];

  const handleAdd = () => {
    onAddToBag(product, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-28 md:pb-24">
      <div className="mb-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.04em] uppercase text-[#5E5E5E] hover:text-[#111111] cursor-pointer ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to Collection
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Sticky Architectural Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="w-full aspect-[3/4] overflow-hidden rounded-[0.5rem] bg-[#F4F3F1] border border-[#EAE6DF]">
            <ResilientImage
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              aspectClassName="w-full h-full"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3">
              {gallery.map((imgSrc, idx) => {
                const isSelected = activeImage === imgSrc;
                return (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActiveImage(imgSrc)}
                    className={`w-20 aspect-[3/4] overflow-hidden rounded-[0.35rem] bg-[#F4F3F1] border cursor-pointer ecrin-transition ${
                      isSelected ? 'border-[#111111]' : 'border-[#EAE6DF] opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <ResilientImage
                      src={imgSrc}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                      aspectClassName="w-full h-full"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Sticky Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#EAE6DF] rounded-[0.75rem] p-6 sm:p-8">
          <p className="label-caps text-[#767676] mb-2">
            {product.category} · {product.origin}
          </p>
          <h1 className="headline-lg text-[#111111] mb-2">{product.name}</h1>
          <p className="text-lg font-normal text-[#111111] tabular-nums mb-6">
            {formatCurrency(product.price)}
          </p>

          <p className="text-sm leading-relaxed text-[#444748] pb-6 border-b border-[#EAE6DF]">
            {product.description}
          </p>

          {/* Colorway */}
          <div className="py-5 border-b border-[#EAE6DF] flex items-center justify-between">
            <span className="label-caps text-[#767676]">Shade</span>
            <div className="flex items-center gap-2.5">
              <span
                className="w-3.5 h-3.5 rounded-full border border-[#EAE6DF]"
                style={{ backgroundColor: product.colorHex }}
                aria-hidden="true"
              />
              <span className="text-sm text-[#111111]">{product.colorName}</span>
            </div>
          </div>

          {/* Size Selector matching L'Écrin Minimal spec */}
          <div className="py-6 border-b border-[#EAE6DF]">
            <div className="flex items-center justify-between mb-3.5">
              <span className="label-caps text-[#767676]">Select Size</span>
              <span className="text-xs text-[#767676]">French / Atelier Sizing</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size.label;
                if (!size.available) {
                  return (
                    <button
                      key={size.label}
                      type="button"
                      disabled
                      aria-label={`Size ${size.label} unavailable`}
                      className="min-w-[44px] h-[44px] px-3.5 rounded-full bg-[#FAF9F7] border border-[#EAE6DF] text-xs font-medium text-[#767676] line-through cursor-not-allowed"
                    >
                      {size.label}
                    </button>
                  );
                }

                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSize(size.label)}
                    aria-pressed={isSelected}
                    className={`min-w-[44px] h-[44px] px-3.5 rounded-full text-xs font-medium cursor-pointer ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                      isSelected
                        ? 'bg-[#111111] text-white border border-[#111111]'
                        : 'bg-white text-[#111111] border border-[#EAE6DF] hover:border-[#111111]'
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="pt-6 space-y-3">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full h-[52px] rounded-full bg-[#111111] text-white text-sm font-medium tracking-[0.02em] inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              {justAdded ? (
                <>
                  <Check size={16} strokeWidth={1.5} />
                  Added to Bag
                </>
              ) : (
                `Add to Bag — ${formatCurrency(product.price)}`
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowStock((prev) => !prev)}
              className="w-full h-[46px] rounded-full bg-transparent border border-[#111111] text-[#111111] text-xs font-medium tracking-[0.03em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#F3F1EC] active:scale-[0.98] ecrin-transition"
            >
              <MapPin size={14} strokeWidth={1.25} />
              {showStock ? 'Hide Boutique Stock' : 'Check Boutique Availability'}
            </button>
          </div>

          {showStock && (
            <div className="mt-4 p-4 rounded-[0.5rem] bg-[#FAF9F7] border border-[#EAE6DF] space-y-2.5">
              <p className="label-caps text-[#767676]">Available in Size {selectedSize}</p>
              <ul className="space-y-1.5">
                {product.boutiqueStock.map((salon) => (
                  <li
                    key={salon}
                    className="text-xs text-[#111111] flex items-center justify-between"
                  >
                    <span>{salon}</span>
                    <span className="text-[#767676]">In Salon</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onBookBoutique}
                className="pt-1 text-xs font-medium text-[#111111] underline underline-offset-4 cursor-pointer"
              >
                Reserve private fitting at a salon
              </button>
            </div>
          )}

          {/* Hairline Details Accordions */}
          <div className="mt-8 border-t border-[#EAE6DF] divide-y divide-[#EAE6DF]">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenSection(openSection === 'composition' ? null : 'composition')
                }
                className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
              >
                <span className="label-caps text-[#111111]">Material & Composition</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.25}
                  className={`text-[#767676] ecrin-transition ${
                    openSection === 'composition' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'composition' && (
                <p className="pb-4 text-sm text-[#5E5E5E] leading-relaxed">{product.composition}</p>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenSection(openSection === 'care' ? null : 'care')}
                className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
              >
                <span className="label-caps text-[#111111]">Atelier Care</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.25}
                  className={`text-[#767676] ecrin-transition ${
                    openSection === 'care' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'care' && (
                <p className="pb-4 text-sm text-[#5E5E5E] leading-relaxed">{product.care}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
