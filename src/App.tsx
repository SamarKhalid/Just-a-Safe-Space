import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import {
  CategoryId,
  DECK_CATEGORIES,
  ELEVATOR_PHASES,
  MoodMode,
  PhaseId,
  PITCH_CONFIG,
  ScreenType,
} from './data/gameData'
import { HeaderBar } from './components/HeaderBar'
import { ElevatorIndicator } from './components/ElevatorIndicator'
import { HookScreen } from './components/HookScreen'
import { DeckScreen } from './components/DeckScreen'
import { PitchScreen } from './components/PitchScreen'
import { PixelOverworldClouds, PixelStarfield } from './components/PixelIcons'
import {
  playCardFlipSound,
  playElevatorSound,
  playPitchRevealSound,
  playSafePassSound,
  playTapSound,
} from './utils/sound'
import { triggerHaptic } from './utils/haptics'

const INITIAL_INDICES: Record<CategoryId, number> = {
  'would-you-rather': 0,
  'safe-space': 0,
}

function getPhaseIndex(phaseId: PhaseId): number {
  return ELEVATOR_PHASES.find((p) => p.id === phaseId)?.index ?? 0
}

export function App() {
  const [screen, setScreen] = useState<ScreenType>('hook')
  const [previousPhase, setPreviousPhase] = useState<Exclude<PhaseId, 'pitch'>>('hook')
  const [activeCategory, setActiveCategory] = useState<CategoryId>('would-you-rather')
  const [cardIndices, setCardIndices] = useState<Record<CategoryId, number>>(INITIAL_INDICES)
  const [viewedCardIds, setViewedCardIds] = useState<Set<string>>(() => new Set())
  const [wyrVotes, setWyrVotes] = useState<Record<string, 'a' | 'b'>>({})
  const [safePassesLeft, setSafePassesLeft] = useState(1)
  const [safePassMessage, setSafePassMessage] = useState<string | null>(null)
  const [cardDirection, setCardDirection] = useState(1)
  const [elevatorDirection, setElevatorDirection] = useState(1)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [isDoorsClosed, setIsDoorsClosed] = useState(false)
  const [ridingFloor, setRidingFloor] = useState<{ floor: string; label: string } | null>(null)

  const rideTimeoutRef = useRef<number | null>(null)
  const safePassTimeoutRef = useRef<number | null>(null)

  const currentPhaseId: PhaseId =
    screen === 'hook' ? 'hook' : screen === 'pitch' ? 'pitch' : activeCategory

  const currentPhaseIndex = getPhaseIndex(currentPhaseId)

  const mood: MoodMode =
    currentPhaseId === 'pitch'
      ? 'pitch'
      : currentPhaseId === 'safe-space'
        ? 'deep'
        : currentPhaseId === 'would-you-rather'
          ? 'wyr'
          : 'surface'

  const isDark = mood === 'deep' || mood === 'pitch'

  useEffect(() => {
    return () => {
      if (rideTimeoutRef.current) window.clearTimeout(rideTimeoutRef.current)
      if (safePassTimeoutRef.current) window.clearTimeout(safePassTimeoutRef.current)
    }
  }, [])

  // Sync mobile browser chrome theme-color with Mario Overworld vs Starlight Night (#0F1226)
  useEffect(() => {
    const meta = document.getElementById('theme-color-meta')
    if (!meta) return
    meta.setAttribute('content', isDark ? '#0F1226' : '#74C0FC')
  }, [isDark])

  const markCardViewed = (categoryId: CategoryId, index: number) => {
    const category = DECK_CATEGORIES.find((c) => c.id === categoryId)
    const card = category?.cards[index]
    if (!card) return

    setViewedCardIds((prev) => {
      if (prev.has(card.id)) return prev
      const next = new Set(prev)
      next.add(card.id)
      return next
    })
  }

  const rideElevatorToPhase = (targetPhaseId: PhaseId, resetDeckState = false) => {
    if (targetPhaseId === currentPhaseId && !resetDeckState) return

    if (rideTimeoutRef.current) {
      window.clearTimeout(rideTimeoutRef.current)
    }

    const nextIndex = getPhaseIndex(targetPhaseId)
    const dir: 'down' | 'up' = nextIndex >= currentPhaseIndex ? 'down' : 'up'
    const targetPhase = ELEVATOR_PHASES.find((p) => p.id === targetPhaseId)

    setElevatorDirection(dir === 'down' ? 1 : -1)
    setRidingFloor(
      targetPhase ? { floor: targetPhase.floor, label: targetPhase.shortTitle } : null
    )
    setIsDoorsClosed(true)
    triggerHaptic(15)

    if (targetPhaseId === 'pitch') {
      playPitchRevealSound(soundEnabled)
    } else {
      playElevatorSound(soundEnabled, dir, nextIndex)
    }

    if (currentPhaseId !== 'pitch') {
      setPreviousPhase(currentPhaseId)
    }

    // Swap floor behind closed retro elevator doors, then part doors open
    rideTimeoutRef.current = window.setTimeout(() => {
      if (resetDeckState) {
        setActiveCategory('would-you-rather')
        setCardIndices(INITIAL_INDICES)
        setViewedCardIds(new Set())
        setWyrVotes({})
        setSafePassesLeft(1)
        setSafePassMessage(null)
        setCardDirection(1)
      }

      if (targetPhaseId === 'hook') {
        setScreen('hook')
      } else if (targetPhaseId === 'pitch') {
        setScreen('pitch')
      } else {
        setScreen('deck')
        setActiveCategory(targetPhaseId)
        markCardViewed(targetPhaseId, cardIndices[targetPhaseId])
      }

      setIsDoorsClosed(false)
    }, 600)
  }

  const handleAdvanceCard = () => {
    const category = DECK_CATEGORIES.find((c) => c.id === activeCategory) ?? DECK_CATEGORIES[0]
    const currentIndex = cardIndices[activeCategory]
    setCardDirection(1)

    if (currentIndex < category.cards.length - 1) {
      const nextIndex = currentIndex + 1
      playCardFlipSound(soundEnabled, activeCategory === 'safe-space')
      triggerHaptic(15)
      setCardIndices((prev) => ({ ...prev, [activeCategory]: nextIndex }))
      markCardViewed(activeCategory, nextIndex)
      return
    }

    if (activeCategory === 'would-you-rather') {
      rideElevatorToPhase('safe-space')
      return
    }

    const wyrCategory = DECK_CATEGORIES[0]
    const unseenWyr = wyrCategory.cards.some((c) => !viewedCardIds.has(c.id))
    if (unseenWyr) {
      rideElevatorToPhase('would-you-rather')
    } else if (viewedCardIds.size >= PITCH_CONFIG.targetCardsForReveal) {
      rideElevatorToPhase('pitch')
    } else {
      playCardFlipSound(soundEnabled, true)
      triggerHaptic(15)
      setCardIndices((prev) => ({ ...prev, [activeCategory]: 0 }))
    }
  }

  const handleUseSafePass = () => {
    if (safePassesLeft <= 0) return

    setSafePassesLeft(0)
    setSafePassMessage('No pressure, no judgment—skipping is always okay')
    playSafePassSound(soundEnabled)
    triggerHaptic(15)

    if (safePassTimeoutRef.current) {
      window.clearTimeout(safePassTimeoutRef.current)
    }
    safePassTimeoutRef.current = window.setTimeout(() => {
      setSafePassMessage(null)
    }, 3400)

    const safeCategory = DECK_CATEGORIES.find((c) => c.id === 'safe-space')!
    const currentSafeIdx = cardIndices['safe-space']
    setCardDirection(1)

    const nextIndex =
      currentSafeIdx < safeCategory.cards.length - 1 ? currentSafeIdx + 1 : 0
    setCardIndices((prev) => ({ ...prev, 'safe-space': nextIndex }))
    markCardViewed('safe-space', nextIndex)
  }

  const handleVotePoll = (cardId: string, optionId: 'a' | 'b') => {
    setWyrVotes((prev) => ({ ...prev, [cardId]: optionId }))
  }

  const handleToggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    if (next) {
      playTapSound(true, isDark)
    }
  }

  const handleReplay = () => {
    rideElevatorToPhase('hook', true)
  }

  // Mario Overworld Daytime Sky vs Mario Underground / Starlight Night (#0F1226)
  const outerBg = isDark ? '#070914' : '#5C94FC'
  const stageBackground = isDark
    ? 'linear-gradient(180deg, #0F1226 0%, #131732 60%, #0B0E20 100%)'
    : 'linear-gradient(180deg, #74C0FC 0%, #BBE5FF 42%, #FFF3D6 100%)'

  return (
    <motion.div
      animate={{ backgroundColor: outerBg }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden sm:p-4"
    >
      {/* Desktop Outer Atmosphere */}
      {isDark ? <PixelStarfield /> : <PixelOverworldClouds />}

      {/* Mobile-First Retro Arcade / Elevator Frame */}
      <motion.main
        animate={{
          borderColor: isDark ? '#F5A623' : '#2B1B12',
        }}
        style={{ background: stageBackground }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden sm:h-[min(855px,94dvh)] sm:max-w-[430px] sm:border-[4px] sm:shadow-[10px_10px_0_rgba(12,10,18,0.65)]"
      >
        {/* Mode-specific background graphics inside frame */}
        {isDark ? <PixelStarfield /> : <PixelOverworldClouds />}

        {/* Subtle CRT Scanline Overlay */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 pixel-scanlines z-30 opacity-40" />

        {/* Classic Mario Terracotta Brick Ground Trim in Overworld Mode */}
        {!isDark && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 border-t-2 border-[#2B1B12] pixel-brick-strip z-20"
          />
        )}

        {/* Vertical Left-Edge 8-Bit Elevator Shaft Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1 top-36 bottom-24 z-10 flex w-2 flex-col items-center justify-between py-2"
        >
          <div
            className={`absolute inset-y-2 w-[2px] ${
              isDark ? 'bg-[#3C467A]' : 'bg-[#2B1B12]/25'
            }`}
          />
          {ELEVATOR_PHASES.map((phase) => {
            const isActive = phase.index === currentPhaseIndex
            return (
              <div key={phase.id} className="relative z-10 flex items-center justify-center">
                <span
                  className={`block border ${
                    isActive
                      ? isDark
                        ? 'h-2.5 w-2.5 border-[#FFF4D6] bg-[#FBD000]'
                        : 'h-2.5 w-2.5 border-[#2B1B12] bg-[#FBD000]'
                      : isDark
                        ? 'h-1.5 w-1.5 border-[#3C467A] bg-[#0F1226]'
                        : 'h-1.5 w-1.5 border-[#2B1B12]/40 bg-[#FFF9E8]'
                  }`}
                />
              </div>
            )
          })}
        </div>

        <HeaderBar
          screen={screen}
          mood={mood}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onOpenPitch={() => rideElevatorToPhase('pitch')}
          onBackToDeck={() => rideElevatorToPhase(previousPhase)}
        />

        <ElevatorIndicator
          currentPhaseId={currentPhaseId}
          mood={mood}
          elevatorDirection={elevatorDirection}
          isDoorsClosed={isDoorsClosed}
          onSelectPhase={(phaseId) => rideElevatorToPhase(phaseId)}
        />

        {/* Active Floor Cabin Stage + Sliding 8-Bit Elevator Doors */}
        <div className="relative z-10 flex flex-1 flex-col min-h-0 overflow-hidden pb-2">
          <AnimatePresence mode="wait" custom={elevatorDirection}>
            {currentPhaseId === 'hook' && (
              <HookScreen
                key="hook"
                elevatorDirection={elevatorDirection}
                soundEnabled={soundEnabled}
                onGoDeeper={() => rideElevatorToPhase('would-you-rather')}
              />
            )}

            {(currentPhaseId === 'would-you-rather' || currentPhaseId === 'safe-space') && (
              <DeckScreen
                key={activeCategory}
                activeCategory={activeCategory}
                cardIndices={cardIndices}
                viewedCardIds={viewedCardIds}
                wyrVotes={wyrVotes}
                safePassesLeft={safePassesLeft}
                safePassMessage={safePassMessage}
                cardDirection={cardDirection}
                elevatorDirection={elevatorDirection}
                soundEnabled={soundEnabled}
                onSelectCategory={(cat) => rideElevatorToPhase(cat)}
                onVotePoll={handleVotePoll}
                onUseSafePass={handleUseSafePass}
                onAdvanceCard={handleAdvanceCard}
                onRevealPitch={() => rideElevatorToPhase('pitch')}
              />
            )}

            {currentPhaseId === 'pitch' && (
              <PitchScreen
                key="pitch"
                playedCount={viewedCardIds.size}
                elevatorDirection={elevatorDirection}
                soundEnabled={soundEnabled}
                onReplay={handleReplay}
              />
            )}
          </AnimatePresence>

          {/* Sliding 8-Bit Elevator Doors Overlay */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 z-40 flex overflow-hidden ${
              isDoorsClosed ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {/* Left Blast Door */}
            <motion.div
              initial={false}
              animate={{ x: isDoorsClosed ? '0%' : '-104%' }}
              transition={{
                duration: isDoorsClosed ? 0.48 : 0.42,
                ease: isDoorsClosed ? [0.22, 1, 0.36, 1] : [0.32, 0.72, 0, 1],
              }}
              className={`relative h-full w-1/2 border-r-[3px] ${
                isDark
                  ? 'border-[#F5A623] bg-[#0B0E20]'
                  : 'border-[#2B1B12] bg-[#C84C0C]'
              }`}
            >
              <div className="absolute inset-0 pixel-scanlines" />
              <div
                className={`absolute inset-3 border-2 border-dashed ${
                  isDark ? 'border-[#F5A623]/30' : 'border-[#2B1B12]/35'
                }`}
              />
            </motion.div>

            {/* Right Blast Door */}
            <motion.div
              initial={false}
              animate={{ x: isDoorsClosed ? '0%' : '104%' }}
              transition={{
                duration: isDoorsClosed ? 0.48 : 0.42,
                ease: isDoorsClosed ? [0.22, 1, 0.36, 1] : [0.32, 0.72, 0, 1],
              }}
              className={`relative h-full w-1/2 border-l-[3px] ${
                isDark
                  ? 'border-[#F5A623] bg-[#0B0E20]'
                  : 'border-[#2B1B12] bg-[#C84C0C]'
              }`}
            >
              <div className="absolute inset-0 pixel-scanlines" />
              <div
                className={`absolute inset-3 border-2 border-dashed ${
                  isDark ? 'border-[#F5A623]/30' : 'border-[#2B1B12]/35'
                }`}
              />
            </motion.div>

            {/* Center Pixel Floor Readout Sign */}
            <AnimatePresence>
              {isDoorsClosed && ridingFloor && (
                <motion.div
                  key="riding-floor-badge"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.16 }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="flex items-center gap-2 border-[3px] border-[#FFF9E8] bg-[#0B0E20] px-4 py-2.5 shadow-[5px_5px_0_#000]">
                    {elevatorDirection >= 0 ? (
                      <ChevronDown className="h-4 w-4 text-[#FBD000] animate-bounce stroke-[3]" />
                    ) : (
                      <ChevronUp className="h-4 w-4 text-[#FBD000] animate-bounce stroke-[3]" />
                    )}
                    <span className="font-pixel-title text-[10px] text-[#FBD000]">
                      {ridingFloor.floor}
                    </span>
                    <span className="font-pixel-body text-[12px] font-bold text-[#FFF4D6] uppercase">
                      {ridingFloor.label}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.main>
    </motion.div>
  )
}

export default App
