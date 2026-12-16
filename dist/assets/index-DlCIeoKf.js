(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[`icons/Angular Icon 1.svg`,`icons/Bootstrap 1.svg`,`icons/CSS Logo 1.svg`,`icons/django Icon 1.svg`,`icons/Firebase 1.svg`,`icons/github-logo-svgrepo-com 1.svg`,`icons/Group 16.svg`,`icons/Group 17.svg`,`icons/HTML Logo 1.svg`,`icons/Node.js_logo 1.svg`,`icons/python Icon 1.svg`,`icons/Sass_Logo_Color 1.svg`,`icons/SQL 1.svg`,`icons/Terminal Logo 1.svg`,`icons/VS Code Icon 2.svg`,`icons/Clip path group.svg`,`icons/git icon 1.svg`,`icons/Javascript Logo 1.svg`],t=[`icons_bright/00_How to order icons_bowl.svg`,`icons_bright/00_How to order icons_eggs.svg`,`icons_bright/00_How to order icons_steam.svg`,`icons_bright/basket.svg`,`icons_bright/canban.svg`,`icons_bright/cherryblossom.svg`,`icons_bright/coin.svg`,`icons_bright/cook.svg`,`icons_bright/dabubble.svg`,`icons_bright/ehmapp.svg`,`icons_bright/emoji.svg`,`icons_bright/icons buttons.svg`,`icons_bright/join.svg`,`icons_bright/pokedex.svg`,`icons_bright/Poll app.svg`,`icons_bright/polloloco.svg`,`icons_bright/shark.svg`,`icons_bright/Vapp.svg`];function n(e,t,n){i(t,n).forEach(t=>{e.innerHTML+=r(t)})}function r(e){return`
    <button class="card" data-value="${e}" aria-label="Hidden card">
      <div class="card__inner">
        <div class="card__face card__face--front">
          <img src="icons/Nur pc rot-40 1.svg" alt="">
        </div>
        <div class="card__face card__face--back">
          <img src="${e}" alt="">
        </div>
      </div>
    </button> 
  `}function i(e,t){let n=o([...a(t)]).slice(0,e/2);return o([...n,...n])}function a(n){return n===`projects`?t:e}function o(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function s(e,t){return t===`projects`?`/memory/icons_bright/${e===`blue`?`chess_pawn_blue_s.svg`:`chess_pawn_orange_s.svg`}`:`/memory/icons/${e===`blue`?`label.svg`:`labelOrange.svg`}`}var c=1500,l=null,u=null,d=``,f=0,p=0,m=0,h=0,g,_=`code`,v;function y(e,t,n,r){_=r,b(e,t),g=n,e.addEventListener(`click`,x)}function b(e,t){d=t,f=0,p=0,m=0,h=e.querySelectorAll(`.card`).length/2,E()}function x(e){let t=e.target.closest(`.card`);t&&ee(t)}function ee(e){if(!(u||e.classList.contains(`is-flipped`))){if(e.classList.add(`is-flipped`),te(e),!l){l=e;return}u=e,S()}}function te(e){let t=e.dataset.value?.split(`/`).pop()?.replace(`.svg`,``);e.setAttribute(`aria-label`,t||`Revealed card`)}function S(){if(l&&u){if(l.dataset.value===u.dataset.value){w(),m++,E(),m===h&&C();return}v=setTimeout(T,c)}}function C(){g(f,p)}function w(){d===`blue`?f++:p++;let e=document.getElementById(`${d}-score`);e&&(e.textContent=String(d===`blue`?f:p))}function T(){l?.classList.remove(`is-flipped`),u?.classList.remove(`is-flipped`),l?.setAttribute(`aria-label`,`Hidden card`),u?.setAttribute(`aria-label`,`Hidden card`),E(),O()}function E(){l=null,u=null}function D(){clearTimeout(v)}function O(){d=d===`blue`?`orange`:`blue`;let e=document.querySelector(`.game-header__current-player img`);e&&(e.src=s(d,_))}function k(){return`
        <section class="start-screen">
            <div class="start-screen__content">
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
            </div>
        </section>
    `}function A(){return`
        <section class="settings">
            <div class="settings__headline">
                <h2>Settings</h2>
                <span class="settings__selection-line">
                    <span></span>
                </span>
            </div>
            <div class="settings__content">
                <div class="settings__options">
                    ${M()}
                    ${N()}
                    ${P()}
                </div>
                ${j()}
            </div>
        </section>
    `}function j(){return`
    <div class="settings__preview-area">
      <div class="settings__preview">
        <img id="theme-preview" src="/memory/icons/Frame 629.svg" alt="Game theme preview">
      </div>
      <div class="settings__preview-bar">
        <span>Game theme</span>
        <span class="settings__divider"></span>
        <span>Player</span>
        <span class="settings__divider"></span>
        <span>Board size</span>
        <button id="start-game-button">
          <img src="/memory/icons/smart_display.svg" alt="">
          <span>Start</span>
        </button>
      </div>
    </div>
  `}function M(){return`
        <div class="settings__group">
            <h3>
                <img src="/memory/icons/palette.svg" alt="palette">
                Game themes
            </h3>
            <label><input type="radio" name="theme" value="code" checked> Code vibes theme</label>
            <!-- <label><input type="radio" name="theme" value="gaming"> Gaming theme</label> -->
            <label><input type="radio" name="theme" value="projects"> DA Projects theme</label>
            <!-- <label><input type="radio" name="theme" value="food"> Foods theme</label> -->
        </div>
    `}function N(){return`
        <div class="settings__group">
            <h3>
                <img src="/memory/icons/chess_pawn-turkies.svg" alt="chess pawn">
                Choose player
            </h3>
            <label><input type="radio" name="player" value="blue" checked> Blue</label>
            <label><input type="radio" name="player" value="orange"> Orange</label>
        </div>
    `}function P(){return`
        <div class="settings__group">
            <h3>
                <img src="/memory/icons/style.svg" alt="grid">
                Board size
            </h3>
            <label><input type="radio" name="board" value="16" checked> 16 cards</label>
            <label><input type="radio" name="board" value="24"> 24 cards</label>
            <label><input type="radio" name="board" value="36"> 36 cards</label>
        </div>
    `}function F(e){return`
    <section class="game">
      ${I(e)}
      <section id="field"></section>
    </section>
  `}function I(e){let t=s(`blue`,e);return`
    <header class="game-header">
      <div class="game-header__score">
        <div class="game-header__score-player">
          <img src="${t}" alt="Blue">
          <span>Blue</span>
          <span id="blue-score">0</span>
        </div>
        <div class="game-header__score-player two">
          <img src="${s(`orange`,e)}" alt="Orange">
          <span>Orange</span>
          <span id="orange-score">0</span>
        </div>
      </div>
      <div class="game-header__current-player">
        <span>Current Player:</span>
        <div class="game-header__player-label">
          <img src="${t}" alt="Current player">
        </div>
      </div>
      <button class="game-header__exit">
        <img src="/memory/icons/move_item.svg" alt="">
        <span>Exit game</span>
      </button>
    </header>
  `}function L(){return`
        <div class="exit-overlay">
            <div class="exit-popup">
                <h3>Are you sure you want to quit the game?</h3>
                <button id="back-to-game">Back to game</button>
                <button id="confirm-exit">Exit game</button>
            </div>
        </div>
    `}function R(e,t,n=`code`){return`
    <section class="game-over ${n===`projects`?`theme--projects`:``}">
      <div class="game-over__heading">
        <h1 class="game-over__title-white" aria-hidden="true">Game over</h1>
        <h1 class="game-over__title">Game over</h1>
      </div>
      ${z(e,t,n)}
    </section>
  `}function z(e,t,n){let r=s(`blue`,n),i=s(`orange`,n);return`
    <div class="game-over__result">
      <p>Final score</p>
      <div class="game-over__score">
        <div class="game-over__score-player">
          <img src="${r}" alt="Blue">
          <span>${n===`projects`?e:`Blue ${e}`}</span>
        </div>
        <div class="game-over__score-player two">
          <img src="${i}" alt="Orange">
          <span>${n===`projects`?t:`Orange ${t}`}</span>
        </div>
      </div>
    </div>
  `}function B(e,t,n=`code`){let r=V(e,t),i=ne(r,n),a=n===`projects`?`icons_bright`:`icons`;return`
    <section class="winner winner--${r} ${n===`projects`?`theme--projects`:``}">
      ${r===`draw`?``:`<img class="winner__confetti" src="/memory/icons/Confetti.svg" alt="">`}
      <div class="winner__content">
        <p>${r===`draw`?`It's a`:`The winner is`}</p>
        <div class="winner__heading">
          <h1 class="winner__title-shadow" aria-hidden="true">
            ${r===`draw`?`DRAW`:`${r.toUpperCase()} PLAYER`}
          </h1>
          <h1>${r===`draw`?`DRAW`:`${r.toUpperCase()} PLAYER`}</h1>
        </div>
        <img class="winner__icon" src="/memory/${a}/${i}" alt="">
        <button id="back-to-start">${n===`projects`?`Home`:`Back to start`}</button>
      </div>
    </section>
  `}function V(e,t){return e===t?`draw`:e>t?`blue`:`orange`}function ne(e,t){return t===`projects`?e===`draw`?`icon_red.svg`:e===`blue`?`chess_pawn_blue.svg`:`chess_pawn_orange.svg`:e===`draw`?`scale.svg`:e===`blue`?`Player.svg`:`chess_pawn-winner.svg`}var H=1500,U=16,W=4,G=6,K=`code`;function q(){X()}function J(e,t){let n=document.getElementById(`app`);n&&(n.innerHTML=R(e,t,K),setTimeout(()=>{n.innerHTML=B(e,t,K),Y()},H))}function Y(){document.getElementById(`back-to-start`)?.addEventListener(`click`,X)}function X(){let e=document.getElementById(`app`);e&&(e.innerHTML=k(),document.getElementById(`play-button`)?.addEventListener(`click`,Z))}function Z(){D();let e=document.getElementById(`app`);e&&(e.innerHTML=A(),re())}function re(){document.querySelectorAll(`input[name="theme"]`).forEach(e=>{e.addEventListener(`change`,pe)}),document.getElementById(`start-game-button`)?.addEventListener(`click`,()=>{ae(ie(),se(),Q())})}function ie(){let e=document.querySelector(`input[name="board"]:checked`);return Number(e.value)}function ae(e,t,n){K=n;let r=document.getElementById(`app`);if(!r)return;r.innerHTML=F(n),document.querySelector(`.game`)?.classList.add(`game--${n}`),le();let i=document.getElementById(`field`);i&&oe(i,e,t,n)}function Q(){return document.querySelector(`input[name="theme"]:checked`).value}function oe(e,t,r,i){$(e,t),ce(r,i),n(e,t,i),y(e,r,J,i)}function $(e,t){let n=t===U?W:G;e.style.setProperty(`--columns`,`${n}`)}function se(){return document.querySelector(`input[name ="player"]:checked`).value}function ce(e,t){let n=document.querySelector(`.game-header__current-player img`);n&&(n.src=s(e,t))}function le(){document.querySelector(`.game-header__exit`)?.addEventListener(`click`,ue)}function ue(){document.querySelector(`.game`)?.insertAdjacentHTML(`beforeend`,L()),de()}function de(){let e=document.getElementById(`back-to-game`),t=document.getElementById(`confirm-exit`);e?.addEventListener(`click`,fe),t?.addEventListener(`click`,Z)}function fe(){document.querySelector(`.exit-overlay`)?.remove()}function pe(){let e=document.getElementById(`theme-preview`);e&&(e.src=Q()===`projects`?`/memory/icons_bright/Theme Visual.svg`:`/memory/icons/Frame 629.svg`)}q();