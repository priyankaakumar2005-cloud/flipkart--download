import { Search, ShoppingCart, User, Heart, Menu } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  onCategorySelect: (category: string) => void;
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
  onLogoClick: () => void;
}

export default function Header({
  cartItemsCount,
  onCategorySelect,
  onSearchChange,
  onCartClick,
  onLogoClick
}: HeaderProps) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <button
            onClick={onLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 transition"
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="text-xl font-bold">FlipStore</span>
          </button>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands and more"
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-4 py-2 pl-4 pr-10 rounded-sm text-gray-900 focus:outline-none"
              />
              <Search className="absolute right-3 top-2.5 w-5 h-5 text-blue-600" />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-1 hover:opacity-80 transition">
              <User className="w-5 h-5" />
              <span className="text-sm font-medium">Login</span>
            </button>

            <button className="flex items-center space-x-1 hover:opacity-80 transition">
              <Heart className="w-5 h-5" />
              <span className="text-sm font-medium">Wishlist</span>
            </button>

            <button
              onClick={onCartClick}
              className="flex items-center space-x-1 hover:opacity-80 transition relative"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="text-sm font-medium">Cart</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-8 py-3 overflow-x-auto">
            <button
              onClick={() => onCategorySelect('all')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              All Products
            </button>
            <button
              onClick={() => onCategorySelect('electronics')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              Electronics
            </button>
            <button
              onClick={() => onCategorySelect('fashion')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              Fashion
            </button>
            <button
              onClick={() => onCategorySelect('home')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              Home & Kitchen
            </button>
            <button
              onClick={() => onCategorySelect('beauty')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              Beauty
            </button>
            <button
              onClick={() => onCategorySelect('sports')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              Sports
            </button>
            <button
              onClick={() => onCategorySelect('books')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap transition"
            >
              Books
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
