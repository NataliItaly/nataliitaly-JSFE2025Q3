import { createElement } from "../utils/createElement";
import GITHUB_SVG from '../../assets/images/github-icon.svg?raw';

export function footer(): HTMLElement {
  const footer = createElement({tag: 'footer', className: 'footer', id: 'footer'});
  const link = createElement({tag: 'a', className: 'footer__link', id: 'github-link', attributes: {href: 'https://github.com/NataliItaly'}});
  const footerIcon = createElement({tag: 'span', className: 'footer__icon'});
  footerIcon.innerHTML = GITHUB_SVG;

  const date = createElement({tag: 'p', className: 'footer__date', id: 'footer-date'});
  date.textContent = String(new Date().getFullYear());

  link.append(footerIcon);
  footer.append(link, date);
  return footer;
}