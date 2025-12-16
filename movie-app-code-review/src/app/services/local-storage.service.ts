// PROS:
// Clean architecture
// Using generics
// Good readability
// Compliance with basic best practices

export class StorageService<T> {
  private storageKeyPrefix: string;

  constructor(storageKeyPrefix: string) {
    this.storageKeyPrefix = storageKeyPrefix;
  }

  private getStorageKey(key: string): string {
    return `${this.storageKeyPrefix}_${key}`;
  }

  public saveData<K extends keyof T>(key: K, data: T[K]): void {
    const storageKey = this.getStorageKey(key.toString());
    localStorage.setItem(storageKey, JSON.stringify(data));
  }

  // Loss of typing in getData
  // Using any reduces the benefits of generics and TypeScript in general.
  // Consider use public getData<K extends keyof T>(key: K): T[K] | null
  // This will ensure:
  // Full type safety
  // Auto-completion and checks at the compilation stage
  // No need to disable the ESLint rule
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public getData<K extends keyof T>(key: K): any | null {
    const storageKey = this.getStorageKey(key.toString());
    const data = localStorage.getItem(storageKey);

    // Lack of error handling
    // Consider use try / catch
    return data ? JSON.parse(data) : null;
  }
}

export type LocalStorageState = {
  favoriteMovies: string[];
};

export const localStorageService = new StorageService<LocalStorageState>('movie-app');
