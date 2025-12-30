import { useState } from 'react';

interface FiltersProps {
  onPriceRangeChange: (min: number, max: number) => void;
  onRatingChange: (rating: number) => void;
  onBrandChange: (brands: string[]) => void;
  onSortChange: (sort: string) => void;
}

export default function Filters({
  onPriceRangeChange,
  onRatingChange,
  onBrandChange,
  onSortChange,
}: FiltersProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 300000 });

  const brands = ['Apple', 'Samsung', 'Sony', 'Nike', "Levi's", 'Canon', 'Dyson', 'Instant Pot'];
  const priceRanges = [
    { label: 'Under ₹1,000', min: 0, max: 1000 },
    { label: '₹1,000 - ₹5,000', min: 1000, max: 5000 },
    { label: '₹5,000 - ₹10,000', min: 5000, max: 10000 },
    { label: '₹10,000 - ₹20,000', min: 10000, max: 20000 },
    { label: '₹20,000+', min: 20000, max: 300000 },
  ];

  const handleBrandToggle = (brand: string) => {
    const newBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    setSelectedBrands(newBrands);
    onBrandChange(newBrands);
  };

  const handlePriceRange = (min: number, max: number) => {
    setPriceRange({ min, max });
    onPriceRangeChange(min, max);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-4 text-gray-900">Filters</h3>
        <button
          onClick={() => {
            setSelectedBrands([]);
            setPriceRange({ min: 0, max: 300000 });
            onBrandChange([]);
            onPriceRangeChange(0, 300000);
            onRatingChange(0);
          }}
          className="text-blue-600 text-sm hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Sort By</h4>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition">
            <input
              type="radio"
              name="sort"
              onChange={() => onSortChange('popularity')}
              defaultChecked
              className="mr-2 accent-blue-600"
            />
            <span className="text-sm text-gray-700">Popularity</span>
          </label>
          <label className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition">
            <input
              type="radio"
              name="sort"
              onChange={() => onSortChange('priceLowToHigh')}
              className="mr-2 accent-blue-600"
            />
            <span className="text-sm text-gray-700">Price: Low to High</span>
          </label>
          <label className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition">
            <input
              type="radio"
              name="sort"
              onChange={() => onSortChange('priceHighToLow')}
              className="mr-2 accent-blue-600"
            />
            <span className="text-sm text-gray-700">Price: High to Low</span>
          </label>
          <label className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition">
            <input
              type="radio"
              name="sort"
              onChange={() => onSortChange('rating')}
              className="mr-2 accent-blue-600"
            />
            <span className="text-sm text-gray-700">Customer Rating</span>
          </label>
        </div>
      </div>

      <div className="border-t pt-6 mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <label
              key={range.label}
              className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition"
            >
              <input
                type="radio"
                name="price"
                onChange={() => handlePriceRange(range.min, range.max)}
                checked={priceRange.min === range.min && priceRange.max === range.max}
                className="mr-2 accent-blue-600"
              />
              <span className="text-sm text-gray-700">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t pt-6 mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Brand</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandToggle(brand)}
                className="mr-2 accent-blue-600"
              />
              <span className="text-sm text-gray-700">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t pt-6">
        <h4 className="font-semibold text-gray-900 mb-3">Customer Rating</h4>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label
              key={rating}
              className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition"
            >
              <input
                type="radio"
                name="rating"
                onChange={() => onRatingChange(rating)}
                className="mr-2 accent-blue-600"
              />
              <span className="text-sm text-gray-700">{rating}★ & above</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
