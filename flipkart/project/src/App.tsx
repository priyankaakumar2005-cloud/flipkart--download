import { useState } from 'react';
import Header from './components/Header';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { products } from './data/products';
import { Product, CartItem } from './types';

type Page = 'listing' | 'detail' | 'cart';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('listing');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filters, setFilters] = useState({
    priceMin: 0,
    priceMax: 300000,
    rating: 0,
    brands: [] as string[],
    sort: 'popularity',
  });

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('detail');
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleCartClick = () => {
    setCurrentPage('cart');
  };

  const handleLogoClick = () => {
    setCurrentPage('listing');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('listing');
  };

  const handleBack = () => {
    setCurrentPage('listing');
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartItemsCount={totalCartItems}
        onCategorySelect={handleCategorySelect}
        onSearchChange={setSearchQuery}
        onCartClick={handleCartClick}
        onLogoClick={handleLogoClick}
      />

      {currentPage === 'listing' && (
        <ProductListing
          products={products}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
          onFiltersChange={setFilters}
          filters={filters}
        />
      )}

      {currentPage === 'detail' && (
        <ProductDetail
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onBuyNow={(product) => {
            handleAddToCart(product);
            setCurrentPage('cart');
          }}
          onBack={handleBack}
        />
      )}

      {currentPage === 'cart' && (
        <Cart
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onContinueShopping={handleLogoClick}
        />
      )}
    </div>
  );
}

export default App;
