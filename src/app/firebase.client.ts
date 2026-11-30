import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache } from 'firebase/firestore';

import { environment } from '../environments/environment';

const app = initializeApp(environment.firebase);

export const firebaseAuth = getAuth(app);
export const firestore = initializeFirestore(app, {
  localCache: persistentLocalCache(),
});
