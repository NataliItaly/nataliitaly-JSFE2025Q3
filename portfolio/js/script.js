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
console.log(openSummaryId)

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
      // Закрытие модалки по Esc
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

// slider
/*const leftHover = window.innerWidth * 0.3;
const rightHover = window.innerWidth * 0.7;
let scrollInterval = null;

function startScroll(direction) {
  stopScroll();

   scrollInterval = setInterval(() => {
    if (direction === 'left') {
      portfolioSlider.scrollLeft -= 10;
    } else if (direction === 'right') {
      portfolioSlider.scrollLeft += 10;
    }
  }, 16);
}

function stopScroll() {
  clearInterval(scrollInterval);
  scrollInterval = null;
}

portfolioSliderWrapper.addEventListener('mouseover', function(e) {
  console.log('mouseover')
  if (e.clientX <= leftHover) {
    startScroll('left');
  }
  else if (e.clientX >= rightHover) {
    startScroll('right');
  }
  else if (e.clientX > leftHover || e.clientX < rightHover) {
    stopScroll();
    return;
  }
});

portfolioSliderWrapper.addEventListener('mouseleave', stopScroll);*/

const leftHover = window.innerWidth * 0.3;
const rightHover = window.innerWidth * 0.7;
let scrollInterval = null;

console.log(window.innerWidth)
console.log('offsetWidth', portfolioSlider.offsetWidth)
console.log('clientWidth', portfolioSlider.clientWidth)
console.log('scrollWidth', portfolioSlider.scrollWidth)

function setOffsetTranslate() {
  const offsetTranslate = (portfolioSlider.scrollWidth - window.innerWidth) / 2;
  console.log(offsetTranslate)
  portfolioSlider.style.left = `-${offsetTranslate}px`
}

setOffsetTranslate()
window.addEventListener('resize', function(e) {
  setOffsetTranslate()
});




function startScroll(direction) {
  stopScroll();
  scrollInterval = setInterval(() => {
    if (direction === 'left') {
      portfolioSlider.style.transform += 'translateX(-10px)';
      //portfolioSlider.style.left += '-10px';
    } else if (direction === 'right') {
      portfolioSlider.style.transform += 'translateX(10px)';     //.right += 10;
      //portfolioSlider.style.right += '10px';

    }
  }, 16); // ~60fps
}

function stopScroll() {
  if (scrollInterval !== null) {
    clearInterval(scrollInterval);
    scrollInterval = null;
  }
}

portfolioSliderWrapper.addEventListener('mouseover', function (e) {
  const mouseX = e.clientX;
  console.log('mouse')
  if (mouseX <= leftHover) {
    startScroll('left');
  } else if (mouseX >= rightHover) {
    startScroll('right');
  } else {
    stopScroll();
  }
});

portfolioSliderWrapper.addEventListener('mouseleave', stopScroll);