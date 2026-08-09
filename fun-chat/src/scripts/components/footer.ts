import { createElement } from "../utils/createElements";
import rssLogo from '../../assets/rss-logo.svg';
import gitHubIcon from '../../assets/github-icon.svg';

export function footer() {
  const footer = createElement({tag: 'footer', className: 'footer', id: 'footer'});
  const year = createElement({tag: 'div', className: 'footer__year', id: 'footer-year', text: String(new Date().getFullYear())});
  const link = createElement({tag: 'a', className: 'footer__link', attributes: {href: 'https://rs.school/'}});
  const logo = createElement({tag: 'img', className: 'footer__logo', id: 'footer-logo', attributes: {src: rssLogo, alt: 'RS School'}});
  link.append(logo);

  const authorLink = createElement({tag: 'a', className: 'footer__link', attributes: {href: 'https://github.com/NataliItaly'}});
  const gitHubLink = createElement({tag: 'img', className: 'footer__logo', id: 'footer-logo', attributes: {src: gitHubIcon, alt: 'My GitHub'}});
  authorLink.append(gitHubLink);
  footer.append(link, year, authorLink);

  return footer;
}