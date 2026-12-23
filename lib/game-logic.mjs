// Pure game rules; all layouts and data are fictional.
export const BOARD_SIZE = 5
export const START = 0
export const GOAL = 24
export const BLOCKS = Object.freeze([1, 6, 8, 11, 13, 18, 21])
/** @param {number} from @param {number} to */
export function legalMove(from, to) {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || from >= 25 || to < 0 || to >= 25 || BLOCKS.includes(to)) return false
  return Math.abs(Math.floor(from / BOARD_SIZE) - Math.floor(to / BOARD_SIZE)) + Math.abs(from % BOARD_SIZE - to % BOARD_SIZE) === 1
}
export const SYMBOLS = Object.freeze(['API', 'SQL', 'GO', 'AI', 'RUST', 'WEB'])
/** @param {() => number} random */
export function shufflePairs(random = Math.random) {
  const deck = SYMBOLS.flatMap(s => [s, s])
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}
