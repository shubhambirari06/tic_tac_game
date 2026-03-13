import type { CellValue } from '../utils/gameLogic'

type SquareProps = {
  value: CellValue
  isDisabled: boolean
  isWinning: boolean
  onClick: () => void
}

export function Square({ value, isDisabled, isWinning, onClick }: SquareProps) {
  return (
    <button
      type="button"
      className={`square${isWinning ? ' square--winning' : ''}${value ? ' square--filled' : ''}`}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={value ? `Cell ${value}` : 'Empty cell'}
    >
      <span className="square__value">{value}</span>
    </button>
  )
}