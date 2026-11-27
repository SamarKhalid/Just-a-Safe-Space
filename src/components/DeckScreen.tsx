import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Check,
  Flame,
  Moon,
  Send,
} from 'lucide-react'
import {
  CategoryId,
  DECK_CATEGORIES,
  PITCH_CONFIG,
} from '../data/gameData'
import { PlayingCard } from './PlayingCard'
import { TalkTimer } from './TalkTimer'
import { shareCardQuestion } from '../utils/share'
import { playTapSound } from '../utils/sound'
import { PixelCoinIcon, PixelHeartIcon } from './PixelIcons'

interface DeckScreenProps {
  activeCategory: CategoryId
  cardIndices: Record<CategoryId, number>
  viewedCardIds: Set<string>
  wyrVotes: Record<string, 'a' | 'b'>
  safePassesLeft: number
  safePassMessage: string | null
  cardDirection: number
  elevatorDirection: number
  soundEnabled: boolean
  onSelectCategory: (categoryId: CategoryId) => void
  onVotePoll: (cardId: string, optionId: 'a' | 'b') => void
  onUseSafePass: () => void
  onAdvanceCard: () => void
  onRevealPitch: () => void
}

export function DeckScreen({
  activeCategory,
  cardIndices,
  viewedCardIds,
  wyrVotes,
  safePassesLeft,
  safePassMessage,
  cardDirection,
  elevatorDirection,
  soundEnabled,
  onSelectCategory,
  onVotePoll,
  onUseSafePass,
  onAdvanceCard,
  onRevealPitch,
}: DeckScreenProps) {
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'copied' | 'shared'>('idle')

  const category = DECK_CATEGORIES.find((c) => c.id === activeCategory) ?? DECK_CATEGORIES[0]
  const currentIndex = cardIndices[activeCategory]
  const currentCard = category.cards[currentIndex]
  const isAfterMidnight = activeCategory === 'safe-space'
  const playedCount = viewedCardIds.size
  const totalDeckCards = DECK_CATEGORIES.reduce((sum, cat) => sum + cat.cards.length, 0)
  const pitchReady = playedCount >= PITCH_CONFIG.targetCardsForReveal
  const hasMoreInCurrentDeck = currentIndex < category.cards.length - 1

  const handleShare = async () => {
    playTapSound(soundEnabled, isAfterMidnight)
    const result = await shareCardQuestion(currentCard.question)
    if (result === 'copied' || result === 'shared') {
      setShareFeedback(result)
      window.setTimeout(() => setShareFeedback('idle'), 2400)
    }
  }

  let primaryLabel = 'NEXT CARD'
  let primaryIsDescent = false
  let primaryAction = onAdvanceCard

  if (activeCategory === 'would-you-rather' && !hasMoreInCurrentDeck) {
    if (pitchReady) {
      primaryLabel = 'CORE: 100-CARD BOX'
      primaryIsDescent = true
      primaryAction = onRevealPitch
    } else {
      primaryLabel = 'ENTER AFTER MIDNIGHT'
      primaryIsDescent = true
      primaryAction = () => onSelectCategory('safe-space')
    }
  } else if (pitchReady) {
    primaryLabel = 'CORE: 100-CARD BOX'
    primaryIsDescent = true
    primaryAction = onRevealPitch
  } else if (isAfterMidnight && !hasMoreInCurrentDeck) {
    primaryLabel = 'SWITCH TO WARM-UP'
    primaryAction = () => onSelectCategory('would-you-rather')
  }

  return (
    <motion.section
      key={`deck-${activeCategory}`}
      custom={elevatorDirection}
      initial={{ opacity: 0, y: elevatorDirection >= 0 ? 44 : -44, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: elevatorDirection >= 0 ? -44 : 44, scale: 0.98 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col justify-between px-3.5 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-0.5 min-h-0"
    >
      {/* Retro 8-Bit Game Mode Switcher */}
      <div className="mx-auto w-full max-w-[356px] shrink-0 space-y-1.5">
        <div
          role="tablist"
          aria-label="Playable game modes"
          className={`grid grid-cols-2 gap-1.5 border-[3px] p-1 transition-colors duration-500 ${
            isAfterMidnight
              ? 'border-[#F5A623] bg-[#0B0E20] shadow-[3px_3px_0_#050712]'
              : 'border-[#2B1B12] bg-[#EAD6B6] shadow-[3px_3px_0_#2B1B12]'
          }`}
        >
          {DECK_CATEGORIES.map((deck) => {
            const isSelected = deck.id === activeCategory
            const isMidnightMode = deck.id === 'safe-space'
            const Icon = isMidnightMode ? Moon : Flame

            return (
              <button
                key={deck.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(deck.id)}
                className={`flex items-center justify-center gap-1.5 border-2 py-1.5 px-1.5 font-pixel-title text-[7.5px] sm:text-[8px] uppercase transition-all duration-100 active:translate-y-0.5 cursor-pointer ${
                  isSelected
                    ? isMidnightMode
                      ? 'border-[#FFF4D6] bg-[#F5A623] text-[#0F1226] shadow-[2px_2px_0_#000]'
                      : 'border-[#2B1B12] bg-[#C84C0C] text-[#FFF9E8] shadow-[2px_2px_0_#2B1B12]'
                    : isAfterMidnight
                      ? 'border-[#2C3359] bg-[#141833] text-[#9AA4CC] hover:text-white'
                      : 'border-[#9B7254] bg-[#FFF9E8] text-[#5C402D] hover:bg-white'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span className="truncate">{deck.modeName}</span>
              </button>
            )
          })}
        </div>

        {/* Mode Context Subtitle */}
        <div className="flex items-center justify-center min-h-[24px]">
          {isAfterMidnight ? (
            <div className="inline-flex items-center gap-1.5 border-2 border-[#F5A623]/70 bg-[#0B0E20]/90 px-2.5 py-0.5 font-pixel-body text-[10px] font-bold text-[#FBD000]">
              <PixelHeartIcon className="h-3 w-3 shrink-0" />
              <span>NO PHONES, JUST TALK • NO JUDGMENT</span>
            </div>
          ) : (
            <p className="font-pixel-body text-[10.5px] font-bold text-[#3D2518] text-center">
              2-MINUTE LIGHTNING DEBATE • PICK TO VOTE!
            </p>
          )}
        </div>
      </div>

      {/* Center Hero 8-Bit Card Stage */}
      <div className="my-1.5 flex flex-1 flex-col items-center justify-center min-h-0">
        <PlayingCard
          card={currentCard}
          totalInCategory={category.cards.length}
          indexInCategory={currentIndex}
          direction={cardDirection}
          selectedVote={wyrVotes[currentCard.id]}
          soundEnabled={soundEnabled}
          hideCardCounter={isAfterMidnight}
          onVotePoll={onVotePoll}
          onSwipeOrTapNext={() => {
            if (isAfterMidnight && !hasMoreInCurrentDeck && pitchReady) {
              onRevealPitch()
            } else if (activeCategory === 'would-you-rather' && !hasMoreInCurrentDeck && !pitchReady) {
              onSelectCategory('safe-space')
            } else {
              onAdvanceCard()
            }
          }}
        />
      </div>

      {/* Mode-Specific Bottom Controls & CTA */}
      <div className="mx-auto w-full max-w-[356px] shrink-0 space-y-2">
        {/* Safe Pass RPG Confirmation Banner */}
        <AnimatePresence>
          {isAfterMidnight && safePassMessage && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="border-2 border-[#F5A623] bg-[#0B0E20] px-2.5 py-1.5 text-center font-pixel-body text-[11px] font-bold text-[#FFF4D6] shadow-[3px_3px_0_#050712]"
            >
              ♥ {safePassMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Strip: Mode 1 = Timer + Send | Mode 2 = Glowing Pixel Heart Safe Pass + Send */}
        <div className="flex items-center justify-between gap-2">
          {isAfterMidnight ? (
            <button
              type="button"
              disabled={safePassesLeft <= 0}
              onClick={onUseSafePass}
              title="Skip a deep card without pressure (1 Safe Pass)"
              className={`inline-flex items-center gap-1.5 px-3 py-2 font-pixel-title text-[8px] ${
                safePassesLeft > 0
                  ? 'pixel-btn-dark border-[#F5A623] bg-[#1F254A] text-[#FBD000] cursor-pointer'
                  : 'border-2 border-[#32385C] bg-[#131730] text-[#666F96] cursor-not-allowed opacity-75'
              }`}
            >
              <PixelHeartIcon filled={safePassesLeft > 0} className="h-3.5 w-3.5 shrink-0" />
              <span>SAFE PASS ({safePassesLeft})</span>
            </button>
          ) : (
            <TalkTimer
              cardId={currentCard.id}
              isDark={false}
              soundEnabled={soundEnabled}
            />
          )}

          <button
            type="button"
            onClick={handleShare}
            className={`inline-flex items-center gap-1.5 px-3 py-2 font-pixel-title text-[8px] cursor-pointer ${
              shareFeedback !== 'idle'
                ? 'pixel-btn border-[#164A1E] bg-[#37B24D] text-[#FFF9E8]'
                : isAfterMidnight
                  ? 'pixel-btn-dark border-[#F5A623] bg-[#191E3C] text-[#FFF4D6]'
                  : 'pixel-btn border-[#2B1B12] bg-[#FFF9E8] text-[#2B1B12]'
            }`}
          >
            {shareFeedback !== 'idle' ? (
              <>
                <Check className="h-3 w-3 shrink-0 stroke-[3]" />
                <span>{shareFeedback === 'shared' ? 'SENT!' : 'COPIED!'}</span>
              </>
            ) : (
              <>
                <Send className="h-3 w-3 shrink-0" />
                <span>SEND</span>
              </>
            )}
          </button>
        </div>

        {/* Mode 1 Only: Coin Progress Bar (Hidden in After Midnight Mode) */}
        {!isAfterMidnight && (
          <div className="flex items-center justify-between px-0.5 font-pixel-body text-[10.5px] font-bold">
            <div className="flex items-center gap-1">
              {Array.from({ length: PITCH_CONFIG.targetCardsForReveal }).map((_, idx) => (
                <span
                  key={idx}
                  className={idx < playedCount ? 'opacity-100' : 'opacity-30'}
                >
                  <PixelCoinIcon className="h-3.5 w-3.5" />
                </span>
              ))}
              <span className="ml-1 text-[#3D2518]">
                {pitchReady
                  ? 'CORE UNLOCKED!'
                  : `${playedCount}/${PITCH_CONFIG.targetCardsForReveal} COINS TO CORE`}
              </span>
            </div>

            {pitchReady && playedCount < totalDeckCards && (
              <button
                type="button"
                onClick={onAdvanceCard}
                className="text-[#A63806] underline cursor-pointer"
              >
                +1 CARD
              </button>
            )}
          </div>
        )}

        {/* Primary Beveled Action Button */}
        <button
          type="button"
          onClick={primaryAction}
          className={`flex w-full items-center justify-center gap-2 px-4 py-3 font-pixel-title text-[9.5px] sm:text-[10px] uppercase cursor-pointer ${
            pitchReady
              ? isAfterMidnight
                ? 'pixel-btn-dark border-[#FFF4D6] bg-[#FBD000] text-[#0F1226]'
                : 'pixel-btn border-[#2B1B12] bg-[#FBD000] text-[#2B1B12]'
              : isAfterMidnight
                ? 'pixel-btn-dark border-[#F5A623] bg-[#FFF4D6] text-[#0F1226]'
                : 'pixel-btn border-[#2B1B12] bg-[#C84C0C] text-[#FFF9E8]'
          }`}
        >
          <span>{primaryLabel}</span>
          {primaryIsDescent ? (
            <ArrowDown className="h-3.5 w-3.5 shrink-0 animate-bounce stroke-[3]" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5 shrink-0 stroke-[3]" />
          )}
        </button>
      </div>
    </motion.section>
  )
}
