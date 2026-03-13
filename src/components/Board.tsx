import { Square } from './Square'
import type { CellValue } from '../utils/gameLogic'

type BoardProps = {
  board: CellValue[]
  disabled: boolean
  onSquareClick: (index: number) => void
  winningLine: number[]
}

export function Board({
  board,
  disabled,
  onSquareClick,
  winningLine,
}: BoardProps) {
  return (
    <div className="board" role="grid" aria-label="Tic-Tac-Toe board">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          isDisabled={disabled || Boolean(value)}
          isWinning={winningLine.includes(index)}
          onClick={() => onSquareClick(index)}
        />
      ))}
    </div>
  )
}