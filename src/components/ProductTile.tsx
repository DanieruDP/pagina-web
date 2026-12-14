import { formatCurrency, Product } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductTileProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductTile({ product, onSelect }: ProductTileProps) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
      >
        <div className="relative w-full aspect-[3/4] overflow-hidden rounded-[0.5rem] bg-[#F4F3F1] border border-[#EAE6DF]/80 ecrin-transition group-hover:-translate-y-0.5">
          <ResilientImage
            src={product.image}
            alt={`${product.name} — ${product.subtitle}`}
            className="w-full h-full object-cover object-center ecrin-transition duration-500 group-hover:scale-[1.02]"
            aspectClassName="w-full h-full"
          />
        </div>

        <div className="pt-4 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-3">
            <span className="label-caps text-[#767676] truncate">
              {product.category}
              {product.availabilityNote ? ` · ${product.availabilityNote}` : ''}
            </span>
          </div>

          <h3 className="font-display text-[15px] font-medium tracking-[-0.01em] text-[#111111] leading-snug">
            {product.name}
          </h3>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="text-sm text-[#5E5E5E] truncate">{product.subtitle}</span>
            <span className="text-[15px] font-normal text-[#111111] tabular-nums shrink-0">
              {formatCurrency(product.price)}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
