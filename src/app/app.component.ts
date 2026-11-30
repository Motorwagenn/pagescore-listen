import { Component, inject, signal } from '@angular/core';
import { FormsModule, type NgForm } from '@angular/forms';
import {
  IonApp,
  IonRouterOutlet,
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { FirebaseError } from 'firebase/app';

import { FirebaseAuthService } from './services/firebase-auth.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    IonApp,
    IonRouterOutlet,
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonSpinner,
    IonTitle,
    IonToolbar,
    FormsModule,
  ],
})
export class AppComponent {
  readonly auth = inject(FirebaseAuthService);
  readonly busy = signal(false);
  readonly errorMessage = signal('');
  registering = false;
  email = '';
  password = '';

  toggleMode(): void {
    this.registering = !this.registering;
    this.errorMessage.set('');
    this.password = '';
  }

  async submit(form: NgForm): Promise<void> {
    const email = this.email.trim();
    if (form.invalid || !email) {
      return;
    }

    await this.run(() =>
      this.registering ? this.auth.register(email, this.password) : this.auth.login(email, this.password),
    );
  }

  private async run(action: () => Promise<void>): Promise<void> {
    if (this.busy()) {
      return;
    }

    this.errorMessage.set('');
    this.busy.set(true);
    try {
      await action();
      this.password = '';
      this.registering = false;
    } catch (error) {
      this.errorMessage.set(this.messageFor(error));
    } finally {
      this.busy.set(false);
    }
  }

  private messageFor(error: unknown): string {
    const code = error instanceof FirebaseError ? error.code : '';
    switch (code) {
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Please check your email and password.';
      case 'auth/email-already-in-use':
        return 'Failed to create account. If you already have one, please log in.';
      case 'auth/weak-password':
      case 'auth/password-does-not-meet-requirements':
        return 'Please choose a password that meets the project requirements.';
      case 'auth/network-request-failed':
        return 'Please check your internet connection and try again.';
      default:
        return 'Failed to complete the action.';
    }
  }
}
