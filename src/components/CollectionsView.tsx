import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Product, ProductCategory, PRODUCTS } from '../data/catalog';
import { ProductTile } from './ProductTile';

interface CollectionsViewProps {
  onSelectProduct: (product: Product) => void;
}

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Outerwear',
  'Tailoring',
  'Knitwear',
  'Leather & Footwear',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function CollectionsView({ onSelectProduct }: CollectionsViewProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        normalized.length === 0 ||
        item.name.toLowerCase().includes(normalized) ||
        item.subtitle.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.colorName.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [query, activeCategory, sortBy]);

  const handleReset = () => {
    setQuery('');
    setActiveCategory('All');
    setSortBy('featured');
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#EAE6DF]">
        <div>
          <p className="label-caps text-[#767676] mb-2">Autumn / Winter Catalog</p>
          <h1 className="headline-lg text-[#111111]">Complete Collection</h1>
        </div>

        {/* Search Bar matching L'Écrin Minimal spec */}
        <div className="w-full lg:w-[340px]">
          <div className="relative flex items-center h-[44px] rounded-full bg-[#F3F1EC] px-4 border border-transparent focus-within:border-[#111111] ecrin-transition">
            <Search size={16} strokeWidth={1.25} className="text-[#767676] shrink-0 mr-2.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coats, cashmere, boots..."
              aria-label="Search collection"
              className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#767676] focus:outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="ml-2 p-1 text-[#767676] hover:text-[#111111] cursor-pointer"
              >
                <X size={14} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Pills & Sort */}
      <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EAE6DF] mb-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`h-9 px-4 rounded-full text-xs font-medium tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer ecrin-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  isSelected
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F3F1EC] text-[#444748] hover:text-[#111111]'
                }`}
              >
                {category === 'All' ? 'All Pieces' : category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
          <span className="text-xs text-[#767676] tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </span>

          <label className="flex items-center gap-2 text-xs text-[#5E5E5E]">
            <span className="sr-only">Sort products</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent border-b border-[#EAE6DF] py-1 pr-2 text-xs font-medium text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
            >
              <option value="featured">Sort: Curated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Catalog Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductTile key={product.id} product={product} onSelect={onSelectProduct} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center max-w-md mx-auto">
          <p className="label-caps text-[#767676] mb-3">No Results</p>
          <p className="headline-md text-[#111111] mb-3">
            No garments match your current filter.
          </p>
          <p className="text-sm text-[#5E5E5E] mb-8">
            Try clearing your search term or exploring another atelier category.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="h-[48px] px-7 rounded-full bg-[#111111] text-white text-sm font-medium cursor-pointer hover:opacity-90 active:scale-[0.98] ecrin-transition"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
