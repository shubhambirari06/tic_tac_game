import {
  calculateWinner,
  getAvailableMoves,
  getNextPlayer,
  isDraw,
  type CellValue,
  type PlayerMark,
} from './gameLogic'

type MinimaxResult = {
  score: number
  move: number | null
}

const MOVE_PRIORITY = [4, 0, 2, 6, 8, 1, 3, 5, 7]

function getOrderedMoves(board: CellValue[]) {
  const availableMoves = new Set(getAvailableMoves(board))
  return MOVE_PRIORITY.filter((move) => availableMoves.has(move))
}

function minimax(
  board: CellValue[],
  currentPlayer: PlayerMark,
  aiPlayer: PlayerMark,
  humanPlayer: PlayerMark,
  depth: number,
): MinimaxResult {
  const winnerInfo = calculateWinner(board)

  if (winnerInfo?.winner === aiPlayer) {
    return { score: 10 - depth, move: null }
  }

  if (winnerInfo?.winner === humanPlayer) {
    return { score: depth - 10, move: null }
  }

  if (isDraw(board)) {
    return { score: 0, move: null }
  }

  const orderedMoves = getOrderedMoves(board)
  let bestResult: MinimaxResult = {
    score: currentPlayer === aiPlayer ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
    move: null,
  }

  for (const move of orderedMoves) {
    const nextBoard = [...board]
    nextBoard[move] = currentPlayer

    const evaluatedMove = minimax(
      nextBoard,
      getNextPlayer(currentPlayer),
      aiPlayer,
      humanPlayer,
      depth + 1,
    )

    if (currentPlayer === aiPlayer) {
      if (evaluatedMove.score > bestResult.score) {
        bestResult = { score: evaluatedMove.score, move }
      }
    } else if (evaluatedMove.score < bestResult.score) {
      bestResult = { score: evaluatedMove.score, move }
    }
  }

  return bestResult
}

export function getBestMove(
  board: CellValue[],
  aiPlayer: PlayerMark,
  humanPlayer: PlayerMark,
): number | null {
  if (calculateWinner(board) || isDraw(board)) {
    return null
  }

  return minimax(board, aiPlayer, aiPlayer, humanPlayer, 0).move
}