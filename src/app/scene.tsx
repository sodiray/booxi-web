'use client'

import { Product } from '@/backend/model'
import { Footer } from '@/frontend/components/footer'
import { Hero } from '@/frontend/components/hero'

export const HomeScene = ({ products }: { products: Product[] }) => {
  if (!products.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            No products available
          </h2>
          <p className="text-gray-600">Please check back later.</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* <Banner text="go away" /> */}
      <div className="min-h-screen bg-white space-y-16">
        {/* Hero Section */}
        <Hero />

        <div className="flex flex-col gap-4 font-slate-900 px-12 py-20 text-9xl font-bold bg-black text-slate-50">
          <span className="">Live Hard.</span>
          <span className="">Stay Booxi.</span>
        </div>

        {/* Hero-like Sections */}
        <div className="space-y-32">
          {/* Section 1 - Image Left, Text Right */}
          <div className="flex h-[50vh] min-h-[400px]">
            {/* Left - Image */}
            <div className="w-1/2 bg-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-300 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p>Image Placeholder</p>
              </div>
            </div>
            {/* Right - Text Content */}
            <div className="w-1/2 flex items-center justify-center p-12">
              <div className="text-left max-w-md">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  The Dead Set
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Hard mode. Relentless. Armor. Nothing Left. PR Hitting.
                  Breathable. Intense. Unkillable. Built for pain. Built to
                  last.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 - Text Left, Image Right (Inverted) */}
          <div className="flex h-[50vh] min-h-[400px]">
            {/* Left - Text Content */}
            <div className="w-1/2 flex items-center justify-center p-12">
              <div className="text-left max-w-md">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  The Phantom State
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Between scenes. Jet lagged. Street clean. Layered up. Flow
                  state. Studio to sidewalk. Versatile. Soft edge. Unbothered.
                </p>
              </div>
            </div>
            {/* Right - Image */}
            <div className="w-1/2 bg-gray-300 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-400 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <p>Image Placeholder</p>
              </div>
            </div>
          </div>

          {/* Section 3 - Image Left, Text Right */}
          <div className="flex h-[50vh] min-h-[400px]">
            {/* Left - Image */}
            <div className="w-1/2 bg-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-300 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <p>Image Placeholder</p>
              </div>
            </div>
            {/* Right - Text Content */}
            <div className="w-1/2 flex items-center justify-center p-12">
              <div className="text-left max-w-md">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  The Apparition
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Presence. Razor lines. Ghost touch. Buttoned but bad. Night
                  out. High contrast. Quiet luxury. Sophistication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  )
}
