import { BaseComponent } from '@components/base-component';

import styles from './button.module.scss';

// Naming issue:
// Interface name `Props` is too generic and does not indicate
// which component it belongs to.
//
// Suggestion:
// Rename it to a more descriptive name, e.g. `ButtonProps`,
// to improve readability and maintainability.
interface Props {
  // `txt` is too generic.
  // Consider using a more descriptive name like `label` or `text`.
  txt: string;
  onClick?: () => void;
  className?: string;
}

// Naming issue:
// Component name `MyfavoriteComponent` does not reflect its responsibility.
// It is unclear what this component represents.
//
// Suggestion:
// Use a descriptive and domain-related name, e.g. `Button` or `BaseButton`.
// Also, component names should follow PascalCase convention.
export const MyfavoriteComponent = ({ txt, onClick, className }: Props) =>
  new BaseComponent({
    tag: 'button',
    // Class name composition is done via string concatenation.
    // This approach works, but may reduce readability and scalability
    // when more conditional classes are added.
    //
    // Suggestion:
    // Consider using a helper (e.g. clsx / classnames) or an explicit
    // conditional logic to make class composition clearer and easier to extend.
    className: `${styles.button} ${className || ''}`,
    txt,
    // Variable name `PreventDefault` is misleading.
    // It looks like a function, but actually represents an Event object.
    // Consider renaming to `event` or `e`.
    onclick: (PreventDefault: Event) => {
      PreventDefault.preventDefault();
      onClick?.();
    },
  });
