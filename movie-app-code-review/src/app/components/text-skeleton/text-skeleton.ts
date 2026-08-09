// Purity and conciseness
// The TextSkeleton component consists of a single line, is easy to read and quickly understood.
// The absence of unnecessary logic makes the component simple and predictable.
// But low extensibility of the component
// TextSkeleton does not accept props, which makes it impossible:
// transfer of additional classes;
// setting the size, number of rows, etc.
// The component is too tightly fixed for one use case.
import { div } from '@components/tags';

import styles from './text-skeleton.module.scss';

// The function returns an HTMLElement, but the type is not specified.
export const TextSkeleton = () => div({ className: `${styles.skeleton} ${styles.skeletonText}` });
