"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import {
  connectFirestoreEmulator,
  Firestore,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from "firebase/firestore";
import { connectStorageEmulator, getStorage } from "firebase/storage";
import { EMULATOR_HOSTS, FIRESTORE_DATABASE_ID, USE_EMULATORS, firebaseConfig } from "./config";

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const storage = getStorage(app);

function createDb(): Firestore {
  // Caché persistente (IndexedDB) para reducir lecturas repetidas en el panel.
  // Firestore sigue siendo la fuente de verdad.
  try {
    return initializeFirestore(
      app,
      {
        ignoreUndefinedProperties: true,
        localCache:
          typeof window !== "undefined"
            ? persistentLocalCache({ tabManager: persistentMultipleTabManager() })
            : undefined,
      },
      FIRESTORE_DATABASE_ID,
    );
  } catch {
    // Ya inicializada en esta app (p. ej. tras Fast Refresh): reutilizar la instancia.
    return getFirestore(app, FIRESTORE_DATABASE_ID);
  }
}

// La caché global sobrevive a recargas del módulo, pero el SDK puede reevaluarse (p. ej. al
// recargar .env en el servidor de desarrollo). Solo se reutiliza si pertenece a esta copia
// del SDK; si no, Firestore rechaza la instancia ("different Firestore SDK").
const globalForDb = globalThis as unknown as { __lpDb?: unknown };
const cachedDb = globalForDb.__lpDb;
export const db: Firestore = cachedDb instanceof Firestore ? cachedDb : (globalForDb.__lpDb = createDb());

/** Conecta cada instancia al emulador una sola vez (la marca va en la instancia, no en globalThis). */
function connectOnce<T extends object>(instance: T, connect: (i: T) => void) {
  const marked = instance as T & { __lpEmulator?: boolean };
  if (marked.__lpEmulator) return;
  marked.__lpEmulator = true;
  try {
    connect(instance);
  } catch {
    /* ya conectada */
  }
}

if (USE_EMULATORS) {
  connectOnce(auth, (a) => connectAuthEmulator(a, EMULATOR_HOSTS.auth, { disableWarnings: true }));
  connectOnce(db, (d) => connectFirestoreEmulator(d, EMULATOR_HOSTS.firestore.host, EMULATOR_HOSTS.firestore.port));
  connectOnce(storage, (s) => connectStorageEmulator(s, EMULATOR_HOSTS.storage.host, EMULATOR_HOSTS.storage.port));
}

/** Analytics solo en producción y solo si el navegador lo soporta. */
export async function initAnalytics() {
  if (USE_EMULATORS || !firebaseConfig.measurementId) return;
  const { getAnalytics, isSupported } = await import("firebase/analytics");
  if (await isSupported()) getAnalytics(app);
}
