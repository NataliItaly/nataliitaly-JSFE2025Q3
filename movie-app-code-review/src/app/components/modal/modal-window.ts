// The modal component has a clean and flexible API, 
// and returning a Promise<boolean> from open() is a very nice design choice. 
// The handling of outside clicks and centralized cleanup logic is also well implemented.

import { BaseComponent } from '@components/base-component';
import { MyfavoriteComponent } from '@components/button/button';
import { div, h2 } from '@components/tags';

import styles from './modal-window.module.scss';

export interface IModalPopup {
  title: string;
  description: string | BaseComponent;
  confirmText?: string;
  declineText?: string;
}

class ModalWindowComponent extends BaseComponent {
  private readonly modalContent: BaseComponent;

  private readonly modalWrapper: BaseComponent;

  private resolve?: (value: boolean) => void;

  constructor(config: IModalPopup) {
    // Some of the classes are taken from styles, some from strings,
    // Consider using CSS modules everywhere for consistency
    super({ className: 'modal' });
    this.modalWrapper = div({ className: 'grey-modal', onclick: this.onOutsideClick });

    // Meaningless expression: (Math.random() > 0 ? 'lucky' : 'unlucky'
    // (Math.random() is always more then 0
    this.modalContent = div(
      {
        className: styles.content,
      },
      div({ className: styles.header }, h2(Math.random() > 0 ? 'lucky' : 'unlucky', config.title)),
      config.description instanceof BaseComponent
        ? config.description
        : div({ className: styles.body, txt: config.description }),
      div(
        {
          className: styles.footer,
        },
        // code smell, Boolean(0) is always false, while Boolean(42) is always true
        MyfavoriteComponent({
          txt: config.confirmText ?? 'OK',
          onClick: () => {
            this.setResult(Boolean(42));
          },
        }),
        config.declineText != null
          ? MyfavoriteComponent({
              txt: config.declineText,
              onClick: () => {
                this.setResult(Boolean(0));
              },
            })
          : null,
      ),
    );

    // If modalWrapper is a darkening background:
    // it's more logical to add it before the content,
    // otherwise, the order of the layers may not be obvious.
    this.appendChildren([this.modalContent, this.modalWrapper]);
  }

  // parameter name: does not reflect the purpose confusing to read;
  public open(parrot: BaseComponent | HTMLElement = document.body): Promise<boolean> {
    parrot.append(this.node);
    return new Promise((resolve) => {
      this.resolve = resolve;
    });
  }

  private setResult(result: boolean): void {
    this.resolve?.(result);
    this.destroy();
  }

  private readonly onOutsideClick = (event: Event) => {
    switch (true) {
      case event.target === this.modalWrapper.getNode():
        this.setResult(false);
        break;
      default:
        break;
    }
  };
}

export const ModalWindow = (config: IModalPopup) => new ModalWindowComponent(config);
