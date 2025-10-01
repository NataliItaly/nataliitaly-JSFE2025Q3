const burgerBtn = document.getElementById('burger');
const menu = document.getElementById('menu');
const burgerLines = document.querySelectorAll('.header__burger-line');
const headerLinks = document.querySelectorAll('.header__link');
const faqDetailes = document.querySelectorAll('.faq__details');
const faqList = document.querySelector('.faq__list');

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

burgerBtn.addEventListener('click', function(e) {
  menu.classList.toggle('header__menu_open');
  document.body.style.overflowY = 'hidden';
  burgerLines[0].classList.toggle('header__burger-line1_open');
  burgerLines[1].classList.toggle('header__burger-line2_open');
});

menu.addEventListener('click', function(e) {
  if (e.target.classList.contains('header__link')) {
    menu.classList.remove('header__menu_open');
    document.body.style.overflow = 'auto';
    burgerLines[0].classList.remove('header__burger-line1_open');
    burgerLines[1].classList.remove('header__burger-line2_open');
  }
});

/*faqList.addEventListener('toggle', function(e) {
  console.log(e)
  if (e.target.closest('.faq__details')) {
    const currentDetail = e.target.closest('.faq__details');
    console.log('current detail', currentDetail)

    if (currentDetail.hasAttribute('open')) {
      faqDetailes.forEach(faqDetail => faqDetail.removeAttribute('open'));
      openSummaryId = currentDetail.dataset.id;
      localStorage.setItem('openSummaryId', openSummaryId)
    }
    //currentDetail.setAttribute('open', '');
    console.log('current detail', currentDetail)


    console.log(openSummaryId)
  }
});*/

faqDetailes.forEach(faqDetail => faqDetail.addEventListener('toggle', function(e) {
  if (faqDetail.open) {
    faqDetailes.forEach(detail => {
      if (detail !== faqDetail) {
        detail.removeAttribute('open');
      }
    });

    localStorage.setItem('openSummaryId', faqDetail.dataset.id)
  }
  else {
    localStorage.removeItem('openSummaryId')
  }

}));