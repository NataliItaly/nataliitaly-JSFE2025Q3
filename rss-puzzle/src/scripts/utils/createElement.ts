interface InputGroup {
  labelName: string;
  placeholder: string;
  pattern?: string;
  minlength?: number;
}

interface ButtonProps {
  className: string  | string[];
  id: string;
  type: 'button' | 'submit' | 'reset';
  text: string;
  isDisabled?: boolean;
}

interface ElementProps<K extends keyof HTMLElementTagNameMap> {
  tag: K;
  className: string | string[];
  id?: string;
  text?: string;
  attributes?: {name: string, value: string}[]
}

export function createInputGroup({labelName, placeholder, pattern, minlength}: InputGroup) {
  const inputGroup = document.createElement('div');
  inputGroup.className = 'form__group';

  const inputName = labelName.split('-').map((el, i) => i === 0 ? el[0]?.toUpperCase() + el.slice(1) : el).join(' ');

  const label = document.createElement('label');
  label.setAttribute('for', labelName);
  label.textContent = inputName;
  label.classList.add('form__label');

  const input = document.createElement('input');
  input.id = labelName;
  input.name = labelName;
  input.setAttribute('required', 'true');
  input.classList.add('form__input');
  input.placeholder = placeholder;
  if (pattern) input.pattern = pattern;
  if (minlength) input.minLength = minlength;

  const errorBlock = document.createElement('p');
  errorBlock.classList.add('form__error');
  const errorMessage = document.createElement('span');
  errorMessage.classList.add('form__error-message');
  const message = `${inputName} must be ${minlength} characters long, start with an uppercase letter and contain only English letters or "-".`;
  errorMessage.textContent = message;
  errorBlock.append(errorMessage);

  inputGroup.append(label, input, errorBlock);

  return inputGroup;
}

export function createButtonElement({className, id, text, type, isDisabled}: ButtonProps) {
  const button = document.createElement('button');
  button.id = id;
  button.type = type;
  button.textContent = text;

  if (Array.isArray(className)) {
    button.classList.add(...className);
  } else {
    button.classList.add(...className.split(' '));
  }

  if (isDisabled) {
    button.disabled = isDisabled;
  }

  return button;
}

export function createElement<K extends keyof HTMLElementTagNameMap>({tag, className, id, text, attributes}: ElementProps<K>): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (id) {
    element.id = id;
  }
  if (text) {
    element.textContent = text;
  }
  if (Array.isArray(className)) {
    element.classList.add(...className);
  } else {
    element.classList.add(...className.split(' '));
  }

  if (attributes) {
    for (let attr of attributes) {
      element.setAttribute(attr.name, attr.value);
    }
  }

  return element;
}