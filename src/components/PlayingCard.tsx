import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Check } from 'lucide-react'
import { GameCard } from '../data/gameData'
import { playPollVoteSound } from '../utils/sound'
import { triggerHaptic } from '../utils/haptics'
import { PixelCoinIcon, PixelHeartIcon } from './PixelIcons'

interface PlayingCardProps {
  card: GameCard
  totalInCategory: number
  indexInCategory: number
  direction: number
  selectedVote?: 'a' | 'b'
  soundEnabled: boolean
  hideCardCounter?: boolean
  onVotePoll?: (cardId: string, optionId: 'a' | 'b') => void
  onSwipeOrTapNext: () => void
}

export function PlayingCard({
  card,
  totalInCategory,
  indexInCategory,
  direction,
  selectedVote,
  soundEnabled,
  hideCardCounter = false,
  onVotePoll,
  onSwipeOrTapNext,
}: PlayingCardProps) {
  const isDeep = card.categoryId === 'safe-space'

  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 260, damping: 24 })
  const tiltY = useSpring(rawTiltY, { stiffness: 260, damping: 24 })

  const dragX = useMotionValue(0)
  const dragTiltY = useTransform(dragX, [-160, 0, 160], [-8, 0, 8])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rawTiltY.set(px * 8)
    rawTiltX.set(-py * 8)
  }

  const handlePointerLeave = () => {
    rawTiltX.set(0)
    rawTiltY.set(0)
  }

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    dragX.set(0)
    const swipedFarEnough = Math.abs(info.offset.x) > 65 || Math.abs(info.velocity.x) > 400
    if (swipedFarEnough) {
      onSwipeOrTapNext()
    }
  }

  const poll = card.pollOptions
  const percentA = poll
    ? selectedVote === 'b'
      ? Math.max(15, poll[0].basePercent - 2)
      : poll[0].basePercent
    : 50
  const percentB = 100 - percentA

  return (
    <div className="relative mx-auto w-full max-w-[356px] flex-1 min-h-[245px] max-h-[385px] perspective-stage select-none">
      {/* Stacked 8-bit card edges resting underneath */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 border-[3px] transition-colors duration-500 ${
          isDeep
            ? 'border-[#8D5A12] bg-[#0B0E20]'
            : 'border-[#2B1B12] bg-[#D7B98E]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 border-[3px] transition-colors duration-500 ${
          isDeep
            ? 'border-[#C47E1A] bg-[#131730]'
            : 'border-[#2B1B12] bg-[#EFE0C2]'
        }`}
      />

      <div className="relative h-full w-full">
        <AnimatePresence mode="sync" custom={direction}>
          <motion.div
            key={card.id}
            custom={direction}
            initial={{
              rotateY: 180,
              scale: 0.94,
              y: 10,
              opacity: 0.9,
            }}
            animate={{
              rotateY: 0,
              scale: 1,
              y: 0,
              opacity: 1,
              x: 0,
              rotate: 0,
            }}
            exit={{
              x: direction >= 0 ? -250 : 250,
              rotate: direction >= 0 ? -8 : 8,
              opacity: 0,
              scale: 0.92,
              transition: { duration: 0.22, ease: 'easeIn' },
            }}
            transition={{
              rotateY: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.22 },
            }}
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              x: dragX,
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.45}
            whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
            whileTap={{ scale: 0.985 }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onDragEnd={handleDragEnd}
            onClick={onSwipeOrTapNext}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSwipeOrTapNext()
              }
            }}
            aria-label={`Card ${indexInCategory + 1}: ${card.question}. Tap or swipe to draw next card.`}
            className="absolute inset-0 preserve-3d cursor-grab focus:outline-none"
          >
            {/* FRONT FACE (Chunky 8-Bit Physical Pixel Card) */}
            <motion.div
              style={{ rotateY: dragTiltY }}
              className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden border-[3px] p-4 sm:p-5 transition-colors duration-500 ${
                isDeep
                  ? 'border-[#F5A623] bg-[#161B36] text-[#FFF4D6] shadow-[5px_5px_0_#050712]'
                  : 'border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12] shadow-[5px_5px_0_#2B1B12]'
              }`}
            >
              {/* Subtle Scanline + Pixel Grid Texture */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 pixel-scanlines" />

              {/* Inner Retro Dashed/Solid Print Frame */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-2 border-2 border-dashed transition-colors duration-500 ${
                  isDeep ? 'border-[#F5A623]/35' : 'border-[#C84C0C]/35'
                }`}
              />

              {/* Top Card Meta Badge */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 border-2 px-2 py-1 font-pixel-title text-[7.5px] sm:text-[8px] uppercase ${
                    isDeep
                      ? 'border-[#F5A623] bg-[#0F1226] text-[#FBD000]'
                      : 'border-[#2B1B12] bg-[#FBD000] text-[#2B1B12]'
                  }`}
                >
                  {isDeep ? (
                    <PixelHeartIcon className="h-3 w-3 shrink-0" />
                  ) : (
                    <PixelCoinIcon className="h-3 w-3 shrink-0" />
                  )}
                  <span>{card.categoryLabel}</span>
                </span>

                {!hideCardCounter && (
                  <span
                    className={`font-pixel-title text-[8.5px] ${
                      isDeep ? 'text-[#F5A623]' : 'text-[#8C3608]'
                    }`}
                  >
                    {indexInCategory + 1}/{totalInCategory}
                  </span>
                )}
              </div>

              {/* Question Copy (Crisp Silkscreen pixel font for easy mobile reading) */}
              <div className="relative z-10 my-auto py-1.5 flex items-center justify-center">
                <p
                  className={`font-pixel-body text-center font-normal leading-[1.38] ${
                    poll
                      ? 'text-[14px] sm:text-[15.5px]'
                      : 'text-[15px] sm:text-[17px]'
                  }`}
                >
                  “{card.question}”
                </p>
              </div>

              {/* Mode 1: 8-Bit Health-Bar Tug-of-War Poll */}
              {poll && (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-20 mb-2 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    {poll.map((opt) => {
                      const isPicked = selectedVote === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            playPollVoteSound(soundEnabled)
                            triggerHaptic(15)
                            onVotePoll?.(card.id, opt.id)
                          }}
                          className={`pixel-btn flex items-center justify-center gap-1 px-2 py-1.5 font-pixel-body text-[11px] font-bold cursor-pointer ${
                            isPicked
                              ? opt.id === 'a'
                                ? 'border-[#2B1B12] bg-[#C84C0C] text-[#FFF9E8]'
                                : 'border-[#2B1B12] bg-[#1F5F8B] text-[#FFF9E8]'
                              : selectedVote
                                ? 'border-[#2B1B12] bg-[#EFE0C2] text-[#664B38]'
                                : 'border-[#2B1B12] bg-[#FFFDF7] text-[#2B1B12]'
                          }`}
                        >
                          {isPicked && <Check className="h-3 w-3 shrink-0 stroke-[3]" />}
                          <span className="truncate">{opt.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <AnimatePresence>
                    {selectedVote && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-2 border-[#2B1B12] bg-[#F4E4C3] p-2 space-y-1.5">
                          <div className="flex items-center justify-between font-pixel-title text-[7.5px]">
                            <span className="text-[#A63806]">
                              {percentA}% P1
                            </span>
                            <span className="text-[#164A70]">
                              P2 {percentB}%
                            </span>
                          </div>

                          {/* 8-Bit Segmented Health-Bar Tug-of-War Meter */}
                          <div className="relative h-4 w-full border-2 border-[#2B1B12] bg-[#1F5F8B] overflow-hidden">
                            <motion.div
                              initial={{ width: '50%' }}
                              animate={{ width: `${percentA}%` }}
                              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full bg-[#C84C0C] border-r-2 border-[#FFF9E8]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 pixel-hp-segments"
                            />
                          </div>

                          <p className="font-pixel-body text-[10.5px] font-bold text-[#2B1B12] text-center leading-tight">
                            Ask the person across from you why they’d pick the opposite.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Numbered Edition Print Stamp */}
              <div
                className={`relative z-10 flex items-center justify-between gap-2 pt-1.5 border-t-2 ${
                  isDeep ? 'border-[#F5A623]/30' : 'border-[#2B1B12]/20'
                }`}
              >
                <span
                  className={`font-pixel-body text-[9.5px] font-bold uppercase tracking-wide ${
                    isDeep ? 'text-[#F5A623]' : 'text-[#734A30]'
                  }`}
                >
                  {card.editionStamp}
                </span>
                <span
                  className={`shrink-0 font-pixel-title text-[7.5px] ${
                    isDeep ? 'text-[#FBD000]' : 'text-[#C84C0C]'
                  }`}
                >
                  FLIP ►
                </span>
              </div>
            </motion.div>

            {/* BACK FACE (Mario ? Question-Block / Starlight Night Card Back) */}
            <div
              aria-hidden="true"
              style={{ transform: 'rotateY(180deg)' }}
              className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center overflow-hidden border-[3px] p-6 ${
                isDeep
                  ? 'border-[#F5A623] bg-[#0F1226] text-[#F5A623]'
                  : 'border-[#2B1B12] bg-[#F8B800] text-[#2B1B12]'
              }`}
            >
              <div className="pointer-events-none absolute inset-0 pixel-scanlines" />
              <div
                className={`absolute inset-3 border-[3px] ${
                  isDeep ? 'border-[#F5A623]/55' : 'border-[#2B1B12]'
                }`}
              />
              {/* 4 Corner Pixel Rivets */}
              <span className={`absolute top-5 left-5 h-2 w-2 ${isDeep ? 'bg-[#F5A623]' : 'bg-[#2B1B12]'}`} />
              <span className={`absolute top-5 right-5 h-2 w-2 ${isDeep ? 'bg-[#F5A623]' : 'bg-[#2B1B12]'}`} />
              <span className={`absolute bottom-5 left-5 h-2 w-2 ${isDeep ? 'bg-[#F5A623]' : 'bg-[#2B1B12]'}`} />
              <span className={`absolute bottom-5 right-5 h-2 w-2 ${isDeep ? 'bg-[#F5A623]' : 'bg-[#2B1B12]'}`} />

              <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                {isDeep ? (
                  <PixelHeartIcon className="h-12 w-12" />
                ) : (
                  <span className="font-pixel-title text-4xl text-[#FFF9E8] drop-shadow-[3px_3px_0_#2B1B12]">
                    ?
                  </span>
                )}
                <p
                  className={`font-pixel-title text-[10px] tracking-wider uppercase ${
                    isDeep ? 'text-[#FFF4D6]' : 'text-[#2B1B12]'
                  }`}
                >
                  JUST A SAFE SPACE
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
