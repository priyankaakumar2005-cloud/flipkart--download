import { useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import { Product } from '../types';

interface ProductListingProps {
  products: Product[];
  searchQuery: string;
  selectedCategory: string;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onFiltersChange: (filters: {
    priceMin: number;
    priceMax: number;
    rating: number;
    brands: string[];
    sort: string;
  }) => void;
  filters: {
    priceMin: number;
    priceMax: number;
    rating: number;
    brands: string[];
    sort: string;
  };
}

export default function ProductListing({
  products,
  searchQuery,
  selectedCategory,
  onProductClick,
  onAddToCart,
  onFiltersChange,
  filters,
}: ProductListingProps) {
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    filtered = filtered.filter(
      (p) => p.price >= filters.priceMin && p.price <= filters.priceMax
    );

    if (filters.rating > 0) {
      filtered = filtered.filter((p) => p.rating >= filters.rating);
    }

    if (filters.brands.length > 0) {
      filtered = filtered.filter((p) => filters.brands.includes(p.brand));
    }

    switch (filters.sort) {
      case 'priceLowToHigh':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'priceHighToLow':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [products, selectedCategory, searchQuery, filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Filters
              onPriceRangeChange={(min, max) =>
                onFiltersChange({ ...filters, priceMin: min, priceMax: max })
              }
              onRatingChange={(rating) => onFiltersChange({ ...filters, rating })}
              onBrandChange={(brands) => onFiltersChange({ ...filters, brands })}
              onSortChange={(sort) => onFiltersChange({ ...filters, sort })}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="mb-4 bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {selectedCategory === 'all'
                  ? 'All Products'
                  : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {filteredProducts.length} products found
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <p className="text-gray-500 text-lg">No products found</p>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
