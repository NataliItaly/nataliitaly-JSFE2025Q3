const burgerBtn = document.getElementById('burger');
const menu = document.getElementById('menu');
const burgerLines = document.querySelectorAll('.header__burger-line');
const headerLinks = document.querySelectorAll('.header__link');
const scrollDownBtn = document.querySelector('.hero__scroll');
const cardList = document.querySelector('.pricing__list');
const popupElement = document.querySelector('.popup');
const popupCloseBtn = popupElement.querySelector('.popup__close-btn')
const faqDetailes = document.querySelectorAll('.faq__details');
const faqList = document.querySelector('.faq__list');
const portfolioSliderWrapper = document.querySelector('.portfolio__slider-wrapper');
const portfolioSlider = document.querySelector('.portfolio__slider');

// set default open details
let openSummaryId = localStorage.getItem('openSummaryId');

if (!openSummaryId) {
  const firstDetailElement = faqList.querySelector('.faq__details');
  firstDetailElement.setAttribute('open', '');
  openSummaryId = firstDetailElement.dataset.id;
  localStorage.setItem('openSummaryId', openSummaryId)
}
else {
  const savedDetailElement = faqList.querySelector(`.faq__details[data-id="${openSummaryId}"]`);
  if (savedDetailElement) {
    savedDetailElement.setAttribute('open', '');
  }
}

faqDetailes.forEach(faqDetail => faqDetail.addEventListener('toggle', function(e) {
  if (faqDetail.open) {
    faqDetailes.forEach(detail => {
      if (detail !== faqDetail) {
        detail.removeAttribute('open');
      }
    });
    localStorage.setItem('openSummaryId', faqDetail.dataset.id)
  }
}));

let isMenuOpen = false;

// burger menu
burgerBtn.addEventListener('click', function(e) {
  isMenuOpen = !isMenuOpen;
  menu.classList.toggle('header__menu_open');
  document.documentElement.style.overflowY = isMenuOpen ? 'hidden' : 'auto';
  burgerLines[0].classList.toggle('header__burger-line1_open');
  burgerLines[1].classList.toggle('header__burger-line2_open');
});

menu.addEventListener('click', function(e) {
  if (e.target.classList.contains('header__link')) {
    menu.classList.remove('header__menu_open');
    document.documentElement.style.overflow = 'auto';
    burgerLines[0].classList.remove('header__burger-line1_open');
    burgerLines[1].classList.remove('header__burger-line2_open');
    isMenuOpen = !isMenuOpen;
  }
});

// custom scroll down
scrollDownBtn.addEventListener('click', function(e) {
  console.log(e.target)
  console.log(e.currentTarget)
  const scrollTarget = document.querySelector(e.currentTarget.dataset.scroll);

  if (scrollTarget) {
    scrollTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
});


// modal window
let scrollPosition = 0;

cardList.addEventListener('click', function(e) {
  if (e.target.classList.contains('card__button')) {
    openPopup();
  }
});

popupElement.addEventListener('click', function(e) {
  if (!e.target.classList.contains('popup__block')) {
     closePopup();
  }
});

function trapFocus(container) {
  const focusableSelectors = [
    'a[href]', 'area[href]', 'input:not([disabled])',
    'select:not([disabled])', 'textarea:not([disabled])',
    'button:not([disabled])', 'iframe', 'object', 'embed',
    '[tabindex]:not([tabindex="-1"])', '[contenteditable]'
  ];
  const focusableElements = container.querySelectorAll(focusableSelectors.join(','));
  const first = focusableElements[0];
  const last = focusableElements[focusableElements.length - 1];

  first.focus();

  container.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    } else if (e.key === 'Escape') {
      // close with Escape
      modal.hidden = true;
      openBtn.focus();
    }
  });
}

popupCloseBtn.addEventListener('click', closePopup);

function closePopup() {
  popupElement.classList.remove('popup_open');
  popupElement.setAttribute('aria-hidden', 'true');
  popupElement.removeAttribute('aria-modal');

  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.left = '';
  document.body.style.right = '';
  document.body.style.overflow = '';

   window.scrollTo({
    top: scrollPosition,
    behavior: 'instant'
  });
}

function openPopup() {
  popupElement.classList.add('popup_open');
  popupElement.setAttribute('aria-hidden', 'false');
  popupElement.setAttribute('aria-modal', 'true');
  popupElement.querySelector('input').focus();

  scrollPosition = window.scrollY;
  console.log(scrollPosition)
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollPosition}px`;
  console.log(document.body.style.top )
  document.body.style.left = '0';
  document.body.style.right = '0';
  document.body.style.overflow = 'hidden';

  trapFocus(popupElement);
}

// slider desktop

const leftHover = window.innerWidth * 0.3; // place of the screen where fire event on the left
const rightHover = window.innerWidth * 0.7; // place of the screen where fire event on the right
const minLeft = 0;
const maxLeft = portfolioSlider.scrollWidth - window.innerWidth;

function calcOffsetTranslate() {
  return (portfolioSlider.scrollWidth - window.innerWidth) / 2;
}

function applyOffsetTranslate(offset) {
  portfolioSlider.style.left = `-${offset}px`;
}

const offsetLimit = calcOffsetTranslate();
applyOffsetTranslate(offsetLimit);
console.log('offsetLimit', offsetLimit)

window.addEventListener('resize', function(e) {
  applyOffsetTranslate();
});

let translatedValue = offsetLimit;
let scrollAnimationFrame;

function startScroll(direction) {
  stopScroll();

  const step = 100;

  function scrollStep () {
    const currentLeft = parseFloat(getComputedStyle(portfolioSlider).left);

    if (direction === 'left') {
      translatedValue = currentLeft + step;
      if (translatedValue >= minLeft) {
        portfolioSlider.style.left = `${minLeft}px`;
        return;
      }
      portfolioSlider.style.left = `${translatedValue}px`;
      console.log('left', portfolioSlider.style.left)
    } else if (direction === 'right') {
      translatedValue = currentLeft - step;
      if (Math.abs(translatedValue) >= maxLeft) {
        portfolioSlider.style.left = `-${maxLeft}px`;
        return;
      }
      portfolioSlider.style.left = `${translatedValue}px`;
    }
    scrollAnimationFrame = requestAnimationFrame(scrollStep);
  }
  scrollAnimationFrame = requestAnimationFrame(scrollStep);
}

function stopScroll() {
  cancelAnimationFrame(scrollAnimationFrame);
}

portfolioSliderWrapper.addEventListener('mouseover', function (e) {
  const mouseX = e.clientX;
  if (mouseX <= leftHover) {
    startScroll('left');
    portfolioSlider.style.cursor = 'pointer';
  } else if (mouseX >= rightHover) {
    startScroll('right');
    portfolioSlider.style.cursor = 'pointer';
  } else {
    stopScroll();
    portfolioSlider.style.cursor = 'auto';
  }
});

portfolioSliderWrapper.addEventListener('mouseleave', stopScroll);

// slider on mobile
let startX = 0;
let currentLeft = 0;
let isDragging = false;

// get current left
function getCurrentLeft() {
  const leftStr = getComputedStyle(portfolioSlider).left;
  return parseFloat(leftStr) || 0;
}

// limit left value
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

portfolioSlider.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  isDragging = true;
  currentLeft = getCurrentLeft();
}, { passive: true });

portfolioSlider.addEventListener('touchmove', (e) => {
  if (!isDragging) return;

  const currentX = e.touches[0].clientX;
  const deltaX = currentX - startX;

  let newLeft = currentLeft + deltaX;

  // limit over scrolling
  const minLeft = -(portfolioSlider.scrollWidth - window.innerWidth);
  const maxLeft = 0;

  newLeft = clamp(newLeft, minLeft, maxLeft);

  portfolioSlider.style.left = `${newLeft}px`;
}, { passive: true });

portfolioSlider.addEventListener('touchend', () => {
  isDragging = false;
});