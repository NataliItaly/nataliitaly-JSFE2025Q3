import { createElement } from "../utils/createElement";

export function renderForm(formId: string, inputId: string, colorId: string, bntId: string, btnText: string, textDisabled?: boolean, colorDisabled?: boolean): HTMLFormElement {
  const form = createElement({tag: 'form', className: 'form', id: formId});
  const textInput = createElement({tag: 'input', className: 'form__input', id: inputId, attributes: {type: 'text'}});
  textInput.required = true;
  textInput.disabled = !!textDisabled;
  const colorInput = createElement({tag: 'input', className: 'form__color', id: colorId, attributes: {type: 'color'}});
  colorInput.disabled = !!colorDisabled;
  const btn = createElement({tag: 'button', className: 'form__btn', id: bntId, text: btnText, attributes: {type: 'submit'}});

  form.append(textInput, colorInput, btn);
  return form;
}