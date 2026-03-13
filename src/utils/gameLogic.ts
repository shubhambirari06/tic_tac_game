export type PlayerMark = 'X' | 'O'
export type CellValue = PlayerMark | null
export type GameMode = 'pvp' | 'ai'

export type ScoreState = {
  playerX: number
  playerO: number
  draws: number
}

export type WinnerInfo = {
  winner: PlayerMark
  line: number[]
}

export const WINNING_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function createEmptyBoard(): CellValue[] {
  return Array.from({ length: 9 }, () => null)
}

export function calculateWinner(board: CellValue[]): WinnerInfo | null {
  for (const line of WINNING_LINES) {
    const [first, second, third] = line
    const cell = board[first]

    if (cell && cell === board[second] && cell === board[third]) {
      return { winner: cell, line }
    }
  }

  return null
}

export function isDraw(board: CellValue[]): boolean {
  return board.every((cell) => cell !== null) && !calculateWinner(board)
}

export function getAvailableMoves(board: CellValue[]): number[] {
  return board.reduce<number[]>((moves, cell, index) => {
    if (cell === null) {
      moves.push(index)
    }

    return moves
  }, [])
}

export function getNextPlayer(player: PlayerMark): PlayerMark {
  return player === 'X' ? 'O' : 'X'
}