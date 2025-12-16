import { div } from '@components/tags';

import styles from './text-skeleton.module.scss';

// The function returns an HTMLElement, but the type is not specified.
export const TextSkeleton = () => div({ className: `${styles.skeleton} ${styles.skeletonText}` });
