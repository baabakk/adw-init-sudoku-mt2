# init-sudoku-mt2 — shared foundation

Generated deterministically by DevOps from the approved project-decomposition.

**Stack:** TypeScript (npm workspaces)
- install: `npm install`
- build: `npm run build --workspaces`
- test: `npm test --workspaces`

## Subsystems (one feature team each)
- **web-client** — Web Client: Browser SPA that renders the Sudoku board, handles player input, fetches puzzles from the Puzzle Service, and posts scores to the Scores Service. Contains presentation and client-side validation only. Primary owner of packages/contracts as the main consumer and integrator of shared types.
  - owns: packages/web/**, packages/contracts/**
  - dependsOn: none
- **puzzle-service** — Puzzle Service: Stateless HTTP service that generates uniquely-solvable Sudoku puzzles at three difficulty levels and validates submitted solutions. Owns puzzle generation algorithm and solution checking.
  - owns: packages/puzzle-service/**
  - dependsOn: web-client
- **scores-service** — Scores Service: HTTP service that records completed-game results (player name, difficulty, time-to-solve, move count, timestamp) in memory and serves per-difficulty top-10 leaderboards sorted by time, moves, then timestamp. Data model aligns with FR-06 and FR-07 which explicitly require move count and timestamp for tie-breaking.
  - owns: packages/scores-service/**
  - dependsOn: web-client

## Shared contracts
- packages/contracts: PuzzleRequest, PuzzleResponse, ValidateRequest, ValidateResponse, ScoreRequest, ScoreResponse, LeaderboardRequest, LeaderboardResponse
