const NAMESPACE = 'app:';

function get<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(NAMESPACE + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch { return null; }
}

function set(key: string, value: unknown) {
  localStorage.setItem(NAMESPACE + key, JSON.stringify(value));
}

function remove(key: string) {
  localStorage.removeItem(NAMESPACE + key);
}

export const storage = { get, set, remove };
