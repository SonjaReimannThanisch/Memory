const  CARD_VALUES = [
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

const PROJECT_VALUES = [
    "icons_bright/00_How to order icons_bowl.svg",
    "icons_bright/00_How to order icons_eggs.svg",
    "icons_bright/00_How to order icons_steam.svg",
    "icons_bright/basket.svg",
    "icons_bright/canban.svg",
    "icons_bright/cherryblossom.svg",
    "icons_bright/coin.svg",
    "icons_bright/cook.svg",
    "icons_bright/dabubble.svg",
    "icons_bright/ehmapp.svg",
    "icons_bright/emoji.svg",
    "icons_bright/icons buttons.svg",
    "icons_bright/join.svg",
    "icons_bright/pokedex.svg",
    "icons_bright/Poll app.svg",
    "icons_bright/polloloco.svg",
    "icons_bright/shark.svg",
    "icons_bright/Vapp.svg",
];

/**
 * Creates and renders the cards on the game board.
 * @param fieldRef - Game board element.
 * @param amount - Number of cards to create.
 * @param theme - Selected game theme.
 */
export function createCards(fieldRef: HTMLElement, amount: number, theme: string): void {
    const cards = createCardPairs(amount, theme);
    cards.forEach((value) => {
        fieldRef.innerHTML += createCard(value);
    });
}

/**
 * Generates the HTML structure of a single card.
 * @param value - Image path of the card.
 * @returns The generated card HTML.
 */
export function createCard(value: string): string {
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

/**
 * Creates matching card pairs and shuffles their order.
 * @param amount - Total number of cards.
 * @param theme - Selected game theme.
 * @returns An array of shuffled card pairs.
 */
function createCardPairs(amount: number, theme: string): string[] {
    const values = shuffleArray([...getCardValues(theme)]);
    const selected = values.slice(0, amount / 2);
    return shuffleArray([...selected, ...selected]);
}

/**
 * Retrieves the card image paths for the selected theme.
 * @param theme - Selected game theme.
 * @returns An array of theme-specific image paths.
 */
function getCardValues(theme: string): string[] {
    return theme === "projects" ? PROJECT_VALUES : CARD_VALUES;
}

/**
 * Shuffles an array in place using the Fisher-Yates algorithm.
 * @param array - Array to shuffle.
 * @returns The shuffled array.
 */
function shuffleArray(array: string[]): string[] {
    for (let i = array.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [array[i], array[randomIndex]] = [array[randomIndex], array[i]];
    }
    return array;
}

