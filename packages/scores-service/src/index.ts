// scores-service — Scores Service
// Scope: HTTP service that records completed-game results (player name, difficulty, time-to-solve, move count, timestamp) in memory and serves per-difficulty top-10 leaderboards sorted by time, moves, then timestamp. Data model aligns with FR-06 and FR-07 which explicitly require move count and timestamp for tie-breaking.
// Owns: packages/scores-service/**
// This team builds its slice here each phase.
export {};
