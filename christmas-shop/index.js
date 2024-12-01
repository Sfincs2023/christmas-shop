// Hamburger navigation
const btnHamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.modal-menu');
const navItem = document.querySelectorAll('.nav__item');
const body = document.body;

const closeMenu = () => {
    btnHamburger.classList.remove('cross');
    navMenu.classList.remove('show');
    body.classList.remove('no-scroll');
};

btnHamburger.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    btnHamburger.classList.toggle('cross');
    navMenu.classList.toggle('show');
    body.classList.toggle('no-scroll');
});

navMenu.addEventListener('click', (event) => {
    if (event.target.closest('.nav__item')) {
        closeMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});


// Slider
const sliderContainer = document.querySelector('.slider__container');
const prevButton = document.querySelector('.left');
const nextButton = document.querySelector('.right');

let screenWidth = window.innerWidth;
let hiddenSliderLarge = (1440 + 717 - screenWidth);
let hiddenSliderSmall = (1440 + 582 - screenWidth);

let totalWidthLarge = hiddenSliderLarge + screenWidth;
let totalWidthSmall = hiddenSliderSmall + screenWidth;

let slideShiftLarge = Math.floor((totalWidthLarge - screenWidth) / 3);
let slideShiftSmall = Math.floor((totalWidthSmall - screenWidth) / 6);

const slideShiftInaccuracy = 5;

let currentOffset = 0;

const updateSliderPosition = () => {
    sliderContainer.style.transform = `translateX(-${currentOffset}px)`;
    
    if (currentOffset < 1) {
        prevButton.classList.add('slider_inactive-button');
        prevButton.classList.remove('slider__active-button');
    } else {
        prevButton.classList.add('slider__active-button');
        prevButton.classList.remove('slider_inactive-button');
    }

    if (screenWidth > 768) {
        if (currentOffset + slideShiftInaccuracy >= totalWidthLarge - screenWidth) {
            nextButton.classList.add('slider_inactive-button');
            nextButton.classList.remove('slider__active-button');
        } else {
            nextButton.classList.add('slider__active-button');
            nextButton.classList.remove('slider_inactive-button');
        }
        } else {
            if (currentOffset + slideShiftInaccuracy >= totalWidthSmall - screenWidth) {
                nextButton.classList.add('slider_inactive-button');
                nextButton.classList.remove('slider__active-button');
            } else {
                nextButton.classList.add('slider__active-button');
                nextButton.classList.remove('slider_inactive-button');
            }
        }
};

const moveRight = () => {
    if (currentOffset + slideShiftInaccuracy < totalWidthLarge - screenWidth && screenWidth > 768) {  
        currentOffset += slideShiftLarge;
    } else {
        currentOffset += slideShiftSmall;
    }
    updateSliderPosition();
}


const moveLeft = () => {
    if (currentOffset > 0 && screenWidth > 768) {
        currentOffset -= slideShiftLarge;
    } else {
        currentOffset -= slideShiftSmall;
    }
    updateSliderPosition();
};

window.addEventListener('resize', () => {
    screenWidth = window.innerWidth;
    hiddenSliderLarge = (1440 + 717 - screenWidth);
    hiddenSliderSmall = (1440 + 582 - screenWidth);

    totalWidthLarge = hiddenSliderLarge + screenWidth;
    totalWidthSmall = hiddenSliderSmall + screenWidth;

    slideShiftLarge = Math.floor((totalWidthLarge - screenWidth) / 3);
    slideShiftSmall = Math.floor((totalWidthSmall - screenWidth) / 6);
    currentOffset = 0;
    
    updateSliderPosition();
});

nextButton.addEventListener('click', moveRight);
prevButton.addEventListener('click', moveLeft);

updateSliderPosition();


// Timer
function timeTillNewYear() {
    const timeNow = new Date();
    const happyNewYear = new Date(Date.UTC(timeNow.getUTCFullYear() + 1, 0, 1));
    const diff = happyNewYear - timeNow;

    if (diff <= 0) {
        happyNewYear.setUTCFullYear(happyNewYear.getUTCFullYear() + 1);
      }
  
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
  
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds; 
}
  
setInterval(timeTillNewYear, 1000);
timeTillNewYear();


// Random 4 cards in best-gifts section
function showFourRandomCards() {
    const christmasCardsContainer = document.querySelector('.home-page');
    const cards = christmasCardsContainer.querySelectorAll('.card');
  
    const cardsArray = Array.from(cards);

    cards.forEach(card => card.style.display = 'none');
  
    const selectedCards = [];
    while (selectedCards.length < 4) {
        const randomIndexNumber = Math.floor(Math.random() * cardsArray.length);
        const randomCard = cardsArray[randomIndexNumber];
      
        if (!selectedCards.includes(randomCard)) {
            selectedCards.push(randomCard);
        }
    }
  
        selectedCards.forEach(card => card.style.display = 'block');
}

showFourRandomCards();