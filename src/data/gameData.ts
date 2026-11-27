export type ScreenType = 'hook' | 'deck' | 'pitch'
export type CategoryId = 'would-you-rather' | 'safe-space'
export type MoodMode = 'surface' | 'wyr' | 'deep' | 'pitch'
export type PhaseId = 'hook' | 'would-you-rather' | 'safe-space' | 'pitch'

export interface ElevatorPhase {
  id: PhaseId
  index: number
  floor: string
  shortTitle: string
  fullTitle: string
  description: string
  depthTag: string
}

export interface HookChoice {
  id: 'cat' | 'random'
  label: string
  reaction: string
}

export interface WyrPollOption {
  id: 'a' | 'b'
  label: string
  basePercent: number
}

export interface GameCard {
  id: string
  number: string
  editionStamp: string
  categoryId: CategoryId
  categoryLabel: string
  question: string
  pollOptions?: [WyrPollOption, WyrPollOption]
}

export interface DeckCategory {
  id: CategoryId
  floor: string
  modeName: string
  title: string
  subtitle: string
  badge: string
  ruleText?: string
  cards: GameCard[]
}

export const ELEVATOR_PHASES: ElevatorPhase[] = [
  {
    id: 'hook',
    index: 0,
    floor: '1F',
    shortTitle: 'Icebreaker',
    fullTitle: 'Phase 1 • The Hook',
    description: 'Light & playful warm-up',
    depthTag: 'Surface',
  },
  {
    id: 'would-you-rather',
    index: 1,
    floor: 'B1',
    shortTitle: 'The Warm-Up',
    fullTitle: 'Mode 1 • The Warm-Up',
    description: '2-Minute Lightning Debate',
    depthTag: 'Debate Mode',
  },
  {
    id: 'safe-space',
    index: 2,
    floor: 'B2',
    shortTitle: 'After Midnight',
    fullTitle: 'Mode 2 • After Midnight',
    description: 'No Phones, Just Talk',
    depthTag: 'Candlelit',
  },
  {
    id: 'pitch',
    index: 3,
    floor: 'CORE',
    shortTitle: 'Full Deck',
    fullTitle: 'Phase 4 • 100-Card Box + App',
    description: 'The complete hybrid experience',
    depthTag: 'The Core',
  },
]

export const HOOK_CARD = {
  id: 'hook-1',
  badge: 'FLOOR 1F • LEVEL 1: ICEBREAKER',
  editionStamp: 'CARD 01 / 100 • SAFE SPACE EDITION',
  question:
    'If you had to choose between being a cat for the rest of your life OR waking up every day as a random animal, what would you choose?',
  choices: [
    {
      id: 'cat',
      label: 'Be a Cat Forever',
      reaction: 'Bold choice. Now imagine arguing about this with your friends for 45 minutes.',
    },
    {
      id: 'random',
      label: 'Random Animal Daily',
      reaction: 'Pure chaos. Now imagine arguing about this with your friends for 45 minutes.',
    },
  ] satisfies HookChoice[],
}

export const DECK_CATEGORIES: DeckCategory[] = [
  {
    id: 'would-you-rather',
    floor: 'B1',
    modeName: 'The Warm-Up',
    title: 'Would You Rather',
    subtitle: '2-Minute Lightning Debate',
    badge: 'FLOOR B1 • THE WARM-UP',
    cards: [
      {
        id: 'wyr-1',
        number: '02',
        editionStamp: 'CARD 02 / 100 • SAFE SPACE EDITION',
        categoryId: 'would-you-rather',
        categoryLabel: 'Would You Rather',
        question:
          'Would you rather be an unseen genius whose work changes the world, or an average person loved and celebrated in the spotlight?',
        pollOptions: [
          { id: 'a', label: 'Unseen Genius', basePercent: 64 },
          { id: 'b', label: 'Loved in Spotlight', basePercent: 36 },
        ],
      },
      {
        id: 'wyr-2',
        number: '03',
        editionStamp: 'CARD 03 / 100 • SAFE SPACE EDITION',
        categoryId: 'would-you-rather',
        categoryLabel: 'Would You Rather',
        question:
          "Would you rather have a 'Pause' button for your life, or a 'Rewind 10 Minutes' button you can only use once a day?",
        pollOptions: [
          { id: 'a', label: 'Pause Life', basePercent: 42 },
          { id: 'b', label: 'Rewind 10 Min', basePercent: 58 },
        ],
      },
    ],
  },
  {
    id: 'safe-space',
    floor: 'B2',
    modeName: 'After Midnight',
    title: 'The Safe Space',
    subtitle: 'No Phones, Just Talk',
    badge: 'FLOOR B2 • AFTER MIDNIGHT',
    ruleText: 'Safe Space Rule: No one-word answers. No judgment.',
    cards: [
      {
        id: 'ss-1',
        number: '04',
        editionStamp: 'CARD 04 / 100 • SAFE SPACE EDITION',
        categoryId: 'safe-space',
        categoryLabel: 'The Safe Space',
        question:
          'What is a painful or traumatizing event you went through that secretly shaped the best part of who you are today?',
      },
      {
        id: 'ss-2',
        number: '05',
        editionStamp: 'CARD 05 / 100 • SAFE SPACE EDITION',
        categoryId: 'safe-space',
        categoryLabel: 'The Safe Space',
        question:
          'What is a version of yourself that you had to let go of in order to grow, and do you ever miss them?',
      },
      {
        id: 'ss-3',
        number: '06',
        editionStamp: 'CARD 06 / 100 • SAFE SPACE EDITION',
        categoryId: 'safe-space',
        categoryLabel: 'The Safe Space',
        question:
          'When you’re completely alone and the noise stops, what is the one thought you try hardest to avoid?',
      },
    ],
  },
]

export const PITCH_CONFIG = {
  gameTitle: 'Just a Safe Space',
  brandName: '2ol A Meme',
  creatorName: 'Samar Khaled',
  tiktokHandle: '@just.a.safe.space1',
  tiktokUrl: 'https://www.tiktok.com/@just.a.safe.space1',
  contactEmail: 'samar.khaleed.309@gmail.com',
  emailSubject: 'Just a Safe Space × 2ol A Meme — Let’s Build This',
  emailBody:
    "Hi Samar,\n\nWe just played the 'Just a Safe Space' hybrid tabletop + companion app demo and loved both The Warm-Up debates and After Midnight Safe Space mode.\n\nLet's talk about building this together!\n\n— Team 2ol A Meme",
  header: 'THE FULL DECK: 100+ QUESTIONS',
  editionStamp: 'CARD 100 / 100 • COLLECTOR EDITION',
  targetCardsForReveal: 4,
}
