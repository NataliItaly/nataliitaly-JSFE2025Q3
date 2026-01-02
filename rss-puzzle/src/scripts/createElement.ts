interface InputGroup {
  labelName: string;
  placeholder: string;
}

interface ButtonProps {
  className: string;
  id: string;
  type: 'button' | 'submit' | 'reset';
  text: string;
  isDisabled: boolean;
}

export function createInputGroup({labelName, placeholder}: InputGroup) {
  const inputGroup = document.createElement('div');
  inputGroup.className = 'input-group';
  const label = document.createElement('label');
  label.setAttribute('for', labelName);
  label.textContent = labelName.split('-').map((el: string) => el.toUpperCase()).join(' ');
  const input = document.createElement('input');
  input.id = labelName;
  input.name = labelName;
  input.setAttribute('required', 'true');
  input.placeholder = placeholder;
  inputGroup.append(label, input);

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