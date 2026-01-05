import { Injectable } from '@angular/core';

export interface GameState {
  secretNumber: number;
  attempts: number;
  message: string;
  gameOver: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {

  createNewGame(): GameState {
    return {
      secretNumber: Math.floor(Math.random() * 100) + 1,
      attempts: 0,
      message: '',
      gameOver: false
    };
  }

  checkGuess(state: GameState, guess: number): GameState {
    const newState = { ...state };
    newState.attempts++;

    if (guess === newState.secretNumber) {
      newState.message = '🎉 Bravo ! Nombre deviné !';
      newState.gameOver = true;
    } else if (guess > newState.secretNumber) {
      newState.message = '🔼 Trop grand !';
    } else {
      newState.message = '🔽 Trop petit !';
    }
    return newState;
  }
}
