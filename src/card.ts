const cardValues = [
    "html",
    "css",
    "javascript",
    "typescript",
    "angular",
    "firebase",
    "git",
    "github",
];

export function createCards(fieldRef: HTMLElement, amount: number) {
    let cards = createCardPairs(amount);
    cards.forEach((value) => {
        fieldRef.innerHTML += createCard(value);
    });
}

export function createCard(value: string) {
    return `
        <button class="card">
            <div class="card__inner">
                <div class="card__face card__face--front"></div>
                <div class="card__face card__face--back">
                    ${value}
                </div>
            </div>
        </button> 
    `;
}

function createCardPairs(amount: number) {
    let pairAmount = amount / 2;
    let shuffledValues = shuffleArray([...cardValues]);
    let selectedValues = shuffledValues.slice(0, pairAmount);
    let pairs = [...selectedValues, ...selectedValues];
    return shuffleArray(pairs);
}

function shuffleArray(array: string[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    }
    return array;
}