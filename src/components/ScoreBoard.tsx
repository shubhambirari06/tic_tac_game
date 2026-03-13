import type { ScoreState } from '../utils/gameLogic'

type ScoreBoardProps = {
  scores: ScoreState
}

const scoreItems = [
  { label: 'Player X Wins', key: 'playerX', accent: 'score-tile--x' },
  { label: 'Player O Wins', key: 'playerO', accent: 'score-tile--o' },
  { label: 'Draws', key: 'draws', accent: 'score-tile--draw' },
] as const

export function ScoreBoard({ scores }: ScoreBoardProps) {
  return (
    <section className="score-card">
      <div className="panel-heading">
        <p className="panel-heading__eyebrow">Persistent results</p>
        <h2>Scoreboard</h2>
      </div>

      <div className="score-grid">
        {scoreItems.map((item) => (
          <article key={item.key} className={`score-tile ${item.accent}`}>
            <div className="score-tile__meta">
              <span className="score-tile__label">{item.label}</span>
              <span className="score-tile__caption">Saved locally</span>
            </div>
            <strong className="score-tile__value">{scores[item.key]}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}