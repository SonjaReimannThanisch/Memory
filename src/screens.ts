export function renderStartScreen() {
    return `
        <section class="start-screen">
            <main>
                <div class="start-screen__headline">
                    <p>It's playtime.</p>
                    <h1>Ready to play?</h1>
                </div>
                <button class="start-screen__button" id="play-button">
                    <img src="/memory/icons/stadia_controllermini.svg" alt="Controller">
                    <span>Play</span>
                    <img src="/memory/icons/Arrow 1mini.svg" alt="arrow next">
                </button>
                <div class="start-screen__image">
                    <img src="/memory/icons/stadia_controller.svg" alt="Controller">
                </div>
            </main>
        </section>
    `;
}

export function renderSettings() {
    return `
        <section class="settings">
            <h2>Settings</h2>

            <div class="settings__group">
                <h3>Game themes</h3>
                <label>
                    <input type="radio" name="theme" value="code" checked>
                    Code theme
                </label>
                <label>
                    <input type="radio" name="theme" value="gaming">
                    Gaming theme
                </label>

                <label>
                    <input type="radio" name="theme" value="projects">
                    DA Projects theme
                </label>

                <label>
                    <input type="radio" name="theme" value="food">
                    Foods theme
                </label>
            </div>

            <h3>Choose player</h3>
            <label>
                <input type="radio" name="player" value="blue" checked>
                Blue
            </label>

            <label>
                <input type="radio" name="player" value="orange">
                Orange
            </label>

            <h3>Board Size</h3>
                <label>
                    <input type="radio" name="board" value="16"checked>
                    16 cards
                </label>

                <label>
                    <input type="radio" name="board" value="24">
                    24 cards
                </label>

                <label>
                    <input type="radio" name="board" value="36">
                    36 cards
                </label>
            <button id="start-game-button">
                Start
            </button>
        </section>
    `;
}

export function renderGame() {
    return `
        <section class="game">
            <header class="game-header">
                <div class="game-header__score-player">
                    <span>Blue</span>
                    <span id="blue-score">0</span>
                </div>

                <div class="game-header__score-player">
                    <span>Orange</span>
                    <span id="orange-score">0</span>
                </div>

                <div class="game-header__current-player">
                    Current Player
                </div>

                <button class="game-header__exit">
                    Exit Game
                </button>
            </header>

            <section id="field"></section>
        </section>
    `;
}