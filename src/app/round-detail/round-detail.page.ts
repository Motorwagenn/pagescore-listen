import type { OnInit } from '@angular/core';
import { Component, inject, input, signal } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonSegment,
  IonSegmentButton,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { play, pause } from 'ionicons/icons';

import type { Clip, Round } from '../models/rounds';
import { RatingService } from '../services/rating.service';
import { RoundService } from '../services/round.service';

@Component({
  selector: 'app-round-detail',
  templateUrl: './round-detail.page.html',
  styleUrls: ['./round-detail.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonSegment,
    IonSegmentButton,
  ],
})
export class RoundDetailPage implements OnInit {
  readonly id = input.required<string>();
  readonly round = signal<Round | null>(null);
  private readonly roundService = inject(RoundService);

  private readonly audio = new Audio();
  readonly playing = signal<number | null>(null);

  readonly ratingService = inject(RatingService);

  toggle(clip: Clip): void {
    if (this.playing() === clip.n) {
      this.audio.pause();
      this.playing.set(null);
      return;
    }
    this.audio.src = this.roundService.clipUrl(this.id(), clip.file);
    this.audio.play();
    this.playing.set(clip.n);
  }

  constructor() {
    addIcons({ play, pause });
  }

  async ngOnInit(): Promise<void> {
    this.round.set(await this.roundService.getRound(this.id()));
    this.audio.onended = () => this.playing.set(null);
  }

  ionViewWillLeave(): void {
    this.audio.pause();
    this.playing.set(null);
  }

  setFits(clip: Clip, value: string): void {
    const old = this.ratingService.get(this.id(), clip.n);
    this.ratingService.set({ roundId: this.id(), n: clip.n, fits: value, quality: old?.quality ?? null });
  }

  setQuality(clip: Clip, value: string): void {
    const old = this.ratingService.get(this.id(), clip.n);
    this.ratingService.set({ roundId: this.id(), n: clip.n, fits: old?.fits ?? null, quality: value });
  }
}
