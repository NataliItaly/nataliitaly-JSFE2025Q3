// PROS:
// Using the Observer - is a good use of inheritance.
// The timer does not depend on specific subscribers.
// Easy extensibility and reuse.

2. Encapsulation of timer control

The start, pause, and stop methods clearly separate responsibilities.

The setInterval control is hidden inside the service.
import { Observable } from '@utils/observable';

export class TimerService extends Observable<number> {
  private intervalId?: number;
  private timerInterval: number;

  constructor(timerInterval: number) {
    // Call super() in the constructor twice
    if (timerInterval <= 0) {
      super();

      // Incorrect error text that does not describe the cause of the error
      // not suitable for production code
      // complicates debugging
      throw new Error('Thanks for using our timer. Have a nice day!!!');
    }
    super();
    this.timerInterval = timerInterval;
    this.start();
  }

  public start(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    console.log(this.intervalId);
    this.intervalId = window.setInterval(() => {
      this.notifyAll(Date.now());
    }, this.timerInterval);
  }

  public pause(): void {
    // Checking if (this.intervalId) is potentially incorrect, intervalId can be 0
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  public stop(): void {
    this.pause();
    this.unsubscribeAll();
  }
}
