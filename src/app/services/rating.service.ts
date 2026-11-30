import { Service, signal, effect, inject } from '@angular/core';
import { collection, doc, onSnapshot, setDoc } from 'firebase/firestore';

import { firestore } from '../firebase.client';
import type { ClipRating } from '../models/rounds';

import { FirebaseAuthService } from './firebase-auth.service';

@Service()
export class RatingService {
  private readonly ratings = signal<ClipRating[]>([]);
  readonly all = this.ratings.asReadonly();
  private readonly auth = inject(FirebaseAuthService);

  constructor() {
    effect((onCleanup) => {
      const uid = this.auth.userId();
      this.ratings.set([]);
      if (uid) {
        const unsubscribe = onSnapshot(collection(firestore, 'users', uid, 'ratings'), (snapshot) => {
          this.ratings.set(snapshot.docs.map((d) => d.data() as ClipRating));
        });
        onCleanup(unsubscribe);
      }
    });
  }

  get(roundId: string, n: number): ClipRating | undefined {
    return this.ratings().find((r) => r.roundId === roundId && r.n === n);
  }

  set(rating: ClipRating): void {
    const uid = this.auth.userId();
    if (!uid) return;
    this.ratings.update((list) => [...list.filter((r) => !(r.roundId === rating.roundId && r.n === rating.n)), rating]);
    setDoc(doc(firestore, 'users', uid, 'ratings', `${rating.roundId}_${rating.n}`), rating);
  }
}
