export interface SecureStorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  deleteItem(key: string): Promise<void>;
}

// API INTEGRATION:
// Install an Expo-compatible secure-storage package and replace this
// placeholder. Store only short-lived refresh/session secrets, never passwords.
export const secureStoragePlaceholder: SecureStorageAdapter = {
  async getItem(_key: string): Promise<string | null> {
    throw new Error('Secure storage is not configured.');
  },
  async setItem(_key: string, _value: string): Promise<void> {
    throw new Error('Secure storage is not configured.');
  },
  async deleteItem(_key: string): Promise<void> {
    throw new Error('Secure storage is not configured.');
  },
};
