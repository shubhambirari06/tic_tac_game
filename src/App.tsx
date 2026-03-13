import { useEffect, useState } from 'react'
import { Board } from './components/Board'
import { GameModeSelector } from './components/GameModeSelector'
import { ScoreBoard } from './components/ScoreBoard'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  calculateWinner,
  createEmptyBoard,
  getNextPlayer,
  isDraw,
  type CellValue,
  type GameMode,
  type PlayerMark,
  type ScoreState,
} from './utils/gameLogic'
import { getBestMove } from './utils/minimax'
import './styles/App.css'

const SCORE_STORAGE_KEY = 'tic-tac-toe-scoreboard'

const DEFAULT_SCORES: ScoreState = {
  playerX: 0,
  playerO: 0,
  draws: 0,
}

function getScoreDelta(nextBoard: CellValue[]): ScoreState | null {
  const nextWinner = calculateWinner(nextBoard)

  if (nextWinner?.winner === 'X') {
    return { playerX: 1, playerO: 0, draws: 0 }
  }

  if (nextWinner?.winner === 'O') {
    return { playerX: 0, playerO: 1, draws: 0 }
  }

  if (isDraw(nextBoard)) {
    return { playerX: 0, playerO: 0, draws: 1 }
  }

  return null
}

function mergeScores(current: ScoreState, delta: ScoreState): ScoreState {
  return {
    playerX: current.playerX + delta.playerX,
    playerO: current.playerO + delta.playerO,
    draws: current.draws + delta.draws,
  }
}

function App() {
  const [mode, setMode] = useState<GameMode>('ai')
  const [board, setBoard] = useState<CellValue[]>(() => createEmptyBoard())
  const [currentPlayer, setCurrentPlayer] = useState<PlayerMark>('X')
  const [scores, setScores] = useLocalStorage<ScoreState>(
    SCORE_STORAGE_KEY,
    DEFAULT_SCORES,
  )

  const winnerInfo = calculateWinner(board)
  const hasWinner = Boolean(winnerInfo)
  const hasDraw = !winnerInfo && isDraw(board)
  const isGameFinished = hasWinner || hasDraw
  const isAiThinking = mode === 'ai' && currentPlayer === 'O' && !isGameFinished
  const isBoardDisabled =
    isGameFinished || isAiThinking || (mode === 'ai' && currentPlayer === 'O')

  useEffect(() => {
    if (mode !== 'ai' || currentPlayer !== 'O' || isGameFinished) {
      return
    }

    const timer = window.setTimeout(() => {
      const move = getBestMove(board, 'O', 'X')

      if (move === null) {
        return
      }

      const nextBoard = [...board]
      nextBoard[move] = 'O'
      setBoard(nextBoard)

      const scoreDelta = getScoreDelta(nextBoard)

      if (scoreDelta) {
        setScores((previous) => mergeScores(previous, scoreDelta))
      } else {
        setCurrentPlayer('X')
      }
    }, 500)

    return () => {
      window.clearTimeout(timer)
    }
  }, [board, currentPlayer, isGameFinished, mode, setScores])

  const restartGame = () => {
    setBoard(createEmptyBoard())
    setCurrentPlayer('X')
  }

  const handleModeChange = (nextMode: GameMode) => {
    setMode(nextMode)
    restartGame()
  }

  const handleSquareClick = (index: number) => {
    if (board[index] || isBoardDisabled) {
      return
    }

    const nextBoard = [...board]
    nextBoard[index] = currentPlayer
    setBoard(nextBoard)

    const scoreDelta = getScoreDelta(nextBoard)

    if (scoreDelta) {
      setScores((previous) => mergeScores(previous, scoreDelta))
    } else {
      setCurrentPlayer(getNextPlayer(currentPlayer))
    }
  }

  const handleResetScores = () => {
    setScores(DEFAULT_SCORES)
    restartGame()
  }

  const statusText = (() => {
    if (winnerInfo) {
      return `Player ${winnerInfo.winner} Wins!`
    }

    if (hasDraw) {
      return 'Draw Game'
    }

    if (mode === 'ai' && isAiThinking) {
      return 'AI Thinking...'
    }

    return `Player ${currentPlayer} Turn`
  })()

  const modeLabel = mode === 'ai' ? 'Human vs AI' : 'Human vs Human'
  const boardStateLabel = isGameFinished
    ? 'Finished'
    : isAiThinking
      ? 'Locked'
      : 'Live'

  return (
    <main className="app-shell">
      <section className="game-card">
        <header className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Strategy game with perfect play</p>
            <h1>Unbeatable Tic-Tac-Toe</h1>
            
            <GameModeSelector mode={mode} onModeChange={handleModeChange} />
          </div>

          <div className="hero-summary">
            <article className="summary-tile">
              <span className="summary-tile__label">Mode</span>
              <strong className="summary-tile__value">{modeLabel}</strong>
            </article>
            <article className="summary-tile">
              <span className="summary-tile__label">Turn</span>
              <strong className="summary-tile__value">Player {currentPlayer}</strong>
            </article>
            <article className="summary-tile">
              <span className="summary-tile__label">Board</span>
              <strong className="summary-tile__value">{boardStateLabel}</strong>
            </article>
          </div>
        </header>

        <div className="game-layout">
          <section className="board-panel">
            <div className="board-panel__header">
              <div>
                <p className="panel-heading__eyebrow">Match arena</p>
                <h2 className="panel-title">Current round</h2>
              </div>
              <div className="board-badge-row" aria-label="Round details">
                <span className="board-badge">X starts first</span>
                <span className="board-badge">
                  {mode === 'ai' ? 'AI plays O' : 'Local multiplayer'}
                </span>
              </div>
            </div>

            <div
              className={`status-banner${isGameFinished ? ' status-banner--final' : ''}`}
            >
              {statusText}
            </div>

            <div className="board-stage">
              <Board
                board={board}
                disabled={isBoardDisabled}
                onSquareClick={handleSquareClick}
                winningLine={winnerInfo?.line ?? []}
              />
            </div>

            <div className="control-row">
              <button type="button" className="control-button" onClick={restartGame}>
                Restart Game
              </button>
              <button
                type="button"
                className="control-button control-button--ghost"
                onClick={handleResetScores}
              >
                Reset Scoreboard
              </button>
            </div>
          </section>

          <aside className="sidebar-panel">
            <ScoreBoard scores={scores} />
            <section className="info-card">
              <p className="panel-heading__eyebrow">Game guide</p>
              <h2>How it works</h2>
              <div className="info-list">
                <article className="info-item">
                  <h3>Perfect AI</h3>
                  <p>
                    In AI mode, O searches every possible continuation with minimax
                    and always chooses the optimal move.
                  </p>
                </article>
                <article className="info-item">
                  <h3>Flexible play</h3>
                  <p>
                    Switch instantly between local multiplayer and solo mode without
                    losing the polished board flow.
                  </p>
                </article>
                <article className="info-item">
                  <h3>Persistent results</h3>
                  <p>
                    Wins and draws are saved locally, so your scoreboard stays intact
                    even after refresh.
                  </p>
                </article>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default App
