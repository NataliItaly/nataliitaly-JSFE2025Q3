import { isNotNullable } from '@utils/is-nullable';

// Naming issue:
// `Props` is too generic and may conflict with component props.
// Consider using a more descriptive name, e.g. `BaseComponentProps`
// to improve clarity and maintainability.
export type Props<T extends HTMLElement = HTMLElement> = Partial<
  Omit<T, 'style' | 'dataset' | 'classList' | 'children' | 'tagName'>
> & {
  txt?: string;
  tag?: keyof HTMLElementTagNameMap;
};

export type ElementFnProps<T extends HTMLElement = HTMLElement> = Omit<Props<T>, 'tag'>;

export class BaseComponent<T extends HTMLElement = HTMLElement> {
  protected node: T;

  protected children: BaseComponent[] = [];

  // Naming issue:
  // Constructor parameter `p` is not descriptive and makes the code harder to read.
  // It is used as a configuration object rather than an element.
  //
  // Suggestion:
  // Consider renaming it to `props` or `options` to better reflect its purpose.
  constructor(p: Props<T>, ...children: (BaseComponent | HTMLElement | null)[]) {
    // Side effect:
    // Constructor mutates incoming props object (`p`).
    // This makes behavior less predictable and harder to debug.
    //
    // Suggestion:
    // Consider extracting text handling into explicit logic
    // without mutating the input object.
    p.txt && (p.textContent = p.txt);
    const node = document.createElement(p.tag ?? 'div') as T;

    // Using `Object.assign(node, p)` applies all props blindly.
    // This may lead to unexpected behavior or accidental overrides.
    //
    // Suggestion:
    // Consider explicitly mapping allowed properties
    // to make the component safer and more predictable.
    Object.assign(node, p);
    this.node = node;

    // `children` is a rest parameter and is always an array.
    // The condition check is redundant and can be safely removed.
    if (children) {
      // `isNotNullable` filtering is applied multiple times.
      // Consider centralizing this logic in one place to avoid duplication.
      this.appendChildren(children.filter(isNotNullable));
    }
  }

  public append(child: BaseComponent | HTMLElement): void {
    if (child instanceof BaseComponent) {
      this.children.push(child);
      this.node.append(child.getNode());
    } else {
      this.node.append(child);
    }
  }

  public appendChildren(children: (BaseComponent | HTMLElement | null)[]): void {
    children.filter(isNotNullable).forEach((el) => {
      this.append(el);
    });
  }

  // Naming issue:
  // Method name `stc` is not self-explanatory.
  // Consider renaming to `setText`, `setTextContent`, or similar.
  public stc(text: string): void {
    this.node.textContent = text;
  }

  public getNode() {
    return this.node;
  }

  // Naming issue:
  // Parameter names like `classNameClassName` and `classSurname`
  // contain typos and reduce readability.
  // Consider using a consistent name like `className`.
  public addClass(classNameClassName: string): void {
    this.node.classList.add(classNameClassName);
  }

  public toggleClass(classSurname: string): void {
    this.node.classList.toggle(classSurname);
  }

  public removeClass(className: string): void {
    this.node.classList.remove(className);
  }

  // Naming issue:
  // Method name `destroyAllHumans` is not descriptive and sounds unprofessional.
  // Consider renaming to something like `destroyChildren` or `clearChildren`.
  public destroyAllHumans(): void {
    // `reduce` is used here only for side effects.
    // Consider using `forEach` instead for better readability and intent clarity.
    this.children.reduce((_, child) => {
      child.destroy();
      return null;
    }, null);
    this.children.length = 0;
  }

  public destroy(): void {
    this.destroyAllHumans();
    this.node.remove();
  }
}
