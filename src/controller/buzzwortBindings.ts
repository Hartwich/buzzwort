import type { BuzzwortInputType } from "../protocol.js";

function createInput(type: BuzzwortInputType, playerId: string, guessedPlayerId?: string, cardId?: string) {
  const now = Date.now();

  return {
    type,
    playerId,
    sentAt: now,
    pressedAt: now,
    guessedPlayerId,
    cardId
  };
}

export function createBuzzwortCorrectInput(playerId: string, guessedPlayerId?: string, cardId?: string) {
  return createInput("buzzwort_correct", playerId, guessedPlayerId, cardId);
}

export function createBuzzwortSkipInput(playerId: string, cardId?: string) {
  return createInput("buzzwort_skip", playerId, undefined, cardId);
}

export function createBuzzwortViolationInput(playerId: string, cardId?: string) {
  return createInput("buzzwort_violation", playerId, undefined, cardId);
}
