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
const cardsImages = {
    "For Work": "./img/gift-for-work.png",
    "For Health": "./img/gift-for-health.png",
    "For Harmony": "./img/gift-for-harmony.png",
};

async function displayRandomCards() {
    const jsonResponse = await fetch('../gifts.json');
    const giftItems = await jsonResponse.json();
    const giftsContainer = document.querySelector('.home-page');

    const shuffledCards = giftItems.sort(() => 0.5 - Math.random());

    const selectedCards = shuffledCards.slice(0, 4);

    selectedCards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card', card.category.toLowerCase().replace(' ', '-'));
        const imageSrc = cardsImages[card.category];

        cardElement.innerHTML = `
            <div class="card__image-container">
                <img src="${imageSrc}" alt="${card.category}" class="card__image">
            </div>
            <div class="card__content">
                <h4 class="${card.category.toLowerCase().replace(' ', '-')}-color">${card.category}</h4>
                <h3>${card.name}</h3>
            </div>
        `;

        giftsContainer.appendChild(cardElement);
    });
}

displayRandomCards();