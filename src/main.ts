import '../styles/style.scss';
import { createCards } from "./card";

function init() {
    const fieldRef = document.getElementById("field");
    // console.log(fieldRef);
    
    if (fieldRef) {
        createCards(fieldRef, 16);
        fieldRef.addEventListener("click", (e) => {
            const card = (e.target as HTMLElement).closest(
                ".card"
            ) as HTMLButtonElement;

            if (card) {
                card.classList.toggle("is-flipped");
            }
        });
    }
}

init();

