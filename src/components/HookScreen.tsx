import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDown, Cat, Check, Shuffle } from 'lucide-react'
import { HOOK_CARD, HookChoice } from '../data/gameData'
import { playChoiceSound } from '../utils/sound'
import { triggerHaptic } from '../utils/haptics'
import { PixelCoinIcon } from './PixelIcons'

interface HookScreenProps {
  elevatorDirection: number
  soundEnabled: boolean
  onGoDeeper: () => void
}

export function HookScreen({
  elevatorDirection,
  soundEnabled,
  onGoDeeper,
}: HookScreenProps) {
  const [selectedChoice, setSelectedChoice] = useState<HookChoice | null>(null)

  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 260, damping: 24 })
  const tiltY = useSpring(rawTiltY, { stiffness: 260, damping: 24 })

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

  const handleChoose = (choice: HookChoice) => {
    playChoiceSound(soundEnabled, choice.id)
    triggerHaptic(15)
    setSelectedChoice(choice)
  }

  return (
    <motion.section
      key="hook-screen"
      custom={elevatorDirection}
      initial={{ opacity: 0, y: elevatorDirection >= 0 ? 44 : -44, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: elevatorDirection >= 0 ? -44 : 44, scale: 0.98 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col justify-between px-3.5 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-1 min-h-0"
    >
      {/* Centered 8-Bit Physical Print Playing Card */}
      <div className="flex flex-1 flex-col items-center justify-center min-h-0 py-1">
        <div className="relative w-full max-w-[356px] perspective-stage">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 border-[3px] border-[#2B1B12] bg-[#D7B98E]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 border-[3px] border-[#2B1B12] bg-[#EFE0C2]"
          />

          <motion.div
            initial={{ rotateY: 14, scale: 0.96, opacity: 0 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX: tiltX, rotateY: tiltY }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative flex min-h-[225px] sm:min-h-[258px] flex-col justify-between overflow-hidden border-[3px] border-[#2B1B12] bg-[#FFF9E8] p-4 sm:p-5 text-[#2B1B12] shadow-[5px_5px_0_#2B1B12] preserve-3d"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 pixel-scanlines" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-2 border-2 border-dashed border-[#C84C0C]/35" />

            <div className="relative z-10 flex justify-center">
              <span className="inline-flex items-center gap-1.5 border-2 border-[#2B1B12] bg-[#FBD000] px-2.5 py-1 font-pixel-title text-[7.5px] sm:text-[8px] text-[#2B1B12] uppercase">
                <PixelCoinIcon className="h-3 w-3 shrink-0" />
                <span>{HOOK_CARD.badge}</span>
              </span>
            </div>

            <div className="relative z-10 my-auto py-2.5">
              <h1 className="font-pixel-body text-[15px] sm:text-[17px] leading-[1.4] text-center font-normal text-[#2B1B12]">
                “{HOOK_CARD.question}”
              </h1>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-1.5 border-t-2 border-[#2B1B12]/20">
              <span className="font-pixel-body text-[9.5px] font-bold text-[#734A30] uppercase">
                {HOOK_CARD.editionStamp}
              </span>
              <span className="font-pixel-title text-[7.5px] text-[#C84C0C]">WORLD 1-1</span>
            </div>
          </motion.div>
        </div>

        {/* Classic RPG Reaction Dialogue Strip */}
        <div className="mt-3 w-full max-w-[356px] min-h-[50px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {selectedChoice ? (
              <motion.div
                key={selectedChoice.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="w-full border-[3px] border-[#FFF9E8] bg-[#1B120D] px-3.5 py-2 text-center shadow-[4px_4px_0_#2B1B12]"
              >
                <p className="font-pixel-body text-[12px] sm:text-[13px] leading-snug text-[#FFF4D6]">
                  ► {selectedChoice.reaction}
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-pixel-body text-[11.5px] font-bold text-[#4B3121] text-center"
              >
                CHOOSE A SIDE TO UNLOCK ELEVATOR B1!
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Beveled 8-Bit Choice Buttons + Go Deeper CTA */}
      <div className="mx-auto w-full max-w-[356px] shrink-0 space-y-2.5 pt-1">
        <div className="grid grid-cols-2 gap-2.5">
          {HOOK_CARD.choices.map((choice) => {
            const isSelected = selectedChoice?.id === choice.id
            const Icon = choice.id === 'cat' ? Cat : Shuffle

            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => handleChoose(choice)}
                className={`pixel-btn flex items-center justify-center gap-1.5 px-2.5 py-2.5 font-pixel-body text-[11.5px] sm:text-[12px] font-bold cursor-pointer ${
                  isSelected
                    ? 'border-[#2B1B12] bg-[#C84C0C] text-[#FFF9E8]'
                    : selectedChoice
                      ? 'border-[#2B1B12] bg-[#EAD6B6] text-[#664B38]'
                      : 'border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12]'
                }`}
              >
                {isSelected ? (
                  <Check className="h-3.5 w-3.5 shrink-0 stroke-[3]" />
                ) : (
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[#C84C0C]" />
                )}
                <span className="truncate">{choice.label}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence>
          {selectedChoice && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              onClick={() => {
                triggerHaptic(15)
                onGoDeeper()
              }}
              className="pixel-btn flex w-full items-center justify-center gap-2 border-[#2B1B12] bg-[#FBD000] px-4 py-3 font-pixel-title text-[9.5px] sm:text-[10px] text-[#2B1B12] uppercase cursor-pointer"
            >
              <span>GO DEEPER ▼ B1</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce stroke-[3]" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
