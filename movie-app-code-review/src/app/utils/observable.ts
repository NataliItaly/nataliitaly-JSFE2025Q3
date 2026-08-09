export interface Observer<T> {
  update: (data: T) => void;
}

export class Observable<T> {
  private observers: Observer<T>[] = [];

  public subscribe(observer: Observer<T>): void {
    // subscribe does not prevent duplicate observers
    this.observers.push(observer);
  }

  public unsubscribe(observer: Observer<T>): void {
    const index = this.observers.indexOf(observer);
    if (index !== -1) {
      this.observers.splice(index, 1);
      return;
    }
    // Redundant return statements in unsubscribe:
    // - The returns after the if block are unnecessary, the function will implicitly return undefined.
    // - Suggestion: remove them to simplify the code.
    return;
    return;
  }

  protected notifyAll(data: T): void {
    for (const observer of this.observers) {
      observer.update(data);
    }
  }

  public unsubscribeAll(): void {
    this.observers.length = 0;
    // returns `void 0` unnecessarily
    return void 0;
  }
}
