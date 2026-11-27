import { motion } from 'framer-motion'

export function PixelCoinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 14"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="0" width="6" height="1" fill="#2B1B12" />
      <rect x="2" y="1" width="1" height="1" fill="#2B1B12" />
      <rect x="9" y="1" width="1" height="1" fill="#2B1B12" />
      <rect x="1" y="2" width="1" height="10" fill="#2B1B12" />
      <rect x="10" y="2" width="1" height="10" fill="#2B1B12" />
      <rect x="2" y="12" width="1" height="1" fill="#2B1B12" />
      <rect x="9" y="12" width="1" height="1" fill="#2B1B12" />
      <rect x="3" y="13" width="6" height="1" fill="#2B1B12" />

      <rect x="3" y="1" width="6" height="12" fill="#FBD000" />
      <rect x="2" y="2" width="8" height="10" fill="#FBD000" />
      <rect x="3" y="2" width="2" height="9" fill="#FFF3A1" />
      <rect x="8" y="2" width="2" height="10" fill="#D99B00" />
      <rect x="5" y="3" width="2" height="8" fill="#B57400" />
      <rect x="5" y="3" width="1" height="7" fill="#FFE66D" />
    </svg>
  )
}

export function PixelHeartIcon({
  filled = true,
  className = 'h-4 w-4',
}: {
  filled?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 13 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Black pixel outline */}
      <rect x="2" y="0" width="3" height="1" fill="#140C10" />
      <rect x="8" y="0" width="3" height="1" fill="#140C10" />
      <rect x="1" y="1" width="1" height="1" fill="#140C10" />
      <rect x="5" y="1" width="1" height="1" fill="#140C10" />
      <rect x="7" y="1" width="1" height="1" fill="#140C10" />
      <rect x="11" y="1" width="1" height="1" fill="#140C10" />
      <rect x="6" y="2" width="1" height="1" fill="#140C10" />
      <rect x="0" y="2" width="1" height="4" fill="#140C10" />
      <rect x="12" y="2" width="1" height="4" fill="#140C10" />
      <rect x="1" y="6" width="1" height="1" fill="#140C10" />
      <rect x="11" y="6" width="1" height="1" fill="#140C10" />
      <rect x="2" y="7" width="1" height="1" fill="#140C10" />
      <rect x="10" y="7" width="1" height="1" fill="#140C10" />
      <rect x="3" y="8" width="1" height="1" fill="#140C10" />
      <rect x="9" y="8" width="1" height="1" fill="#140C10" />
      <rect x="4" y="9" width="1" height="1" fill="#140C10" />
      <rect x="8" y="9" width="1" height="1" fill="#140C10" />
      <rect x="5" y="10" width="1" height="1" fill="#140C10" />
      <rect x="7" y="10" width="1" height="1" fill="#140C10" />
      <rect x="6" y="11" width="1" height="1" fill="#140C10" />

      {filled ? (
        <>
          <rect x="2" y="1" width="3" height="1" fill="#FF5C5C" />
          <rect x="8" y="1" width="3" height="1" fill="#FF5C5C" />
          <rect x="1" y="2" width="5" height="4" fill="#FF5C5C" />
          <rect x="7" y="2" width="5" height="4" fill="#FF5C5C" />
          <rect x="6" y="3" width="1" height="8" fill="#FF5C5C" />
          <rect x="2" y="6" width="9" height="1" fill="#FF5C5C" />
          <rect x="3" y="7" width="7" height="1" fill="#FF5C5C" />
          <rect x="4" y="8" width="5" height="1" fill="#E03131" />
          <rect x="5" y="9" width="3" height="1" fill="#E03131" />
          <rect x="6" y="10" width="1" height="1" fill="#C92A2A" />
          {/* Glossy pixel highlight */}
          <rect x="2" y="2" width="2" height="1" fill="#FFE3E3" />
          <rect x="2" y="3" width="1" height="1" fill="#FFE3E3" />
        </>
      ) : (
        <>
          <rect x="2" y="1" width="3" height="1" fill="#323856" />
          <rect x="8" y="1" width="3" height="1" fill="#323856" />
          <rect x="1" y="2" width="5" height="4" fill="#252A44" />
          <rect x="7" y="2" width="5" height="4" fill="#252A44" />
          <rect x="2" y="6" width="9" height="1" fill="#252A44" />
          <rect x="3" y="7" width="7" height="1" fill="#252A44" />
          <rect x="4" y="8" width="5" height="1" fill="#252A44" />
          <rect x="5" y="9" width="3" height="1" fill="#252A44" />
          <rect x="6" y="10" width="1" height="1" fill="#252A44" />
        </>
      )}
    </svg>
  )
}

export function PixelCardLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="12" height="14" fill="#2B1B12" />
      <rect x="3" y="2" width="10" height="12" fill="#FFF9E8" />
      <rect x="4" y="3" width="8" height="10" fill="#C84C0C" />
      <rect x="6" y="5" width="4" height="6" fill="#FBD000" />
      <rect x="7" y="6" width="2" height="4" fill="#FFF9E8" />
    </svg>
  )
}

const twoStepEase = (t: number) => Math.floor(t * 2) / 2

// 16x16 Retro RPG Character Sprite (Game Creator / Host holding a glowing heart card)
export function PixelCharacterSprite({ className = 'h-16 w-16' }: { className?: string }) {
  return (
    <motion.svg
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 0.9, repeat: Infinity, ease: twoStepEase }}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-label="Samar Khaled pixel-art avatar"
    >
      {/* Retro terracotta/red cap with gold emblem */}
      <rect x="4" y="1" width="8" height="1" fill="#140C10" />
      <rect x="3" y="2" width="10" height="2" fill="#C84C0C" />
      <rect x="6" y="2" width="4" height="1" fill="#FBD000" />
      <rect x="3" y="4" width="11" height="1" fill="#8C2F06" />

      {/* Hair & face */}
      <rect x="3" y="5" width="2" height="4" fill="#3B2314" />
      <rect x="11" y="5" width="2" height="4" fill="#3B2314" />
      <rect x="5" y="5" width="6" height="5" fill="#F6C89F" />
      {/* Pixel eyes & warm smile */}
      <rect x="6" y="6" width="1" height="2" fill="#1B120D" />
      <rect x="9" y="6" width="1" height="2" fill="#1B120D" />
      <rect x="5" y="8" width="1" height="1" fill="#F08C7E" />
      <rect x="10" y="8" width="1" height="1" fill="#F08C7E" />
      <rect x="7" y="9" width="2" height="1" fill="#8F4D37" />

      {/* Outfit: midnight navy jacket + amber scarf/collar */}
      <rect x="4" y="10" width="8" height="4" fill="#23305C" />
      <rect x="6" y="10" width="4" height="1" fill="#F5A623" />
      <rect x="7" y="11" width="2" height="3" fill="#FFF3D6" />

      {/* Arms + tiny glowing card in hand */}
      <rect x="2" y="10" width="2" height="3" fill="#23305C" />
      <rect x="12" y="10" width="2" height="3" fill="#23305C" />
      <rect x="1" y="11" width="2" height="3" fill="#FFF9E8" />
      <rect x="1" y="12" width="1" height="1" fill="#FF5C5C" />

      {/* Boots */}
      <rect x="4" y="14" width="3" height="2" fill="#2B1B12" />
      <rect x="9" y="14" width="3" height="2" fill="#2B1B12" />
    </motion.svg>
  )
}

// Twinkling 8-bit pixel starfield for After Midnight (#0F1226)
const STARS = [
  { x: '8%', y: '14%', size: 4, delay: 0, gold: true },
  { x: '22%', y: '28%', size: 3, delay: 0.4, gold: false },
  { x: '86%', y: '18%', size: 4, delay: 0.2, gold: true },
  { x: '76%', y: '34%', size: 3, delay: 0.9, gold: false },
  { x: '12%', y: '62%', size: 3, delay: 0.6, gold: false },
  { x: '90%', y: '56%', size: 4, delay: 0.1, gold: true },
  { x: '18%', y: '82%', size: 4, delay: 0.7, gold: true },
  { x: '80%', y: '78%', size: 3, delay: 0.3, gold: false },
  { x: '50%', y: '12%', size: 3, delay: 0.5, gold: false },
]

export function PixelStarfield() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map((star, idx) => (
        <motion.span
          key={idx}
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay: star.delay,
            ease: twoStepEase,
          }}
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
          }}
          className={`absolute block ${star.gold ? 'bg-[#F5A623]' : 'bg-[#D6E2FF]'}`}
        />
      ))}
    </div>
  )
}

// Classic Mario Overworld pixel clouds for Mode 1 daytime sky
export function PixelOverworldClouds() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 overflow-hidden h-28">
      <svg
        viewBox="0 0 64 24"
        shapeRendering="crispEdges"
        className="absolute left-3 top-2 h-10 w-24 opacity-85"
      >
        <rect x="12" y="4" width="20" height="4" fill="#FFFFFF" />
        <rect x="6" y="8" width="36" height="4" fill="#FFFFFF" />
        <rect x="2" y="12" width="46" height="6" fill="#FFFFFF" />
        <rect x="4" y="16" width="42" height="2" fill="#D5EEFF" />
      </svg>
      <svg
        viewBox="0 0 64 24"
        shapeRendering="crispEdges"
        className="absolute right-4 top-8 h-9 w-20 opacity-75"
      >
        <rect x="16" y="4" width="16" height="4" fill="#FFFFFF" />
        <rect x="8" y="8" width="34" height="4" fill="#FFFFFF" />
        <rect x="4" y="12" width="42" height="5" fill="#FFFFFF" />
        <rect x="6" y="15" width="38" height="2" fill="#D5EEFF" />
      </svg>
    </div>
  )
}
