let firstCard: HTMLElement | null = null;
let secondCard: HTMLElement | null = null;
let currentPlayer = "";
let blueScore = 0;
let orangeScore = 0;

export function bindCardFlip(fieldRef: HTMLElement, player: string) {
    currentPlayer = player;
    fieldRef.addEventListener("click", (event) => {
        let target = event.target as HTMLElement;
        let card = target.closest(".card") as HTMLElement | null;
        if (card) selectCard(card);
    });
}

function selectCard(card: HTMLElement) {
    if (!firstCard) {
        firstCard = card;
        card.classList.add("is-flipped");
        return;
    }
    if (!secondCard && card !== firstCard) {
        secondCard = card;
        card.classList.add("is-flipped");
        checkCards();
    }
}

function checkCards() {
    if (!firstCard || !secondCard) return;
    if (firstCard.dataset.value === secondCard.dataset.value) {
        addPoint();
        resetSelection();
        return;
    }
    setTimeout(resetCards, 1500);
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
    labelRef.src = currentPlayer === "blue"
        ? "/memory/icons/label.svg"
        : "/memory/icons/labelOrange.svg";
}