async function initializeModals() {
    const jsonResponse = await fetch('../../gifts.json');
    const giftItems = await jsonResponse.json();
    const cardElements = document.querySelectorAll('.card');

    cardElements.forEach(cardElement => {
        const cardName = cardElement.querySelector('h3').textContent;

        cardElement.addEventListener('click', () => {
            openModal(cardName, giftItems);
        });
    });
}

function openModal(giftName, giftItems) {
    const gift = giftItems.find(g => g.name === giftName);
    
    if (gift) {
        const modal = document.getElementById('modal');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const modalSuperpowers = document.getElementById('modalSuperpowers');
        const modalImageContainer = document.getElementById('modalImageContainer');
        const modalCategory = document.getElementById('modalCategory');
        
        const imageSrc = cardsImages[gift.category];
        
        modalTitle.textContent = gift.name;
        modalDescription.textContent = gift.description;
        modalSuperpowers.innerHTML = `
            <p><span>Live:</span> <span>${gift.superpowers.live} ${generateStars(gift.superpowers.live)}</span></p>
            <p><span>Create:</span> <span>${gift.superpowers.create} ${generateStars(gift.superpowers.create)}</span></p>
            <p><span>Love:</span> <span>${gift.superpowers.love} ${generateStars(gift.superpowers.love)}</span></p>
            <p><span>Dream:</span> <span>${gift.superpowers.dream} ${generateStars(gift.superpowers.dream)}</span></p>
        `;

        const categoryClass = gift.category.toLowerCase().replace(' ', '-') + '-color';
        
        modalCategory.className = categoryClass;
        modalCategory.textContent = gift.category;
        
        modalImageContainer.innerHTML = `
            <div class="card__image-container" data-image="${imageSrc}">
                <div class="card__image" alt="${gift.category}"></div>
            </div>
        `;
        const imageContainer = modalImageContainer.querySelector('.card__image-container');
        imageContainer.style.backgroundImage = `url('${imageSrc}')`;
        
        modal.style.display = 'flex';
        
        document.body.style.overflow = 'hidden';
    }
}

function generateStars(value) {
    const numericValue = parseInt(value.replace('+', ''), 10);
    let redStars = 0;

    if (numericValue >= 500) redStars = 5;
    else if (numericValue >= 100) redStars = Math.floor(numericValue / 100);

    let starsHTML = '';
    for (let i = 0; i < 5; i++) {
        const starSrc = i < redStars ? '../img/snowflake.svg' : '../img/snowflake-transparent.svg';
        starsHTML += `<img src="${starSrc}" alt="star" class="star">`;
    }
    return starsHTML;
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

document.getElementById('closeModal').addEventListener('click', closeModal);

document.getElementById('modal').addEventListener('click', (event) => {
    if (event.target === document.getElementById('modal')) {
        closeModal();
    }
});

initializeModals();
