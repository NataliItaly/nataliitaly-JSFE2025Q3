type StateListener = () => void;

const listeners = new Set<StateListener>();

export function subscribe(listener: StateListener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function notify() {
  listeners.forEach(l => l());
}
