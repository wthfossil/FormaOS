import type { AppState } from "./types";

const DB_NAME = "forma-productivity-os";
const LEGACY_DB_NAME = "kairos-productivity-os";
const STORE_NAME = "app-state";
const KEY = "current";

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

function readState(db: IDBDatabase): Promise<AppState | null> {
  return new Promise((resolve, reject) => {
    if (!db.objectStoreNames.contains(STORE_NAME)) {
      resolve(null);
      return;
    }
    const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(KEY);
    request.onsuccess = () => resolve((request.result as AppState | undefined) ?? null);
    request.onerror = () => reject(request.error);
  });
}

function readLegacyState(): Promise<AppState | null> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(LEGACY_DB_NAME);
    request.onupgradeneeded = () => request.transaction?.abort();
    request.onsuccess = async () => {
      const db = request.result;
      try {
        resolve(await readState(db));
      } catch (error) {
        reject(error);
      } finally {
        db.close();
      }
    };
    request.onerror = () => {
      // An AbortError here means the legacy database did not exist.
      if (request.error?.name === "AbortError") resolve(null);
      else reject(request.error);
    };
  });
}

export async function loadState(): Promise<AppState | null> {
  try {
    const db = await openDb();
    try {
      const current = await readState(db);
      if (current) return current;
    } finally {
      db.close();
    }
    // Read-only fallback preserves data created by the previous Kairos build.
    return await readLegacyState();
  } catch {
    return null;
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const request = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).put(state, KEY);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
    db.close();
  } catch {
    // The app remains usable in memory if browser storage is unavailable.
  }
}
