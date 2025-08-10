'use client'

import { GhostFlat } from './brand/ghost-flat'

export const Footer = () => {
  // Hardcoded ghost configurations with vw units
  const ghosts = [
    { id: 0, left: '5vw', top: '2vh', size: '4vw', rotation: 15, opacity: 0.04 },
    { id: 1, left: '15vw', top: '8vh', size: '3vw', rotation: 45, opacity: 0.06 },
    { id: 2, left: '25vw', top: '1vh', size: '5vw', rotation: 90, opacity: 0.03 },
    { id: 3, left: '35vw', top: '6vh', size: '3.5vw', rotation: 135, opacity: 0.05 },
    { id: 4, left: '45vw', top: '3vh', size: '4.5vw', rotation: 180, opacity: 0.04 },
    { id: 5, left: '55vw', top: '9vh', size: '3vw', rotation: 225, opacity: 0.07 },
    { id: 6, left: '65vw', top: '2vh', size: '4vw', rotation: 270, opacity: 0.05 },
    { id: 7, left: '75vw', top: '7vh', size: '3.5vw', rotation: 315, opacity: 0.04 },
    { id: 8, left: '85vw', top: '4vh', size: '5vw', rotation: 30, opacity: 0.06 },
    { id: 9, left: '92vw', top: '8vh', size: '3vw', rotation: 60, opacity: 0.03 },
    { id: 10, left: '8vw', top: '12vh', size: '4.5vw', rotation: 120, opacity: 0.05 },
    { id: 11, left: '18vw', top: '15vh', size: '3.5vw', rotation: 150, opacity: 0.07 },
    { id: 12, left: '28vw', top: '13vh', size: '4vw', rotation: 210, opacity: 0.04 },
    { id: 13, left: '38vw', top: '16vh', size: '3vw', rotation: 240, opacity: 0.06 },
    { id: 14, left: '48vw', top: '11vh', size: '5vw', rotation: 300, opacity: 0.03 },
    { id: 15, left: '58vw', top: '14vh', size: '3.5vw', rotation: 330, opacity: 0.05 },
    { id: 16, left: '68vw', top: '12vh', size: '4vw', rotation: 75, opacity: 0.07 },
    { id: 17, left: '78vw', top: '15vh', size: '4.5vw', rotation: 105, opacity: 0.04 },
    { id: 18, left: '88vw', top: '13vh', size: '3vw', rotation: 165, opacity: 0.06 },
    { id: 19, left: '3vw', top: '16vh', size: '3.5vw', rotation: 195, opacity: 0.05 }
  ]

  return (
    <footer className="relative bg-black py-16 px-8 overflow-hidden">
      {/* Background Ghost Icons - Textural Effect */}
      {ghosts.map((ghost) => (
        <div
          key={ghost.id}
          className="absolute text-white pointer-events-none"
          style={{
            left: ghost.left,
            top: ghost.top,
            width: ghost.size,
            height: ghost.size,
            transform: `rotate(${ghost.rotation}deg)`,
            opacity: ghost.opacity,
          }}
        >
          <GhostFlat />
        </div>
      ))}
      
      {/* Centered Text Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[200px]">
        <p className="text-white text-sm font-semibold uppercase text-center max-w-md leading-relaxed">
          Premium apparel for those bleed, sweat, and grind for a premium life
        </p>
      </div>
    </footer>
  )
} 