import type { OnInit } from '@angular/core';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonLabel, IonItem } from '@ionic/angular';

import type { RoundInfo } from '../models/rounds';
import { RoundService } from '../services/round.service';

@Component({
  selector: 'app-rounds',
  templateUrl: './rounds.page.html',
  styleUrls: ['./rounds.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonLabel, IonItem, RouterLink],
})
export class RoundsPage implements OnInit {
  private readonly roundService = inject(RoundService);
  readonly rounds = signal<RoundInfo[]>([]);

  async ngOnInit(): Promise<void> {
    this.rounds.set(await this.roundService.getRounds());
  }
}
