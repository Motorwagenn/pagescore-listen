import { Component, inject, OnInit, signal } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonLabel, IonItem } from '@ionic/angular';

import { RoundInfo } from '../models/rounds';
import { RoundService } from '../services/round.service';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-rounds',
  templateUrl: './rounds.page.html',
  styleUrls: ['./rounds.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonLabel, IonItem, RouterLink],
})
export class RoundsPage implements OnInit {
  private readonly roundService = inject(RoundService);
  readonly rounds = signal<RoundInfo[]>([]);

  async ngOnInit() {
  this.rounds.set(await this.roundService.getRounds())  }
}
