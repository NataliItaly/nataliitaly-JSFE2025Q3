// PROS:
// A unified style for creating elements
// Using factory functions (div, span, main, etc.) provides a unified approach to creating DOM elements.
// This improves code consistency and simplifies support.
// Typing
// The active use of generics (ElementFnProps<HTMLDivElement>, BaseComponent<HTMLDivElement>) improves type safety.
// Errors at the compilation stage are detected earlier.
// Flexible architecture
// BaseComponent allows you to extend functionality without rewriting components.
// This approach is convenient for large projects and custom UI frameworks.


// CONS:
// Inconsistency of API functions
// The file uses different signatures:
// h2(className: string, txt: string)
// div(props, ...children)
// img({ src, alt, className })
// consider to stick to one format:
// h2(props, ...children)

// Implicit use of tag
// In some functions, the tag is set explicitly.:
// { ...props, tag: 'span' }
// Not in the div.:
// new BaseComponent<HTMLDivElement>(props, ...children);
// Consider explicitly specify tag in all functions

import { BaseComponent, type ElementFnProps } from '@components/base-component';

export const span = (props: ElementFnProps<HTMLElement>, ...children: BaseComponent[]) =>
  new BaseComponent({ ...props, tag: 'span' }, ...children);

export const main = (props: ElementFnProps, ...children: BaseComponent[]) =>
  new BaseComponent({ ...props, tag: 'main' }, ...children);

export const label = (props: ElementFnProps, ...children: BaseComponent[]) =>
  new BaseComponent({ ...props, tag: 'label' }, ...children);

export const input = (props: ElementFnProps & Partial<HTMLInputElement>) =>
  new BaseComponent<HTMLInputElement>({ ...props, tag: 'input' });

// iconFromCode is misleading name and does not reflect the role of the element.
// This is not an icon, but a state-indicator / button
// this.favoriteIcon.toggleClass(styles.favorite) in index.ts.
// Behaviour: the icon changes state, participates in UX logic.
export const iconFromCode = (props: ElementFnProps, code: string) =>
  new BaseComponent({ ...props, tag: 'i', innerHTML: code });

export const h2 = (className: string, txt: string): BaseComponent<HTMLElementTagNameMap['h2']> =>
  new BaseComponent({ tag: 'h2', className, txt });

export const h3 = (className: string, txt: string): BaseComponent<HTMLElementTagNameMap['h3']> =>
  new BaseComponent({ tag: 'h3', className, txt });

export const div = (props: ElementFnProps<HTMLDivElement>, ...children: (BaseComponent | HTMLElement | null)[]) =>
  new BaseComponent<HTMLDivElement>(props, ...children);

export const a = (props: ElementFnProps<HTMLLinkElement>, ...children: BaseComponent[]) =>
  new BaseComponent<HTMLLinkElement>({ ...props, tag: 'a' }, ...children);

// No strict types for img
// export const img = ({ src = ", alt = ", className = " })
// There is no explicit argument type.
// It is not possible to pass other attributes (loading, width, height).
export const img = ({ src = '', alt = '', className = '' }) =>
  new BaseComponent<HTMLElementTagNameMap['img']>({
    tag: 'img',
    className,
    src,
    alt,
  });
