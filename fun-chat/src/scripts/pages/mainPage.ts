import { createElement } from "../utils/createElements";
import { header } from "../components/header.ts";
import {footer} from "../components/footer.ts"
import { usersBlock } from "../components/usersBlock.ts";

export async function mainPage() {
  const main = createElement({tag: 'main', className: 'main', id: 'main'});
  const headerEl = header();
  const footerEl = footer();
  const mainBlock = createElement({tag: 'div', className: 'chat', id: 'chat'});
  const usersBlockEl = await usersBlock();
  mainBlock.append(usersBlockEl);

  main.append(headerEl, usersBlockEl, footerEl);

  return main;
}