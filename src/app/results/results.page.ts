import { Component, inject } from '@angular/core';
import { IonContent, IonHeader, IonList, IonTitle, IonToolbar, IonItem, IonLabel } from '@ionic/angular';

import { RatingService } from '../services/rating.service';

@Component({
  selector: 'app-results',
  templateUrl: './results.page.html',
  styleUrls: ['./results.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel],
})
export class ResultsPage {
  readonly ratingService = inject(RatingService);
}
