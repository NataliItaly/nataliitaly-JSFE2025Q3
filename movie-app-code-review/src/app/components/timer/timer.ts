// Good class structure
// Inheritance from BaseComponent is used, which unifies working with the DOM.
// Clear encapsulation of the timer inside the component.

import { BaseComponent } from '@components/base-component';
import { TextSkeleton } from '@components/text-skeleton/text-skeleton';
import { TimerService } from '@services/timer.service';
import { formatTime } from '@utils/fomatTime';

import styles from './timer.module.scss';

class TimerComponent extends BaseComponent {
  private readonly timerService = new TimerService(1000);

  // unknown constructor parameter p. Suggestion add more evident name
  constructor(private p: number) {
    super(
      {
        className: styles.timer,
      },
      TextSkeleton(),
    );
    this.timerService.subscribe(this);
  }

  public update(t: number): void {
    if (this.p <= t) {
      this.stc('The premiere has started');
      this.timerService.stop();
    } else {
      // Suggestion adding negative value processing to avoid incorrect format.
      const timeResult = formatTime(this.p - t);
      this.stc(timeResult);
    }
  }

  public override destroy(): void {
    this.timerService.stop();
    super.destroy();
  }
}

export const Timer = (p: number) => new TimerComponent(p);
