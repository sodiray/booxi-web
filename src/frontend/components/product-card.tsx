'use client'

import { Product } from '@/backend/model'
import { formatPrice } from '@/frontend/lib/utils'

type ProductCardProps = {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const primaryImage = product.images[0]
  const primaryVariant = product.variants[0]

  return (
    <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={primaryImage.altText || product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        {/* Status Badge */}
        {!product.availableForSale && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              Out of Stock
            </span>
          </div>
        )}
        
        {/* Sale Badge */}
        {primaryVariant?.compareAtPrice && product.availableForSale && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500 text-white">
              Sale
            </span>
          </div>
        )}

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <a
            href={product.onlineStoreUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 transform translate-y-2 group-hover:translate-y-0"
          >
            Quick View
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Vendor */}
        {product.vendor && (
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
            {product.vendor}
          </p>
        )}

        {/* Title */}
        <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight">
          {product.title}
        </h3>

        {/* Description */}
        {product.description && (
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}

        {/* Product Type */}
        {product.productType && (
          <span className="inline-block text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {product.productType}
          </span>
        )}

        {/* Price */}
        <div className="space-y-2">
          {primaryVariant?.price && (
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(primaryVariant.price.amount, primaryVariant.price.currencyCode)}
              </span>
              {primaryVariant.compareAtPrice && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(primaryVariant.compareAtPrice.amount, primaryVariant.compareAtPrice.currencyCode)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <a
            href={product.onlineStoreUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg transition-colors duration-200 ${
              product.availableForSale
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {product.availableForSale ? 'View Product' : 'Out of Stock'}
          </a>
        </div>
      </div>
    </div>
  )
} 