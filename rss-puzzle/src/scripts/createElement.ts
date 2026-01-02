interface InputGroup {
  labelName: string;
  placeholder: string;
  pattern?: string;
  minlength?: number;
}

interface ButtonProps {
  className: string;
  id: string;
  type: 'button' | 'submit' | 'reset';
  text: string;
  isDisabled: boolean;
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

export function createButtonElement({className, id, type, text, isDisabled}: ButtonProps) {
  const button = document.createElement('button');
  button.type = type;
  button.id = id;
  button.textContent = text;
  button.classList.add(className)
  button.disabled = isDisabled;

  return button;
}