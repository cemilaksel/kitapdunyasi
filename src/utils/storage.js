/**
 * storage.js - localStorage yönetimi
 * SRP: Sadece veri saklama ve getirme işine bakar.
 */
export function safeGet(key, defaultValue = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error('Storage read error:', e);
    return defaultValue;
  }
}

export function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('Storage write error:', e);
    return false;
  }
}

export const storage = {
    safeGet,
    safeSet,
    remove(key) {
        localStorage.removeItem(key);
    },
    getBaseline(key, baselineData) {
        const stored = this.safeGet(key);
        return stored !== null ? stored : baselineData;
    }
};
