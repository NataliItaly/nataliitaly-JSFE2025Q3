import { createElement } from "../utils/createElements";
import { getUser } from "../states/userState";
//import GITHUB-ICON from "../../../public/github-icon.svg";
//import RSS-LOGO from "../../../public/rss-logo.svg";


export function footer() {
  const footer = createElement({tag: 'footer', className: 'footer', id: 'footer'});
  const year = createElement({tag: 'div', className: 'footer__year', id: 'footer-year', text: String(new Date().getFullYear())});
  const link = createElement({tag: 'a', className: 'footer__link', attributes: {href: 'https://rs.school/'}});
  const logo = createElement({tag: 'img', className: 'footer__logo', id: 'footer-logo', attributes: {src: '../../../public/rss-logo.svg', alt: 'RS School'}});
  link.append(logo);

  const authorLink = createElement({tag: 'a', className: 'footer__link', attributes: {href: 'https://github.com/NataliItaly'}});
  const gitHubLink = createElement({tag: 'img', className: 'footer__logo', id: 'footer-logo', attributes: {src: '../../../public/github-icon.svg', alt: 'RS School'}});
  authorLink.append(gitHubLink);
  footer.append(link, year, authorLink);

  return footer;
}