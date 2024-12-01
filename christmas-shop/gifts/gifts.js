// Get all cards from gifts.json
const cardsImages = {
    "For Work": "../img/gift-for-work.png",
    "For Health": "../img/gift-for-health.png",
    "For Harmony": "../img/gift-for-harmony.png",
};

async function displayAllCards() {
    const jsonResponse = await fetch('../../gifts.json');
    const giftItems = await jsonResponse.json();
    const giftsContainer = document.querySelector('.gifts-page');
  
    giftItems.forEach(card => {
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
  
displayAllCards();



// Choosing cards option
const cardsOptionItem = document.querySelectorAll('.option');
cardsOptionItem.forEach(item => {
    item.addEventListener('click', () => {
        cardsOptionItem.forEach(i => i.classList.remove('option_non-interactive'));
        item.classList.add('option_non-interactive');
    });
});

cardsOptionItem.forEach(button => {
    button.addEventListener('click', function() {
        const selectedCategory = this.textContent.trim().toLowerCase().replace(' ', '-');
        const cards = document.querySelectorAll('.card');
        
        cards.forEach(card => {
            if (selectedCategory === 'all') {
                card.style.display = 'flex';
            } else {

            if (card.classList.contains(selectedCategory)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
            }
        });
    });
});