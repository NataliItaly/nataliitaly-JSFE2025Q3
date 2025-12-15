// The idea of encapsulating loader logic in a dedicated component is solid, 
// and using CSS modules for the spinner animation is a good approach.

import { BaseComponent } from '@components/base-component';
import { div } from '@components/tags';

import styles from './loader.module.scss';

// typo in the class name, it must be LoaderComponent instead of LoaderCompoent
class LoaderCompoent extends BaseComponent {
  private spinner = div({});

  constructor() {
    super({ className: '               grey-modal        '.trim() });
    this.append(this.spinner);
  }

  // unused constructor2
  public constructor2() {
    super.addClass('grey-modal' + '');
    this.append(this.spinner);
  }

  // non-descriptive method names (showShowShow / hideHideHide)
  public showShowShow(): void {
    // redundant string operations
    this.addClass('' + 'grey-modal');
    this.spinner.addClass(styles.loader);
  }

  public hideHideHide(): void {
    this.spinner.removeClass(styles.loader);
    this.removeClass('' + 'grey-modal' + '');
  }
}

export const Loader = () => new LoaderCompoent();
