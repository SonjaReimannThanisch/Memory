import "../styles/style.scss";
import { createCards } from "./card";
import { bindCardFlip, clearGameTimer } from "./game";
import {
    renderExitPopup,
    renderGame,
    renderGameOver,
    renderWinner,
    renderSettings,
    renderStartScreen
} from "./screens";
import { getPlayerIcon } from "./utils";
const GAME_OVER_DELAY = 1500;
let currentTheme = "code";

/**
 * Initialises the application by displaying the start screen.
 */
function init(): void {
    showStartScreen();
}

/**
 * Displays the game over screen followed by the final result.
 * @param blue - Final score of the blue player.
 * @param orange - Final score of the orange player.
 */
export function showGameResults(blue: number, orange: number): void {
    let appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderGameOver(blue, orange, currentTheme);
    setTimeout(() => {
        appRef.innerHTML = renderWinner(blue, orange, currentTheme);
        bindBackToStart();
    }, GAME_OVER_DELAY);
}

/**
 * Binds the button that returns to the start screen.
 */
function bindBackToStart(): void {
    let buttonRef = document.getElementById("back-to-start");
    buttonRef?.addEventListener("click", showStartScreen);
}

/**
 * Renders the start screen and binds the play button.
 */
function showStartScreen(): void {
    const appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderStartScreen();
    const playButtonRef = document.getElementById("play-button");
    playButtonRef?.addEventListener("click", showSettings);
}

/**
 * Renders the settings screen and binds its interactive controls.
 */
function showSettings(): void {
    clearGameTimer();
    let appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderSettings();
    bindSettingsEvents();
}

/**
 * Binds the theme selection and start button events.
 */
function bindSettingsEvents(): void {
    document.querySelectorAll('input[name="theme"]').forEach(input => {
        input.addEventListener("change", updateThemePreview);
    });
    let startButtonRef = document.getElementById("start-game-button");
    startButtonRef?.addEventListener("click", () => {
        showGame(getBoardSize(), getPlayer(), getTheme());
    });
}

/**
 * Reads the selected board size.
 * @returns The selected number of cards.
 */
function getBoardSize() {
    let boardRef = document.querySelector(
        'input[name="board"]:checked'
    ) as HTMLInputElement;
    return Number(boardRef.value);
}

/**
 * Renders and initialises the game with the selected settings.
 * @param boardSize - Number of cards on the board.
 * @param player - Starting player.
 * @param theme - Selected game theme.
 */
function showGame(boardSize: number, player: string, theme: string): void {
    currentTheme = theme;
    let appRef = document.getElementById("app");
    if (!appRef) return;
    appRef.innerHTML = renderGame(theme);
    document.querySelector(".game")?.classList.add(`game--${theme}`);
    bindExitButton();
    let fieldRef = document.getElementById("field");
    if (!fieldRef) return;
    setupGame(fieldRef, boardSize, player, theme);
}
/**
 * Reads the selected game theme.
 * @returns The selected theme identifier.
 */
function getTheme(): string {
    let themeRef = document.querySelector(
        'input[name="theme"]:checked'
    ) as HTMLInputElement;
    return themeRef.value;
}

/**
 * Configures the board, creates cards and binds card interactions.
 * @param fieldRef - Game board element.
 * @param boardSize - Number of cards on the board.
 * @param player - Starting player.
 * @param theme - Selected game theme.
 */
function setupGame(fieldRef: HTMLElement, boardSize: number, player: string, theme: string): void {
    setBoardSize(fieldRef, boardSize);
    setCurrentPlayer(player, theme);
    createCards(fieldRef, boardSize, theme);
    bindCardFlip(fieldRef, player, showGameResults, theme);
}

/**
 * Sets the number of grid columns based on the board size.
 * @param fieldRef - Game board element.
 * @param boardSize - Number of cards on the board.
 */
function setBoardSize(fieldRef: HTMLElement, boardSize: number): void {
    let columns = boardSize === 16 ? 4 : 6;
    fieldRef.style.setProperty("--columns", `${columns}`);
}

/**
 * Reads the selected starting player.
 * @returns The selected player identifier.
 */
function getPlayer() {
    let playerRef = document.querySelector(
        'input[name ="player"]:checked'
    ) as HTMLInputElement;
    return playerRef.value;
}

/**
 * Updates the current player in the game header.
 * @param player - Current player identifier.
 * @param theme - Selected game theme.
 */
function setCurrentPlayer(player: string, theme: string): void {
    let labelRef = document.querySelector(
        ".game-header__current-player img"
    ) as HTMLImageElement;
    if (!labelRef) return;
    labelRef.src = getPlayerIcon(player, theme);
}

/**
 * Binds the button that opens the exit confirmation popup.
 */
function bindExitButton(): void {
    let exitRef = document.querySelector(".game-header__exit");
    exitRef?.addEventListener("click", showExitPopup);
}

/**
 * Renders the exit confirmation popup and binds its buttons.
 */
function showExitPopup(): void {
    let gameRef = document.querySelector(".game");
    gameRef?.insertAdjacentHTML("beforeend", renderExitPopup());
    bindExitPopupButtons();
}

/**
 * Binds the buttons for continuing or exiting the game.
 */
function bindExitPopupButtons(): void {
    let backRef = document.getElementById("back-to-game");
    let exitRef = document.getElementById("confirm-exit");

    backRef?.addEventListener("click", closeExitPopup);
    exitRef?.addEventListener("click", showSettings);
}

/**
 * Removes the exit confirmation overlay.
 */
function closeExitPopup(): void {
    document.querySelector(".exit-overlay")?.remove();
}

/**
 * Updates the preview image to match the selected theme.
 */
function updateThemePreview(): void {
    let preview = document.getElementById("theme-preview") as HTMLImageElement;
    if (!preview) return;
    preview.src = getTheme() === "projects"
        ? "/memory/icons_bright/Theme Visual.svg"
        : "/memory/icons/Frame 629.svg";
}

init();