import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency, LOOKBOOK_PLATES, Product, PRODUCTS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface LookbookViewProps {
  onSelectProduct: (product: Product) => void;
}

export function LookbookView({ onSelectProduct }: LookbookViewProps) {
  const [selectedPlateId, setSelectedPlateId] = useState(LOOKBOOK_PLATES[0].id);

  const activePlate =
    LOOKBOOK_PLATES.find((plate) => plate.id === selectedPlateId) ?? LOOKBOOK_PLATES[0];

  const plateProducts = activePlate.featuredProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-24">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EAE6DF] mb-10">
        <div>
          <p className="label-caps text-[#767676] mb-2">Editorial Monograph</p>
          <h1 className="display-lg text-[#111111]">Autumn / Winter Plates</h1>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {LOOKBOOK_PLATES.map((plate) => {
            const isActive = plate.id === activePlate.id;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => setSelectedPlateId(plate.id)}
                className={`h-10 px-5 rounded-full text-xs font-medium tracking-[0.03em] whitespace-nowrap shrink-0 cursor-pointer ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  isActive
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F3F1EC] text-[#444748] hover:text-[#111111]'
                }`}
              >
                {plate.chapter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Plate Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <div
            className={`w-full overflow-hidden rounded-[0.5rem] bg-[#F4F3F1] border border-[#EAE6DF] ${
              activePlate.aspect === 'landscape' ? 'aspect-[16/10]' : 'aspect-[3/4] max-h-[760px]'
            }`}
          >
            <ResilientImage
              src={activePlate.image}
              alt={activePlate.title}
              className="w-full h-full object-cover object-center"
              aspectClassName="w-full h-full"
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="pb-8 border-b border-[#EAE6DF]">
            <p className="label-caps text-[#767676] mb-3">{activePlate.caption}</p>
            <h2 className="headline-lg text-[#111111] mb-4">{activePlate.title}</h2>
            <p className="text-[15px] leading-relaxed text-[#444748]">{activePlate.notes}</p>
          </div>

          <div className="pt-8">
            <p className="label-caps text-[#767676] mb-4">Garments in This Plate</p>
            <div className="space-y-4">
              {plateProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="w-full p-4 rounded-[0.5rem] bg-white border border-[#EAE6DF] flex items-center gap-4 text-left group cursor-pointer hover:border-[#111111] ecrin-transition focus-visible:outline-2 focus-visible:outline-[#111111]"
                >
                  <div className="w-16 h-20 rounded-[0.25rem] overflow-hidden bg-[#F4F3F1] shrink-0">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      aspectClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="label-caps text-[#767676] mb-1">{product.category}</p>
                    <p className="text-sm font-medium text-[#111111] truncate">{product.name}</p>
                    <p className="text-xs text-[#5E5E5E] tabular-nums mt-0.5">
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    className="text-[#767676] group-hover:text-[#111111] group-hover:translate-x-0.5 ecrin-transition shrink-0"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
