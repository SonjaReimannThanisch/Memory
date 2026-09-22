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

export function createCards(fieldRef: HTMLElement, amount: number)  {
    const cards = createCardPairs();

    cards.forEach(value => {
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

function createCardPairs() {
    return [...cardValues, ...cardValues];
}