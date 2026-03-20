import React, { useState } from 'react';
import { ShoppingBag } from 'lucide-react';

const NikeShoeProduct = () => {
  const [selectedSize, setSelectedSize] = useState('10');
  const sizes = ['8', '9', '10', '11'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left Column - Image Section */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-700 p-8 flex flex-col">
            <div className="mb-4">
              <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold inline-block">
                NEW
              </span>
            </div>
            
            <div className="flex-1 flex items-center justify-center py-8">
              <div className="relative">
                {/* Shoe Image Placeholder */}
                <div className="w-80 h-80 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full flex items-center justify-center">
                  <div className="text-white text-center">
                    <svg className="w-32 h-32 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M4 16l4.5-6 3 4 3-4 3 4 2.5-3 2 3" />
                      <path d="M2 20h20" />
                    </svg>
                    <p className="text-lg font-medium">Nike Zoom KD12</p>
                    <p className="text-sm opacity-75">Men's Running Shoes</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <h3 className="text-white text-sm font-semibold mb-2">PRODUCT INFO</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's.
              </p>
            </div>
          </div>

          {/* Right Column - Product Details */}
          <div className="p-8 bg-white">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Nike Zoom KD12</h1>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  NEW
                </span>
                <span className="text-gray-600">Men's Running Shoes</span>
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">COLOR</h3>
              <div className="flex gap-3">
                <button className="w-8 h-8 rounded-full bg-black ring-2 ring-offset-2 ring-black"></button>
                <button className="w-8 h-8 rounded-full bg-gray-400 hover:ring-2 hover:ring-offset-2 hover:ring-gray-400 transition-all"></button>
                <button className="w-8 h-8 rounded-full bg-blue-600 hover:ring-2 hover:ring-offset-2 hover:ring-blue-600 transition-all"></button>
                <button className="w-8 h-8 rounded-full bg-red-500 hover:ring-2 hover:ring-offset-2 hover:ring-red-500 transition-all"></button>
              </div>
            </div>

            {/* Product Info */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">PRODUCT INFO</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's.
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">SIZE</h3>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border-2 font-medium transition-all
                      ${selectedSize === size 
                        ? 'border-black bg-black text-white' 
                        : 'border-gray-200 text-gray-700 hover:border-gray-400'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart and Price */}
            <div className="flex items-center justify-between border-t-2 border-gray-100 pt-6">
              <div>
                <span className="text-3xl font-bold text-gray-900">$189.99</span>
              </div>
              <button className="bg-black text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-gray-800 transition-colors group">
                <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NikeShoeProduct;