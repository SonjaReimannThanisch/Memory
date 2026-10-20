import "../styles/style.scss";
import { createCards } from "./card";
import { bindCardFlip } from "./game";
import { renderExitPopup, renderGame, renderWinner, renderSettings, renderStartScreen } from "./screens";

function init() {
    // showStartScreen();
    // showGameOverPreview();
    showWinnerPreview();
}

// function showGameOverPreview() {
//     const appRef = document.getElementById("app");
//     if (!appRef) return;
//     appRef.innerHTML = renderGameOver(10, 16);
// }

function showWinnerPreview() {
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderWinner(6, 6);
}

function showStartScreen() {
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderStartScreen();
    const playButtonRef = document.getElementById("play-button");
    playButtonRef?.addEventListener("click", showSettings);
}

function showSettings() {
    console.log("showSettings läuft");
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderSettings();
    const startButtonRef = document.getElementById("start-game-button");
    startButtonRef?.addEventListener("click", () => {
        showGame(getBoardSize(), getPlayer() );
    });
}

function getBoardSize() {
    let boardRef = document.querySelector(
        'input[name ="board"]:checked'
    ) as HTMLInputElement;
    return Number(boardRef.value);
}

function showGame(boardSize: number, player: string) {
    let appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderGame();
    bindExitButton();
    let fieldRef = document.getElementById("field");
    if (!fieldRef) return;
    setupGame(fieldRef, boardSize, player);
}

function setupGame(fieldRef: HTMLElement, boardSize: number, player: string) {
    setBoardSize(fieldRef, boardSize);
    setCurrentPlayer(player);
    createCards(fieldRef, boardSize);
    bindCardFlip(fieldRef, player);
}

function setBoardSize(fieldRef: HTMLElement, boardSize: number) {
    let columns = boardSize === 16 ? 4 : 6;
    fieldRef.style.setProperty("--columns", `${columns}`);
}

function getPlayer() {
    let playerRef = document.querySelector(
        'input[name ="player"]:checked'
    ) as HTMLInputElement;
    return playerRef.value;
}

function setCurrentPlayer(player: string) {
    const labelRef = document.querySelector(
        ".game-header__current-player img"
    ) as HTMLImageElement;
    if (!labelRef) return;
    labelRef.src = player === "blue"
        ? "/memory/icons/label.svg"
        : "/memory/icons/labelOrange.svg";
}

function bindExitButton() {
    const exitRef = document.querySelector(".game-header__exit");
    exitRef?.addEventListener("click", showExitPopup);
}

function showExitPopup() {
    let gameRef = document.querySelector(".game");
    gameRef?.insertAdjacentHTML("beforeend", renderExitPopup());
    bindExitPopupButtons();
}

function bindExitPopupButtons() {
    let backRef = document.getElementById("back-to-game");
    let exitRef = document.getElementById("confirm-exit");

    backRef?.addEventListener("click", closeExitPopup);
    exitRef?.addEventListener("click", showSettings);
}

function closeExitPopup() {
    document.querySelector(".exit-overlay")?.remove();
}

init();