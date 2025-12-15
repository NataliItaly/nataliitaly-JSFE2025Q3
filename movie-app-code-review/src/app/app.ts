import type { BaseComponent } from '@components/base-component';

import { PageWrapper } from './page';

class App {
  constructor(
    private pageWrapper: BaseComponent,
    private root: HTMLElement,
  ) {}

  // start, stop, and pause currently perform the same action (append), 
  // and multiple calls have no real effect if the same DOM node is reused. 
  // Consider unifying this logic or making the lifecycle methods semantically distinct.
  public stop(): void {
    this.root.append(this.pageWrapper.getNode());
  }

  public start(): void {
    this.root.append(this.pageWrapper.getNode());
  }

  public pause(): void {
    this.root.append(this.pageWrapper.getNode());
  }
}

// If the #app element is missing:
// the application will crash during execution.
// Consider add checking if #app exist 
const app = new App(PageWrapper(), document.querySelector<HTMLDivElement>('#app')!);

app.start();
app.stop();
app.pause();
app.stop();
