'use client'

import { GhostFlat } from './brand/ghost-flat'
import { GhostKiss } from './brand/ghost-kiss'
import { GhostOh } from './brand/ghost-oh'

export const Hero = () => {
  return (
    <section className="w-full">
      <div className="grid grid-cols-6 grid-rows-3 gap-0">
        {/* Row 1 */}
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostFlat className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostOh className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostKiss className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostFlat className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostOh className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostKiss className="w-3/4 h-auto" />
        </div>

        {/* Row 2 */}
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostKiss className="w-3/4 h-auto" />
        </div>
        {/* Center merged area - spans 2 columns */}
        <div className="col-span-4 flex items-center justify-center p-8">
          <div className="text-center flex flex-col text-2xl md:text-4xl font-bold text-black leading-tight">
            <span className="text-8xl md:text-9xl font-whisper">
              Stay Booxi
            </span>
            <span className="text-xl md:text-2xl font-commissioner uppercase">
              No matter the mood
            </span>
          </div>
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostFlat className="w-3/4 h-auto" />
        </div>

        {/* Row 3 */}
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostOh className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostKiss className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostFlat className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostOh className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostKiss className="w-3/4 h-auto" />
        </div>
        <div className="aspect-square flex items-center justify-center p-4">
          <GhostFlat className="w-3/4 h-auto" />
        </div>
      </div>
    </section>
  )
}
