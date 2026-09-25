import "../styles/style.scss";
import { createCards } from "./card";
import { bindCardFlip } from "./game";
import { renderGame, renderSettings, renderStartScreen } from "./screens";

function init() {
    showStartScreen();
}

function showStartScreen() {
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderStartScreen();
    const playButtonRef = document.getElementById("play-button");
    playButtonRef?.addEventListener("click", showSettings);
}

function showSettings() {
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderSettings();
    const startButtonRef = document.getElementById("start-game-button");
    startButtonRef?.addEventListener("click", showGame);
}

function showGame() {
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderGame();
    const fieldRef = document.getElementById("field");
    if (fieldRef) {
        createCards(fieldRef, 16);
        bindCardFlip(fieldRef);
    }
}

init();