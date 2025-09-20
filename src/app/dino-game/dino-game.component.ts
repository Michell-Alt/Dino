import { Component, OnDestroy, OnInit } from '@angular/core';
import { DinoService } from '../dino.service';

@Component({
  selector: 'app-dino-game',
  standalone: true,
  templateUrl: './dino-game.component.html',
  styleUrls: ['./dino-game.component.scss']
})
export class DinoGameComponent implements OnInit, OnDestroy {
  score: number = 0;
  
  constructor(private dinoService: DinoService) {}

  ngOnInit(): void {
    this.dinoService.score$.subscribe(score => {
      this.score = score;
    });
    this.dinoService.startGame();
  }

  ngOnDestroy(): void {
    this.dinoService.stopGame();
  }
}
