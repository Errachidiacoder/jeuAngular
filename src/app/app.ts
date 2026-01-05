
import { Component } from '@angular/core';
import { GuessGameComponent } from './guess-game/guess-game';

//a decorator to specify inforamtion about htie compoemnt
//template dans copomnet, what wil be rendered
@Component({
  selector: 'app-root', //le nom de tag dans index.html
  standalone: true,
  imports: [GuessGameComponent],
  template: `<app-guess-game></app-guess-game>`,
})
export class App {}

