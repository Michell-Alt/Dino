import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DinoService {
  private scoreSubject = new BehaviorSubject<number>(0);
  score$ = this.scoreSubject.asObservable();

  private gameInterval: any;

  startGame() {
    this.scoreSubject.next(0);
    this.gameInterval = setInterval(() => {
      this.scoreSubject.next(this.scoreSubject.value + 1);
    }, 1000);
  }

  stopGame() {
    clearInterval(this.gameInterval);
  }
}
