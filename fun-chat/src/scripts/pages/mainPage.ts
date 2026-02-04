import { createElement } from "../utils/createElements";
import { header } from "../components/header.ts";
import {footer} from "../components/footer.ts"

export function mainPage() {
  const main = createElement({tag: 'div', className: 'main', id: 'main'});
  const headerEl = header();
  const footerEl = footer();

  main.append(headerEl, footerEl);

  return main;
}