const cardValues = [
    "icons/Angular Icon 1.svg",
    "icons/Bootstrap 1.svg",
    "icons/CSS Logo 1.svg",
    "icons/django Icon 1.svg",
    "icons/Firebase 1.svg",
    "icons/github-logo-svgrepo-com 1.svg",
    "icons/Group 16.svg",
    "icons/Group 17.svg",
    "icons/HTML Logo 1.svg",
    "icons/Node.js_logo 1.svg",
    "icons/python Icon 1.svg",
    "icons/Sass_Logo_Color 1.svg",
    "icons/SQL 1.svg",
    "icons/Terminal Logo 1.svg",
    "icons/VS Code Icon 2.svg",
    "icons/Clip path group.svg",
    "icons/git icon 1.svg",
    "icons/Javascript Logo 1.svg",
];

export function createCards(fieldRef: HTMLElement, amount: number) {
    let cards = createCardPairs(amount);
    cards.forEach((value) => {
        fieldRef.innerHTML += createCard(value);
    });
}

export function createCard(value: string) {
    return `
        <button class="card" data-value="${value}">
            <div class="card__inner">
                <div class="card__face card__face--front">
                    <img src="icons/Nur pc rot-40 1.svg" alt="">
                </div>
                <div class="card__face card__face--back">
                    <img src="${value}" alt="">
                </div>
            </div>
        </button> 
    `;
}

function createCardPairs(amount: number) {
    let values = shuffleArray([...cardValues]);
    let selected = values.slice(0, amount / 2);
    return shuffleArray([...selected, ...selected]);
}

function shuffleArray(array: string[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    }
    return array;
}