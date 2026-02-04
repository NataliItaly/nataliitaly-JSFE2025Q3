import { createElement } from "../utils/createElements";
import { header } from "../components/header.ts";
import {footer} from "../components/footer.ts"
import { usersBlock } from "../components/usersBlock.ts";

export function mainPage() {
  const main = createElement({tag: 'main', className: 'main', id: 'main'});
  const headerEl = header();
  const footerEl = footer();
  const usersBlockEl = usersBlock();

  main.append(headerEl, usersBlockEl, footerEl);

  return main;
}