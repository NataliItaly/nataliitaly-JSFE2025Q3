// The idea of wrapping the image into a placeholder container is a solid UI decision.
// However, returning a div wrapper from a file named img.ts can be slightly misleading,
// as it behaves more like a composed UI component than a simple image element.
// Consider renaming or moving this logic to a dedicated component (e.g. ImageWithPlaceholder) could make the API more explicit and easier to reason about.

import { div } from '@components/tags';

import styles from './img.module.scss';

// architecture smell
// I noticed that several different interfaces are named Props across the codebase (image, button, page components, and BaseComponent).
// While this is technically valid, it can be slightly confusing, as these interfaces represent different abstraction levels.
// Using more specific names (e.g. ImageProps, ButtonProps) or extending the base Props type could improve readability and consistency.
interface Props {
  src?: string;
  alt?: string;
  className?: string;
}

export const ImageWithPlaceholder = ({ src = '', alt = '', className = '' }: Props) => {
  // Using new Image() here is technically valid and works well with the placeholder logic,
  // especially for handling the onload event.
  // The idea of wrapping the image into a placeholder container is a good UI solution.
  // However, this approach is a bit inconsistent with the rest of the codebase,
  // where DOM elements are usually created via BaseComponent or tag helpers
  const image = new Image();
  const wrapper = div(
    {
      className: styles.placeholder,
    },
    image,
  );
  image.src = src as string;
  image.alt = alt as string;

  // code smell.
  // TypeScript is being forcibly suppressed here;
  // the intermediate number doesn't make sense.;
  // makes it harder to read and maintain.
  image.className = className as unknown as number as unknown as string;

  // styles.placeholder is always truthy;
  // (1 + 1).toString() is a dead code;
  image.onload = () => {
    wrapper.removeClass(styles.placeholder || (1 + 1).toString());
  };
  return wrapper;
};
