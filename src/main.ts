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
const SMALL_BOARD_SIZE = 16;
const SMALL_BOARD_COLUMNS = 4;
const LARGE_BOARD_COLUMNS = 6;
let currentTheme = "code";

let settings = {
  theme: "",
  player: "",
  boardSize: 0,
};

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
  restoreSettings();
}

/**
 * Restores the previously selected game settings.
 */
function restoreSettings(): void {
  if (!settings.theme) return;
  restoreOption("theme", settings.theme);
  restoreOption("player", settings.player);
  restoreOption("board", String(settings.boardSize));
}

/**
 * Restores a radio button selection and triggers its change event.
 *
 * @param name - The name of the settings option.
 * @param value - The previously selected value.
 */
function restoreOption(name: string, value: string): void {
  const input = document.querySelector<HTMLInputElement>(
    `input[name="${name}"][value="${value}"]`
  );
  if (!input) return;
  input.checked = true;
  input.dispatchEvent(new Event("change"));
}

/**
 * Binds the settings screen events.
 */
function bindSettingsEvents(): void {
  bindRadioEvents();
  let startButtonRef = document.getElementById("start-game-button");
  startButtonRef?.addEventListener("click", () => {
    showGame(getBoardSize(), getPlayer(), getTheme());
  });
}

/**
 * Binds the radio button selection events.
 */
function bindRadioEvents(): void {
  document.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach(input => {
    input.addEventListener("change", updateStartButton);
    input.addEventListener("change", updateSelectedOption);
    if (input.name === "theme") {
      input.addEventListener("change", () => updateThemePreview(input.value));
      bindThemeHover(input);
    }
  });
}

/**
 * Reads the selected board size.
 * @returns The selected number of cards.
 */
function getBoardSize(): number {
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
  settings = { theme, player, boardSize};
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
  const columns = boardSize === SMALL_BOARD_SIZE
    ? SMALL_BOARD_COLUMNS
    : LARGE_BOARD_COLUMNS;
  fieldRef.style.setProperty("--columns", `${columns}`);
}

/**
 * Reads the selected starting player.
 * @returns The selected player identifier.
 */
function getPlayer(): string {
  let playerRef = document.querySelector(
    'input[name ="player"]:checked'
  ) as HTMLInputElement;
  return playerRef.value;
}

/**
 * Enables the start button when all settings are selected.
 */
function updateStartButton(): void {
  const theme = document.querySelector('input[name="theme"]:checked');
  const player = document.querySelector('input[name="player"]:checked');
  const board = document.querySelector('input[name="board"]:checked');
  const button = document.getElementById("start-game-button") as HTMLButtonElement;

  button.disabled = !(theme && player && board);
}

/**
 * Updates the preview bar with the selected option.
 */
function updateSelectedOption(event: Event): void {
  const input = event.target as HTMLInputElement;
  const label = input.closest("label");
  const target = document.getElementById(`selected-${input.name}`);

  if (target && label) {
    target.textContent = label.textContent?.trim() ?? "";
  }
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
 * Updates the preview image to match the given theme.
 * @param theme - Theme to display.
 */
function updateThemePreview(theme: string): void {
  const preview = document.getElementById("theme-preview") as HTMLImageElement;
  if (!preview) return;
  preview.src = theme === "projects"
    ? "/Memory/icons_bright/Theme Visual.svg"
    : "/Memory/icons/Frame 629.svg";
}

/**
 * Binds the theme preview hover events.
 * @param input - Theme radio button.
 */
function bindThemeHover(input: HTMLInputElement): void {
  const label = input.closest("label");
  label?.addEventListener("mouseenter", () => updateThemePreview(input.value));
  label?.addEventListener("mouseleave", () => {
    const selected = document.querySelector<HTMLInputElement>('input[name="theme"]:checked');
    updateThemePreview(selected?.value ?? "code");
  });
}

init();