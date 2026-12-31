import type { AppState } from "./types";

const DB_NAME = "forma-productivity-os";
const LEGACY_DB_NAME = "kairos-productivity-os";
const STORE_NAME = "app-state";
const KEY = "current";

function readDatabase(name: string): Promise<AppState | null> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name);
    request.onupgradeneeded = () => {
      // A missing legacy database should not be created just to read it.
      if (name === LEGACY_DB_NAME) {
        request.transaction?.abort();
        resolve(null);
      } else {
        request.result.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.close();
        resolve(null);
        return;
      }
      const read = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(KEY);
      read.onsuccess = () => {
        db.close();
        resolve((read.result as AppState | undefined) ?? null);
      };
      read.onerror = () => {
        db.close();
        reject(read.error);
      };
    };
    request.onerror = () => reject(request.error);
  });
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadState(): Promise<AppState | null> {
  try {
    const current = await readDatabase(DB_NAME);
    return current ?? await readDatabase(LEGACY_DB_NAME);
  } catch {
    return null;
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const request = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).put(state, KEY);
      request.onsuccess = () => {
        db.close();
        resolve();
      };
      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  } catch {
    // The app remains usable in memory if browser storage is unavailable.
  }
}
