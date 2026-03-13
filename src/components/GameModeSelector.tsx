import type { GameMode } from '../utils/gameLogic'

type GameModeSelectorProps = {
  mode: GameMode
  onModeChange: (mode: GameMode) => void
}

const modes: Array<{ label: string; description: string; value: GameMode }> = [
  {
    label: 'Human vs Human',
    description: 'Two players on the same device',
    value: 'pvp',
  },
  {
    label: 'Human vs AI',
    description: 'Play against the unbeatable system',
    value: 'ai',
  },
]

export function GameModeSelector({ mode, onModeChange }: GameModeSelectorProps) {
  return (
    <div className="mode-switcher" role="group" aria-label="Choose game mode">
      {modes.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`mode-switcher__button${mode === option.value ? ' mode-switcher__button--active' : ''}`}
          onClick={() => onModeChange(option.value)}
        >
          <span className="mode-switcher__title">{option.label}</span>
          <span className="mode-switcher__description">{option.description}</span>
        </button>
      ))}
    </div>
  )
}