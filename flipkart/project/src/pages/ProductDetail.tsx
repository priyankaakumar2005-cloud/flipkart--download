import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, ChevronLeft } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product | null;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onBack: () => void;
}

export default function ProductDetail({
  product,
  onAddToCart,
  onBuyNow,
  onBack,
}: ProductDetailProps) {
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Product not found</p>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium transition"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-sm font-bold flex items-center justify-center gap-2 transition">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-sm font-bold transition">
                Buy Now
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                <button className="p-2 hover:bg-red-50 rounded-full transition group">
                  <Heart className="w-6 h-6 text-gray-400 group-hover:text-red-500 transition" />
                </button>
              </div>

              <p className="text-gray-600 mb-4">{product.brand}</p>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-sm font-semibold">
                  <span>{product.rating}</span>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-gray-600">
                  {product.reviews.toLocaleString()} ratings & reviews
                </span>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-xl text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="text-lg text-green-600 font-semibold">
                        {product.discount}% off
                      </span>
                    </>
                  )}
                </div>
                {product.originalPrice > product.price && (
                  <p className="text-sm text-green-600 font-medium">
                    You save {formatPrice(product.originalPrice - product.price)}
                  </p>
                )}
              </div>

              <div className="border-t pt-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Available Offers</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 text-sm">
                    <span className="text-green-600 font-semibold">Bank Offer</span>
                    <span className="text-gray-700">
                      10% off on HDFC Bank Credit Cards, up to ₹1,500
                    </span>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <span className="text-green-600 font-semibold">Bank Offer</span>
                    <span className="text-gray-700">
                      5% Cashback on Flipkart Axis Bank Card
                    </span>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <span className="text-green-600 font-semibold">Special Price</span>
                    <span className="text-gray-700">
                      Get extra {product.discount}% off
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center">
                    <Truck className="w-8 h-8 text-blue-600 mb-2" />
                    <span className="text-xs text-gray-600">Free Delivery</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <RotateCcw className="w-8 h-8 text-blue-600 mb-2" />
                    <span className="text-xs text-gray-600">7 Days Return</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Shield className="w-8 h-8 text-blue-600 mb-2" />
                    <span className="text-xs text-gray-600">Warranty</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Product Details</h3>
              <p className="text-gray-700 mb-4">{product.description}</p>
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Specifications</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Brand</span>
                  <span className="font-medium text-gray-900">{product.brand}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Category</span>
                  <span className="font-medium text-gray-900 capitalize">
                    {product.category}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">In Stock</span>
                  <span className="font-medium text-green-600">
                    {product.inStock ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
