
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-game',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './guess-game.html',
  styleUrls: ['./guess-game.css']
})
export class GuessGameComponent {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = signal(0);
  message = signal('');
  userGuess = 0;
  gameOver = signal(false);

  checkGuess() {
    if (this.gameOver()) return;
    this.attempts.set(this.attempts() + 1);
    if (this.userGuess === this.secretNumber) {
      this.message.set('🎉 Bravo ! Nombre deviné !');
      this.gameOver.set(true);
    } else if (this.userGuess > this.secretNumber) {
      this.message.set('🔼 Trop grand !');
    } else {
      this.message.set('🔽 Trop petit !');
    }
  }

  resetGame() {
    this.secretNumber = Math.floor(Math.random() * 100) + 1;
    this.attempts.set(0);
    this.message.set('');
    this.userGuess = 0;
    this.gameOver.set(false);
  }
}

