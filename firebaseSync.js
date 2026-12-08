// Clean Firebase Realtime Database REST Auto-Sync Engine (Push + Auto-Pull + Visibility Sync)
// Set your Firebase Realtime Database URL in .env as VITE_FIREBASE_DB_URL
// Example: https://your-project-id-default-rtdb.firebaseio.com

const ENV_DB_URL = (import.meta.env.VITE_FIREBASE_DB_URL || '').trim().replace(/\/$/, '');

export function getFirebaseBaseUrl() {
  try {
    const saved = window.localStorage.getItem('DC_FIREBASE_DB_URL');
    const cleaned = (saved ? JSON.parse(saved) : ENV_DB_URL).trim().replace(/\/$/, '');
    return cleaned;
  } catch {
    return ENV_DB_URL;
  }
}

export function setFirebaseBaseUrl(url) {
  const cleaned = (url || '').trim().replace(/\/$/, '');
  try {
    window.localStorage.setItem('DC_FIREBASE_DB_URL', JSON.stringify(cleaned));
  } catch {
    // Ignore storage quota errors
  }
  return cleaned;
}

function normalizeNode(baseUrl, nodePath = 'dealcards_v4') {
  if (!baseUrl) return '';
  if (baseUrl.endsWith('.json')) return baseUrl;
  return `${baseUrl}/${nodePath}.json`;
}

// Merge arrays by id so concurrent changes from different mobiles never wipe each other
export function mergeById(localArr = [], remoteArr = []) {
  const map = new Map();
  (Array.isArray(remoteArr) ? remoteArr : []).forEach((item) => {
    if (item && item.id != null) map.set(String(item.id), item);
  });
  (Array.isArray(localArr) ? localArr : []).forEach((item) => {
    if (item && item.id != null) {
      const key = String(item.id);
      const existing = map.get(key);
      if (!existing || (Number(item.updatedAt || 0) >= Number(existing.updatedAt || 0))) {
        map.set(key, item);
      }
    }
  });
  return Array.from(map.values()).sort((a, b) => Number(b.id || 0) - Number(a.id || 0));
}

export async function pushStateToFirebase(state, customBaseUrl) {
  const baseUrl = (customBaseUrl !== undefined ? customBaseUrl : getFirebaseBaseUrl()).trim().replace(/\/$/, '');
  const endpoint = normalizeNode(baseUrl);
  if (!endpoint) return { ok: false, reason: 'NO_FIREBASE_URL' };

  const payload = {
    users: Array.isArray(state.users) ? state.users : [],
    deals: Array.isArray(state.deals) ? state.deals : [],
    favs: state.favs && typeof state.favs === 'object' ? state.favs : {},
    sys: state.sys && typeof state.sys === 'object' ? state.sys : { master: true, uSign: true, aSign: true },
    updatedAt: Date.now(),
  };

  try {
    const res = await fetch(endpoint, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, reason: err?.message || 'NETWORK_ERROR' };
  }
}

export async function pullStateFromFirebase(customBaseUrl) {
  const baseUrl = (customBaseUrl !== undefined ? customBaseUrl : getFirebaseBaseUrl()).trim().replace(/\/$/, '');
  const endpoint = normalizeNode(baseUrl);
  if (!endpoint) return null;

  try {
    const res = await fetch(`${endpoint}?t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || typeof data !== 'object') return null;
    return {
      users: Array.isArray(data.users) ? data.users : [],
      deals: Array.isArray(data.deals) ? data.deals : [],
      favs: data.favs && typeof data.favs === 'object' ? data.favs : {},
      sys: data.sys && typeof data.sys === 'object' ? data.sys : null,
      updatedAt: Number(data.updatedAt || 0),
    };
  } catch {
    return null;
  }
}
