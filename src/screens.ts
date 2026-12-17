import { getPlayerIcon } from "./utils";

/**
 * Generates the HTML structure of the start screen.
 * @returns The start screen HTML.
 */
export function renderStartScreen(): string {
  return `
        <section class="start-screen">
            <div class="start-screen__content">
                <div class="start-screen__headline">
                    <p>It's playtime.</p>
                    <h1>Ready to play?</h1>
                </div>
                <button class="start-screen__button" id="play-button">
                    <img src="/Memory/icons/stadia_controllermini.svg" alt="Controller">
                    <span>Play</span>
                    <img src="/Memory/public/icons/Arrow 1mini.svg" alt="arrow next">
                </button>
                <div class="start-screen__image">
                    <img src="/Memory/icons/stadia_controller.svg" alt="Controller">
                </div>
            </div>
        </section>
    `;
}

/**
 * Generates the settings screen with its options and theme preview.
 * @returns The settings screen HTML.
 */
export function renderSettings(): string {
  return `
        <section class="settings">
            <div class="settings__headline">
                <h2>Settings</h2>
                <span class="settings__selection-line">
                    <span></span>
                </span>
            </div>
            <div class="settings__content">
                <div class="settings__options">
                    ${renderThemeSettings()}
                    ${renderPlayerSettings()}
                    ${renderBoardSettings()}
                </div>
                ${renderSettingsPreview()}
            </div>
        </section>
    `;
}

/**
 * Generates the theme preview and start button.
 * @returns The settings preview HTML.
 */
function renderSettingsPreview(): string {
  return `
    <div class="settings__preview-area">
      <div class="settings__preview">
        <img id="theme-preview" src="/Memory/icons/Frame 629.svg" alt="Game theme preview">
      </div>
      <div class="settings__preview-bar">
        <span id="selected-theme">Game theme</span>
        <span class="settings__divider"></span>
        <span id="selected-player">Player</span>
        <span class="settings__divider"></span>
        <span id="selected-board">Board size</span>
        <button id="start-game-button" disabled>
          <img src="/Memory/icons/smart_display.svg" alt="">
          <span>Start</span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Generates the available game theme options.
 * @returns The theme selection HTML.
 */
function renderThemeSettings(): string {
  return `
        <div class="settings__group">
            <h3>
                <img src="/Memory/icons/palette.svg" alt="palette">
                Game themes
            </h3>
            <label><input type="radio" name="theme" value="code"> Code vibes theme</label>
            <!-- <label><input type="radio" name="theme" value="gaming"> Gaming theme</label> -->
            <label><input type="radio" name="theme" value="projects"> DA Projects theme</label>
            <!-- <label><input type="radio" name="theme" value="food"> Foods theme</label> -->
        </div>
    `;
}

/**
 * Generates the starting player selection options.
 * @returns The player selection HTML.
 */
function renderPlayerSettings(): string {
  return `
        <div class="settings__group">
            <h3>
                <img src="/Memory/icons/chess_pawn-turkies.svg" alt="chess pawn">
                Choose player
            </h3>
            <label><input type="radio" name="player" value="blue"> Blue</label>
            <label><input type="radio" name="player" value="orange"> Orange</label>
        </div>
    `;
}

/**
 * Generates the available board size options.
 * @returns The board size selection HTML.
 */
function renderBoardSettings(): string {
  return `
        <div class="settings__group">
            <h3>
                <img src="/Memory/icons/style.svg" alt="grid">
                Board size
            </h3>
            <label><input type="radio" name="board" value="16"> 16 cards</label>
            <label><input type="radio" name="board" value="24"> 24 cards</label>
            <label><input type="radio" name="board" value="36"> 36 cards</label>
        </div>
    `;
}

/**
 * Generates the game screen.
 * @param theme - Selected game theme.
 * @returns The game screen HTML.
 */
export function renderGame(theme: string): string {
  return `
    <section class="game">
      ${renderGameHeader(theme)}
      <section id="field"></section>
    </section>
  `;
}

/**
 * Generates the game header with scores and player controls.
 * @param theme - Selected game theme.
 * @returns The game header HTML.
 */
function renderGameHeader(theme: string): string {
  const blueIcon = getPlayerIcon("blue", theme);
  const orangeIcon = getPlayerIcon("orange", theme);

  return `
    <header class="game-header">
      <div class="game-header__score">
        <div class="game-header__score-player">
          <img src="${blueIcon}" alt="Blue">
          <span>Blue</span>
          <span id="blue-score">0</span>
        </div>
        <div class="game-header__score-player two">
          <img src="${orangeIcon}" alt="Orange">
          <span>Orange</span>
          <span id="orange-score">0</span>
        </div>
      </div>
      <div class="game-header__current-player">
        <span>Current Player:</span>
        <div class="game-header__player-label">
          <img src="${blueIcon}" alt="Current player">
        </div>
      </div>
      <button class="game-header__exit">
        <img src="/Memory/icons/move_item.svg" alt="">
        <span>Exit game</span>
      </button>
    </header>
  `;
}

/**
 * Generates the exit confirmation popup.
 * @returns The exit popup HTML.
 */
export function renderExitPopup(): string {
  return `
        <div class="exit-overlay">
            <div class="exit-popup">
                <h3>Are you sure you want to quit the game?</h3>
                <button id="back-to-game">Back to game</button>
                <button id="confirm-exit">Exit game</button>
            </div>
        </div>
    `;
}

/**
 * Generates the game over screen.
 * @param blue - Final score of the blue player.
 * @param orange - Final score of the orange player.
 * @param theme - Selected game theme.
 * @returns The game over screen HTML.
 */
export function renderGameOver(blue: number, orange: number, theme: string = "code"): string {
  return `
    <section class="game-over ${theme === "projects" ? "theme--projects" : ""}">
      <div class="game-over__heading">
        <h1 class="game-over__title-white" aria-hidden="true">Game over</h1>
        <h1 class="game-over__title">Game over</h1>
      </div>
      ${renderFinalScore(blue, orange, theme)}
    </section>
  `;
}

/**
 * Generates the final score display.
 * @param blue - Final score of the blue player.
 * @param orange - Final score of the orange player.
 * @param theme - Selected game theme.
 * @returns The final score HTML.
 */
function renderFinalScore(blue: number, orange: number, theme: string): string {
  const blueIcon = getPlayerIcon("blue", theme);
  const orangeIcon = getPlayerIcon("orange", theme);

  return `
    <div class="game-over__result">
      <p>Final score</p>
      <div class="game-over__score">
        <div class="game-over__score-player">
          <img src="${blueIcon}" alt="Blue">
          <span>${theme === "projects" ? blue : `Blue ${blue}`}</span>
        </div>
        <div class="game-over__score-player two">
          <img src="${orangeIcon}" alt="Orange">
          <span>${theme === "projects" ? orange : `Orange ${orange}`}</span>
        </div>
      </div>
    </div>
  `;
}

/**
 * Determines the winner and generates the final result screen.
 * @param blue - Final score of the blue player.
 * @param orange - Final score of the orange player.
 * @param theme - Selected game theme.
 * @returns The winner or draw screen HTML.
 */
export function renderWinner(blue: number, orange: number, theme: string = "code"): string {
  const winner = getWinner(blue, orange);
  const icon = getWinnerIcon(winner, theme);
  const iconPath = theme === "projects" ? "icons_bright" : "icons";

  return `
    <section class="winner winner--${winner} ${theme === "projects" ? "theme--projects" : ""}">
      ${winner !== "draw" ? '<img class="winner__confetti" src="/Memory/icons/Confetti.svg" alt="">' : ""}
      <div class="winner__content">
        <p>${winner === "draw" ? "It's a" : "The winner is"}</p>
        <div class="winner__heading">
          <h1 class="winner__title-shadow" aria-hidden="true">
            ${winner === "draw" ? "DRAW" : `${winner.toUpperCase()} PLAYER`}
          </h1>
          <h1>${winner === "draw" ? "DRAW" : `${winner.toUpperCase()} PLAYER`}</h1>
        </div>
        <img class="winner__icon" src="/Memory/${iconPath}/${icon}" alt="">
        <button id="back-to-start">${theme === "projects" ? "Home" : "Back to start"}</button>
      </div>
    </section>
  `;
}

/**
 * Determines the winner based on the final scores.
 * @param blue - Final score of the blue player.
 * @param orange - Final score of the orange player.
 * @returns The winner identifier.
 */
function getWinner(blue: number, orange: number): string {
  if (blue === orange) return "draw";
  return blue > orange ? "blue" : "orange";
}

/**
 * Resolves the winner icon for the selected theme.
 * @param winner - Winner identifier.
 * @param theme - Selected game theme.
 * @returns The corresponding icon filename.
 */
function getWinnerIcon(winner: string, theme: string): string {
  if (theme === "projects") {
    if (winner === "draw") return "icon_red.svg";
    return winner === "blue" ? "chess_pawn_blue.svg" : "chess_pawn_orange.svg";
  }
  if (winner === "draw") return "scale.svg";
  return winner === "blue" ? "Player.svg" : "chess_pawn-winner.svg";
}