import { renderGameOver } from "./screens";
import { getPlayerIcon } from "./main";

let firstCard: HTMLElement | null = null;
let secondCard: HTMLElement | null = null;
let currentPlayer = "";
let blueScore = 0;
let orangeScore = 0;
let matchedPairs = 0;
let totalPairs = 0;
let onGameOver: (blue: number, orange: number) => void;
let currentTheme = "code";

// export function bindCardFlip(fieldRef: HTMLElement, player: string) {
//     currentPlayer = player;
//     totalPairs = fieldRef.querySelectorAll(".card").length / 2;
//     matchedPairs = 0;
//     fieldRef.addEventListener("click", (event) => {
//         let target = event.target as HTMLElement;
//         let card = target.closest(".card") as HTMLElement | null;
//         if (card) selectCard(card);
//     });
// }

export function bindCardFlip(
    fieldRef: HTMLElement,
    player: string,
    onFinish: (blue: number, orange: number) => void,
    theme: string
): void {
    currentTheme = theme;
    resetGame(fieldRef, player);
    onGameOver = onFinish;
    fieldRef.addEventListener("click", handleCardClick);
}

function resetGame(fieldRef: HTMLElement, player: string) {
    currentPlayer = player;
    blueScore = 0;
    orangeScore = 0;
    firstCard = null;
    secondCard = null;
    matchedPairs = 0;
    totalPairs = fieldRef.querySelectorAll(".card").length / 2;
}

function handleCardClick(event: MouseEvent) {
    let target = event.target as HTMLElement;
    let card = target.closest(".card") as HTMLElement | null;
    if (card) selectCard(card);
}

function selectCard(card: HTMLElement) {
    if (secondCard || card.classList.contains("is-flipped")) return;
    if (!firstCard) {
        firstCard = card;
        card.classList.add("is-flipped");
        return;
    }
    secondCard = card;
    card.classList.add("is-flipped");
    checkCards();
}

function checkCards() {
    if (!firstCard || !secondCard) return;
    if (firstCard.dataset.value === secondCard.dataset.value) {
        addPoint();
        matchedPairs++;
        resetSelection();
        if (matchedPairs === totalPairs) endGame();
        return;
    }
    setTimeout(resetCards, 1500);
}

function endGame() {
    onGameOver(blueScore, orangeScore);
}

function addPoint() {
    currentPlayer === "blue" ? blueScore++ : orangeScore++;
    let scoreRef = document.getElementById(`${currentPlayer}-score`);
    if (scoreRef) {
        scoreRef.textContent = String(currentPlayer === "blue" ? blueScore : orangeScore);
    }
}

function resetCards() {
    firstCard?.classList.remove("is-flipped");
    secondCard?.classList.remove("is-flipped");
    resetSelection();
    switchPlayer();
}

function resetSelection() {
    firstCard = null;
    secondCard = null;
}

function switchPlayer() {
    currentPlayer = currentPlayer === "blue" ? "orange" : "blue";
    let labelRef = document.querySelector(
        ".game-header__current-player img"
    ) as HTMLImageElement;
    if (!labelRef) return;
    labelRef.src = getPlayerIcon(currentPlayer, currentTheme);
}
