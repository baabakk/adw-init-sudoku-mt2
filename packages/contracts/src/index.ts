// Shared contracts package — generated from project-decomposition.
// Teams import cross-subsystem types from "@init-sudoku-mt2/contracts".

// web-client exposes/consumes api "Puzzle Service Consumer": GET /puzzle?difficulty={easy|medium|hard} → PuzzleResponse; POST /validate → ValidateResponse
// web-client exposes/consumes api "Scores Service Consumer": POST /scores → ScoreResponse; GET /leaderboard?difficulty= → LeaderboardResponse
// web-client exposes/consumes shared-lib "Contracts Package Export": Exports PuzzleRequest, PuzzleResponse, ValidateRequest, ValidateResponse, ScoreRequest, ScoreResponse, LeaderboardRequest, LeaderboardResponse for consumption by all teams
// puzzle-service exposes/consumes api "Puzzle Generation API": GET /puzzle?difficulty={easy|medium|hard} → PuzzleResponse (PuzzleRequest)
// puzzle-service exposes/consumes api "Solution Validation API": POST /validate → ValidateResponse (ValidateRequest)
// puzzle-service exposes/consumes shared-lib "Contracts Package Import": Imports types from packages/contracts for request/response validation
// scores-service exposes/consumes api "Score Submission API": POST /scores → ScoreResponse (ScoreRequest)
// scores-service exposes/consumes api "Leaderboard API": GET /leaderboard?difficulty={easy|medium|hard} → LeaderboardResponse (LeaderboardRequest)
// scores-service exposes/consumes shared-lib "Contracts Package Import": Imports types from packages/contracts for request/response validation

/** Shared contract: packages/contracts: PuzzleRequest, PuzzleResponse, ValidateRequest, ValidateResponse, ScoreRequest, ScoreResponse, LeaderboardRequest, LeaderboardResponse (define the real shape here). */
export interface PackagesContractsPuzzleRequestPuzzleResponseValidateRequestValidateResponseScoreRequestScoreResponseLeaderboardRequestLeaderboardResponse {
  readonly _todo?: never;
}
