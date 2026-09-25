let firstCard: HTMLElement | null = null;
let secondCard: HTMLElement | null = null;

export function bindCardFlip(fieldRef: HTMLElement) {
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
    }
}