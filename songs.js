<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#090809">

<title>Taninfy | Music</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">


<style>
  /* ================================
   FULL MUSIC PLAYER — NOW PLAYING
================================ */

.full-player {
  position: fixed;
  inset: 0;
  z-index: 99999;
  overflow: hidden;

  background:
    radial-gradient(70% 55% at 82% 4%, rgba(95, 17, 45, .52) 0%, rgba(95, 17, 45, 0) 62%),
    radial-gradient(70% 55% at 0% 100%, rgba(84, 16, 40, .45) 0%, rgba(84, 16, 40, 0) 64%),
    radial-gradient(55% 45% at 100% 72%, rgba(76, 14, 36, .34) 0%, rgba(76, 14, 36, 0) 65%),
    #070607;

  display: flex;
  align-items: center;
  justify-content: center;

  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  transition:
    opacity .28s ease,
    visibility .28s ease;
}

.full-player.active {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

/* subtle abstract wine shapes */
.full-player::before,
.full-player::after {
  content: "";
  position: absolute;
  pointer-events: none;
  filter: blur(.2px);
}

.full-player::before {
  width: 52vw;
  height: 48vh;
  right: -17vw;
  top: -25vh;
  border-radius: 50%;
  background: rgba(105, 18, 49, .28);
  transform: rotate(-26deg);
}

.full-player::after {
  width: 55vw;
  height: 46vh;
  left: -24vw;
  bottom: -25vh;
  border-radius: 50%;
  background: rgba(83, 14, 38, .25);
  transform: rotate(25deg);
}

.full-player-content {
  width: min(86vw, 760px);
  height: 100%;
  padding: 0 0 38px;
  text-align: center;
  position: relative;
  z-index: 2;

  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* TOP BAR */

.full-player-topbar {
  position: absolute;
  top: 24px;
  left: 30px;
  right: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  direction: ltr;
  z-index: 10;
}

.full-player-close,
.full-player-more {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: rgba(255,255,255,.92);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform .18s ease, color .18s ease;
}

.full-player-close {
  font-size: 39px;
  font-family: Arial, sans-serif;
  font-weight: 200;
  line-height: .5;
  padding: 0 0 11px;
}

.full-player-more {
  font-size: 25px;
  letter-spacing: 4px;
  line-height: 1;
  padding-bottom: 10px;
}

.full-player-close:hover,
.full-player-more:hover {
  background: transparent;
  border-color: transparent;
  color: #fff;
  transform: scale(1.08);
}

.full-player-more:active,
.full-player-close:active {
  transform: scale(.94);
}

/* COVER */

.full-cover-wrap {
  width: min(72vw, 620px);
  aspect-ratio: 1 / 1;
  margin: 0 auto 42px;

  border-radius: 28px;
  overflow: hidden;

  box-shadow: 0 28px 80px rgba(0,0,0,.58);
}

.full-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* TITLE + ARTIST */

.full-song-info {
  width: 100%;
}

.full-song-info h1 {
  color: #f8f0f1;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(25px, 4vw, 39px);
  line-height: 1.2;
  font-weight: 400;
  letter-spacing: .2px;
  margin: 0 0 10px;
}

.full-song-info p {
  color: #a94d68;
  font-family: Arial, sans-serif;
  font-size: clamp(13px, 2vw, 18px);
  font-weight: 500;
  letter-spacing: 7px;
  text-transform: uppercase;
  margin: 0 0 42px;
}

/* PROGRESS */

.full-progress-area {
  width: 100%;
  direction: ltr;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;

  color: rgba(255,255,255,.78);
  font-family: Arial, sans-serif;
  font-size: 14px;
}

#fullProgress {
  width: 100%;
  min-width: 0;
  appearance: none;
  direction: ltr;
  height: 4px;
  background: linear-gradient(
    to right,
    #d47791 0%,
    #d47791 var(--progress, 0%),
    rgba(255,255,255,.18) var(--progress, 0%),
    rgba(255,255,255,.18) 100%
  );
  border-radius: 10px;
  cursor: pointer;
  outline: none;
}

#fullProgress::-webkit-slider-thumb {
  appearance: none;
  width: 23px;
  height: 23px;
  border: 0;
  border-radius: 50%;
  background: #f8eff1;
  box-shadow: 0 0 0 1px rgba(255,255,255,.08);
  cursor: pointer;
}

#fullProgress::-moz-range-thumb {
  width: 23px;
  height: 23px;
  border: 0;
  border-radius: 50%;
  background: #f8eff1;
  cursor: pointer;
}

/* MAIN CONTROLS */

.full-controls {
  width: 100%;
  direction: ltr;
  display: grid;
  grid-template-columns: 1fr 1fr 1.45fr 1fr 1fr;
  align-items: center;
  justify-items: center;
  margin-top: 42px;
  gap: 12px;
}

.full-control-btn,
.full-play-btn {
  border: 0;
  background: transparent;
  color: #f8eff1;
  cursor: pointer;
  transition: transform .18s ease, color .18s ease, background .18s ease;
}

.full-control-btn {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 31px;
  font-family: Arial, sans-serif;
}

.full-control-btn:hover {
  transform: scale(1.1);
}

.full-control-btn.active {
  color: #d9879f;
  background: transparent;
  box-shadow: none;
  text-shadow: 0 0 14px rgba(180,60,90,.5);
}

.full-play-btn {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  background: rgba(74, 12, 34, .58);
  border: 1px solid rgba(155, 45, 79, .55);
  color: #f8eff1;
  font-size: 31px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 0 0 1px rgba(90,20,45,.16),
    0 12px 35px rgba(0,0,0,.25);
}

.full-play-btn:hover {
  transform: scale(1.06);
  background: rgba(95, 16, 44, .72);
}

/* hide the secondary pills — the reference player is clean */
.full-extra-controls {
  display: none !important;
}

@media (max-width: 700px) {
  .full-player-content {
    width: 82vw;
    padding: 0 0 24px;
  }

  .full-player-topbar {
    top: 24px;
    left: 28px;
    right: 28px;
  }

  .full-cover-wrap {
    width: 82vw;
    max-width: 620px;
    margin-bottom: 40px;
    border-radius: 27px;
  }

  .full-song-info h1 {
    font-size: clamp(23px, 6.3vw, 32px);
  }

  .full-song-info p {
    font-size: 13px;
    letter-spacing: 6px;
    margin-bottom: 38px;
  }

  .full-progress-area {
    gap: 12px;
    font-size: 13px;
  }

  #fullProgress::-webkit-slider-thumb {
    width: 22px;
    height: 22px;
  }

  .full-controls {
    margin-top: 40px;
    gap: 3px;
  }

  .full-control-btn {
    width: 48px;
    height: 48px;
    font-size: 28px;
  }

  .full-play-btn {
    width: 88px;
    height: 88px;
    font-size: 29px;
  }
}

/* Desktop/laptop height fix: keep the full cover completely visible */
@media (min-width: 701px) and (max-height: 850px) {
  .full-player-content {
    width: min(82vw, 700px);
    height: 100dvh;
    padding: 74px 0 24px;
    justify-content: flex-start;
    overflow-y: auto;
    scrollbar-width: none;
  }

  .full-player-content::-webkit-scrollbar {
    display: none;
  }

  .full-cover-wrap {
    width: min(58vh, 560px, 70vw);
    margin-bottom: 28px;
  }

  .full-song-info p {
    margin-bottom: 28px;
  }

  .full-controls {
    margin-top: 28px;
  }
}

@media (min-width: 701px) and (max-height: 700px) {
  .full-player-content {
    padding-top: 62px;
    padding-bottom: 18px;
  }

  .full-cover-wrap {
    width: min(48vh, 470px, 65vw);
    margin-bottom: 20px;
  }

  .full-song-info h1 {
    font-size: 30px;
    margin-bottom: 6px;
  }

  .full-song-info p {
    font-size: 14px;
    margin-bottom: 20px;
  }

  .full-controls {
    margin-top: 20px;
  }

  .full-control-btn {
    width: 50px;
    height: 50px;
    font-size: 28px;
  }

  .full-play-btn {
    width: 76px;
    height: 76px;
    font-size: 28px;
  }
}

:root {
  --bg: #090809;
  --panel: #141114;
  --wine: #641d30;
  --wine2: #8d3048;
  --pink: #d08a9b;
  --text: #f5eff0;
  --muted: #a59a9d;
  --line: rgba(255,255,255,.09);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: "Vazirmatn", Tahoma, sans-serif;
  line-height: 1.8;
}

button, input, select, textarea {
  font: inherit;
}

button, a {
  -webkit-tap-highlight-color: transparent;
}

button {
  cursor: pointer;
}

a {
  color: inherit;
  text-decoration: none;
}

.wrap {
  width: min(1100px, calc(100% - 40px));
  margin: auto;
}

/* HEADER */

header {
  height: 76px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--line);
  background: rgba(9,8,9,.94);
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(15px);
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 800;
  direction: ltr;
}

.brand-mark {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid #8d3048;
  border-radius: 50%;
  color: var(--pink);
  background: #211017;
}

.brand-name {
  color: var(--pink);
}

.menu-toggle {
  width: 44px;
  height: 44px;
  border: 1px solid rgba(208,138,155,.25);
  border-radius: 8px;
  background: #151014;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.menu-toggle span {
  width: 20px;
  height: 1px;
  background: var(--pink);
}

/* DROPDOWN MENU */

.menu-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.65);
  opacity: 0;
  visibility: hidden;
  transition: .25s;
  z-index: 40;
}

.side-menu {
  position: fixed;
  top: 0;
  right: 0;
  height: 100dvh;
  width: min(330px, 86vw);
  padding: 28px;
  background: #100c0f;
  border-left: 1px solid rgba(208,138,155,.25);
  transform: translateX(105%);
  transition: transform .3s ease;
  z-index: 50;
  display: flex;
  flex-direction: column;
}

body.menu-open .side-menu {
  transform: translateX(0);
}

body.menu-open .menu-overlay {
  opacity: 1;
  visibility: visible;
}

body.menu-open {
  overflow: hidden;
}

.menu-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--line);
  direction: ltr;
}

.menu-label {
  color: var(--pink);
  font-size: 11px;
  letter-spacing: 2px;
}

.menu-close {
  width: 35px;
  height: 35px;
  color: var(--pink);
  background: transparent;
  border: 1px solid rgba(208,138,155,.3);
  font-size: 25px;
}

.menu-profile {
  display: flex;
  align-items: center;
  gap: 13px;
  margin: 22px 0 2px;
  padding: 13px 12px;
  border: 1px solid rgba(213,160,173,.14);
  border-radius: 13px;
  background: linear-gradient(145deg, rgba(129,26,53,.15), rgba(255,255,255,.025));
  direction: ltr;
}
.menu-profile img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(213,160,173,.35);
  flex: 0 0 auto;
}
.menu-profile-info {
  min-width: 0;
  text-align: left;
}
.menu-profile-info strong,
.menu-profile-info span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-profile-info strong {
  color: #f8f1f3;
  font-size: 13px;
}
.menu-profile-info span {
  color: #c98193;
  font-size: 10px;
  margin-top: 2px;
}

.menu-links {
  display: flex;
  flex-direction: column;
  margin-top: 18px;
}

.menu-links a {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 17px 2px;
  direction: ltr;
  border-bottom: 1px solid rgba(208,138,155,.17);
  color: #e9dfe2;
  font-size: 14px;
  transition: .2s;
}

.menu-links a:hover {
  color: var(--pink);
  padding-left: 10px;
}

.menu-icon {
  width: 25px;
  height: 25px;
  display: grid;
  place-items: center;
  color: var(--pink);
  font-size: 19px;
}

.menu-footer {
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  color: #81747a;
  font-size: 10px;
  letter-spacing: 2px;
  direction: ltr;
}

/* FAVORITE ARTISTS + PLAYER ACTIONS */
.artist-profile-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.artist-favorite-btn {
  width: 42px;
  height: 42px;
  border: 1px solid rgba(213,160,173,.18);
  border-radius: 50%;
  background: rgba(255,255,255,.025);
  color: #f8f1f3;
  font-size: 23px;
  display: grid;
  place-items: center;
  transition: .2s ease;
}

.artist-favorite-btn:hover {
  background: rgba(129,26,53,.18);
  border-color: rgba(213,160,173,.35);
  transform: scale(1.05);
}

.artist-favorite-btn.active {
  color: #ef8da7;
  text-shadow: 0 0 14px rgba(239,141,167,.35);
}

.favorite-artist-row {
  display: grid;
  grid-template-columns: 58px 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 13px 8px;
  border-bottom: 1px solid rgba(213,160,173,.08);
}

.favorite-artist-row img {
  width: 58px;
  height: 58px;
  border-radius: 10px;
  object-fit: cover;
  background: #21141a;
}

.favorite-artist-row strong,
.favorite-artist-row span {
  display: block;
}

.favorite-artist-row span {
  color: var(--muted);
  font-size: 11px;
  margin-top: 3px;
}

.favorite-artist-open {
  border: 0;
  background: transparent;
  color: #f8f1f3;
  text-align: right;
  cursor: pointer;
}

.favorite-artist-remove {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(213,160,173,.12);
  background: transparent;
  color: #ef8da7;
  font-size: 20px;
}

.full-player-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 22px;
  direction: ltr;
}

.full-action-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(213,160,173,.16);
  background: rgba(255,255,255,.025);
  color: #f8f1f3;
  font-size: 25px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: .2s ease;
}

.full-action-btn:hover {
  transform: scale(1.07);
  background: rgba(129,26,53,.18);
}

.full-action-btn.active {
  color: #ef8da7;
  border-color: rgba(239,141,167,.3);
  text-shadow: 0 0 14px rgba(239,141,167,.35);
}

.playlist-picker-overlay {
  position: fixed;
  inset: 0;
  z-index: 100001;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0,0,0,.65);
}

.playlist-picker-overlay.active {
  display: flex;
}

.playlist-picker {
  width: min(420px, 92vw);
  max-height: 78vh;
  overflow: auto;
  padding: 22px;
  border: 1px solid rgba(213,160,173,.16);
  border-radius: 16px;
  background: linear-gradient(145deg,#181015,#0e0b0d);
  box-shadow: 0 25px 80px rgba(0,0,0,.5);
}

.playlist-picker h3 {
  margin: 0 0 5px;
}

.playlist-picker p {
  color: var(--muted);
  font-size: 12px;
  margin: 0 0 17px;
}

.playlist-picker-list {
  display: grid;
  gap: 8px;
}

.playlist-picker-item {
  width: 100%;
  border: 1px solid rgba(213,160,173,.12);
  border-radius: 10px;
  padding: 12px 14px;
  background: rgba(255,255,255,.025);
  color: #f8f1f3;
  text-align: right;
}

.playlist-picker-item:hover {
  background: rgba(129,26,53,.18);
  border-color: rgba(213,160,173,.3);
}

.playlist-picker-new {
  margin-top: 13px;
  width: 100%;
  border: 1px dashed rgba(213,160,173,.24);
  border-radius: 10px;
  padding: 12px;
  background: transparent;
  color: var(--pink);
}

.playlist-picker-close {
  margin-top: 8px;
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--muted);
  padding: 8px;
}

@media (max-width: 700px) {
  .favorite-artist-row {
    grid-template-columns: 48px 1fr auto;
  }
  .favorite-artist-row img {
    width: 48px;
    height: 48px;
  }
  .full-player-actions {
    margin-top: 18px;
  }
}

/* PAGE SYSTEM */

.page {
  display: none;
  min-height: calc(100vh - 76px);
  padding: 50px 0 100px;
  animation: appear .25s ease;
}

.page.active {
  display: block;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-heading {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}

.page-heading small {
  color: var(--pink);
  letter-spacing: 2px;
  direction: ltr;
  display: block;
}

.page-heading h1 {
  font-size: 35px;
  margin: 8px 0 0;
}

/* HOME PAGE */

.hero {
  min-height: 540px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 30px;
  padding-top: 40px;
  padding-bottom: 50px;
}

.eyebrow {
  color: var(--pink);
  font-size: 12px;
  letter-spacing: 2px;
  margin-bottom: 18px;
}

.hero h1 {
  font-size: clamp(42px, 5vw, 65px);
  line-height: 1.3;
  margin: 0 0 20px;
  letter-spacing: -1px;
}

.hero h1 em {
  font-style: normal;
  color: var(--pink);
}

.hero p {
  max-width: 440px;
  color: var(--muted);
  line-height: 2.2;
  font-size: 14px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 25px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 22px;
  border-radius: 6px;
  border: 1px solid transparent;
  font-size: 13px;
  transition: .2s;
}

.btn-primary {
  background: linear-gradient(135deg, #8d3048, #541728);
  border-color: #9a3b54;
  color: white;
}

.btn-primary:hover {
  filter: brightness(1.2);
  transform: translateY(-2px);
}

.btn-secondary {
  background: #151114;
  border-color: var(--line);
  color: #e5d9dd;
}

.visual {
  height: 400px;
  display: grid;
  place-items: center;
  position: relative;
}

.orbit {
  width: 330px;
  height: 330px;
  border: 1px solid rgba(208,138,155,.22);
  border-radius: 50%;
  display: grid;
  place-items: center;
  position: absolute;
}

.orbit::before {
  content: "";
  position: absolute;
  inset: 25px;
  border: 1px solid rgba(208,138,155,.16);
  border-radius: 50%;
}

.disc {
  width: 245px;
  height: 245px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 40% 35%, #552034, #1b0e14 60%, #090809);
  box-shadow: 0 0 80px rgba(100,29,48,.3);
  animation: rotateDisc 30s linear infinite;
}

@keyframes rotateDisc {
  to { transform: rotate(360deg); }
}

.wave {
  display: flex;
  align-items: center;
  gap: 6px;
}

.wave span {
  width: 4px;
  height: var(--h);
  border-radius: 5px;
  background: linear-gradient(to top, #641d30, #e3a2b3);
}

.visual-label {
  position: absolute;
  bottom: 25px;
  left: 0;
  background: #151114;
  border: 1px solid rgba(208,138,155,.2);
  padding: 10px 15px;
  color: var(--pink);
  font-size: 11px;
}

/* MUSIC MIXES */

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin-bottom: 22px;
}

.section-title h2 {
  margin: 0;
  font-size: 23px;
}

.section-title p {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 12px;
}

.mix-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.mix {
  min-height: 155px;
  padding: 22px;
  background: linear-gradient(145deg, #21141a, #100d0f);
  border: 1px solid var(--line);
  border-radius: 8px;
  transition: .2s;
}

.mix:hover {
  border-color: #8d3048;
  transform: translateY(-3px);
}

.mix small {
  color: var(--pink);
  font-size: 11px;
}

.mix h3 {
  margin: 20px 0 5px;
  font-size: 19px;
}

.mix p {
  color: var(--muted);
  font-size: 12px;
  margin: 0;
}

/* TRACKS */

.tracks {
  margin-top: 55px;
  padding-bottom: 40px;
}

.track {
  display: grid;
  grid-template-columns: 40px 1fr auto auto;
  align-items: center;
  gap: 15px;
  padding: 15px 10px;
  border-bottom: 1px solid var(--line);
}

.track-number {
  color: #83747a;
  font-size: 12px;
}

.track-info strong {
  display: block;
  font-size: 13px;
  font-weight: 500;
}

.track-info span {
  color: var(--muted);
  font-size: 11px;
}

.track button {
  width: 35px;
  height: 35px;
  background: transparent;
  color: var(--pink);
  border: 1px solid var(--line);
  border-radius: 50%;
}

.heart-btn.active {
  color: #f08ca8;
}

/* OTHER PAGES */

.panel {
  background: linear-gradient(145deg, #191216, #100d0f);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 25px;
  margin-bottom: 18px;
}

.panel h2 {
  font-size: 19px;
  margin-top: 0;
}

.panel p {
  color: var(--muted);
  font-size: 13px;
}

.form {
  display: grid;
  gap: 15px;
}

.field {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid rgba(208,138,155,.2);
  border-radius: 6px;
  background: #0d0a0c;
  color: var(--text);
  outline: none;
}

.field:focus {
  border-color: var(--wine2);
}

textarea.field {
  min-height: 130px;
  resize: vertical;
}

.form-status {
  color: var(--pink);
  font-size: 12px;
}

.form-note {
  color: var(--muted);
  font-size: 12px;
}

.list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid var(--line);
}

.list-item strong {
  display: block;
  font-size: 13px;
}

.list-item span {
  color: var(--muted);
  font-size: 11px;
}

.remove-btn {
  background: transparent;
  color: var(--pink);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 5px 12px;
}

.back-btn {
  background: transparent;
  border: 1px solid rgba(208,138,155,.3);
  color: var(--pink);
  padding: 10px 16px;
  border-radius: 5px;
  margin-bottom: 25px;
}

/* FOOTER */

footer {
  border-top: 1px solid var(--line);
  padding: 25px 0;
  color: #81767a;
  font-size: 11px;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  align-items: center;
}

/* MINI PLAYER */

.player {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 30;
  background: rgba(15, 12, 14, 0.96);
  border-top: 1px solid rgba(179, 90, 112, 0.25);
  padding: 9px 0;
  backdrop-filter: blur(15px);
}

.player.visible {
  display: block;
}

.player-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.now-playing-wrap {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
  flex: 1;
}

.mini-player-cover {
  width: 42px;
  height: 42px;
  min-width: 42px;
  border-radius: 7px;
  object-fit: cover;
  display: none;
  background: #21141a;
  border: 1px solid rgba(213,160,173,.18);
  box-shadow: 0 4px 18px rgba(0,0,0,.25);
}

.mini-player-cover.has-cover {
  display: block;
}

.now-playing {
  min-width: 0;
}

.now-playing strong,
.now-playing span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.now-playing strong {
  display: block;
  font-size: 11px;
}

.now-playing span {
  color: var(--muted);
  font-size: 10px;
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 15px;
}

.player-controls button {
  background: transparent;
  border: 0;
  color: var(--pink);
  font-size: 17px;
}

.player-controls .play-main {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--wine2);
  color: white;
  position: relative;
  display: grid;
  place-items: center;
  padding: 0;
}

.buffer-ring {
  position: absolute;
  inset: -2px;
  width: 38px;
  height: 38px;
  transform: rotate(-90deg);
  pointer-events: none;
  opacity: 0;
  transition: opacity .2s ease;
}

.buffer-ring-bg,
.buffer-ring-progress {
  fill: none;
  stroke-width: 2;
}

.buffer-ring-bg {
  stroke: rgba(255,255,255,.16);
}

.buffer-ring-progress {
  stroke: #fff;
  stroke-linecap: round;
  stroke-dasharray: 106.81;
  stroke-dashoffset: 106.81;
  transition: stroke-dashoffset .12s linear;
}

.player.is-buffering .buffer-ring {
  opacity: 1;
}

.play-icon {
  position: relative;
  z-index: 1;
  line-height: 1;
}

.player-controls .play-main:disabled {
  opacity: .75;
  cursor: wait;
}

.player-label {
  color: #8f8086;
  font-size: 10px;
  direction: ltr;
}


/* AUTH + PROFILE */
.auth-panel { max-width: 560px; margin-inline: auto; text-align: center; }
.auth-mark { width: 54px; height: 54px; border-radius: 50%; margin: 0 auto 18px; display:grid; place-items:center; background: linear-gradient(145deg, #3b1724, #160c11); border:1px solid rgba(208,138,155,.35); color: var(--pink); font-family: Georgia, serif; font-size: 24px; }
.auth-panel p { max-width: 430px; margin: 0 auto 20px; line-height: 1.9; }
.google-btn { width: 100%; }
.signed-user { margin-top: 20px; padding: 12px; border: 1px solid var(--line); border-radius: 8px; display:flex; align-items:center; gap:12px; text-align:left; }
.signed-user img { width:40px; height:40px; border-radius:50%; object-fit:cover; border:1px solid rgba(208,138,155,.35); }
.signed-user div { flex:1; min-width:0; }
.signed-user strong, .signed-user span { display:block; }
.signed-user span { color:var(--muted); font-size:10px; margin-top:3px; }
.profile-card { grid-template-columns: auto 1fr; align-items:center; gap:20px; background: radial-gradient(circle at 15% 15%, rgba(112,35,60,.18), transparent 38%), linear-gradient(145deg,#191216,#100d0f); }
.profile-avatar-wrap { width:92px; height:92px; border-radius:50%; padding:3px; background:linear-gradient(135deg,var(--wine2),var(--pink)); }
.profile-avatar { width:100%; height:100%; border-radius:50%; object-fit:cover; display:block; border:3px solid #120d0f; }
.profile-main { min-width:0; }
.profile-kicker { color:var(--pink); font-size:9px; letter-spacing:2px; }
.profile-main h2 { margin:5px 0 3px; }
.profile-main p { margin:0; color:var(--pink); font-size:12px; }
.profile-details { grid-column:1 / -1; display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:5px; }
.profile-details div { border-top:1px solid var(--line); padding-top:12px; }
.profile-details span { display:block; color:#81767a; font-size:9px; letter-spacing:1.5px; margin-bottom:5px; }
.profile-details strong { font-size:12px; }

/* SUCCESS CHECK ANIMATION */
.success-check-overlay { position:fixed; inset:0; z-index:200; display:grid; place-items:center; background:rgba(8,6,7,.68); backdrop-filter:blur(7px); opacity:0; pointer-events:none; transition:opacity .2s ease; }
.success-check-overlay.active { opacity:1; pointer-events:auto; }
.success-check-box { min-width:210px; text-align:center; }
.success-check-circle { width:78px; height:78px; margin:0 auto 14px; position:relative; }
.success-check-circle svg { width:100%; height:100%; transform:rotate(-90deg); }
.success-ring { fill:none; stroke:rgba(255,255,255,.18); stroke-width:4; }
.success-ring-progress { fill:none; stroke:var(--wine2); stroke-width:4; stroke-linecap:round; stroke-dasharray:226; stroke-dashoffset:226; }
.success-check { fill:none; stroke:var(--pink); stroke-width:5; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:70; stroke-dashoffset:70; opacity:0; }
.success-check-overlay.animate .success-ring-progress { animation: successRing 1s ease forwards; }
.success-check-overlay.animate .success-check { animation: successTick .42s .82s ease forwards; }
.success-check-text { color:#fff; font-size:12px; opacity:0; transform:translateY(5px); transition:all .3s ease .95s; }
.success-check-overlay.animate .success-check-text { opacity:1; transform:none; }
@keyframes successRing { to { stroke-dashoffset:0; } }
@keyframes successTick { to { stroke-dashoffset:0; opacity:1; } }

/* RESPONSIVE */

@media (max-width: 750px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 20px;
  }

  .hero-copy {
    order: 2;
  }

  .visual {
    height: 280px;
    order: 1;
  }

  .orbit {
    width: 250px;
    height: 250px;
  }

  .disc {
    width: 190px;
    height: 190px;
  }

  .mix-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero h1 {
    font-size: 45px;
  }

  .player-label {
    display: none;
  }

  .page-heading h1 {
    font-size: 29px;
  }
}

@media (max-width: 430px) {
  .wrap {
    width: calc(100% - 28px);
  }

  .mix-grid {
    grid-template-columns: 1fr;
  }

  .track {
    grid-template-columns: 22px 1fr auto;
    gap: 9px;
  }

  .track .heart-btn {
    grid-column: 3;
  }

  .player-inner {
    gap: 8px;
  }

  .now-playing-wrap {
    gap: 8px;
  }

  .mini-player-cover {
    width: 38px;
    height: 38px;
    min-width: 38px;
  }

  .player-controls {
    gap: 8px;
  }

  .brand {
    font-size: 21px;
  }
}
  /* =================================
   TANINFY — PREMIUM DARK REDESIGN
================================= */

:root {
  --bg: #080708;
  --panel: #110d10;
  --wine: #591021;
  --wine2: #811a35;
  --pink: #d5a0ad;
  --text: #f8f1f3;
  --muted: #91868b;
  --line: rgba(213, 160, 173, 0.12);
}

/* Smooth experience */

html {
  scroll-behavior: smooth;
}

body {
  background:
    radial-gradient(
      ellipse at 50% 0%,
      rgba(89, 16, 33, 0.15),
      transparent 55%
    ),
    #080708;
}

/* Header */

header {
  background: rgba(8, 7, 8, 0.88);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(22px);
}

.brand {
  letter-spacing: 2px;
  transition: opacity 0.3s ease;
}

.brand:hover {
  opacity: 0.8;
}

.brand-mark {
  border-color: rgba(213, 160, 173, 0.4);
  box-shadow: 0 0 25px rgba(129, 26, 53, 0.15);
}

/* Menu button */

.menu-toggle {
  border-color: var(--line);
  transition: background 0.3s ease,
              border-color 0.3s ease;
}

.menu-toggle:hover {
  background: #241018;
  border-color: var(--pink);
}

/* Side menu */

.side-menu {
  background:
    linear-gradient(
      160deg,
      #170d12 0%,
      #0b090a 65%
    );
  border-left-color: rgba(213, 160, 173, 0.2);
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.25);
}

.menu-links a {
  transition:
    color 0.25s ease,
    padding 0.25s ease,
    background 0.25s ease;
}

.menu-links a:hover {
  padding-left: 12px;
  color: #fff;
  background: rgba(129, 26, 53, 0.1);
}

.menu-icon {
  transition: transform 0.25s ease;
}

.menu-links a:hover .menu-icon {
  transform: scale(1.1);
}

/* Main headline */

.hero {
  min-height: 480px;
  gap: 20px;
}

.hero h1 {
  font-weight: 800;
  letter-spacing: -1.5px;
}

.hero h1 em {
  background: linear-gradient(
    110deg,
    #f2d8df,
    #c17b90 55%,
    #81203a
  );

  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Buttons */

.btn {
  border-radius: 5px;
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    border-color 0.25s ease;
}

.btn-primary {
  background: linear-gradient(
    135deg,
    #8c2843,
    #501020
  );

  border-color: rgba(213, 160, 173, 0.3);
  box-shadow: 0 5px 22px rgba(89, 16, 33, 0.12);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(129, 26, 53, 0.22);
}

.btn-secondary:hover {
  background: #1c1116;
  border-color: rgba(213, 160, 173, 0.35);
}

/* Vinyl animation */

.disc {
  background:
    repeating-radial-gradient(
      circle,
      transparent 0px,
      transparent 5px,
      rgba(213, 160, 173, 0.035) 6px,
      transparent 7px
    ),
    radial-gradient(
      circle at 40% 35%,
      #552034,
      #1b0e14 60%,
      #090809
    );

  box-shadow:
    0 0 60px rgba(89, 16, 33, 0.18),
    inset 0 0 35px rgba(0, 0, 0, 0.35);
}

/* Music collections */

.mix {
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    145deg,
    #1b1015,
    #100c0e 75%
  );

  border-color: rgba(213, 160, 173, 0.1);
  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    background 0.3s ease;
}

.mix::after {
  content: "";
  position: absolute;
  width: 100px;
  height: 100px;
  right: -45px;
  top: -45px;
  border-radius: 50%;
  background: rgba(129, 26, 53, 0.12);
  filter: blur(25px);
  pointer-events: none;
}

.mix:hover {
  transform: translateY(-4px);
  border-color: rgba(213, 160, 173, 0.3);
  background: linear-gradient(
    145deg,
    #251019,
    #100c0e 75%
  );
}

.mix h3 {
  position: relative;
  z-index: 1;
}

/* Track list */

.track {
  transition: background 0.25s ease;
  border-bottom-color: rgba(213, 160, 173, 0.08);
}

.track:hover {
  background: rgba(129, 26, 53, 0.07);
}

.track-play,
.heart-btn {
  transition:
    color 0.2s ease,
    background 0.2s ease,
    border-color 0.2s ease;
}

.track-play:hover,
.heart-btn:hover {
  background: rgba(129, 26, 53, 0.2);
  border-color: rgba(213, 160, 173, 0.35);
}

.heart-btn.active {
  color: #ef8da7;
}

/* Separate pages */

.panel {
  background: linear-gradient(
    145deg,
    #181015,
    #0e0b0d
  );

  border-color: rgba(213, 160, 173, 0.1);
  border-radius: 8px;
}

.field {
  border-color: rgba(213, 160, 173, 0.14);
  border-radius: 5px;
  transition: border-color 0.25s ease;
}

.field:focus {
  border-color: #a34a63;
  box-shadow: 0 0 0 3px rgba(129, 26, 53, 0.1);
}

/* Bottom music player */

.player {
  background: rgba(12, 9, 11, 0.94);
  border-top-color: rgba(213, 160, 173, 0.17);
  backdrop-filter: blur(22px);
}

.player-controls .play-main {
  background: linear-gradient(
    135deg,
    #9b304d,
    #64152b
  );

  box-shadow: 0 0 18px rgba(129, 26, 53, 0.2);
  transition: transform 0.2s ease;
}

.player-controls .play-main:hover {
  transform: scale(1.08);
}

/* Footer */

footer {
  border-top-color: rgba(213, 160, 173, 0.1);
}

/* SEARCH + ARTIST PROFILES */
.music-search-wrap {
  position: relative;
  max-width: 760px;
  margin: 0 auto 26px;
  z-index: 30;
}
.music-search {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 16px;
  border: 1px solid rgba(213,160,173,.14);
  border-radius: 16px;
  background: rgba(15,10,13,.86);
  box-shadow: 0 12px 35px rgba(0,0,0,.18);
  backdrop-filter: blur(18px);
}
.music-search-icon { color: #d5a0ad; font-size: 23px; line-height: 1; }
.music-search input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #f8f1f3;
  font: inherit;
  direction: rtl;
}
.music-search input::placeholder { color: #8f8086; }
.music-search button {
  border: 0;
  background: transparent;
  color: #a9959c;
  font-size: 22px;
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transition: opacity .18s ease;
}
.music-search.has-value button { opacity: 1; pointer-events: auto; }
.search-suggestions {
  position: absolute;
  left: 0; right: 0; top: calc(100% + 8px);
  display: none;
  max-height: 390px;
  overflow: auto;
  padding: 8px;
  border: 1px solid rgba(213,160,173,.12);
  border-radius: 16px;
  background: rgba(13,9,11,.98);
  box-shadow: 0 20px 60px rgba(0,0,0,.45);
}
.search-suggestions.active { display: block; }
.search-suggestion {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: #f8f1f3;
  text-align: right;
  cursor: pointer;
}
.search-suggestion:hover { background: rgba(129,26,53,.16); }
.search-suggestion-cover {
  width: 44px; height: 44px; object-fit: cover; border-radius: 10px; flex: 0 0 auto;
  background: #24151a;
}
.search-suggestion-info { flex: 1; min-width: 0; }
.search-suggestion-info strong, .search-suggestion-info span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.search-suggestion-info strong { font-size: 14px; }
.search-suggestion-info span { margin-top: 3px; color: #94878d; font-size: 12px; }
.search-suggestion-type { color: #c98193; font-size: 10px; letter-spacing: 1.4px; direction: ltr; }

.artist-profile {
  position: fixed; inset: 0; z-index: 100000;
  overflow: auto;
  background:
    radial-gradient(60% 45% at 50% 0%, rgba(105,18,49,.35), transparent 70%),
    #080708;
  opacity: 0; visibility: hidden; pointer-events: none;
  transition: opacity .22s ease, visibility .22s ease;
}
.artist-profile.active { opacity: 1; visibility: visible; pointer-events: auto; }
.artist-profile-topbar {
  position: sticky; top: 0; z-index: 5;
  height: 78px; padding: 0 28px;
  display: flex; align-items: center; justify-content: space-between;
  color: #8f8086; letter-spacing: 3px; font-size: 10px;
  background: rgba(8,7,8,.72); backdrop-filter: blur(18px);
}
.artist-back, .artist-more {
  width: 44px; height: 44px; border: 0; background: transparent;
  color: #f8f1f3; cursor: pointer; font-size: 28px;
}
.artist-more { font-size: 18px; letter-spacing: 4px; }
.artist-profile-content { width: min(900px, calc(100% - 36px)); margin: 0 auto; padding: 25px 0 90px; text-align: center; }
.artist-profile-avatar-wrap { width: 150px; height: 150px; margin: 10px auto 20px; border-radius: 50%; padding: 2px; background: linear-gradient(145deg,#a24b65,#3a0d1b); }
.artist-profile-avatar { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; background: #1a1014; }
.artist-profile-kicker { color: #a6536b; letter-spacing: 4px; font-size: 10px; }
.artist-profile h1 { margin: 8px 0 5px; font-size: clamp(32px, 7vw, 58px); font-weight: 400; }
.artist-profile-count { color: #8f8086; margin: 0 0 24px; }

.artist-albums-heading {
  width: min(760px, 100%);
  margin: 0 auto 12px;
  text-align: left;
  color: #a6536b;
  font-size: 10px;
  letter-spacing: 3px;
}

.artist-profile-albums {
  width: min(760px, 100%);
  margin: 0 auto 28px;
  display: flex;
  gap: 14px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 3px 2px 12px;
  direction: ltr;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  scrollbar-color: rgba(213,160,173,.28) transparent;
}
.artist-profile-albums::-webkit-scrollbar { height: 5px; }
.artist-profile-albums::-webkit-scrollbar-track { background: transparent; }
.artist-profile-albums::-webkit-scrollbar-thumb {
  background: rgba(213,160,173,.28);
  border-radius: 20px;
}
.artist-album-card {
  flex: 0 0 142px;
  border: 1px solid rgba(213,160,173,.1);
  border-radius: 13px;
  background: linear-gradient(145deg,#181015,#0e0b0d);
  color: #f8f1f3;
  padding: 9px;
  text-align: left;
  cursor: pointer;
  scroll-snap-align: start;
  transition: transform .22s ease, border-color .22s ease, background .22s ease;
}
.artist-album-card:hover {
  transform: translateY(-3px);
  border-color: rgba(213,160,173,.3);
}
.artist-album-card.active {
  border-color: #a34a63;
  background: linear-gradient(145deg,#251019,#110c0f);
  box-shadow: 0 10px 30px rgba(89,16,33,.18);
}
.artist-album-card img {
  width: 100%;
  aspect-ratio: 1 / 1;
  display: block;
  object-fit: cover;
  border-radius: 9px;
  background: #21141a;
}
.artist-album-card strong {
  display: block;
  margin-top: 9px;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.artist-album-card span {
  display: block;
  margin-top: 3px;
  color: #8f8086;
  font-size: 10px;
}
/* Artist album detail */
.artist-album-detail { width:min(760px,100%); margin:0 auto 28px; display:none; text-align:right; }
.artist-album-detail.active { display:block; animation:taninfyAlbumIn .22s ease; }
@keyframes taninfyAlbumIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:none} }
.artist-album-detail-head { display:grid; grid-template-columns:110px 1fr; gap:18px; align-items:center; padding:18px; margin-bottom:18px; border:1px solid rgba(213,160,173,.12); border-radius:20px; background:linear-gradient(135deg,rgba(88,17,39,.34),rgba(20,12,16,.78)); box-shadow:0 18px 55px rgba(0,0,0,.18); }
.artist-album-detail-cover-wrap{width:110px;height:110px}
.artist-album-detail-cover-wrap img{width:100%;height:100%;object-fit:cover;border-radius:14px;display:block}
.artist-album-detail-meta span{color:#a6536b;font-size:9px;letter-spacing:3px}
.artist-album-detail-meta h2{margin:6px 0 3px;font-size:25px;color:#f8f1f3}
.artist-album-detail-meta p{margin:0;color:#91868b;font-size:11px}
.artist-album-back{border:0;background:transparent;color:#d5a0ad;cursor:pointer;font:inherit;font-size:11px;padding:0 0 10px}
body.light-theme .artist-album-detail-head{background:linear-gradient(135deg,#fff,#f3e9ed);border-color:rgba(74,35,49,.12)}
body.light-theme .artist-album-detail-meta h2{color:#34232a!important}
body.light-theme .artist-album-detail-meta p{color:#796b71}
body.light-theme .artist-album-back{color:#34232a}

.artist-profile-songs {
  max-width: 760px;
  margin: 0 auto;
  text-align: right;
}


.artist-profile-song {
  display: grid; grid-template-columns: 54px 1fr auto; align-items: center; gap: 14px;
  padding: 13px 10px; border-bottom: 1px solid rgba(213,160,173,.09); cursor: pointer;
}
.artist-profile-song:hover { background: rgba(129,26,53,.09); border-radius: 12px; }
.artist-profile-song img { width: 54px; height: 54px; object-fit: cover; border-radius: 9px; }
.artist-profile-song strong, .artist-profile-song span { display: block; }
.artist-profile-song span { margin-top: 4px; color: #8f8086; font-size: 12px; }
.artist-profile-song button { border: 0; background: transparent; color: #f8f1f3; font-size: 18px; cursor: pointer; }

/* Reduced motion accessibility */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Mobile refinements */

@media (max-width: 750px) {
  .hero {
    min-height: auto;
    padding-top: 15px;
    padding-bottom: 30px;
  }

  .visual {
    height: 260px;
  }

  .mix-grid {
    gap: 10px;
  }

  .tracks {
    margin-top: 35px;
  }
}

/* ==========================================
   TANINFY — ANG HAMI INSPIRED LAYOUT
   Original Taninfy black / wine / rose palette
========================================== */
:root{
  --bg:#080708; --panel:#110d10; --wine:#591021; --wine2:#811a35;
  --pink:#d5a0ad; --text:#f8f1f3; --muted:#91868b;
  --line:rgba(213,160,173,.13);
}
html,body{background:#080708;color:#f8f1f3}
body{font-family:"Vazirmatn",Tahoma,sans-serif;line-height:1.65}
.topbar{
  position:fixed;top:0;left:120px;right:0;height:62px;z-index:100;
  display:flex;align-items:center;justify-content:space-between;gap:18px;
  padding:0 28px 0 24px;background:rgba(12,9,11,.96);
  border-bottom:1px solid rgba(213,160,173,.13);backdrop-filter:blur(18px)
}
.topbar-left,.topbar-right{display:flex;align-items:center;gap:13px;min-width:0}
.topbar .menu-toggle{display:none}
.topbar-arrow{border:0;background:transparent;color:#f8f1f3;font:32px Arial;line-height:1;padding:0 2px;cursor:pointer}
.topbar-arrow.forward{color:#806f76}
.top-search{
  width:min(520px,48vw);height:40px;border:1px solid rgba(213,160,173,.2);
  border-radius:24px;display:flex;align-items:center;gap:12px;padding:0 16px;
  background:#151014
}
.top-search > span{font:25px Arial;color:#d5a0ad;transform:rotate(-20deg)}
.top-search input{border:0;outline:0;background:transparent;color:#f8f1f3;width:100%;font:14px "Vazirmatn",sans-serif}
.top-search input::placeholder{color:#91868b}
.top-login{background:linear-gradient(135deg,#8c2843,#501020);color:#fff!important;padding:9px 19px;border-radius:24px;font-size:13px;white-space:nowrap;border:1px solid rgba(213,160,173,.22)}
.top-login:hover{filter:brightness(1.15)}
.app-sidebar{
  position:fixed;z-index:90;top:0;bottom:0;left:0;width:120px;
  display:flex;flex-direction:column;align-items:center;padding:18px 10px 20px;
  background:#100c0f;border-right:1px solid rgba(213,160,173,.13)
}
.sidebar-brand{display:flex;flex-direction:column;align-items:center;gap:0;margin:0 0 30px;color:#f8f1f3}
.sidebar-logo{width:48px;height:48px;border:2px solid #d5a0ad;border-radius:50%;display:grid;place-items:center;font:36px Georgia;color:#d5a0ad;line-height:1}
.sidebar-brand strong{font-size:17px;letter-spacing:-.5px;color:#d5a0ad}
.sidebar-nav{display:flex;flex-direction:column;align-items:stretch;width:100%;gap:8px}
.sidebar-nav a,.sidebar-bottom a{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;
  padding:11px 4px;color:#8f8086;font-size:12px;font-weight:600;border-radius:12px;transition:.2s
}
.sidebar-nav a span,.sidebar-bottom a span{font-size:25px;line-height:1.1}
.sidebar-nav a:hover,.sidebar-nav a.active,.sidebar-bottom a:hover{color:#f8f1f3;background:rgba(129,26,53,.2)}
.sidebar-bottom{margin-top:auto;width:100%;text-align:center}
.sidebar-bottom small{display:block;color:#806f76;font-size:8px;letter-spacing:1px;margin-top:15px}
.menu-overlay,.side-menu{display:none!important}
main{margin-left:120px;padding-top:62px}
.page{min-height:calc(100vh - 62px);padding:34px 0 100px}
.wrap{width:min(100% - 64px,1600px)}
.explore-wrap .explore-heading{display:flex;align-items:center;gap:24px;margin:0 0 25px}
.explore-heading h1{font-size:42px;line-height:1.2;margin:0;font-weight:800;color:#f8f1f3}
.explore-heading span{background:#191216;border:1px solid rgba(213,160,173,.14);border-radius:24px;padding:8px 18px;font-size:13px;color:#d9cbd0}
.hero{min-height:0;display:block;padding:0;margin:0 0 42px}
.hero-copy{display:none}
.visual{display:none}
#mixes{margin-top:0}
.section-title{align-items:center;margin:0 0 15px}
.section-title h2{font-size:25px;color:#f8f1f3;font-weight:700}
.section-title p{color:#91868b}
.section-title:after{content:"See All";font-size:13px;color:#f8f1f3;background:#191216;border:1px solid rgba(213,160,173,.14);border-radius:24px;padding:8px 20px}
.mix-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.mix{
  min-height:190px;padding:20px;border:1px solid rgba(213,160,173,.12);border-radius:10px;
  overflow:hidden;background:linear-gradient(135deg,#351522,#160e12);color:#fff;position:relative;
  box-shadow:0 8px 24px rgba(0,0,0,.16)
}
.mix:nth-child(2){background:linear-gradient(135deg,#542338,#1c1017)}
.mix:nth-child(3){background:linear-gradient(135deg,#68263d,#211016)}
.mix small{color:#d5a0ad;font-size:10px;letter-spacing:1.5px}
.mix h3{font-size:21px;margin:48px 0 4px;color:#fff}
.mix p{color:#c2aeb5}
.mix::after{width:170px;height:170px;right:auto;left:-42px;top:30px;background:rgba(213,160,173,.1);filter:blur(1px)}
.tracks{margin-top:46px}
.music-search-wrap{max-width:100%;margin:0 0 25px}
.music-search{background:#151014;border:1px solid rgba(213,160,173,.16);border-radius:24px;box-shadow:none;min-height:44px}
.music-search input{color:#f8f1f3}
.music-search input::placeholder{color:#91868b}
.music-search-icon{color:#d5a0ad}
.search-suggestions{background:#100c0f;border-color:rgba(213,160,173,.14);color:#f8f1f3}
.track-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
.track{grid-template-columns:32px 1fr auto auto;padding:13px 8px;border-bottom:1px solid rgba(213,160,173,.1)}
.track:hover{background:rgba(129,26,53,.09)}
.track-number{color:#806f76}
.track-info strong{color:#f8f1f3;font-size:14px}
.track-info span{color:#91868b}
.track button{color:#d5a0ad;border-color:rgba(213,160,173,.16)}
.track-play:hover,.heart-btn:hover{background:rgba(129,26,53,.2);border-color:rgba(213,160,173,.35)}
.heart-btn.active{color:#ef8da7}
.page-heading{border-color:rgba(213,160,173,.13)}
.page-heading h1,.panel h2,.list-item strong{color:#f8f1f3}
.page-heading small,.form-status{color:#d5a0ad}
.panel{background:linear-gradient(145deg,#181015,#0e0b0d);border:1px solid rgba(213,160,173,.12);border-radius:12px;box-shadow:0 5px 22px rgba(0,0,0,.12)}
.panel p,.form-note,.list-item span{color:#91868b}
.field{background:#0d0a0c;color:#f8f1f3;border-color:rgba(213,160,173,.18);border-radius:8px}
.field:focus{border-color:#a34a63;box-shadow:0 0 0 3px rgba(129,26,53,.1)}
.btn{border-radius:24px}
.btn-primary{background:linear-gradient(135deg,#8c2843,#501020);border-color:rgba(213,160,173,.25);box-shadow:none}
.btn-primary:hover{filter:brightness(1.15)}
.btn-secondary,.back-btn{background:#191216;border-color:rgba(213,160,173,.16);color:#e9dfe2;border-radius:24px}
footer{margin-left:120px;background:#080708;border-color:rgba(213,160,173,.12);color:#81767a}
.player{left:120px;background:rgba(12,9,11,.96);border-top:1px solid rgba(213,160,173,.17);box-shadow:0 -5px 20px rgba(0,0,0,.18)}
.now-playing strong{color:#f8f1f3}.now-playing span{color:#91868b}
.player-controls button{color:#d5a0ad}
.player-controls .play-main{background:linear-gradient(135deg,#9b304d,#64152b);color:#fff}
.player-label{color:#91868b}
.full-player{background:#090809!important}
@media(max-width:900px){
  .topbar{left:86px}
  .app-sidebar{width:86px}
  main,footer{margin-left:86px}
  .wrap{width:calc(100% - 38px)}
  .track-list{grid-template-columns:1fr}
}
@media(max-width:650px){
  .topbar{left:0;height:58px;padding:0 12px}
  .topbar .menu-toggle{display:flex;width:34px;height:34px;border:0;background:transparent;gap:4px}
  .topbar .menu-toggle span{background:#d5a0ad;width:18px}
  .topbar-arrow{display:none}
  .top-search{width:min(58vw,360px);height:37px;padding:0 11px}
  .top-search input{font-size:11px}
  .top-login{font-size:10px;padding:8px 11px}
  .app-sidebar{top:auto;left:0;right:0;bottom:0;width:auto;height:66px;padding:4px 8px;background:#100c0f;border-right:0;border-top:1px solid rgba(213,160,173,.15)}
  .sidebar-brand,.sidebar-bottom{display:none}
  .sidebar-nav{height:100%;flex-direction:row;justify-content:space-around;gap:2px}
  .sidebar-nav a{flex:1;padding:5px 1px;font-size:9px;gap:2px}
  .sidebar-nav a span{font-size:19px}
  main{margin:0;padding-top:58px;padding-bottom:66px}
  footer{margin:0}
  .page{padding:24px 0 35px;min-height:calc(100vh - 124px)}
  .wrap{width:calc(100% - 28px)}
  .explore-wrap .explore-heading{gap:12px;margin-bottom:19px}
  .explore-heading h1{font-size:32px}
  .explore-heading span{font-size:10px;padding:6px 10px}
  .section-title h2{font-size:19px}
  .mix-grid{grid-template-columns:1fr;gap:11px}
  .mix{min-height:135px}
  .mix h3{margin-top:25px}
  .tracks{margin-top:32px}
  .player{left:0;bottom:66px}
  .player-inner{width:calc(100% - 24px)}
}


/* Curated Taninfy playlists */
.curated-intro{color:var(--muted);margin:-8px 0 24px}
.curated-playlists{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.curated-card{display:block;min-height:0;overflow:hidden;border:0;border-radius:16px;background:transparent;box-shadow:none;cursor:pointer}
.curated-cover{position:relative;width:100%;aspect-ratio:1/1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:16px;background:radial-gradient(circle at 50% 45%,#78344c,#241018 72%);box-shadow:0 16px 40px rgba(0,0,0,.20)}
.curated-cover:before,.curated-cover:after{content:"";position:absolute;width:190px;height:190px;border:1px solid rgba(255,220,230,.17);border-radius:50%;transform:rotate(-25deg)}
.curated-cover:after{width:145px;height:145px}
.curated-cover span{position:absolute;top:12px;left:14px;color:rgba(255,255,255,.65);font-size:12px}
.curated-cover b{font-size:66px;color:#f0cbd5;text-shadow:0 8px 35px rgba(0,0,0,.3);z-index:1;font-weight:400}
.curated-cover small{position:absolute;bottom:13px;letter-spacing:2px;font-size:8px;color:rgba(255,255,255,.7)}
.curated-cover img.playlist-cover-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:0;}
.curated-cover.has-image:before,.curated-cover.has-image:after{display:none;}
.curated-cover.has-image{background:#21141a;}
.curated-cover.has-image:after{content:"";position:absolute;inset:0;width:auto;height:auto;border:0;border-radius:0;background:linear-gradient(to top,rgba(10,7,9,.62),rgba(10,7,9,.08) 55%,rgba(10,7,9,.15));transform:none;}
.curated-cover.has-image span,.curated-cover.has-image small{z-index:2;text-shadow:0 2px 10px rgba(0,0,0,.8);}

.curated-dark .curated-cover{background:radial-gradient(circle at 50% 45%,#553047,#120b12 75%)}
.curated-nostalgia .curated-cover{background:radial-gradient(circle at 50% 45%,#98566a,#28151d 75%)}
.curated-energy .curated-cover{background:radial-gradient(circle at 50% 45%,#874052,#291018 75%)}
.curated-info{padding:11px 2px 0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
.curated-info>span{font-size:9px;letter-spacing:1.5px;color:#d5a0ad}
.curated-info h2{font-size:15px;margin:0 0 2px;color:#f8f1f3;font-weight:600}
.curated-info p{font-size:12px;color:#a99ba1;line-height:1.9;margin:0 0 15px}
.curated-info button{border:1px solid rgba(213,160,173,.22);border-radius:22px;background:#26131b;color:#f1dce2;padding:8px 14px;font:12px "Vazirmatn",sans-serif;cursor:pointer}
.curated-info button:hover{background:#3a1926}
.curated-info button span{margin-right:8px}
.top-account{display:inline-flex;align-items:center;gap:9px;padding:5px 13px 5px 7px;border:1px solid rgba(213,160,173,.2);border-radius:24px;background:#1b1116;color:#f8f1f3!important;font-size:12px;max-width:190px}
.top-account img{width:29px;height:29px;border-radius:50%;object-fit:cover}
.top-account span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:760px){
 .curated-playlists{grid-template-columns:1fr}
 .curated-card{grid-template-columns:130px 1fr;min-height:175px}
 .curated-cover{min-height:175px}
 .curated-info{padding:14px}
 .curated-info h2{font-size:17px}
 .curated-info p{font-size:11px}
 .top-account{max-width:115px;font-size:10px;padding:4px 8px 4px 5px}
 .top-account img{width:25px;height:25px}
}


/* Explore song covers + general artist directory */
.track-cover-wrap{position:relative;width:190px;height:190px;flex:0 0 190px;border-radius:12px;overflow:hidden;}
.track-cover-wrap .track-cover-thumb{display:block;width:100%;height:100%;border-radius:12px;}
.track-cover-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(12,7,11,.38);color:#fff;font-size:25px;opacity:.92;transition:background .2s,opacity .2s;pointer-events:none;text-shadow:0 2px 8px rgba(0,0,0,.7);border-radius:12px}
.track-cover-wrap:hover .track-cover-play,.track.is-playing .track-cover-play{background:rgba(95,20,48,.62);opacity:1}
.track-cover-play.active{font-size:22px}
.track{grid-template-columns:32px 190px minmax(0,1fr) auto auto;align-items:center;gap:15px;padding:15px 10px;min-height:220px}
.track-cover-thumb{width:190px;height:190px;border-radius:12px;object-fit:cover;background:#21141a;box-shadow:0 5px 16px rgba(0,0,0,.25)}
.track-info{min-width:0}
.track-info strong,.track-info span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.artist-directory{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:22px}
.artist-directory-card{min-width:0;border:1px solid rgba(213,160,173,.13);border-radius:13px;background:linear-gradient(145deg,#191116,#0e0b0d);padding:15px 12px 17px;color:#f8f1f3;text-align:center;display:flex;flex-direction:column;align-items:center;gap:7px;transition:transform .22s,border-color .22s,background .22s}
.artist-directory-card:hover{transform:translateY(-5px);border-color:rgba(213,160,173,.4);background:linear-gradient(145deg,#28131c,#110c10)}
.artist-directory-card img{width:min(100%,145px);aspect-ratio:1;border-radius:50%;object-fit:cover;background:#24151c;border:2px solid rgba(213,160,173,.25);box-shadow:0 8px 24px rgba(0,0,0,.3)}
.artist-directory-card strong{font-size:14px;margin-top:5px}
.artist-directory-card span{font-size:11px;color:#a99ba1}
.artists-intro{margin:8px 0 0;color:#91868b;font-size:13px}
#artistProfile .artist-favorite-btn{display:none!important}
.artist-directory-photo{width:min(100%,145px);aspect-ratio:1;position:relative;flex:0 0 auto}
.artist-directory-open{display:block;width:100%;height:100%;padding:0;border:0;background:transparent;border-radius:50%;overflow:hidden}
.artist-directory-photo .artist-directory-open img{width:100%;height:100%;display:block}
.artist-directory-favorite{position:absolute;right:2px;bottom:2px;width:36px;height:36px;border-radius:50%;border:2px solid #d5a0ad;background:#171017;color:#fff;font-size:25px;line-height:1;display:grid;place-items:center;box-shadow:0 4px 14px #0008;z-index:2}
.artist-directory-favorite.active{background:#d5a0ad;color:#211017}
.artist-directory-card{cursor:default}
.artist-directory-card strong,.artist-directory-card span{pointer-events:none}
@media(max-width:650px){.artist-directory-photo{width:min(100%,125px)}.artist-directory-favorite{width:33px;height:33px;font-size:23px}}
@media(max-width:650px){
 .track{grid-template-columns:25px 150px minmax(0,1fr) 38px 38px;gap:9px;padding:12px 3px;min-height:176px}
 .track-cover-thumb{width:150px;height:150px;border-radius:11px}
 .track-cover-wrap{width:150px;height:150px;flex-basis:150px;border-radius:11px}
 .artist-directory{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
 .artist-directory-card{padding:12px 8px 14px}
 .artist-directory-card img{width:min(100%,125px)}
}


/* SETTINGS — responsive controls */
.settings-intro{color:var(--muted);margin:8px 0 0;font-size:13px}
.settings-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.settings-card{margin:0;padding:23px 24px}
.settings-card-heading{display:flex;align-items:center;gap:13px;padding-bottom:17px;border-bottom:1px solid var(--line);margin-bottom:4px}
.settings-card-heading h2{margin:0 0 2px;font-size:17px}
.settings-card-heading p{margin:0;font-size:11px;color:var(--muted)}
.settings-symbol{width:42px;height:42px;display:grid;place-items:center;border-radius:12px;background:rgba(213,160,173,.1);color:var(--pink);font-size:23px}
.setting-row{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:15px 0;border-bottom:1px solid var(--line)}
.setting-row:last-child{border-bottom:0}
.setting-row>div:first-child strong,.setting-row>div:first-child span{display:block}
.setting-row strong{font-size:12px}
.setting-row span{font-size:10px;color:var(--muted);margin-top:3px}
.setting-column{align-items:flex-start;flex-direction:column}
.segmented-control{display:flex;padding:3px;border:1px solid var(--line);border-radius:8px;background:rgba(0,0,0,.12)}
.segmented-control button{border:0;border-radius:6px;padding:6px 14px;background:transparent;color:var(--muted);font-size:11px}
.segmented-control button.active{background:var(--wine2);color:#fff}
.accent-options{display:flex;align-items:center;gap:12px;margin-top:12px}
.accent-swatch{width:27px;height:27px;border-radius:50%;border:2px solid transparent;background:var(--swatch);box-shadow:0 0 0 1px var(--line)}
.accent-swatch.active{outline:2px solid var(--text);outline-offset:3px}
.custom-accent{width:29px;height:29px;border:1px dashed var(--line);border-radius:50%;display:grid;place-items:center;color:var(--pink);position:relative;cursor:pointer}
.custom-accent input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.settings-select{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:7px;padding:7px 12px;font-size:11px}
.switch{position:relative;display:inline-block;width:42px;height:24px;flex:0 0 auto}
.switch input{opacity:0;width:0;height:0}
.switch span{position:absolute;inset:0;border-radius:30px;background:#51454a;transition:.2s;cursor:pointer}
.switch span:before{content:"";position:absolute;width:18px;height:18px;right:3px;top:3px;border-radius:50%;background:#fff;transition:.2s}
.switch input:checked+span{background:var(--wine2)}
.switch input:checked+span:before{transform:translateX(-18px)}
.settings-range{width:100%;accent-color:var(--pink);cursor:pointer}
.settings-bottom{display:flex;align-items:center;justify-content:space-between;gap:15px;margin:18px 0;color:var(--muted);font-size:11px}
body.light-theme{--bg:#f4eff1;--panel:#fff;--text:#281c21;--muted:#796b71;--line:rgba(74,35,49,.14);background:#f4eff1;color:var(--text)}
body.light-theme header{background:rgba(250,247,248,.94)}
body.light-theme .side-menu{background:linear-gradient(160deg,#fff7fa,#f0e7eb)}
body.light-theme .menu-links a,body.light-theme .menu-profile-info strong{color:#34232a}
body.light-theme .panel,body.light-theme .settings-card{background:linear-gradient(145deg,#fff,#f8f1f4)}
body.light-theme .field,body.light-theme .settings-select{background:#fff;color:#34232a}
body.light-theme .player{background:rgba(255,250,252,.96)}
body.light-theme .now-playing strong{color:#34232a}
body.light-theme .music-search{background:rgba(255,255,255,.92)}
body.light-theme .music-search input{color:#34232a}
body.light-theme .mix{background:linear-gradient(145deg,#fff,#f4e9ee)}
body.light-theme .track:hover{background:rgba(129,26,53,.06)}
body.light-theme .full-player{background:radial-gradient(70% 55% at 82% 4%,rgba(213,160,173,.3),transparent 62%),#f5edf0}
body.light-theme .full-song-info h1,body.light-theme .full-player-close,body.light-theme .full-player-more,body.light-theme .full-control-btn{color:#34232a}
body.light-theme .full-progress-area{color:#57464d}
body.light-theme .full-play-btn{color:#fff}
@media(max-width:760px){.settings-layout{grid-template-columns:1fr}.settings-card{padding:19px}.settings-bottom{align-items:flex-start;flex-direction:column}}


/* TANINFY LIGHT THEME + ACCESSIBILITY FIXES */
:root { --text-scale: 1; }
body.light-theme .topbar,
body.light-theme .app-sidebar {
  background: rgba(250,247,248,.97) !important;
  border-color: rgba(74,35,49,.14) !important;
}
body.light-theme .topbar-arrow,
body.light-theme .topbar .menu-toggle,
body.light-theme .sidebar-brand,
body.light-theme .sidebar-nav a,
body.light-theme .sidebar-bottom a { color:#34232a; }
body.light-theme .top-search,
body.light-theme .music-search,
body.light-theme .menu-toggle {
  background:#fff !important;
  border-color:rgba(74,35,49,.16) !important;
}
body.light-theme .top-search input,
body.light-theme .music-search input { color:#34232a !important; }
body.light-theme .explore-heading h1,
body.light-theme .section-title h2,
body.light-theme .page-heading h1,
body.light-theme .hero h1,
body.light-theme .track-info strong,
body.light-theme .list-item strong,
body.light-theme .panel h2 { color:#34232a !important; }
body.light-theme .explore-heading span,
body.light-theme .mix,
body.light-theme .artist-directory-card,
body.light-theme .curated-card,
body.light-theme .track,
body.light-theme .settings-card,
body.light-theme .panel {
  color:#34232a;
  background:linear-gradient(145deg,#fff,#f6edf1) !important;
  border-color:rgba(74,35,49,.13) !important;
}
body.light-theme .mix h3,
body.light-theme .mix p,
body.light-theme .mix small,
body.light-theme .artist-directory-card strong,
body.light-theme .artist-directory-card span { color:#34232a !important; }
body.light-theme .track-info span,
body.light-theme .artists-intro,
body.light-theme .section-title p,
body.light-theme .page-heading p,
body.light-theme .panel p { color:#796b71; }
body.light-theme .track:hover,
body.light-theme .sidebar-nav a:hover,
body.light-theme .sidebar-nav a.active { background:rgba(129,26,53,.09) !important; }
body.light-theme .full-player {
  background:radial-gradient(70% 55% at 82% 4%,rgba(213,160,173,.3),transparent 62%),
             radial-gradient(70% 55% at 0% 100%,rgba(213,160,173,.22),transparent 64%),#f5edf0 !important;
}
body.light-theme .full-player::before,
body.light-theme .full-player::after { background:rgba(129,26,53,.08); }
body.light-theme .full-song-info h1,
body.light-theme .full-player-close,
body.light-theme .full-player-more,
body.light-theme .full-control-btn,
body.light-theme .full-action-btn { color:#34232a !important; }
body.light-theme .full-song-info p { color:var(--wine2) !important; }
body.light-theme .full-progress-area { color:#57464d !important; }
body.light-theme .full-play-btn { color:#fff !important; }
body.light-theme .artist-profile { background:radial-gradient(60% 45% at 50% 0%,rgba(213,160,173,.2),transparent 70%),#f4eff1 !important; color:#34232a !important; }
body.light-theme .artist-profile-topbar { background:rgba(250,247,248,.92) !important; color:#796b71 !important; }
body.light-theme .artist-profile h1, body.light-theme .artist-profile-song strong { color:#34232a !important; }
body.light-theme .artist-profile-song span, body.light-theme .artist-profile-count { color:#796b71 !important; }
body.light-theme .artist-back, body.light-theme .artist-profile-song button { color:#34232a !important; }
body.light-theme .full-action-btn { border-color:rgba(74,35,49,.2); }
body.light-theme .player { background:rgba(255,250,252,.97) !important; }
body.light-theme .now-playing strong { color:#34232a !important; }
body.light-theme .now-playing span { color:#796b71 !important; }
body.light-theme .field { background:#fff !important; color:#34232a !important; }
body.light-theme .settings-select { background:#fff !important; color:#34232a !important; }
body.light-theme .page { color:#34232a; }
.track { grid-template-columns:32px 116px minmax(0,1fr) auto auto; min-height:142px; }
.track-cover-thumb { width:116px; height:116px; }
@media(max-width:650px) {
  .track { grid-template-columns:25px 92px minmax(0,1fr) 38px 38px; min-height:112px; }
  .track-cover-thumb { width:92px; height:92px; }
  .track-cover-wrap{width:92px;height:92px;flex-basis:92px}
}
.full-action-btn { min-width:48px; }

/* =========================================
   FINAL USER REQUESTED TWEAKS — MINI PLAYER
========================================= */
.player {
  left: 140px !important;
  right: 20px !important;
  bottom: 18px !important;
  border: 1px solid rgba(213,160,173,.18) !important;
  border-radius: 22px !important;
  background: rgba(12, 9, 11, .82) !important;
  opacity: .88;
  overflow: hidden;
  box-shadow: 0 12px 35px rgba(0,0,0,.28);
}

@media(max-width:650px) {
  .player {
    left: 12px !important;
    right: 12px !important;
    bottom: 78px !important;
    border-radius: 20px !important;
  }
}


/* ================================
   TANINFY — JS PLAYLIST CARDS
================================ */
.curated-playlists{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:18px;
  margin-top:24px;
}
.curated-card{
  position:relative;
  overflow:hidden;
  display:grid;
  grid-template-columns:150px 1fr;
  min-height:190px;
  border:1px solid rgba(213,160,173,.12);
  border-radius:18px;
  background:linear-gradient(145deg,#1a1015,#0e0b0d 78%);
  box-shadow:0 18px 50px rgba(0,0,0,.18);
  transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease;
}
.curated-card:hover{
  transform:translateY(-4px);
  border-color:rgba(213,160,173,.3);
  box-shadow:0 25px 65px rgba(0,0,0,.28);
}
.curated-cover{
  position:relative;
  min-height:190px;
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  padding:16px;
  background:
    radial-gradient(circle at 70% 25%,rgba(213,160,173,.22),transparent 42%),
    linear-gradient(145deg,#4d1428,#160b10);
}
.curated-cover span{
  font:700 12px Arial,sans-serif;
  color:rgba(255,255,255,.55);
  letter-spacing:2px;
}
.curated-cover b{
  font:400 58px Georgia,serif;
  color:rgba(255,255,255,.88);
  line-height:1;
}
.curated-cover small{
  position:absolute;
  left:16px;
  top:16px;
  color:rgba(255,255,255,.48);
  font:700 8px Arial,sans-serif;
  letter-spacing:2px;
}
.curated-info{
  padding:24px 22px;
  display:flex;
  flex-direction:column;
  justify-content:center;
  min-width:0;
}
.curated-info>span{
  color:var(--pink);
  font:700 9px Arial,sans-serif;
  letter-spacing:2px;
}
.curated-info h2{
  margin:9px 0 5px;
  font-size:21px;
}
.curated-info p{
  color:var(--muted);
  font-size:12px;
  line-height:1.9;
  margin:0 0 17px;
}
.curated-info button{
  align-self:flex-start;
  border:0;
  background:transparent;
  color:var(--pink);
  padding:0;
  font-size:11px;
  cursor:pointer;
}
.curated-info button:hover{color:#fff}
.playlist-song-count{
  color:#8f8086;
  font-size:10px;
  margin-top:3px;
}
.playlist-empty-state{
  margin-top:24px;
}
@media(max-width:750px){
  .curated-playlists{grid-template-columns:1fr}
}
@media(max-width:520px){
  .curated-card{grid-template-columns:115px 1fr;min-height:165px}
  .curated-cover{min-height:165px}
  .curated-cover b{font-size:45px}
  .curated-info{padding:18px 16px}
}



/* TANINFY — REFERENCE-INSPIRED FULL PLAYER */
.full-player {
  isolation: isolate;
  background: #08070d !important;
}
.full-player::before,
.full-player::after { display: none !important; }
.full-player-backdrop {
  position: absolute;
  inset: -7%;
  z-index: -2;
  width: 114%;
  height: 114%;
  object-fit: cover;
  opacity: .58;
  filter: blur(48px) brightness(.48) saturate(1.18);
  transform: scale(1.08);
  pointer-events: none;
  transition: opacity .35s ease;
}
.full-player::marker { display: none; }
.full-player-content {
  width: min(72vw, 600px) !important;
  box-sizing: border-box !important;
  height: auto !important;
  max-height: calc(100dvh - 64px);
  padding: clamp(22px, 4vw, 42px) !important;
  overflow-y: auto;
  scrollbar-width: none;
  border-radius: clamp(28px, 5vw, 48px);
  border: 1px solid rgba(238, 225, 255, .23);
  background: linear-gradient(145deg, rgba(112, 99, 128, .30), rgba(25, 23, 35, .60)) !important;
  -webkit-backdrop-filter: blur(34px) saturate(125%);
  backdrop-filter: blur(34px) saturate(125%);
  box-shadow: 0 24px 80px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.12);
  text-align: left;
  justify-content: center;
}
.full-player-content::-webkit-scrollbar { display: none; }
.full-player-topbar { display: none !important; }
.full-cover-wrap {
  width: 100% !important;
  max-width: 560px;
  aspect-ratio: 1 / 1 !important;
  height: auto !important;
  margin: 0 auto clamp(22px, 3.5vh, 36px) !important;
  border-radius: clamp(18px, 3vw, 28px) !important;
  overflow: hidden;
  border: 0 !important;
  outline: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
}
.full-cover {
  display: block;
  width: 100% !important;
  height: 100% !important;
  aspect-ratio: 1 / 1 !important;
  object-fit: cover !important;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
}
.full-song-info { text-align: left; }
.full-song-info h1 {
  color: #fff !important;
  font-family: "Vazirmatn", Tahoma, sans-serif !important;
  font-size: clamp(24px, 4vw, 36px) !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  margin: 0 0 2px !important;
}
.full-song-info p {
  color: rgba(245,239,250,.72) !important;
  font-family: "Vazirmatn", Tahoma, sans-serif !important;
  font-size: clamp(16px, 2.5vw, 22px) !important;
  font-weight: 400 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
  margin: 0 0 clamp(20px, 3vh, 30px) !important;
}
.full-progress-area {
  grid-template-columns: auto minmax(0,1fr) auto !important;
  gap: 12px !important;
  font-size: 14px !important;
  color: rgba(255,255,255,.75) !important;
}
#fullProgress {
  height: 4px !important;
  background: linear-gradient(to right, #f4eff8 0%, #f4eff8 var(--progress,0%), rgba(255,255,255,.25) var(--progress,0%), rgba(255,255,255,.25) 100%) !important;
}
#fullProgress::-webkit-slider-thumb { width: 18px !important; height: 18px !important; background: #fff !important; }
#fullProgress::-moz-range-thumb { width: 18px !important; height: 18px !important; background: #fff !important; }
.full-controls {
  display: grid !important;
  grid-template-columns: 1fr 1fr 1fr !important;
  width: 100% !important;
  margin-top: clamp(22px, 3.5vh, 34px) !important;
  gap: 8px !important;
  justify-items: center !important;
}
#shuffleBtn, #repeatBtn, .full-player-actions { display: none !important; }
.full-control-btn {
  width: 58px !important;
  height: 58px !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: #fff !important;
  font-size: 34px !important;
}
#fullPrevBtn { grid-column: 1; }
#fullPlayBtn { grid-column: 2; }
#fullNextBtn { grid-column: 3; }
.full-play-btn {
  width: 58px !important;
  height: 58px !important;
  min-width: 58px !important;
  min-height: 58px !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  color: #fff !important;
  font-size: 36px !important;
}
.full-play-btn:hover { background: transparent !important; }
@media (max-width: 700px) {
  .full-player-content {
    width: min(76vw, 500px) !important;
    max-height: calc(100dvh - 48px);
    padding: clamp(20px, 5vw, 30px) !important;
  }
  .full-cover-wrap {
    width: 100% !important;
    max-width: none;
    aspect-ratio: 1 / 1 !important;
    margin-bottom: 22px !important;
  }
  .full-song-info p { margin-bottom: 22px !important; }
  .full-controls { margin-top: 24px !important; gap: 4px !important; }
  .full-control-btn, .full-play-btn { width: 50px !important; height: 50px !important; min-width: 50px !important; min-height: 50px !important; font-size: 30px !important; }
}
@media (max-height: 700px) {
  .full-player-content { max-height: calc(100dvh - 24px); padding-top: 18px !important; padding-bottom: 18px !important; }
  .full-cover-wrap { max-width: min(48vh, 390px); margin-bottom: 16px !important; }
  .full-song-info p { margin-bottom: 16px !important; }
  .full-controls { margin-top: 16px !important; }
}
body.light-theme .full-player-content {
  background: linear-gradient(145deg, rgba(112,99,128,.30), rgba(25,23,35,.60)) !important;
  color: #fff !important;
}
body.light-theme .full-song-info h1,
body.light-theme .full-control-btn,
body.light-theme .full-play-btn { color: #fff !important; }
body.light-theme .full-song-info p,
body.light-theme .full-progress-area { color: rgba(245,239,250,.78) !important; }

</style>

<style>
/* TANINFY — PREMIUM SONG CARD LAYOUT */
#trackList.track-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 20px;
  border-top: 0;
}

#trackList .music-card.track {
  display: block;
  position: relative;
  min-width: 0;
  min-height: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  cursor: pointer;
  outline: none;
}

#trackList .music-card.track:hover {
  background: transparent;
}

#trackList .track-cover-wrap {
  position: relative;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  flex: none;
  overflow: hidden;
  border-radius: 13px;
  background: #181014;
  border: 1px solid rgba(213,160,173,.09);
  box-shadow: 0 12px 35px rgba(0,0,0,.25);
}

#trackList .track-cover-thumb {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  background: #181014;
  transition: transform .45s ease, filter .35s ease;
}

#trackList .track-cover-play {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(8,5,7,.20);
  color: #fff;
  font-size: 20px;
  opacity: 0;
  transition: opacity .25s ease, background .25s ease, transform .25s ease;
  pointer-events: none;
  text-shadow: 0 2px 12px rgba(0,0,0,.8);
}

#trackList .track-cover-play::before {
  content: "";
  position: absolute;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: rgba(95,20,48,.45);
  border: 1px solid rgba(255,255,255,.25);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 8px 28px rgba(0,0,0,.35);
}

#trackList .track-cover-play {
  z-index: 1;
}

#trackList .track-cover-play::after {
  content: "";
  position: absolute;
  width: 0;
  height: 0;
  border-top: 7px solid transparent;
  border-bottom: 7px solid transparent;
  border-left: 10px solid #fff;
  margin-left: 3px;
  filter: drop-shadow(0 1px 3px rgba(0,0,0,.5));
}

#trackList .track-cover-play {
  font-size: 0;
}

#trackList .music-card:hover .track-cover-thumb,
#trackList .music-card.is-playing .track-cover-thumb {
  transform: scale(1.045);
  filter: brightness(.64);
}

#trackList .music-card:hover .track-cover-play,
#trackList .music-card.is-playing .track-cover-play,
#trackList .music-card:focus-visible .track-cover-play {
  opacity: 1;
  background: rgba(12,7,11,.32);
}

#trackList .music-card:active .track-cover-play {
  transform: scale(.98);
}

#trackList .track-info {
  min-width: 0;
  padding: 12px 2px 0;
}

#trackList .track-info strong,
#trackList .track-info span {
  display: block;
  overflow: visible;
  text-overflow: clip;
  white-space: normal;
  min-width: 0;
  overflow-wrap: break-word;
  word-break: normal;
  hyphens: none;
}

#trackList .track-title {
  color: #f8f1f3;
  font-size: 14px;
  line-height: 1.7;
  font-weight: 600;
}

#trackList .track-artist {
  color: #9b8d93;
  font-size: 11px;
  line-height: 1.7;
  margin-top: 1px;
}

#trackList .heart-btn {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 35px;
  height: 35px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255,255,255,.16);
  border-radius: 50%;
  background: rgba(10,7,9,.48);
  color: #f3e7ea;
  backdrop-filter: blur(9px);
  -webkit-backdrop-filter: blur(9px);
  font-size: 17px;
  opacity: 0;
  transition: opacity .25s ease, transform .2s ease, background .2s ease;
  z-index: 3;
}

#trackList .music-card:hover .heart-btn,
#trackList .music-card:focus-visible .heart-btn {
  opacity: 1;
}

#trackList .heart-btn:hover {
  transform: scale(1.08);
  background: rgba(95,20,48,.72);
}

#trackList .heart-btn.active {
  opacity: 1;
  color: #e7a9ba;
  background: rgba(95,20,48,.72);
}

@media (max-width: 1000px) {
  #trackList.track-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px 17px;
  }
}

@media (max-width: 650px) {
  #trackList.track-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 14px;
  }

  #trackList .track-cover-wrap {
    border-radius: 11px;
  }

  #trackList .track-info {
    padding-top: 9px;
  }

  #trackList .track-title {
    font-size: 12.5px;
  }

  #trackList .track-artist {
    font-size: 10.5px;
  }

  #trackList .heart-btn {
    opacity: 1;
    width: 31px;
    height: 31px;
    top: 7px;
    left: 7px;
  }
}

@media (max-width: 360px) {
  #trackList.track-list {
    gap: 19px 11px;
  }
}
</style>

<style>
/* =========================================
   TANINFY — LUXURY MINI PLAYER
========================================= */
.player {
  left: 150px !important;
  right: 24px !important;
  bottom: 18px !important;
  height: 72px;
  padding: 0 !important;
  border: 1px solid rgba(213,160,173,.16) !important;
  border-radius: 20px !important;
  background:
    linear-gradient(135deg, rgba(20,12,16,.94), rgba(10,8,10,.91)) !important;
  box-shadow:
    0 18px 55px rgba(0,0,0,.42),
    inset 0 1px 0 rgba(255,255,255,.035) !important;
  backdrop-filter: blur(24px) saturate(120%);
  -webkit-backdrop-filter: blur(24px) saturate(120%);
  overflow: hidden;
  opacity: 1 !important;
}

.player::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(213,160,173,.38), transparent);
  pointer-events: none;
}

.player::after {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  right: 25%;
  top: -120px;
  border-radius: 50%;
  background: rgba(129,26,53,.12);
  filter: blur(35px);
  pointer-events: none;
}

.player-inner {
  width: min(100% - 34px, 1180px) !important;
  height: 72px;
  position: relative;
  z-index: 1;
  display: grid !important;
  grid-template-columns: minmax(220px, 1fr) auto minmax(220px, 1fr);
  align-items: center;
  gap: 24px !important;
}

.now-playing-wrap {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.mini-player-cover {
  width: 46px !important;
  height: 46px !important;
  min-width: 46px !important;
  border-radius: 10px !important;
  border: 1px solid rgba(213,160,173,.2) !important;
  box-shadow: 0 8px 25px rgba(0,0,0,.3);
}

.now-playing strong {
  font-size: 12px !important;
  color: #f7eef1 !important;
  letter-spacing: -.1px;
}

.now-playing span {
  margin-top: 2px;
  font-size: 10px !important;
  color: #9c8d93 !important;
}

.player-controls {
  direction: ltr !important;
  display: flex !important;
  align-items: center;
  justify-content: center;
  gap: 20px !important;
}

.player-controls button {
  border: 0 !important;
  outline: none;
  background: transparent !important;
  color: #c99aa7 !important;
  padding: 0;
  display: grid;
  place-items: center;
}

.player-controls .skip-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  transition: background .2s ease, color .2s ease, transform .2s ease;
}

.player-controls .skip-btn svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.player-controls .skip-btn:hover {
  color: #f3c5d0 !important;
  background: rgba(129,26,53,.16) !important;
  transform: scale(1.08);
}

.player-controls .play-main {
  width: 46px !important;
  height: 46px !important;
  min-width: 46px;
  border-radius: 50%;
  background: linear-gradient(145deg, #a83251 0%, #741a34 100%) !important;
  border: 1px solid rgba(241,190,202,.24) !important;
  color: #fff !important;
  box-shadow:
    0 7px 22px rgba(129,26,53,.34),
    inset 0 1px 0 rgba(255,255,255,.14);
  transition: transform .2s ease, box-shadow .2s ease;
}

.player-controls .play-main:hover {
  transform: scale(1.07) !important;
  box-shadow:
    0 9px 28px rgba(129,26,53,.48),
    inset 0 1px 0 rgba(255,255,255,.16);
}

.player-controls .play-icon {
  font-size: 15px;
  line-height: 1;
  transform: translateX(1px);
}

.player-label {
  justify-self: end;
  color: #75666c !important;
  font-size: 9px !important;
  letter-spacing: 1.5px;
  opacity: .7;
}

@media(max-width:900px) {
  .player {
    left: 96px !important;
    right: 14px !important;
  }

  .player-inner {
    grid-template-columns: minmax(170px,1fr) auto !important;
  }

  .player-label {
    display: none !important;
  }
}

@media(max-width:650px) {
  .player {
    left: 10px !important;
    right: 10px !important;
    bottom: 76px !important;
    height: 64px;
    border-radius: 18px !important;
  }

  .player-inner {
    width: calc(100% - 20px) !important;
    height: 64px;
    grid-template-columns: minmax(0,1fr) auto !important;
    gap: 10px !important;
  }

  .mini-player-cover {
    width: 40px !important;
    height: 40px !important;
    min-width: 40px !important;
  }

  .now-playing-wrap {
    gap: 9px;
  }

  .now-playing strong {
    font-size: 10px !important;
  }

  .now-playing span {
    font-size: 9px !important;
  }

  .player-controls {
    gap: 7px !important;
  }

  .player-controls .skip-btn {
    width: 29px;
    height: 29px;
  }

  .player-controls .skip-btn svg {
    width: 16px;
    height: 16px;
  }

  .player-controls .play-main {
    width: 40px !important;
    height: 40px !important;
    min-width: 40px;
  }
}

/* =========================================
   TANINFY — PLAYLIST REDESIGN
   Cards: cover + name + song count
   Detail: large playlist cover + compact song list
========================================= */

.curated-playlists{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:24px 20px;
  margin-top:24px;
}

.curated-card{
  display:block !important;
  min-height:0 !important;
  border:0 !important;
  border-radius:0 !important;
  overflow:visible !important;
  background:transparent !important;
  box-shadow:none !important;
  cursor:pointer;
  transition:transform .25s ease;
}

.curated-card:hover{
  transform:translateY(-4px);
  border:0 !important;
  box-shadow:none !important;
}

.curated-card .curated-cover{
  width:100%;
  aspect-ratio:1 / 1;
  min-height:0 !important;
  height:auto;
  padding:0 !important;
  display:block;
  position:relative;
  overflow:hidden;
  border-radius:14px;
  border:1px solid rgba(213,160,173,.12);
  background:#181014;
  box-shadow:0 14px 38px rgba(0,0,0,.25);
}

.curated-card .curated-cover.has-image{
  background:#181014;
}

.curated-card .curated-cover img.playlist-cover-image{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
  transition:transform .45s ease,filter .35s ease;
}

.curated-card:hover .curated-cover img.playlist-cover-image{
  transform:scale(1.035);
  filter:brightness(.82);
}

.curated-card .curated-cover span,
.curated-card .curated-cover b,
.curated-card .curated-cover small{
  display:none !important;
}

.curated-card .curated-info{
  padding:12px 2px 0 !important;
  display:block !important;
}

.curated-card .curated-info > span,
.curated-card .curated-info p,
.curated-card .curated-info button{
  display:none !important;
}

.curated-card .curated-info h2{
  margin:0;
  color:#f8f1f3;
  font-size:14px;
  line-height:1.55;
  font-weight:600;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

.curated-card .playlist-song-count{
  margin-top:3px;
  color:#91868b;
  font-size:10px;
}

.playlist-detail{
  margin-top:30px;
  padding:0 0 70px;
  animation:appear .25s ease;
}

.playlist-detail-top{
  margin-bottom:18px;
}

.playlist-detail-back{
  border:0;
  background:transparent;
  color:#b98a99;
  font-size:12px;
  padding:5px 0;
  cursor:pointer;
}

.playlist-detail-back:hover{
  color:#fff;
}

.playlist-detail-hero{
  display:grid;
  grid-template-columns:minmax(260px,360px) minmax(0,1fr);
  align-items:end;
  gap:34px;
  padding:8px 0 30px;
  border-bottom:1px solid rgba(213,160,173,.12);
}

.playlist-detail-cover-wrap{
  width:100%;
  aspect-ratio:1 / 1;
  border-radius:16px;
  overflow:hidden;
  background:#181014;
  border:1px solid rgba(213,160,173,.12);
  box-shadow:0 22px 65px rgba(0,0,0,.34);
}

.playlist-detail-cover{
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
  transition:opacity .25s ease,transform .35s ease;
}
/* ===== TANINFY PLAYLIST — DYNAMIC LUXURY BACKDROP ===== */
.playlist-detail{
  --playlist-bg-image:none;
  position:relative;
  isolation:isolate;
  overflow:hidden;
  border-radius:22px;
  padding:18px 22px 78px;
  background:linear-gradient(180deg,rgba(9,7,9,.72) 0%,rgba(9,7,9,.88) 38%,rgba(9,7,9,.98) 100%);
  box-shadow:0 30px 90px rgba(0,0,0,.22);
}
.playlist-detail::before{
  content:"";
  position:absolute;
  inset:-45px;
  z-index:-2;
  background-image:
    linear-gradient(180deg,rgba(8,6,8,.42) 0%,rgba(8,6,8,.78) 52%,rgba(8,6,8,.97) 100%),
    var(--playlist-bg-image);
  background-position:center;
  background-size:cover;
  background-repeat:no-repeat;
  filter:blur(26px) saturate(1.18);
  transform:scale(1.08);
  opacity:.72;
  transition:background-image .55s ease,opacity .4s ease,filter .4s ease;
}
.playlist-detail::after{
  content:"";
  position:absolute;
  inset:0;
  z-index:-1;
  pointer-events:none;
  background:
    radial-gradient(circle at 18% 12%,rgba(213,160,173,.13),transparent 32%),
    radial-gradient(circle at 82% 18%,rgba(145,43,72,.15),transparent 34%),
    linear-gradient(180deg,transparent 0%,rgba(8,6,8,.18) 45%,rgba(8,6,8,.45) 100%);
}
.playlist-detail-hero,
.playlist-detail-list-head,
.playlist-detail-songs{
  position:relative;
  z-index:1;
}
.playlist-detail-cover-wrap{
  box-shadow:0 28px 80px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.06);
}
.playlist-detail-meta h2{
  text-shadow:0 8px 35px rgba(0,0,0,.45);
}
.playlist-detail-song{
  backdrop-filter:blur(12px);
}
.playlist-detail-song:hover{
  background:rgba(255,255,255,.055);
}
.playlist-detail-song.is-playing{
  background:linear-gradient(90deg,rgba(142,34,61,.28),rgba(255,255,255,.035));
  box-shadow:inset 3px 0 0 rgba(213,160,173,.75);
}

/* روشن: تمام نوشته‌های محیط پلی‌لیست مشکی/تیره */
body.light-theme .playlist-detail{
  color:#111;
  background:linear-gradient(180deg,rgba(255,255,255,.84) 0%,rgba(250,246,247,.94) 45%,rgba(246,239,241,.98) 100%);
  box-shadow:0 25px 70px rgba(70,35,45,.10);
}
body.light-theme .playlist-detail::before{
  background-image:
    linear-gradient(180deg,rgba(255,255,255,.60) 0%,rgba(255,255,255,.80) 48%,rgba(248,241,243,.96) 100%),
    var(--playlist-bg-image);
  opacity:.38;
  filter:blur(28px) saturate(.95);
}
body.light-theme .playlist-detail::after{
  background:
    radial-gradient(circle at 18% 12%,rgba(150,66,91,.10),transparent 32%),
    radial-gradient(circle at 82% 18%,rgba(120,40,65,.08),transparent 34%),
    linear-gradient(180deg,transparent 0%,rgba(255,255,255,.22) 55%,rgba(248,241,243,.48) 100%);
}
body.light-theme .playlist-detail-back,
body.light-theme .playlist-detail-kicker,
body.light-theme .playlist-detail-meta h2,
body.light-theme .playlist-detail-meta p,
body.light-theme .playlist-detail-list-head,
body.light-theme .playlist-detail-list-head span,
body.light-theme .playlist-detail-song-info strong,
body.light-theme .playlist-detail-song-info span,
body.light-theme .playlist-detail-number,
body.light-theme .playlist-detail-empty,
body.light-theme .playlist-detail-actions button{
  color:#111 !important;
}
body.light-theme .playlist-detail-list-head span:last-child,
body.light-theme .playlist-detail-song-info span{
  color:#2b2528 !important;
}
body.light-theme .playlist-detail-song{
  border-bottom-color:rgba(40,28,33,.12);
}
body.light-theme .playlist-detail-song:hover{
  background:rgba(255,255,255,.58);
}
body.light-theme .playlist-detail-song.is-playing{
  background:linear-gradient(90deg,rgba(130,34,61,.10),rgba(255,255,255,.45));
  box-shadow:inset 3px 0 0 rgba(120,35,58,.72);
}
body.light-theme .playlist-secondary-action{
  background:rgba(255,255,255,.55);
  border-color:rgba(40,28,33,.16);
}
body.light-theme .playlist-main-action{
  color:#fff !important;
}


.playlist-detail-cover.is-song-cover{
  transform:scale(1.015);
}

.playlist-detail-meta{
  min-width:0;
  padding-bottom:7px;
}

.playlist-detail-kicker{
  color:#b96e83;
  font:700 9px Arial,sans-serif;
  letter-spacing:2.5px;
}

.playlist-detail-meta h2{
  margin:8px 0 5px;
  font-size:clamp(28px,4vw,48px);
  line-height:1.15;
  color:#f8f1f3;
  font-weight:700;
}

.playlist-detail-meta p{
  margin:0;
  color:#91868b;
  font-size:12px;
}

.playlist-detail-actions{
  display:flex;
  align-items:center;
  gap:11px;
  margin-top:25px;
}

.playlist-main-action,
.playlist-secondary-action{
  border:1px solid rgba(213,160,173,.18);
  color:#f8f1f3;
  background:rgba(255,255,255,.025);
  display:grid;
  place-items:center;
  cursor:pointer;
  transition:.2s ease;
}

.playlist-main-action{
  width:52px;
  height:52px;
  border-radius:50%;
  background:linear-gradient(135deg,#9b304d,#64152b);
  border-color:rgba(213,160,173,.3);
  font-size:19px;
  box-shadow:0 8px 25px rgba(89,16,33,.25);
}

.playlist-secondary-action{
  width:46px;
  height:46px;
  border-radius:50%;
  font-size:21px;
}

.playlist-main-action:hover,
.playlist-secondary-action:hover{
  transform:scale(1.06);
  background:rgba(129,26,53,.22);
}

.playlist-secondary-action.active{
  color:#ef8da7;
  border-color:rgba(239,141,167,.35);
}

.playlist-detail-list-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:15px;
  margin:26px 0 6px;
  color:#f8f1f3;
  font-size:13px;
  font-weight:600;
}

.playlist-detail-list-head span:last-child{
  color:#91868b;
  font-size:10px;
  font-weight:400;
}

.playlist-detail-songs{
  width:100%;
}

.playlist-detail-song{
  display:grid;
  grid-template-columns:30px 52px minmax(0,1fr) auto auto;
  align-items:center;
  gap:14px;
  min-height:76px;
  padding:10px 7px;
  border-bottom:1px solid rgba(213,160,173,.08);
  border-radius:10px;
  transition:background .2s ease,border-color .2s ease;
  cursor:pointer;
}

.playlist-detail-song:hover{
  background:rgba(129,26,53,.08);
}

.playlist-detail-song.is-playing{
  background:linear-gradient(90deg,rgba(129,26,53,.18),rgba(129,26,53,.05));
  border-bottom-color:rgba(213,160,173,.2);
}

.playlist-detail-number{
  color:#71646a;
  font-size:10px;
  text-align:center;
}

.playlist-detail-song.is-playing .playlist-detail-number{
  color:#d5a0ad;
}

.playlist-detail-song-cover{
  width:52px;
  height:52px;
  border-radius:9px;
  object-fit:cover;
  display:block;
  background:#21141a;
  border:1px solid rgba(213,160,173,.1);
}

.playlist-detail-song-info{
  min-width:0;
}

.playlist-detail-song-info strong,
.playlist-detail-song-info span{
  display:block;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

.playlist-detail-song-info strong{
  color:#f8f1f3;
  font-size:12px;
  font-weight:600;
}

.playlist-detail-song.is-playing .playlist-detail-song-info strong{
  color:#efb0bd;
}

.playlist-detail-song-info span{
  color:#91868b;
  font-size:10px;
  margin-top:2px;
}

.playlist-detail-song-play{
  width:35px;
  height:35px;
  border:1px solid rgba(213,160,173,.13);
  border-radius:50%;
  background:transparent;
  color:#d5a0ad;
  display:grid;
  place-items:center;
  font-size:12px;
}

.playlist-detail-song-heart{
  width:35px;
  height:35px;
  border:0;
  background:transparent;
  color:#d5a0ad;
  font-size:19px;
  display:grid;
  place-items:center;
}

.playlist-detail-song-heart.active{
  color:#ef8da7;
}

.playlist-detail-song-cover-wrap{
  position:relative;
  width:52px;
  height:52px;
}

.playlist-detail-song-cover-wrap .playlist-detail-song-cover{
  width:100%;
  height:100%;
}

.playlist-detail-song-cover-play{
  position:absolute;
  inset:0;
  display:grid;
  place-items:center;
  border-radius:9px;
  background:rgba(8,5,7,.42);
  color:#fff;
  opacity:0;
  transition:.2s;
  pointer-events:none;
  font-size:12px;
}

.playlist-detail-song:hover .playlist-detail-song-cover-play,
.playlist-detail-song.is-playing .playlist-detail-song-cover-play{
  opacity:1;
}

.playlist-detail-song.is-playing .playlist-detail-song-cover-play{
  background:rgba(95,20,48,.58);
}

.playlist-detail-empty{
  padding:30px 10px;
  color:#91868b;
  text-align:center;
  font-size:12px;
}

@media(max-width:1000px){
  .curated-playlists{
    grid-template-columns:repeat(3,minmax(0,1fr));
  }
}

@media(max-width:750px){
  .curated-playlists{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:20px 14px;
  }

  .playlist-detail-hero{
    grid-template-columns:190px minmax(0,1fr);
    gap:22px;
  }

  .playlist-detail-meta h2{
    font-size:27px;
  }
}

@media(max-width:520px){
  .curated-playlists{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:18px 12px;
  }

  .curated-card .curated-cover{
    border-radius:11px;
  }

  .curated-card .curated-info h2{
    font-size:12px;
  }

  .curated-card .playlist-song-count{
    font-size:9px;
  }

  .playlist-detail-hero{
    grid-template-columns:1fr;
    align-items:start;
    gap:20px;
  }

  .playlist-detail-cover-wrap{
    width:min(74vw,300px);
    margin:0 auto;
  }

  .playlist-detail-meta{
    text-align:right;
  }

  .playlist-detail-meta h2{
    font-size:26px;
  }

  .playlist-detail-actions{
    margin-top:18px;
  }

  @media (max-width: 700px) {

  .playlist-detail-song {
    /*
      ترتیب:
      شماره | کاور | اطلاعات آهنگ | پلی
    */
    grid-template-columns: 22px 54px minmax(0, 1fr) 34px !important;

    column-gap: 15px !important;
    row-gap: 8px !important;

    min-height: 74px;
    padding-top: 10px;
    padding-bottom: 10px;

    /* دکمه کمی از لبه فاصله داشته باشد */
    padding-left: 16px;
    padding-right: 3px;
  }

  .playlist-detail-song-cover-wrap,
  .playlist-detail-song-cover {
    width: 54px;
    height: 54px;
  }

  .playlist-detail-song-info {
    min-width: 0;
    padding: 0 !important;
  }

  .playlist-detail-song-info strong {
    font-size: 11px;
  }

  .playlist-detail-song-info span {
    font-size: 9px;
  }

  .playlist-detail-song-play {
    width: 34px;
    height: 34px;
  }

  .playlist-detail-song-heart {
    width: 34px;
    height: 34px;
  }
}
  }

  .playlist-detail-song-cover-wrap,
  .playlist-detail-song-cover{
    width:54px;
    height:54px;
  }

  .playlist-detail-song-info{
    min-width:0;
    padding-inline:2px;
  }

  .playlist-detail-song-info strong{
    font-size:11px;
  }

  .playlist-detail-song-info span{
    font-size:9px;
  }

  .playlist-detail-song-play,
  .playlist-detail-song-heart{
    width:34px;
    height:34px;
  }
}

</style>


<style>
/* TANINFY — FINAL VISUAL TWEAKS */

/* Playlist title: white in dark theme, dark in light theme */
.curated-card .curated-info h2 {
  color: #f8f1f3 !important;
}

body.light-theme .curated-card .curated-info h2 {
  color: #34232a !important;
}

body.light-theme .curated-card .playlist-song-count {
  color: #796b71 !important;
}

/* Playlist detail song covers: slightly smaller than the main playlist cover,
   while still staying clearly visible in the list */
.playlist-detail-song {
  grid-template-columns: 30px 64px minmax(0,1fr) auto auto;
  min-height: 84px;
  gap: 14px;
}

.playlist-detail-song-cover {
  width: 64px;
  height: 64px;
  border-radius: 10px;
}

/* Favorite artists: one horizontal, scrollable row of circular profiles */
#favoriteArtistList {
  display: flex;
  flex-wrap: nowrap;
  gap: 18px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 6px 2px 12px;
  scrollbar-width: thin;
  -webkit-overflow-scrolling: touch;
}

#favoriteArtistList::-webkit-scrollbar {
  height: 5px;
}

#favoriteArtistList::-webkit-scrollbar-thumb {
  background: rgba(213,160,173,.35);
  border-radius: 20px;
}

#favoriteArtistList .favorite-artist-row {
  flex: 0 0 112px;
  width: 112px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 7px;
  padding: 4px 0 8px;
  border: 0;
  min-width: 92px;
}

#favoriteArtistList .favorite-artist-row img {
  width: 86px;
  height: 86px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(213,160,173,.22);
  box-shadow: 0 7px 22px rgba(0,0,0,.22);
}

#favoriteArtistList .favorite-artist-open {
  width: 100%;
  padding: 0;
  text-align: center;
}

#favoriteArtistList .favorite-artist-open strong {
  display: block;
  max-width: 112px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
}

#favoriteArtistList .favorite-artist-open span {
  display: none;
}

#favoriteArtistList .favorite-artist-remove {
  position: absolute;
  width: 22px;
  height: 22px;
  margin-left: 62px;
  margin-top: 62px;
  border: 1px solid rgba(213,160,173,.18);
  background: rgba(20,12,16,.9);
  font-size: 12px;
  z-index: 2;
}

#favoriteArtistList .favorite-artist-row {
  position: relative;
}

/* Favorite songs: compact list with very small rounded-square covers */
#favoriteList .list-item {
  display: grid;
  grid-template-columns: 42px minmax(0,1fr) auto;
  align-items: center;
  gap: 11px;
  padding: 9px 0;
}

#favoriteList .favorite-song-cover {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  object-fit: cover;
  display: block;
  background: #21141a;
  border: 1px solid rgba(213,160,173,.1);
}

#favoriteList .list-item strong {
  font-size: 12px;
}

#favoriteList .list-item span {
  font-size: 10px;
}

#favoriteList .remove-btn {
  font-size: 10px;
  padding: 6px 9px;
}

/* Light theme for the new favorite-song list */
body.light-theme #favoriteList .favorite-song-cover {
  background: #eee5e8;
  border-color: rgba(74,35,49,.12);
}
</style>


<style>
/* REMOVE THE SHARP OUTER HOVER BOX AROUND SONG COVERS */
#trackList .music-card.track,
#trackList .music-card.track:hover,
#trackList .music-card.track:focus,
#trackList .music-card.track:focus-visible,
#trackList .music-card.track:active {
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  outline: none !important;
}

#trackList .track-cover-wrap {
  border-radius: 13px !important;
  overflow: hidden !important;
}
</style>


<style>
/* Playlist detail typography */
.playlist-detail-song .playlist-detail-song-title {
  color: #f8f1f3 !important;
}
.playlist-detail-song .playlist-detail-song-artist {
  color: #91868b !important;
}
body.light-theme .playlist-detail-song .playlist-detail-song-title {
  color: #34232a !important;
}
body.light-theme .playlist-detail-song .playlist-detail-song-artist {
  color: #796b71 !important;
}

/* Favorite artists: larger circular avatars */
#favoriteArtistList .favorite-artist-row {
  flex-basis: 128px !important;
  width: 128px !important;
  min-width: 128px !important;
}
#favoriteArtistList .favorite-artist-row img {
  width: 100px !important;
  height: 100px !important;
}
#favoriteArtistList .favorite-artist-open strong {
  max-width: 128px !important;
}
#favoriteArtistList .favorite-artist-remove {
  margin-left: 73px !important;
  margin-top: 73px !important;
}

/* Keep the playlist detail list compact */
.playlist-detail-song-cover {
  width: 64px !important;
  height: 64px !important;
}
</style>

<style>
/* FINAL STABILITY / PLAYLIST FIXES */
.curated-card:focus,
.curated-card:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--pink) 60%, transparent);
  outline-offset: 4px;
}
.curated-card .curated-cover { border:0 !important; }
body.light-theme .curated-card { background:transparent !important; color:#111 !important; }
body.light-theme .curated-card .curated-info h2 { color:#111 !important; }
body.light-theme .curated-card .playlist-song-count { color:#3f3539 !important; }
.playlist-detail-cover,
.playlist-detail-cover-wrap { border-radius:18px !important; }
.playlist-detail-song-cover,
.playlist-detail-song-cover-wrap { border-radius:10px !important; }

.favorite-play-bar{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 14px}
.favorite-play-bar .btn{padding:9px 18px;font-size:12px}
</style>

<style id="homeArtistStripCSS">
/* Explore: one-line, swipeable random artists row */
.home-artists{margin-top:34px}
.home-artist-strip{display:flex;flex-wrap:nowrap;gap:18px;overflow-x:auto;overflow-y:hidden;margin-top:18px;padding:6px 2px 14px;
  scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none;cursor:grab;touch-action:pan-x pan-y;overscroll-behavior-x:contain}
.home-artist-strip::-webkit-scrollbar{display:none}
.home-artist-strip.dragging{cursor:grabbing;scroll-snap-type:none}
.home-artist-strip.dragging *{pointer-events:none}
.home-artist-item{flex:0 0 auto;width:118px;border:0;background:transparent;padding:0;color:#f8f1f3;font:inherit;text-align:center;
  display:flex;flex-direction:column;align-items:center;gap:8px;scroll-snap-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}
.home-artist-photo{width:104px;height:104px;border-radius:50%;overflow:hidden;position:relative;background:linear-gradient(145deg,#3a1f2a,#1a1015);
  border:2px solid rgba(213,160,173,.28);box-shadow:0 8px 22px rgba(0,0,0,.32);transition:transform .22s,border-color .22s;
  display:grid;place-items:center;font-size:36px;font-weight:800;color:#e9c6cf}
.home-artist-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.home-artist-item:hover .home-artist-photo,.home-artist-item:focus-visible .home-artist-photo{transform:translateY(-4px);border-color:rgba(213,160,173,.6)}
.home-artist-item strong{display:block;max-width:100%;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.home-artist-item span.home-artist-count{font-size:11px;color:#a99ba1;margin-top:-4px}
body.light-theme .home-artist-item{color:#34232a}
body.light-theme .home-artist-item span.home-artist-count{color:#7a6870}
body.light-theme .home-artist-photo{border-color:rgba(140,40,67,.22);background:linear-gradient(145deg,#f3dfe5,#e8cbd4);color:#8c2843}
@media(max-width:650px){.home-artist-strip{gap:14px}.home-artist-item{width:96px}.home-artist-photo{width:84px;height:84px;font-size:30px}}
</style>
<style id="taninfy-layout-fix">
/* پلی‌لیست‌ها: یک ردیف خطی با اسکرول افقی */
.curated-playlists,#page-home .curated-playlists{
  display:flex!important;flex-wrap:nowrap!important;grid-template-columns:none!important;
  gap:16px!important;overflow-x:auto!important;overflow-y:hidden!important;
  scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;
  padding:4px 2px 14px!important;scrollbar-width:thin;
}
.curated-playlists::-webkit-scrollbar{height:6px}
.curated-playlists::-webkit-scrollbar-thumb{background:rgba(213,160,173,.25);border-radius:6px}
.curated-playlists .curated-card,#page-home .curated-playlists .curated-card{
  flex:0 0 190px!important;width:190px!important;min-width:0!important;scroll-snap-align:start;
}
@media(max-width:650px){
  .curated-playlists .curated-card,#page-home .curated-playlists .curated-card{flex-basis:150px!important;width:150px!important}
}

/* هنرمندان: دایره‌های بزرگ‌تر، بدون کارت و حلقه زرشکی */
.artist-directory{grid-template-columns:repeat(auto-fill,minmax(190px,1fr))!important;gap:30px 18px!important}
.artist-directory-card,body.light-theme .artist-directory-card{
  background:transparent!important;border:0!important;box-shadow:none!important;padding:6px 4px 10px!important;
}
.artist-directory-card:hover{background:transparent!important;border:0!important;transform:translateY(-4px)}
.artist-directory-photo{width:min(100%,175px)!important}
.artist-directory-card img{width:100%!important;border:0!important;box-shadow:0 10px 28px rgba(0,0,0,.35)!important}
.artist-directory-card strong{font-size:15px!important;margin-top:8px!important}
.artist-directory-favorite{
  width:32px!important;height:32px!important;font-size:21px!important;border:0!important;
  background:rgba(20,14,18,.72)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  right:6px!important;bottom:6px!important;box-shadow:0 3px 10px rgba(0,0,0,.4)!important;
}
.artist-directory-favorite.active{background:#d5a0ad!important;color:#211017!important}
@media(max-width:650px){
  .artist-directory{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:22px 12px!important}
  .artist-directory-photo{width:min(100%,150px)!important}
  .artist-directory-card img{width:100%!important}
}
</style>
</head>

<body>

<div class="success-check-overlay" id="successCheckOverlay" aria-hidden="true">
  <div class="success-check-box">
    <div class="success-check-circle">
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle class="success-ring" cx="40" cy="40" r="36"></circle>
        <circle class="success-ring-progress" cx="40" cy="40" r="36"></circle>
        <path class="success-check" d="M23 41 L34 52 L57 28"></path>
      </svg>
    </div>
    <div class="success-check-text" id="successCheckText">با موفقیت انجام شد</div>
  </div>
</div>

<header class="topbar">
  <div class="topbar-left">
    <button class="menu-toggle" id="menuToggle" aria-label="باز کردن منو">
      <span></span><span></span><span></span>
    </button>
    <button class="topbar-arrow" type="button" aria-label="بازگشت" onclick="history.back()">‹</button>
    <button class="topbar-arrow forward" type="button" aria-label="جلو" onclick="history.forward()">›</button>
  </div>
  <div class="topbar-right">
    <a class="top-login" id="topLoginLink" href="#login" data-page="login">ورود | ثبت‌نام</a>
    <button class="top-account" id="topAccountLink" type="button" aria-label="منوی حساب کاربری" aria-expanded="false" aria-controls="accountDropdown" style="display:none;">
      <img id="topAccountAvatar" alt="">
      <span id="topAccountName">حساب کاربری</span>
      <span class="account-chevron" aria-hidden="true">⌄</span>
    </button>
    <div class="account-dropdown" id="accountDropdown" aria-hidden="true">
      <div class="account-dropdown-heading">حساب کاربری</div>
      <button type="button" class="account-dropdown-item" data-account-page="profile"><span>♙</span> پروفایل</button>
      <button type="button" class="account-dropdown-item" data-account-page="settings"><span>⚙</span> تنظیمات</button>
      <div class="account-dropdown-divider"></div>
      <button type="button" class="account-dropdown-item account-logout" id="accountLogoutBtn"><span>↪</span> خروج از حساب</button>
    </div>
  </div>
</header>

<aside class="app-sidebar">
  <a class="sidebar-brand" href="#" data-page="home">
    <span class="sidebar-logo">♫</span><strong>taninfy</strong>
  </a>
  <nav class="sidebar-nav">
    <a class="active" href="#home" data-page="home"><span>⌂</span>خانه</a>
    <a href="#playlist" data-page="playlist"><span>♫</span>پلی لیست</a>
    <a href="#artists" data-page="artists"><span>♬</span>هنرمندان</a>
    <a href="#favorites" data-page="favorites"><span>♡</span>مورد علاقه</a>
    <a href="#search" data-action="open-search" aria-label="جستجو"><span>⌕</span>جستجو</a>
  </nav>
  <div class="sidebar-bottom">
    <small>YOUR MOOD, YOUR SOUND</small>
  </div>
</aside>

<div class="menu-overlay" id="menuOverlay"></div>

<aside class="side-menu" id="sideMenu">

  <div class="menu-head">
    <span class="menu-label">TANINFY / MENU</span>
    <button class="menu-close" id="menuClose" aria-label="بستن منو">×</button>
  </div>

  <div class="menu-profile" id="menuProfile" style="display:none;">
    <img id="menuProfileAvatar" alt="Profile photo">
    <div class="menu-profile-info">
      <strong id="menuProfileName">Taninfy User</strong>
      <span id="menuProfileNickname">@username</span>
    </div>
  </div>

  <nav class="menu-links">

    <a href="#home" data-page="home">
      <span class="menu-icon">◉</span>
      <span>اکسپلور</span>
    </a>

    <a href="#playlist" data-page="playlist">
      <span class="menu-icon">♫</span>
      <span>پلی لیست</span>
    </a>

    <a href="#artists" data-page="artists">
      <span class="menu-icon">♬</span>
      <span>هنرمندان</span>
    </a>

    <a href="#favorites" data-page="favorites">
      <span class="menu-icon">♡</span>
      <span>مورد علاقه</span>
    </a>

    <a href="#profile" data-page="profile">
      <span class="menu-icon">♙</span>
      <span>پروفایل</span>
    </a>

  </nav>

  <div class="menu-footer">YOUR MOOD, YOUR SOUND</div>

</aside>

<main>

<!-- HOME PAGE -->

<section class="page active" id="page-home">

  <div class="wrap explore-wrap ex-wrap">

    <!-- header: Explore. + search -->
    <div class="ex-head">
      <h1 class="ex-title">Explore<span>.</span></h1>
      <button type="button" class="ex-search" id="exSearchBtn" aria-label="جستجو">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
        <span>آهنگ، خواننده یا حال‌وهوا...</span>
      </button>
    </div>

    <!-- mood chips -->
    <div class="ex-moods" id="exMoods" role="tablist" aria-label="حال امشبت؟">
      <span class="ex-moods-label">حال امشبت؟</span>
      <button type="button" class="ex-chip active" data-mood="night" role="tab">شب‌گردی</button>
      <button type="button" class="ex-chip" data-mood="calm" role="tab">آرامش</button>
      <button type="button" class="ex-chip" data-mood="energy" role="tab">انرژی</button>
      <button type="button" class="ex-chip" data-mood="nostalgia" role="tab">دلتنگی</button>
    </div>

    <!-- hero -->
    <section class="ex-hero" id="exHero" data-mood="night">
      <div class="ex-disc" aria-hidden="true"><div class="ex-vinyl"></div></div>
      <div class="ex-hero-body">
        <span class="ex-hero-tag" id="exHeroTag">میکس امشب · ساخته‌شده برای تو</span>
        <h2 id="exHeroTitle">شهر خوابه.</h2>
        <p id="exHeroDesc">بیس آروم، خیابون خالی و صدایی که تا صبح همراهته.</p>
        <div class="ex-hero-actions">
          <button type="button" class="ex-hero-btn" id="exHeroBtn">پخش</button>
          <div class="ex-bars" id="exBars" aria-hidden="true"></div>
        </div>
      </div>
    </section>

    <!-- برای هر لحظه -->
    <section class="ex-sec" id="mixes">
      <h2 class="ex-h">برای هر لحظه</h2>
      <div class="ex-cards" id="exCards"></div>
    </section>

    <!-- hot list + genres -->
    <div class="ex-split">
      <section class="ex-hot" id="exHot">
        <div class="ex-hot-head">
          <h2 class="ex-h" id="exHotTitle">داغ‌ترین‌های هفته</h2>
          <button type="button" class="ex-clear" id="exClear" hidden>همه ژانرها ✕</button>
        </div>
        <div class="ex-list" id="exList"></div>
        <button type="button" class="ex-more" id="exMore">نمایش بیشتر</button>
      </section>

      <section class="ex-genres">
        <h2 class="ex-h">ژانرها</h2>
        <div class="ex-genre-grid" id="exGenres"></div>
      </section>
    </div>

    <!-- kept from your old page (delete these two sections if you don't want them) -->
    <section id="homeArtists" class="home-artists">
      <div class="section-title">
        <div>
          <h2>هنرمندان منتخب</h2>
          <p>هر بار یه سری متفاوت؛ بکش و بقیه رو ببین.</p>
        </div>
      </div>
      <div class="home-artist-strip" id="homeArtistStrip" aria-label="هنرمندان منتخب"></div>
    </section>

    <section class="tracks" id="tracks">
      <div class="section-title">
        <div>
          <h2>آهنگ‌های منتخب</h2>
          <p>انتخابی برای حال‌وهوای تو.</p>
        </div>
      </div>
      <div class="track-list" id="trackList"></div>
    </section>

  </div>

</section>

<!-- SEARCH PAGE -->
<section class="page" id="page-search">
  <div class="wrap search-page-wrap">
    <div class="section-title">
      <div>
        <h1>جستجو</h1>
        <p>آهنگ، خواننده یا پلی‌لیست موردنظرت رو پیدا کن.</p>
      </div>
    </div>
    <label class="top-search search-page-input">
      <span>⌕</span>
      <input id="topMusicSearch" type="search" placeholder="جستجوی آهنگ، خواننده یا پلی لیست..." autocomplete="off">
    </label>
  </div>
</section>

<!-- PROFILE PAGE -->

<section class="page" id="page-profile">

  <div class="wrap">

    <button class="back-btn" data-page="home">← بازگشت به صفحه اصلی</button>

    <div class="page-heading">
      <small>YOUR SPACE</small>
      <h1>Profile</h1>
    </div>

    <div class="panel profile-panel" id="profileGuestPanel">
      <h2>پروفایل تو</h2>
      <p>برای ساخت پروفایل شخصی، اول با Google وارد Taninfy شو.</p>
      <button class="btn btn-primary" type="button" id="profileLoginBtn">Sign in with Google</button>
    </div>

    <div class="panel profile-card" id="profileCard" style="display:none;">
      <div class="profile-avatar-wrap">
        <img id="profileAvatar" class="profile-avatar" alt="Profile photo">
      </div>
      <div class="profile-main">
        <span class="profile-kicker">TANINFY PROFILE</span>
        <h2 id="profileDisplayName">Your Name</h2>
        <p id="profileNicknameDisplay">@nickname</p>
      </div>
      <div class="profile-details">
        <div><span>NAME</span><strong id="profileNameDisplay">—</strong></div>
        <div><span>NICKNAME</span><strong id="profileNicknameDisplay2">—</strong></div>
      </div>
    </div>

    <div class="panel" id="profileEditPanel" style="display:none;">
      <h2>ویرایش پروفایل</h2>
      <form class="form" id="profileForm">
        <input class="field" id="profileName" type="text" placeholder="نام شما" required>
        <input class="field" id="profileNickname" type="text" placeholder="Nickname" maxlength="24" required>
        <button class="btn btn-primary" type="submit">ذخیره پروفایل</button>
        <div class="form-status" id="profileStatus"></div>
      </form>
    </div>

  </div>

</section>

<!-- FAVORITES PAGE -->

<section class="page" id="page-favorites">

  <div class="wrap">

    <button class="back-btn" data-page="home">← بازگشت به صفحه اصلی</button>

    <div class="page-heading">
      <small>YOUR COLLECTION</small>
      <h1>Favorites ♡</h1>
    </div>

    <div class="panel">
      <h2>هنرمندان موردعلاقه</h2>
      <div id="favoriteArtistList"></div>
    </div>

    <div class="panel">
      <h2>آهنگ‌های موردعلاقه</h2>
      <div class="favorite-play-bar" id="favoritePlayBar" style="display:none;">
        <button class="btn btn-primary" type="button" id="favoritePlayAll">▶ پخش همه</button>
        <button class="btn btn-secondary" type="button" id="favoriteShuffleAll">⤨ پخش تصادفی</button>
      </div>
      <div id="favoriteList"></div>
    </div>

  </div>

</section>

<!-- PLAYLIST PAGE -->

<section class="page" id="page-artists">
  <div class="wrap">
    <div class="page-heading">
      <small>TANINFY / ARTISTS</small>
      <h1>هنرمندان</h1>
      <p class="artists-intro">خواننده‌ها و هنرمندان Taninfy را کشف کن؛ برای دیدن آهنگ‌ها وارد پروفایل هر هنرمند شو.</p>
    </div>
    <div class="artists-search" role="search">
      <svg class="artists-search-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
      <input id="artistSearchInput" type="search" placeholder="جستجوی هنرمند..." autocomplete="off" spellcheck="false" aria-label="جستجوی هنرمند">
      <button id="artistSearchClear" class="artists-search-clear" type="button" aria-label="پاک کردن جستجو" hidden>×</button>
    </div>
    <div class="artist-directory" id="artistDirectory"></div>
  </div>
</section>

<section class="page" id="page-playlist">
  <div class="wrap">
    <button class="back-btn" data-page="home">← بازگشت به صفحه اصلی</button>

    <div class="page-heading">
      <small>TANINFY / PLAYLISTS</small>
      <h1>پلی لیست‌ها ♫</h1>
    </div>

    <p class="curated-intro">
      همهٔ پلی‌لیست‌های ساخته‌شده و مجموعه‌های Taninfy اینجا نمایش داده می‌شوند.
    </p>

    <div class="playlist-sections" id="curatedPlaylistGrid"></div>

    <section class="playlist-detail" id="playlistDetail" style="display:none;">
      <div class="playlist-detail-top">
        <button class="playlist-detail-back" id="playlistDetailBack" type="button">← همه پلی لیست‌ها</button>
      </div>

      <div class="playlist-detail-hero">
        <div class="playlist-detail-cover-wrap">
          <img id="playlistDetailCover" class="playlist-detail-cover" src="" alt="">
        </div>

        <div class="playlist-detail-meta">
          <span class="playlist-detail-kicker">TANINFY PLAYLIST</span>
          <h2 id="playlistDetailTitle">Playlist</h2>
          <p id="playlistDetailCount">0 آهنگ</p>

          <div class="playlist-detail-actions">
            <button id="playlistDetailPlay" class="playlist-main-action" type="button" title="پخش پلی لیست">▶</button>
            <button id="playlistDetailShuffle" class="playlist-secondary-action" type="button" title="پخش تصادفی">⤨</button>
            <button id="playlistDetailFavorite" class="playlist-secondary-action" type="button" title="لایک پلی لیست">♡</button>
          </div>
        </div>
      </div>

      <div class="playlist-detail-list-head">
        <span>آهنگ‌ها</span>
        <span id="playlistDetailListCount">0 آهنگ</span>
      </div>

      <div id="playlistDetailSongs" class="playlist-detail-songs"></div>
    </section>

    <div class="panel playlist-empty-state" id="playlistEmptyState" style="display:none;">
      <h2>هنوز پلی لیستی ساخته نشده</h2>
      <p>با افزودن آهنگ‌ها به پلی‌لیست، اینجا نمایش داده می‌شود.</p>
    </div>
  </div>
</section>

<!-- LOGIN / SIGNUP PAGE -->

<section class="page" id="page-login">

  <div class="wrap">

    <button class="back-btn" data-page="home">← بازگشت به صفحه اصلی</button>

    <div class="page-heading">
      <small>WELCOME TO TANINFY</small>
      <h1>Sign in / Log in</h1>
    </div>

    <div class="panel auth-panel">
      <div class="auth-mark">T</div>
      <h2 id="authTitle">ورود به Taninfy</h2>
      <p id="authDescription">با حساب Google وارد شو؛ ایمیل به‌صورت خودکار از حساب Google دریافت می‌شود و لازم نیست دوباره واردش کنی.</p>
      <button class="btn btn-primary google-btn" type="button" id="googleLoginBtn">Continue with Google</button>
      <div class="form-status" id="loginStatus"></div>
      <div id="userAccountBox" class="signed-user" style="display:none;">
        <img id="signedUserAvatar" alt="Profile photo">
        <div><strong id="signedUserName"></strong><span>حساب Google متصل است</span></div>
        <button class="btn btn-secondary" type="button" id="logoutBtn">Log out</button>
      </div>
    </div>

  </div>

</section>

<!-- SETTINGS PAGE -->
<section class="page" id="page-settings">
  <div class="wrap">
    <button class="back-btn" data-page="home">← بازگشت به صفحه اصلی</button>
    <div class="page-heading">
      <small>TANINFY / PREFERENCES</small>
      <h1>تنظیمات</h1>
      <p class="settings-intro">تجربه شنیدن موسیقی را مطابق سلیقه‌ات تنظیم کن.</p>
    </div>

    <div class="settings-layout">
      <section class="panel settings-card">
        <div class="settings-card-heading"><span class="settings-symbol">◐</span><div><h2>ظاهر و پوسته</h2><p>رنگ و حال‌وهوای Taninfy را انتخاب کن.</p></div></div>
        <div class="setting-row"><div><strong>حالت نمایش</strong><span>روشن یا تاریک</span></div>
          <div class="segmented-control" role="group" aria-label="حالت نمایش">
            <button type="button" data-theme-mode="dark">تاریک</button><button type="button" data-theme-mode="light">روشن</button>
          </div>
        </div>
        <div class="setting-row setting-column"><div><strong>رنگ اصلی سایت</strong><span>رنگ دکمه‌ها و جزئیات</span></div>
          <div class="accent-options">
            <button type="button" class="accent-swatch" data-accent="#d5a0ad" style="--swatch:#d5a0ad" aria-label="صورتی چرک"></button>
            <button type="button" class="accent-swatch" data-accent="#b58bd8" style="--swatch:#b58bd8" aria-label="بنفش"></button>
            <button type="button" class="accent-swatch" data-accent="#7fa9d8" style="--swatch:#7fa9d8" aria-label="آبی"></button>
            <button type="button" class="accent-swatch" data-accent="#83b69a" style="--swatch:#83b69a" aria-label="سبز"></button>
            <button type="button" class="accent-swatch" data-accent="#d2ad75" style="--swatch:#d2ad75" aria-label="طلایی"></button>
            <label class="custom-accent">＋ <input id="customAccent" type="color" value="#d5a0ad" aria-label="انتخاب رنگ دلخواه"></label>
          </div>
        </div>
        <div class="setting-row"><div><strong>اندازه نوشته‌ها</strong><span>برای خوانایی بهتر</span></div>
          <select id="textScale" class="settings-select"><option value="0.95">کوچک</option><option value="1" selected>معمولی</option><option value="1.08">بزرگ</option></select>
        </div>
      </section>

      <section class="panel settings-card">
        <div class="settings-card-heading"><span class="settings-symbol">♧</span><div><h2>حریم خصوصی</h2><p>کنترل نمایش اطلاعات حساب.</p></div></div>
        <div class="setting-row"><div><strong>نمایش عمومی پروفایل</strong><span>اجازه بده دیگران پروفایلت را ببینند.</span></div><label class="switch"><input id="settingPublicProfile" type="checkbox" checked><span></span></label></div>
        <div class="setting-row"><div><strong>نمایش پلی لیست‌ها</strong><span>پلی لیست‌ها در پروفایلت نمایش داده شوند.</span></div><label class="switch"><input id="settingShowPlaylists" type="checkbox" checked><span></span></label></div>
        <div class="setting-row"><div><strong>ارتباط با ما</strong><span>ارسال نظر، پیشنهاد یا پیام به Taninfy.</span></div><button type="button" class="btn btn-secondary" data-page="contact">ورود به صفحه ارتباط</button></div>
      </section>

    </div>
    <div class="settings-bottom"><span id="settingsStatus" role="status">تنظیمات به‌صورت خودکار ذخیره می‌شوند.</span><button type="button" class="btn btn-secondary" id="resetSettings">بازگردانی تنظیمات پیش‌فرض</button></div>
  </div>
</section>

<!-- CONTACT PAGE -->

<section class="page" id="page-contact">

  <div class="wrap">

    <button class="back-btn" data-page="home">← بازگشت به صفحه اصلی</button>

    <div class="page-heading">
      <small>GET IN TOUCH</small>
      <h1>ارتباط با ما</h1>
    </div>

    <div class="panel">

      <h2>با ما در ارتباط باش</h2>

      <p>نظرات، پیشنهادها و پیام‌هات رو برای ما بنویس.</p>

      <form class="form" id="contactForm">

        <input class="field" type="text" placeholder="نام" required>

        <input class="field" type="email" placeholder="ایمیل" required>

        <textarea class="field" placeholder="پیام شما..." required></textarea>

        <button class="btn btn-primary" type="submit">ارسال پیام</button>

        <div class="form-status" id="contactStatus"></div>

      </form>

      <p class="form-note">
        ارسال واقعی پیام نیازمند اتصال فرم به یک سرویس دریافت پیام است.
      </p>

    </div>

  </div>

</section>

</main>

<!-- ARTIST PROFILE OVERLAY -->
<div class="artist-profile" id="artistProfile" aria-hidden="true">
  <div class="artist-profile-topbar">
    <button id="closeArtistProfile" class="artist-back" aria-label="بازگشت">⌄</button>
    <span>ARTIST</span>
    <div class="artist-profile-actions">
      <button id="artistFavoriteBtn" class="artist-favorite-btn" type="button" aria-label="افزودن هنرمند به موردعلاقه‌ها" title="افزودن به موردعلاقه‌ها">＋</button>

    </div>
  </div>
  <div class="artist-profile-content">
    <div class="artist-profile-avatar-wrap">
      <img id="artistProfileAvatar" class="artist-profile-avatar" src="" alt="Artist">
    </div>
    <div class="artist-profile-kicker">TANINFY ARTIST</div>
    <h1 id="artistProfileName">Artist</h1>
    <p id="artistProfileCount"></p>

    <div class="artist-albums-heading">ALBUMS</div>
    <div class="artist-profile-albums" id="artistProfileAlbums"></div>

    <div class="artist-album-detail" id="artistAlbumDetail" aria-hidden="true">
      <div class="artist-album-detail-head">
        <button id="artistAlbumBack" type="button" class="artist-album-back">← همه آلبوم‌ها</button>
        <div class="artist-album-detail-cover-wrap"><img id="artistAlbumDetailCover" src="" alt=""></div>
        <div class="artist-album-detail-meta">
          <span>ALBUM</span>
          <h2 id="artistAlbumDetailName">آلبوم</h2>
          <p id="artistAlbumDetailCount">0 آهنگ</p>
        </div>
      </div>
      <div class="artist-profile-songs" id="artistAlbumDetailSongs"></div>
    </div>

    <div class="artist-profile-songs" id="artistProfileSongs"></div>
  </div>
</div>

<footer>
  <div class="wrap footer-inner">
    <span>♫ TANINFY</span>
    <span>یک گوشه‌ی کوچک برای صداهای بزرگ.</span>
    <span>© Taninfy</span>
  </div>
</footer>

<!-- AUDIO ENGINE -->
<audio id="audioPlayer" preload="auto"></audio>

<!-- MINI PLAYER -->

<div class="player">

  <div class="wrap player-inner">

    <div class="now-playing-wrap">
      <img
        id="miniPlayerCover"
        class="mini-player-cover"
        src=""
        alt="کاور آهنگ"
      >
      <div class="now-playing">
        <strong id="nowTitle">هنوز چیزی انتخاب نشده</strong>
        <span id="nowArtist">TANINFY MUSIC</span>
      </div>
    </div>

    <div class="player-controls">
      <button id="previousTrack" class="skip-btn" aria-label="آهنگ قبلی">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M18 6.5 10 12l8 5.5V6.5Z"></path></svg>
      </button>

      <button class="play-main" id="mainPlay" aria-label="پخش یا توقف">
        <svg class="buffer-ring" viewBox="0 0 40 40" aria-hidden="true">
          <circle class="buffer-ring-bg" cx="20" cy="20" r="17"></circle>
          <circle class="buffer-ring-progress" id="bufferRingProgress" cx="20" cy="20" r="17"></circle>
        </svg>
        <span class="play-icon" id="playIcon">▶</span>
      </button>

      <button id="nextTrack" class="skip-btn" aria-label="آهنگ بعدی">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5v14M6 6.5 14 12l-8 5.5V6.5Z"></path></svg>
      </button>
    </div>

    <div class="player-label">YOUR MOOD, YOUR SOUND</div>

  </div>

</div>

<script src="songs.js"></script>
<script src="playlist.js"></script>
<div class="playlist-picker-overlay" id="playlistPickerOverlay" aria-hidden="true">
  <div class="playlist-picker" role="dialog" aria-modal="true">
    <h3>Add to playlist</h3>
    <p id="playlistPickerSong">انتخاب کن این آهنگ به کدام پلی لیست اضافه شود.</p>
    <div class="playlist-picker-list" id="playlistPickerList"></div>
    <button class="playlist-picker-new" id="playlistPickerNew" type="button">＋ ساخت پلی لیست جدید</button>
    <button class="playlist-picker-close" id="playlistPickerClose" type="button">لغو</button>
  </div>
</div>

<!-- FULL MUSIC PLAYER -->
<div class="full-player" id="fullPlayer">
  <img class="full-player-backdrop" id="fullPlayerBackdrop" alt="" aria-hidden="true">

  <div class="full-player-topbar">
    <button class="full-player-close" id="closeFullPlayer" aria-label="بستن پلیر">⌄</button>
    <button class="full-player-more" id="fullPlayerMore" aria-label="گزینه‌های بیشتر">•••</button>
  </div>

  <div class="full-player-content">

    <div class="full-cover-wrap">
      <img id="fullCover"
           src=""
           alt="Album Cover"
           class="full-cover">
    </div>

    <div class="full-song-info">
      <div class="full-song-text">
        <h1 id="fullTitle">Song Title</h1>
        <p id="fullArtist">Artist Name</p>
      </div>
      <div class="full-song-btns">
        <button id="fullAddBtn" class="full-mini-btn" type="button" aria-label="افزودن به پلی لیست" title="افزودن به پلی لیست">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <button id="fullMoreBtn" class="full-mini-btn" type="button" aria-label="گزینه‌های بیشتر" aria-haspopup="true" aria-expanded="false" title="گزینه‌های بیشتر">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/></svg>
        </button>
        <div class="full-more-menu" id="fullMoreMenu" role="menu" aria-hidden="true"></div>
      </div>
    </div>

    <div class="full-progress-area">
      <span id="fullCurrentTime">0:00</span>

      <input
        type="range"
        id="fullProgress"
        min="0"
        max="100"
        value="0"
      >

      <span id="fullDuration">0:00</span>
    </div>

    <div class="full-controls">

      <button id="fullPrevBtn" class="full-control-btn" title="Previous" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 5h2.3v14H5.2z"/><path d="M19.2 5.7v12.6a.65.65 0 0 1-1 .53l-8.9-6.3a.65.65 0 0 1 0-1.06l8.9-6.3a.65.65 0 0 1 1 .53z"/></svg></button>

      <button id="fullPlayBtn" class="full-play-btn" aria-label="Play or pause"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.6v14.8a.7.7 0 0 0 1.07.6l11.6-7.4a.7.7 0 0 0 0-1.2L8.07 4a.7.7 0 0 0-1.07.6z"/></svg></button>

      <button id="fullNextBtn" class="full-control-btn" title="Next" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true"><g transform="matrix(-1 0 0 1 24 0)"><path d="M5.2 5h2.3v14H5.2z"/><path d="M19.2 5.7v12.6a.65.65 0 0 1-1 .53l-8.9-6.3a.65.65 0 0 1 0-1.06l8.9-6.3a.65.65 0 0 1 1 .53z"/></g></svg></button>

      <button id="repeatBtn" class="full-control-btn" title="Repeat" aria-label="Repeat">
        ↻
      </button>

    </div>



  </div>

  <div class="full-player-actions">
    <button id="fullDownloadBtn" class="full-action-btn" type="button" aria-label="دانلود آهنگ" title="دانلود آهنگ"><svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v12"/><path d="M7.2 10.8 12 15.6l4.8-4.8"/><path d="M5 20.2h14"/></svg></button>
    <button id="fullFavoriteBtn" class="full-action-btn" type="button" aria-label="Favorite" title="Favorite"><svg class="favorite-star-svg pl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></button>
    <button id="shuffleBtn" class="full-action-btn" type="button" aria-label="Shuffle" title="Shuffle"><svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg></button>
  </div>
</div>

<script src="artists.js"></script>
<script>

/* SAFE LOCAL STORAGE — malformed or blocked storage must not stop the app. */
function taninfySafeStorageGet(key) {
  try { return window.localStorage.getItem(key); } catch (_) { return null; }
}
function taninfySafeStorageSet(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
}
function taninfySafeStorageRemove(key) {
  try { window.localStorage.removeItem(key); return true; } catch (_) { return false; }
}
function taninfyReadJSON(key, fallback, validate) {
  try {
    const raw = taninfySafeStorageGet(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return typeof validate === "function" && !validate(parsed) ? fallback : parsed;
  } catch (_) {
    return fallback;
  }
}


/* PAGE NAVIGATION */
const pages = document.querySelectorAll(".page");

const availablePages = ["home", "search", "profile", "favorites", "artists", "playlist", "settings", "login", "contact"];

function showPage(name, addHistory = true) {
  const target = document.getElementById("page-" + name);
  if (!target) return;

  pages.forEach(page => page.classList.toggle("active", page === target));
  closeMenu();
  window.scrollTo({ top: 0, behavior: "auto" });

  if (addHistory) {
    history.pushState({ taninfy: true, page: name }, "", "#" + name);
  }
}

document.querySelectorAll("[data-page]").forEach(link => {
  link.addEventListener("click", function(event) {
    event.preventDefault();
    // Entering Playlists from navigation must always return to the collection,
    // never leave the previously opened playlist detail on screen.
    if (this.dataset.page === "playlist" && typeof closeTaninfyPlaylist === "function") {
      closeTaninfyPlaylist();
    }
    showPage(this.dataset.page, true);
  });
});

/* Search navigation opens its own dedicated page. */
document.querySelector('[data-action="open-search"]')?.addEventListener("click", function(event) {
  event.preventDefault();
  showPage("search", true);
  const searchInput = document.getElementById("topMusicSearch");
  if (searchInput) {
    setTimeout(() => searchInput.focus({ preventScroll: true }), 80);
  }
});

/* ACCOUNT DROPDOWN — profile and settings live under the avatar */
const accountTrigger = document.getElementById("topAccountLink");
const accountDropdown = document.getElementById("accountDropdown");
const accountLogoutBtn = document.getElementById("accountLogoutBtn");

function closeAccountDropdown() {
  if (!accountDropdown || !accountTrigger) return;
  accountDropdown.classList.remove("open");
  accountDropdown.setAttribute("aria-hidden", "true");
  accountTrigger.setAttribute("aria-expanded", "false");
}

accountTrigger?.addEventListener("click", event => {
  event.preventDefault();
  event.stopPropagation();
  const opening = !accountDropdown?.classList.contains("open");
  closeAccountDropdown();
  if (opening && accountDropdown) {
    accountDropdown.classList.add("open");
    accountDropdown.setAttribute("aria-hidden", "false");
    accountTrigger.setAttribute("aria-expanded", "true");
  }
});

accountDropdown?.querySelectorAll("[data-account-page]").forEach(button => {
  button.addEventListener("click", () => {
    const pageName = button.dataset.accountPage;
    closeAccountDropdown();
    showPage(pageName, true);
  });
});

accountLogoutBtn?.addEventListener("click", () => {
  closeAccountDropdown();
  document.getElementById("logoutBtn")?.click();
});

document.addEventListener("click", event => {
  if (!accountDropdown?.contains(event.target) && !accountTrigger?.contains(event.target)) {
    closeAccountDropdown();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeAccountDropdown();
});

function loadPageFromHash() {
  const name = location.hash.replace("#", "");
  showPage(availablePages.includes(name) ? name : "home", false);
}

window.addEventListener("load", function() {
  const hash = location.hash.replace("#", "");
  const page = availablePages.includes(hash) ? hash : "home";
  // Create a Taninfy guard entry so a normal browser Back does not immediately
  // throw the visitor out of the site.
  history.replaceState({ taninfy: true, page }, "", "#" + page);
  history.pushState({ taninfy: true, page }, "", "#" + page);
  showPage(page, false);
});

window.addEventListener("popstate", function(event) {
  // Browser Back closes an open full player first instead of leaving Taninfy.
  if (document.getElementById("fullPlayer")?.classList.contains("active")) {
    document.getElementById("fullPlayer").classList.remove("active");
    history.pushState({ taninfy: true, page: event.state?.page || "home" }, "", "#" + (event.state?.page || "home"));
    return;
  }

  // Closing an artist profile is the next Back action.
  if (document.getElementById("artistProfile")?.classList.contains("active")) {
    closeArtistProfile(false);
    history.pushState({ taninfy: true, page: event.state?.page || "home" }, "", "#" + (event.state?.page || "home"));
    return;
  }

  if (event.state && event.state.taninfy) {
    showPage(event.state.page || "home", false);
    // Keep one Taninfy guard behind the current page.
    history.pushState({ taninfy: true, page: event.state.page || "home" }, "", "#" + (event.state.page || "home"));
  } else {
    history.pushState({ taninfy: true, page: "home" }, "", "#home");
    showPage("home", false);
  }
});


/* DROPDOWN MENU */
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
  document.body.classList.add("menu-open");
}

function closeMenu() {
  document.body.classList.remove("menu-open");
}

if (menuToggle) menuToggle.addEventListener("click", openMenu);
if (menuClose) menuClose.addEventListener("click", closeMenu);
if (menuOverlay) menuOverlay.addEventListener("click", closeMenu);

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") closeMenu();
});


/* MUSIC CATALOG */
const trackList = document.getElementById("trackList");
const songCatalog = Array.isArray(window.TANINFY_SONGS) ? window.TANINFY_SONGS : [];

/* TANINFY — ARVAN OBJECT STORAGE (single-track test)
   Only the Canozan test track is redirected to Arvan.
   All other song metadata, covers, playlists and UI stay unchanged. */
const TANINFY_ARVAN_BASE = "https://taninfy-music.s3.ir-central1.arvanstorage.ir/";
const TANINFY_ARVAN_CANOZAN_SRC = TANINFY_ARVAN_BASE +
  "A%C4%9Flama%20Ben%20A%C4%9Flar%C4%B1m%20-%20Canozan.mp3";
const taninfyCanozanTrack = songCatalog.find(song => {
  const title = String(song?.title || "").toLocaleLowerCase();
  const artist = String(song?.artist || "").toLocaleLowerCase();
  const src = String(song?.src || "").toLocaleLowerCase();
  return (title.includes("ağlama ben ağlarım") && artist.includes("canozan")) ||
         (title.includes("ağlama ben ağlarım") && src.includes("canozan")) ||
         (title.includes("ağlama") && artist.includes("canozan"));
});
if (taninfyCanozanTrack) {
  taninfyCanozanTrack.src = TANINFY_ARVAN_CANOZAN_SRC;
}


function shuffleItems(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getExploreRecommendations() {
  // همه آهنگ‌های معتبر songs.js را نگه می‌داریم و ترتیبشان را در هر بار بارگذاری تصادفی می‌کنیم.
  const tracks = songCatalog
    .map((song, index) => ({ song, index }))
    .filter(({ song }) => song && typeof song === "object" && song.title);

  // Fisher–Yates shuffle
  for (let i = tracks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tracks[i], tracks[j]] = [tracks[j], tracks[i]];
  }

  // اگر ترتیب تصادفی اتفاقاً دقیقاً مثل بار قبل شد، آن را کمی جابه‌جا می‌کنیم.
  try {
    const key = "taninfy_explore_last_order";
    const currentOrder = tracks.map(item => item.index);
    const previousOrder = taninfyReadJSON(key, null, Array.isArray);

    if (
      Array.isArray(previousOrder) &&
      previousOrder.length === currentOrder.length &&
      currentOrder.length > 1 &&
      currentOrder.every((value, index) => value === previousOrder[index])
    ) {
      tracks.push(tracks.shift());
    }

    taninfySafeStorageSet(key, JSON.stringify(tracks.map(item => item.index)));
  } catch (error) {
    // اگر ذخیره‌سازی مرورگر در دسترس نبود، همان ترتیب تصادفی استفاده می‌شود.
  }

  return tracks;
}

function renderTrackCatalog() {
  trackList.innerHTML = "";
  if (!songCatalog.length) {
    trackList.innerHTML = '<p class="form-note">هنوز آهنگی اضافه نشده. لینک آهنگ‌ها را در فایل songs.js وارد کن.</p>';
    return;
  }

  const recommendations = getExploreRecommendations();
  if (!recommendations.length) {
    trackList.innerHTML = '<p class="form-note">هنوز آهنگ کامل و قابل پخشی برای نمایش وجود ندارد.</p>';
    return;
  }

  recommendations.forEach(({ song, index }) => {
    const row = document.createElement("article");
    row.className = "track music-card";
    row.dataset.songId = song.id || String(index);
    row.dataset.songIndex = String(index);
    row.setAttribute("tabindex", "0");
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", `پخش ${song.title || "آهنگ"}`);

    const coverWrap = document.createElement("div");
    coverWrap.className = "track-cover-wrap";

    const cover = document.createElement("img");
    cover.className = "track-cover-thumb";
    cover.src = song.cover || "";
    cover.alt = `کاور ${song.title || "آهنگ"}`;
    cover.loading = "lazy";

    const coverPlay = document.createElement("span");
    coverPlay.className = "track-cover-play";
    coverPlay.setAttribute("aria-hidden", "true");
    coverPlay.textContent = "▶";

    coverWrap.append(cover, coverPlay);

    const info = document.createElement("div");
    info.className = "track-info";

    const title = document.createElement("strong");
    title.className = "track-title";
    title.textContent = song.title || "بدون نام";

    const artist = document.createElement("span");
    artist.className = "track-artist";
    artist.textContent = song.artist || "هنرمند نامشخص";

    info.append(title, artist);

    const heart = document.createElement("button");
    heart.className = "heart-btn";
    heart.type = "button";
    heart.setAttribute("aria-label", "افزودن به علاقه‌مندی‌ها");
    heart.textContent = "♡";

    row.append(coverWrap, info, heart);
    trackList.appendChild(row);
  });
}

renderTrackCatalog();
window.renderTaninfyExplore = renderTrackCatalog;

/* =========================================
   TANINFY — PLAYLIST.JS CONNECTION
   Playlist entries can contain only song IDs
   or exact song titles. The full song data
   (src, cover, artist, etc.) always comes
   from songs.js / TANINFY_SONGS.
========================================= */

function getPlaylistSong(songRef) {
  if (!songRef) return null;
  const norm = value => String(value ?? "").trim().toLocaleLowerCase();

  // A playlist entry can be a plain id / title, or an object saved by the
  // "+" button: { songId, title, artist, cover }.
  if (typeof songRef === "object") {
    const id = norm(songRef.id ?? songRef.songId);
    const title = norm(songRef.title);
    const artist = norm(songRef.artist);

    if (id) {
      const byId = songCatalog.find(song => norm(song?.id) === id);
      if (byId) return byId;
    }
    if (title) {
      const byTitleArtist = songCatalog.find(song =>
        norm(song?.title) === title && (!artist || norm(song?.artist) === artist));
      if (byTitleArtist) return byTitleArtist;
      const byTitle = songCatalog.find(song => norm(song?.title) === title);
      if (byTitle) return byTitle;
    }
    // Songs without an id were saved with their position in the catalog.
    if (/^\d+$/.test(id) && songCatalog[Number(id)]) return songCatalog[Number(id)];
    return null;
  }

  const ref = norm(songRef);
  if (!ref) return null;
  return songCatalog.find(song => norm(song?.id) === ref) ||
         songCatalog.find(song => norm(song?.title) === ref) || null;
}

function validateTaninfyPlaylists() {
  const playlists = Array.isArray(window.TANINFY_PLAYLISTS) ? window.TANINFY_PLAYLISTS : [];
  const missing = [];
  playlists.forEach(playlist => {
    (Array.isArray(playlist?.songs) ? playlist.songs : []).forEach(ref => {
      if (!getPlaylistSong(ref)) missing.push(`${playlist?.name || "Playlist"}: ${String(ref)}`);
    });
  });
  if (missing.length) {
    console.warn("Taninfy playlist references not found:", missing);
  }
  return missing;
}

function getCuratedPlaylists() {
  return Array.isArray(window.TANINFY_PLAYLISTS) ? window.TANINFY_PLAYLISTS : [];
}

function getPersonalPlaylists() {
  try {
    // `playlists` is declared later in the script; before that it is not readable yet.
    return Array.isArray(playlists) ? playlists : [];
  } catch (_) {
    return [];
  }
}

function getTaninfyPlaylists() {
  // Used by search: curated + the user's own playlists.
  return [...getCuratedPlaylists(), ...getPersonalPlaylists()];
}

validateTaninfyPlaylists();

function playlistCover(playlist, songs) {
  if (playlist?.cover) return playlist.cover;
  const firstSong = songs.find(Boolean);
  return firstSong?.cover || "";
}

let taninfyOpenPlaylist = null;
let taninfyOpenPlaylistIndices = [];

function getPlaylistCoverForDetail(playlist, songs) {
  return playlistCover(playlist, songs) || "";
}

function setPlaylistDetailBackground(imageUrl) {
  const detail = document.getElementById("playlistDetail");
  if (!detail) return;
  if (imageUrl) {
    const safeUrl = String(imageUrl).replace(/"/g, '\\\"');
    detail.style.setProperty("--playlist-bg-image", `url("${safeUrl}")`);
  } else {
    detail.style.setProperty("--playlist-bg-image", "none");
  }
}

function resetPlaylistDetailCover() {
  const cover = document.getElementById("playlistDetailCover");
  if (!cover || !taninfyOpenPlaylist) return;

  const songs = (Array.isArray(taninfyOpenPlaylist.songs) ? taninfyOpenPlaylist.songs : [])
    .map(getPlaylistSong)
    .filter(Boolean);

  const playlistCoverUrl = getPlaylistCoverForDetail(taninfyOpenPlaylist, songs);
  cover.src = playlistCoverUrl || "";
  cover.classList.remove("is-song-cover");
  cover.alt = taninfyOpenPlaylist.name || "Playlist cover";
}

function updatePlaylistDetailPlaying() {
  const detail = document.getElementById("playlistDetail");
  if (!detail || detail.style.display === "none") return;

  const rows = detail.querySelectorAll(".playlist-detail-song");
  let playingSong = null;

  rows.forEach(row => {
    const index = Number(row.dataset.songIndex);
    const active = index === currentTrackIndex && !audioPlayer.paused;
    row.classList.toggle("is-playing", active);

    const playButton = row.querySelector(".playlist-detail-song-play");
    const coverPlay = row.querySelector(".playlist-detail-song-cover-play");

    if (playButton) playButton.textContent = active ? "Ⅱ" : "▶";
    if (coverPlay) coverPlay.textContent = active ? "Ⅱ" : "▶";

    if (active) playingSong = songCatalog[index];
  });

  const cover = document.getElementById("playlistDetailCover");
  if (!cover) return;

  const currentIsInPlaylist =
    Number.isInteger(currentTrackIndex) &&
    taninfyOpenPlaylistIndices.includes(currentTrackIndex);

  const activeSong = currentIsInPlaylist ? songCatalog[currentTrackIndex] : null;

  if (activeSong && activeSong.cover) {
    cover.src = activeSong.cover;
    cover.alt = `کاور ${activeSong.title || "آهنگ"}`;
    cover.classList.add("is-song-cover");
    setPlaylistDetailBackground(activeSong.cover);
  } else {
    resetPlaylistDetailCover();
    const playlistSongs = (Array.isArray(taninfyOpenPlaylist?.songs) ? taninfyOpenPlaylist.songs : [])
      .map(getPlaylistSong)
      .filter(Boolean);
    setPlaylistDetailBackground(getPlaylistCoverForDetail(taninfyOpenPlaylist, playlistSongs));
  }
}

function renderPlaylistDetailSongs(indices) {
  const list = document.getElementById("playlistDetailSongs");
  const count = document.getElementById("playlistDetailListCount");
  if (!list) return;

  list.innerHTML = "";

  if (!indices.length) {
    list.innerHTML = '<div class="playlist-detail-empty">این پلی لیست هنوز آهنگی ندارد.</div>';
    if (count) count.textContent = "0 آهنگ";
    return;
  }

  if (count) count.textContent = `${indices.length} آهنگ`;

  indices.forEach((index, position) => {
    const song = songCatalog[index];
    if (!song) return;

    const row = document.createElement("article");
    row.className = "playlist-detail-song";
    row.dataset.songIndex = String(index);
    row.dataset.songId = song.id || String(index);

    const number = document.createElement("span");
    number.className = "playlist-detail-number";
    number.textContent = String(position + 1).padStart(2, "0");

    const coverWrap = document.createElement("div");
    coverWrap.className = "playlist-detail-song-cover-wrap";

    const cover = document.createElement("img");
    cover.className = "playlist-detail-song-cover";
    cover.src = song.cover || "";
    cover.alt = `کاور ${song.title || "آهنگ"}`;
    cover.loading = "lazy";

    const coverPlay = document.createElement("span");
    coverPlay.className = "playlist-detail-song-cover-play";
    coverPlay.textContent = "▶";
    coverWrap.append(cover, coverPlay);

    const info = document.createElement("div");
    info.className = "playlist-detail-song-info";

    const title = document.createElement("strong");
    title.textContent = song.title || "بدون نام";

    const artist = document.createElement("span");
    artist.textContent = song.artist || "هنرمند نامشخص";

    info.append(title, artist);

    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.className = "playlist-detail-song-play";
    playButton.title = "پخش";
    playButton.textContent = "▶";

    playButton.addEventListener("click", event => {
      event.stopPropagation();
      setPlayerTrack(index, true, taninfyOpenPlaylistIndices);
    });


    row.addEventListener("click", event => {
      if (event.target.closest("button")) return;
      setPlayerTrack(index, true, taninfyOpenPlaylistIndices);
    });

    row.append(number, coverWrap, info, playButton);
    list.appendChild(row);
  });

  updatePlaylistDetailPlaying();
}

function syncPlaylistDetailHearts() {
  document.querySelectorAll(".playlist-detail-song").forEach(row => {
    const index = Number(row.dataset.songIndex);
    const song = songCatalog[index];
    const button = row.querySelector(".playlist-detail-song-heart");
    if (!song || !button) return;

    const songId = song.id || String(index);
    const active = favorites.some(item =>
      item.songId === songId ||
      (item.title === song.title && item.artist === song.artist)
    );

    button.classList.toggle("active", active);
    button.textContent = active ? "♥" : "♡";
  });
}

function openTaninfyPlaylist(playlist) {
  const refs = Array.isArray(playlist?.songs) ? playlist.songs : [];
  const resolvedSongs = refs.map(getPlaylistSong).filter(Boolean);

  taninfyOpenPlaylist = playlist;
  taninfyOpenPlaylistIndices = resolvedSongs
    .map(song => songCatalog.indexOf(song))
    .filter(index => index >= 0);

  /* The card can live on the Explore page or the Playlists page.
     Always navigate to the Playlists page before opening its detail view. */
  showPage("playlist", false);

  const grid = document.getElementById("curatedPlaylistGrid");
  const detail = document.getElementById("playlistDetail");
  const intro = document.querySelector(".curated-intro");
  const heading = document.querySelector("#page-playlist .page-heading");

  if (!detail || !grid) return;

  grid.style.display = "none";
  if (intro) intro.style.display = "none";
  if (heading) heading.style.display = "none";

  detail.style.display = "block";

  const title = document.getElementById("playlistDetailTitle");
  const count = document.getElementById("playlistDetailCount");

  if (title) title.textContent = playlist.name || "Playlist";
  if (count) count.textContent = `${resolvedSongs.length} آهنگ`;

  resetPlaylistDetailCover();
  setPlaylistDetailBackground(getPlaylistCoverForDetail(playlist, resolvedSongs));
  renderPlaylistDetailSongs(taninfyOpenPlaylistIndices);

  const playButton = document.getElementById("playlistDetailPlay");
  if (playButton) {
    playButton.onclick = () => {
      const firstIndex = taninfyOpenPlaylistIndices[0];
      if (Number.isInteger(firstIndex)) setPlayerTrack(firstIndex, true, taninfyOpenPlaylistIndices);
    };
  }

  const shuffleButton = document.getElementById("playlistDetailShuffle");
  if (shuffleButton) {
    shuffleButton.onclick = () => {
      if (taninfyOpenPlaylistIndices.length <= 1) {
        const onlyIndex = taninfyOpenPlaylistIndices[0];
        if (Number.isInteger(onlyIndex)) setPlayerTrack(onlyIndex, true, taninfyOpenPlaylistIndices);
        return;
      }

      let randomIndex;
      do {
        randomIndex = taninfyOpenPlaylistIndices[
          Math.floor(Math.random() * taninfyOpenPlaylistIndices.length)
        ];
      } while (randomIndex === currentTrackIndex);

      setPlayerTrack(randomIndex, true, taninfyOpenPlaylistIndices);
    };
  }

  const favoriteButton = document.getElementById("playlistDetailFavorite");
  if (favoriteButton) {
    const favoritePlaylistKey = `taninfy-playlist-favorite-${playlist.name || ""}`;
    const update = () => {
      const active = taninfySafeStorageGet(favoritePlaylistKey) === "1";
      favoriteButton.classList.toggle("active", active);
      favoriteButton.textContent = active ? "♥" : "♡";
    };

    favoriteButton.onclick = () => {
      const active = taninfySafeStorageGet(favoritePlaylistKey) === "1";
      if (active) taninfySafeStorageRemove(favoritePlaylistKey);
      else taninfySafeStorageSet(favoritePlaylistKey, "1");
      update();
    };

    update();
  }

  updatePlaylistDetailPlaying();
  document.getElementById("page-playlist")?.scrollIntoView({behavior:"smooth", block:"start"});
}

function closeTaninfyPlaylist() {
  const grid = document.getElementById("curatedPlaylistGrid");
  const detail = document.getElementById("playlistDetail");
  const intro = document.querySelector(".curated-intro");
  const heading = document.querySelector("#page-playlist .page-heading");

  taninfyOpenPlaylist = null;
  taninfyOpenPlaylistIndices = [];

  if (detail) detail.style.display = "none";
  if (grid) grid.style.display = "";
  if (intro) intro.style.display = "";
  if (heading) heading.style.display = "";

  renderTaninfyPlaylists();
}

document.getElementById("playlistDetailBack")?.addEventListener("click", closeTaninfyPlaylist);

function buildPlaylistCard(playlist) {
  const refs = Array.isArray(playlist.songs) ? playlist.songs : [];
  const resolvedSongs = refs.map(getPlaylistSong).filter(Boolean);

  const card = document.createElement("article");
  card.className = "curated-card";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `باز کردن پلی لیست ${playlist.name || "Playlist"}`);

  const cover = document.createElement("div");
  cover.className = "curated-cover";

  const playlistCoverUrl = playlistCover(playlist, resolvedSongs);
  if (playlistCoverUrl) {
    cover.classList.add("has-image");
    const coverImg = document.createElement("img");
    coverImg.className = "playlist-cover-image";
    coverImg.src = playlistCoverUrl;
    coverImg.alt = playlist.name || "Playlist cover";
    coverImg.loading = "lazy";
    cover.appendChild(coverImg);
  } else {
    const empty = document.createElement("div");
    empty.className = "playlist-cover-empty";
    empty.textContent = "♫";
    cover.appendChild(empty);
  }

  const info = document.createElement("div");
  info.className = "curated-info";
  const title = document.createElement("h2");
  title.textContent = playlist.name || "Playlist";
  const count = document.createElement("div");
  count.className = "playlist-song-count";
  count.textContent = `${resolvedSongs.length} آهنگ`;
  info.append(title, count);
  card.append(cover, info);

  const open = () => openTaninfyPlaylist(playlist);
  card.addEventListener("click", open);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
  return card;
}

function buildPlaylistSection(titleText, list, emptyText) {
  const section = document.createElement("section");
  section.className = "playlist-section";

  const heading = document.createElement("h2");
  heading.className = "playlist-section-title";
  heading.textContent = titleText;
  section.appendChild(heading);

  if (!list.length) {
    if (!emptyText) return null;
    const note = document.createElement("p");
    note.className = "form-note";
    note.textContent = emptyText;
    section.appendChild(note);
    return section;
  }

  const grid = document.createElement("div");
  grid.className = "curated-playlists";
  list.forEach(playlist => grid.appendChild(buildPlaylistCard(playlist)));
  section.appendChild(grid);
  return section;
}

function renderTaninfyPlaylists() {
  const homeGrid = document.getElementById("homePlaylistGrid");
  const pageBox = document.getElementById("curatedPlaylistGrid");
  const empty = document.getElementById("playlistEmptyState");

  const curated = getCuratedPlaylists();
  const personal = getPersonalPlaylists();

  // Explore: only Taninfy's curated playlists.
  if (homeGrid) {
    homeGrid.innerHTML = "";
    curated.forEach(playlist => homeGrid.appendChild(buildPlaylistCard(playlist)));
  }

  // Playlists page: the user's own playlists first, curated ones below.
  if (pageBox) {
    pageBox.innerHTML = "";
    const mine = buildPlaylistSection(
      "پلی لیست‌های من",
      personal,
      "هنوز پلی لیستی نساختی؛ توی پلیر بزرگ روی دکمه‌ی + بزن."
    );
    const featured = buildPlaylistSection("پلی لیست‌های منتخب", curated, "");
    if (mine) pageBox.appendChild(mine);
    if (featured) pageBox.appendChild(featured);
  }

  if (empty) empty.style.display = (curated.length || personal.length) ? "none" : "block";
}

window.renderTaninfyPlaylists = renderTaninfyPlaylists;
renderTaninfyPlaylists();



/* SEARCH + ARTIST PROFILES */
const musicSearch = document.getElementById("musicSearch");
const clearMusicSearch = document.getElementById("clearMusicSearch");
const searchSuggestions = document.getElementById("searchSuggestions");
const artistProfile = document.getElementById("artistProfile");
const closeArtistProfileBtn = document.getElementById("closeArtistProfile");
const artistProfileMore = document.getElementById("artistProfileMore");
const artistFavoriteBtn = document.getElementById("artistFavoriteBtn");
const artistProfileAvatar = document.getElementById("artistProfileAvatar");
const artistProfileName = document.getElementById("artistProfileName");
const artistProfileCount = document.getElementById("artistProfileCount");
const artistProfileAlbums = document.getElementById("artistProfileAlbums");
const artistProfileSongs = document.getElementById("artistProfileSongs");

function artistKey(name) {
  return String(name || "هنرمند نامشخص").trim().toLocaleLowerCase();
}

function splitArtistNames(value) {
  const text = String(value || "").trim();
  if (!text) return ["هنرمند نامشخص"];

  // A collaboration is one song credit, but each credited artist gets
  // the same song inside their own profile.
  return text
    .split(/\s*(?:&|×|\+|\bx\b|\bfeat\.?\b|\bft\.?\b|\bfeaturing\b|\band\b)\s*/i)
    .map(name => name.trim())
    .filter(Boolean);
}

function addSongToArtist(map, name, song, index) {
  const cleanName = String(name || "هنرمند نامشخص").trim() || "هنرمند نامشخص";
  const key = artistKey(cleanName);
  if (!map.has(key)) {
    map.set(key, { name: cleanName, image: "", genre: "", songs: [], albums: new Map() });
  }

  const artist = map.get(key);
  artist.songs.push({ song, index });

  const albumName = String(song.album || "Singles").trim() || "Singles";
  const albumKey = albumName.toLocaleLowerCase();
  if (!artist.albums.has(albumKey)) {
    artist.albums.set(albumKey, { name: albumName, cover: song.cover || "", songs: [] });
  }

  const album = artist.albums.get(albumKey);
  album.songs.push({ song, index });
  if (!album.cover && song.cover) album.cover = song.cover;
}

function getArtists() {
  const map = new Map();
  const profileData = Array.isArray(window.TANINFY_ARTISTS) ? window.TANINFY_ARTISTS : [];

  // Keep artist profiles separate even if an artist-data entry itself contains
  // a collaboration credit such as "Isam & Koorosh".
  profileData.forEach(profile => {
    if (!profile || !profile.name) return;
    splitArtistNames(profile.name).forEach(name => {
      const key = artistKey(name);
      if (!map.has(key)) {
        map.set(key, {
          name, image: profile.image || "", genre: profile.genre || "",
          songs: [], albums: new Map()
        });
      } else if (!map.get(key).image && profile.image) {
        map.get(key).image = profile.image;
      }
    });
  });

  songCatalog.forEach((song, index) => {
    splitArtistNames(song.artist || "هنرمند نامشخص").forEach(name => {
      addSongToArtist(map, name, song, index);
    });
  });

  return [...map.values()].map(artist => ({ ...artist, albums: [...artist.albums.values()] }));
}

function normalizeArtistSearch(value) {
  return String(value || "")
    .toLocaleLowerCase()
    .replace(/ي/g, "ی").replace(/ك/g, "ک")
    .replace(/[\u064B-\u065F\u0640]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderArtistDirectory() {
  const box = document.getElementById("artistDirectory");
  if (!box) return;
  const allArtists = getArtists();
  box.innerHTML = "";

  if (!allArtists.length) {
    box.innerHTML = '<p class="form-note">هنوز هنرمندی به کتابخانه Taninfy اضافه نشده است.</p>';
    return;
  }

  // Alphabetical (A-Z first, then Persian), ignoring case
  const collator = new Intl.Collator(["en", "fa"], { sensitivity: "base", numeric: true, ignorePunctuation: true });
  const searchInput = document.getElementById("artistSearchInput");
  const query = normalizeArtistSearch(searchInput ? searchInput.value : "");
  const clearBtn = document.getElementById("artistSearchClear");
  if (clearBtn) clearBtn.hidden = !query;

  const artists = allArtists
    .filter(a => !query || normalizeArtistSearch(a.name).includes(query))
    .sort((a, b) => collator.compare(a.name, b.name));

  if (!artists.length) {
    box.innerHTML = '<p class="artist-directory-empty">هنرمندی با این نام پیدا نشد.</p>';
    return;
  }

  artists.forEach(artist => {
    const card = document.createElement("div");
    card.className = "artist-directory-card";
    const photoWrap = document.createElement("div");
    photoWrap.className = "artist-directory-photo";
    const open = document.createElement("button");
    open.type = "button";
    open.className = "artist-directory-open";
    open.setAttribute("aria-label", `مشاهده پروفایل ${artist.name}`);
    const img = document.createElement("img");
    if (artist.image) img.src = artist.image;
    img.alt = artist.name;
    img.loading = "lazy";
    open.appendChild(img);
    const favorite = document.createElement("button");
    favorite.type = "button";
    favorite.className = "artist-directory-favorite";
    const syncFavorite = () => {
      const active = isFavoriteArtist(artist.name);
      favorite.classList.toggle("active", active);
      favorite.textContent = active ? "✓" : "+";
      favorite.setAttribute("aria-label", active ? "حذف از هنرمندان موردعلاقه" : "افزودن به هنرمندان موردعلاقه");
    };
    syncFavorite();
    favorite.addEventListener("click", async event => {
      event.stopPropagation();
      const ok = await toggleFavoriteArtist(artist);
      if (ok) { syncFavorite(); renderArtistDirectory(); }
    });
    open.addEventListener("click", () => openArtistProfile(artist.name, true));
    photoWrap.append(open, favorite);
    const name = document.createElement("strong");
    name.textContent = artist.name;
    const count = document.createElement("span");
    count.textContent = `${artist.songs.length} آهنگ`;
    card.append(photoWrap, name, count);
    box.appendChild(card);
  });
}

function renderSearchSuggestions(query = "") {
  const q = query.trim().toLocaleLowerCase();
  searchSuggestions.innerHTML = "";
  if (!q) { searchSuggestions.classList.remove("active"); return; }

  const artists = getArtists().filter(a => a.name.toLocaleLowerCase().includes(q));
  const songs = songCatalog
    .map((song, index) => ({ song, index }))
    .filter(({ song }) => `${song.title || ""} ${song.artist || ""}`.toLocaleLowerCase().includes(q));

  // Artist profile is intentionally first when the artist name matches.
  artists.slice(0, 5).forEach(artist => {
    const button = document.createElement("button");
    button.className = "search-suggestion";
    button.type = "button";
    button.innerHTML = `
      <img class="search-suggestion-cover" src="${artist.image || ""}" alt="">
      <span class="search-suggestion-info"><strong>${escapeHtml(artist.name)}</strong><span>${artist.songs.length} آهنگ</span></span>
      <span class="search-suggestion-type">ARTIST PROFILE</span>
      <span class="search-artist-heart" aria-hidden="true">${isFavoriteArtist(artist.name) ? "♥" : "♡"}</span>`;
    button.addEventListener("click", (event) => {
      if (event.target.closest(".search-artist-heart")) return;
      openArtistProfile(artist.name, true);
    });
    const suggestionHeart = button.querySelector(".search-artist-heart");
    suggestionHeart.addEventListener("click", async (event) => {
      event.stopPropagation();
      await toggleFavoriteArtist(artist);
      suggestionHeart.textContent = isFavoriteArtist(artist.name) ? "♥" : "♡";
    });
    searchSuggestions.appendChild(button);
  });

  songs.slice(0, 7).forEach(({ song, index }) => {
    const button = document.createElement("button");
    button.className = "search-suggestion";
    button.type = "button";
    button.innerHTML = `
      <img class="search-suggestion-cover" src="${song.cover || ""}" alt="">
      <span class="search-suggestion-info"><strong>${escapeHtml(song.title || "بدون نام")}</strong><span>${escapeHtml(song.artist || "هنرمند نامشخص")}</span></span>
      <span class="search-suggestion-type">SONG</span>`;
    button.addEventListener("click", () => {
      searchSuggestions.classList.remove("active");
      setPlayerTrack(index, true);
    });
    searchSuggestions.appendChild(button);
  });

  searchSuggestions.classList.toggle("active", searchSuggestions.children.length > 0);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>\"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
}

const favoriteArtistKey = "taninfy-favorite-artists";
let favoriteArtists = taninfyReadJSON(favoriteArtistKey, [], Array.isArray);

function saveFavoriteArtists() {
  taninfySafeStorageSet(favoriteArtistKey, JSON.stringify(favoriteArtists));
  persistFavorites();
}

/* Favorites (songs + artists) belong to the signed-in account. */
function persistFavorites() {
  if (!window.taninfyCurrentUser || typeof window.saveTaninfyUserFavorites !== "function") return;
  window.saveTaninfyUserFavorites({ songs: favorites, artists: favoriteArtists }).catch(error => {
    console.warn("Favorites could not be saved to the account.", error);
  });
}
window.getTaninfyFavorites = () => ({ songs: favorites, artists: favoriteArtists });
window.setTaninfyFavorites = function(data) {
  favorites = (Array.isArray(data?.songs) ? data.songs : []).filter(x => x && typeof x === "object");
  favoriteArtists = (Array.isArray(data?.artists) ? data.artists : []).filter(x => x && typeof x === "object" && x.name);
  renderFavorites();
  renderFavoriteArtists();
  renderArtistDirectory();
  syncHearts();
};

function isFavoriteArtist(name) {
  return favoriteArtists.some(item => artistKey(item.name) === artistKey(name));
}

async function toggleFavoriteArtist(artist) {
  if (window.taninfyAuthReady) await window.taninfyAuthReady;
  if (!window.taninfyCurrentUser) {
    document.getElementById("loginStatus").textContent = "برای ذخیره هنرمند، اول وارد حساب Taninfy شو.";
    if (typeof showPage === "function") showPage("login");
    return false;
  }

  const index = favoriteArtists.findIndex(item => artistKey(item.name) === artistKey(artist.name));
  if (index >= 0) {
    favoriteArtists.splice(index, 1);
  } else {
    favoriteArtists.push({
      name: artist.name,
      image: artist.image || ""
    });
  }

  saveFavoriteArtists();
  renderFavoriteArtists();
  renderTrackCatalog();
  renderArtistDirectory();
  syncHearts();
  return true;
}

function syncArtistFavoriteButton(name) {
  if (!artistFavoriteBtn) return;
  const active = isFavoriteArtist(name);
  artistFavoriteBtn.classList.toggle("active", active);
  artistFavoriteBtn.textContent = active ? "✓" : "＋";
  artistFavoriteBtn.setAttribute("aria-label", active ? "حذف هنرمند از موردعلاقه‌ها" : "افزودن هنرمند به موردعلاقه‌ها");
}

function renderFavoriteArtists() {
  const box = document.getElementById("favoriteArtistList");
  if (!box) return;
  box.innerHTML = "";

  if (favoriteArtists.length === 0) {
    box.innerHTML = '<p class="form-note">هنوز هنرمندی را ذخیره نکردی.</p>';
    return;
  }

  favoriteArtists.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "favorite-artist-row";

    const img = document.createElement("img");
    if (item.image) img.src = item.image;
    img.alt = item.name;

    const open = document.createElement("button");
    open.type = "button";
    open.className = "favorite-artist-open";
    open.innerHTML = `<strong>${escapeHtml(item.name)}</strong><span>ARTIST PROFILE</span>`;
    open.addEventListener("click", () => openArtistProfile(item.name, true));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "favorite-artist-remove";
    remove.textContent = "♥";
    remove.setAttribute("aria-label", "حذف هنرمند از علاقه‌مندی‌ها");
    remove.addEventListener("click", () => {
      favoriteArtists.splice(index, 1);
      saveFavoriteArtists();
      renderFavoriteArtists();
      renderTrackCatalog();
      syncHearts();
      syncArtistFavoriteButton(item.name);
    });

    row.append(img, open, remove);
    box.appendChild(row);
  });
}

renderFavoriteArtists();

function openArtistProfile(name, addHistory = true) {
  const artist = getArtists().find(a => artistKey(a.name) === artistKey(name));
  if (!artist) return;

  artistProfileName.textContent = artist.name;
  artistProfileCount.textContent = `${artist.songs.length} آهنگ · ${artist.albums.length} آلبوم در Taninfy`;
  artistProfileAvatar.removeAttribute("src");
  if (artist.image) artistProfileAvatar.src = artist.image;
  syncArtistFavoriteButton(artist.name);
  artistProfileAlbums.innerHTML = "";
  artistProfileSongs.innerHTML = "";

  const albumDetail = document.getElementById("artistAlbumDetail");
  const albumDetailCover = document.getElementById("artistAlbumDetailCover");
  const albumDetailName = document.getElementById("artistAlbumDetailName");
  const albumDetailCount = document.getElementById("artistAlbumDetailCount");
  const albumDetailSongs = document.getElementById("artistAlbumDetailSongs");
  const albumBack = document.getElementById("artistAlbumBack");

  function showAlbumDetail(album) {
    if (!albumDetail || !albumDetailSongs) return;
    artistProfileAlbums.style.display = "none";
    document.querySelector(".artist-albums-heading")?.style.setProperty("display", "none");
    artistProfileSongs.style.display = "none";
    albumDetail.style.display = "block";
    albumDetail.classList.add("active");
    albumDetail.setAttribute("aria-hidden", "false");
    albumDetailName.textContent = album.name || "آلبوم";
    albumDetailCount.textContent = `${album.songs.length} آهنگ`;
    albumDetailCover.src = album.cover || "";
    albumDetailSongs.innerHTML = "";

    album.songs.forEach(({ song, index }) => {
      const row = document.createElement("div");
      row.className = "artist-profile-song";
      row.innerHTML = `<img src="${song.cover || ""}" alt=""><div><strong>${escapeHtml(song.title || "بدون نام")}</strong><span>${escapeHtml(song.artist || artist.name)}</span></div><button type="button" aria-label="پخش">▶</button>`;
      const play = () => { if (Number.isInteger(index) && songCatalog[index]) setPlayerTrack(index, true, null); };
      row.addEventListener("click", play);
      row.querySelector("button")?.addEventListener("click", e => { e.stopPropagation(); play(); });
      albumDetailSongs.appendChild(row);
    });
    albumDetail.scrollIntoView({behavior:"smooth",block:"start"});
  }

  function showArtistSongs() {
    if (albumDetail) { albumDetail.style.display="none"; albumDetail.classList.remove("active"); albumDetail.setAttribute("aria-hidden","true"); }
    artistProfileAlbums.style.display="";
    document.querySelector(".artist-albums-heading")?.style.removeProperty("display");
    artistProfileSongs.style.display="";
  }
  if (albumBack) albumBack.onclick = showArtistSongs;

  function renderArtistSongs(album) {
    artistProfileSongs.innerHTML = "";
    album.songs.forEach(({song,index}) => {
      const row=document.createElement("div"); row.className="artist-profile-song";
      row.innerHTML=`<img src="${song.cover || ""}" alt=""><div><strong>${escapeHtml(song.title || "بدون نام")}</strong><span>${escapeHtml(song.artist || artist.name)}</span></div><button type="button" aria-label="پخش">▶</button>`;
      const play=()=>{ if(Number.isInteger(index)&&songCatalog[index]) setPlayerTrack(index,true,null); };
      row.addEventListener("click",play);
      row.querySelector("button")?.addEventListener("click",e=>{e.stopPropagation();play();});
      artistProfileSongs.appendChild(row);
    });
  }

  artist.albums.forEach((album, albumIndex) => {
    const card=document.createElement("button"); card.type="button";
    card.className="artist-album-card"+(albumIndex===0?" active":"");
    card.innerHTML=`<img src="${album.cover || ""}" alt=""><strong>${escapeHtml(album.name)}</strong><span>${album.songs.length} آهنگ</span>`;
    card.addEventListener("click",e=>{
      e.preventDefault(); e.stopPropagation();
      document.querySelectorAll(".artist-album-card").forEach(item=>item.classList.remove("active"));
      card.classList.add("active"); showAlbumDetail(album);
    });
    artistProfileAlbums.appendChild(card);
  });

  if (artist.albums.length) renderArtistSongs(artist.albums[0]);
  artistProfile.classList.add("active");
  artistProfile.setAttribute("aria-hidden","false");
  searchSuggestions.classList.remove("active");
  if (addHistory) history.pushState({taninfy:true,artist:artist.name},"","#artist-"+encodeURIComponent(artist.name));
}
function closeArtistProfile(goBack = true) {
  artistProfile.classList.remove("active");
  artistProfile.setAttribute("aria-hidden", "true");
  if (goBack && history.state && history.state.artist) history.back();
}

if (musicSearch) {
  musicSearch.addEventListener("input", function() {
    musicSearch.parentElement.classList.toggle("has-value", !!this.value);
    renderSearchSuggestions(this.value);
  });
}
if (clearMusicSearch) clearMusicSearch.addEventListener("click", function() {
  musicSearch.value = "";
  musicSearch.parentElement.classList.remove("has-value");
  searchSuggestions.classList.remove("active");
  musicSearch.focus();
});
if (closeArtistProfileBtn) closeArtistProfileBtn.addEventListener("click", () => closeArtistProfile(true));
if (artistProfileMore) artistProfileMore.addEventListener("click", () => {});
if (artistFavoriteBtn) {
  artistFavoriteBtn.addEventListener("click", async function(event) {
    event.stopPropagation();
    const artist = getArtists().find(a => artistKey(a.name) === artistKey(artistProfileName.textContent));
    if (!artist) return;
    const changed = await toggleFavoriteArtist(artist);
    if (changed) syncArtistFavoriteButton(artist.name);
  });
}
document.addEventListener("click", function(event) {
  if (!event.target.closest(".music-search-wrap")) searchSuggestions?.classList.remove("active");
});

/* AUDIO PLAYER */
const audioPlayer = document.getElementById("audioPlayer");
const player = document.querySelector(".player");
const nowTitle = document.getElementById("nowTitle");
const nowArtist = document.getElementById("nowArtist");
const miniPlayerCover = document.getElementById("miniPlayerCover");
const mainPlay = document.getElementById("mainPlay");
const playIcon = document.getElementById("playIcon");
const bufferRingProgress = document.getElementById("bufferRingProgress");
const previousTrack = document.getElementById("previousTrack");
const nextTrack = document.getElementById("nextTrack");

let currentTrackIndex = -1;
let isLoadingTrack = false;
let trackedPlayIndex = -1;
let trackedPlayRecorded = false;
let isSwitching = false;      // وسط عوض شدن آهنگ هستیم (pause موقت را نادیده بگیر)
let retryCount = 0;           // تعداد تلاش مجدد برای آهنگ فعلی
let stallTimer = null;

/* null = کل کتابخانه، آرایه = پلی‌لیست/علاقه‌مندی فعلی */
let activePlaybackIndices = null;
let activeContextIsGlobal = false;

function buildShuffledLibraryQueue(firstIndex) {
  const rest = songCatalog.map((_, i) => i).filter(i => i !== firstIndex);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [firstIndex, ...rest];
}

function getActivePlaybackIndices() {
  if (Array.isArray(activePlaybackIndices) && activePlaybackIndices.length) {
    return activePlaybackIndices.filter(index =>
      Number.isInteger(index) && index >= 0 && index < songCatalog.length
    );
  }
  return songCatalog.map((_, index) => index);
}

function maybeRecordMeaningfulListen() {
  if (currentTrackIndex < 0 || audioPlayer.paused || trackedPlayRecorded) return;
  const duration = Number(audioPlayer.duration);
  const threshold = Number.isFinite(duration) && duration > 0 ? Math.min(30, duration * 0.5) : 30;
  if (audioPlayer.currentTime >= threshold) {
    trackedPlayRecorded = true;
    const song = songCatalog[currentTrackIndex];
    if (song && typeof window.recordTaninfyListen === "function") {
      window.recordTaninfyListen(song).catch(error => console.warn("Listen stats could not be saved.", error));
    }
  }
}

/* ---------- بافر ---------- */
let bufferAnimationFrame = null;

function setBufferProgress(percent) {
  if (!bufferRingProgress) return;
  const circumference = 106.81;
  const safePercent = Math.max(0, Math.min(100, percent));
  bufferRingProgress.style.strokeDashoffset = circumference - (circumference * safePercent / 100);
}

function updateBufferProgress() {
  if (!audioPlayer.duration || !audioPlayer.buffered.length) { setBufferProgress(0); return; }
  let bufferedEnd = 0;
  for (let i = 0; i < audioPlayer.buffered.length; i++) {
    if (audioPlayer.buffered.end(i) > bufferedEnd) bufferedEnd = audioPlayer.buffered.end(i);
  }
  setBufferProgress((bufferedEnd / audioPlayer.duration) * 100);
}

function startBufferProgress() {
  stopBufferProgress();
  const loop = () => {
    updateBufferProgress();
    if (isLoadingTrack) bufferAnimationFrame = requestAnimationFrame(loop);
  };
  bufferAnimationFrame = requestAnimationFrame(loop);
}

function stopBufferProgress() {
  if (bufferAnimationFrame) { cancelAnimationFrame(bufferAnimationFrame); bufferAnimationFrame = null; }
}

function setLoadingState(loading) {
  isLoadingTrack = loading;
  if (loading) {
    player.classList.add("is-buffering");
    mainPlay.disabled = false;
    playIcon.textContent = "▶";
    startBufferProgress();
  } else {
    player.classList.remove("is-buffering");
    mainPlay.disabled = false;
    stopBufferProgress();
    updateBufferProgress();
    playIcon.textContent = audioPlayer.paused ? "▶" : "Ⅱ";
  }
}

/* ---------- Media Session (نوتیفیکیشن / قفل صفحه) ---------- */
function updateTaninfyMediaSession(track) {
  if (!("mediaSession" in navigator) || !track) return;
  try {
    let artwork = String(track.cover || "").trim();
    if (artwork) { try { artwork = new URL(artwork, location.href).href; } catch (e) {} }
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || "بدون نام",
      artist: track.artist || "هنرمند نامشخص",
      album: track.album || "طنین‌فای",
      artwork: artwork ? [
        { src: artwork, sizes: "96x96" },
        { src: artwork, sizes: "128x128" },
        { src: artwork, sizes: "256x256" },
        { src: artwork, sizes: "512x512" }
      ] : []
    });
  } catch (error) {
    console.warn("Media Session metadata could not be updated:", error);
  }
}

function updateTaninfyPlaybackState() {
  if (!("mediaSession" in navigator)) return;
  try { navigator.mediaSession.playbackState = audioPlayer.paused ? "paused" : "playing"; } catch (e) {}
}

function updateTaninfyPositionState() {
  if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState) return;
  const d = audioPlayer.duration;
  if (!Number.isFinite(d) || d <= 0) return;
  try {
    navigator.mediaSession.setPositionState({
      duration: d,
      playbackRate: audioPlayer.playbackRate || 1,
      position: Math.min(audioPlayer.currentTime || 0, d)
    });
  } catch (e) {}
}

if ("mediaSession" in navigator) {
  const set = (name, fn) => { try { navigator.mediaSession.setActionHandler(name, fn); } catch (e) {} };
  set("play", () => { if (currentTrackIndex >= 0) audioPlayer.play().catch(() => {}); });
  set("pause", () => { userPaused = true; audioPlayer.pause(); });
  set("previoustrack", () => advanceMediaSessionTrack(-1));
  set("nexttrack", () => advanceMediaSessionTrack(1));
  set("seekbackward", d => { audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - ((d && d.seekOffset) || 10)); });
  set("seekforward", d => {
    if (Number.isFinite(audioPlayer.duration))
      audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + ((d && d.seekOffset) || 10));
  });
  set("seekto", d => {
    if (Number.isFinite(audioPlayer.duration) && d && Number.isFinite(d.seekTime))
      audioPlayer.currentTime = Math.max(0, Math.min(audioPlayer.duration, d.seekTime));
  });
}

/* ---------- کاور ---------- */
function updateTrackCoverImage(image, source, visibleClass = null, opacity = "1") {
  if (!image) return;
  const url = String(source || "").trim();
  const requestId = String((Number(image.dataset.coverRequestId) || 0) + 1);
  image.dataset.coverRequestId = requestId;
  image.style.opacity = "0";
  if (visibleClass) image.classList.remove(visibleClass);

  if (!url || url.includes("DIRECT-COVER-IMAGE-URL")) { image.removeAttribute("src"); return; }

  image.onload = function () {
    if (image.dataset.coverRequestId !== requestId) return;
    image.style.opacity = opacity;
    if (visibleClass) image.classList.add(visibleClass);
  };
  image.onerror = function () {
    if (image.dataset.coverRequestId !== requestId) return;
    image.style.opacity = "0";
    if (visibleClass) image.classList.remove(visibleClass);
  };
  image.src = url;
}

/* ---------- تعویض آهنگ ----------
   نکته مهم: وقتی صفحه خاموش است، فقط همین یک audio element زنده می‌ماند.
   پس همان element را نگه می‌داریم، pause/load دستی نمی‌زنیم
   و play() را بلافاصله در همان لحظه صدا می‌زنیم. */
let userPaused = false;
let forcedTarget = null;
let lastSwitchAt = 0;
let resumeTries = 0;

function setPlayerTrack(index, autoplay = true, playbackContext = null) {
  if (!songCatalog.length || !songCatalog[index]) return;

  const keepGlobalQueue = activeContextIsGlobal && Array.isArray(playbackContext) && playbackContext === activePlaybackIndices;

  activePlaybackIndices = Array.isArray(playbackContext) && playbackContext.length
    ? [...new Set(playbackContext.filter(i => Number.isInteger(i) && i >= 0 && i < songCatalog.length))]
    : null;

  if (Array.isArray(activePlaybackIndices) && !activePlaybackIndices.includes(index)) {
    activePlaybackIndices = null;
  }

  if (activePlaybackIndices) {
    activeContextIsGlobal = keepGlobalQueue;
  } else {
    activePlaybackIndices = buildShuffledLibraryQueue(index);
    activeContextIsGlobal = true;
  }

  currentTrackIndex = index;
  trackedPlayIndex = index;
  trackedPlayRecorded = false;
  retryCount = 0;
  clearTimeout(stallTimer);

  const track = songCatalog[index];
  updateTaninfyMediaSession(track);

  nowTitle.textContent = track.title || "بدون نام";
  nowArtist.textContent = track.artist || "هنرمند نامشخص";
  updateTrackCoverImage(miniPlayerCover, track.cover, "has-cover");
  player.classList.add("visible");

  if (typeof fullPlayer !== "undefined" && fullPlayer.classList.contains("active")) {
    openFullPlayer(track);
  }

  setBufferProgress(0);
  fullProgress.value = 0;
  fullCurrentTime.textContent = "0:00";
  fullDuration.textContent = "0:00";
  setLoadingState(true);

  isSwitching = true;
  userPaused = !autoplay;
  lastSwitchAt = Date.now();
  resumeTries = 0;
  audioPlayer.preload = "auto";
  audioPlayer.src = track.src || "";   // تغییر src خودش load می‌کند
  // کارت لاک‌اسکرین هنگام تعویض آهنگ نباید ناپدید شود
  if (autoplay && "mediaSession" in navigator) {
    try { navigator.mediaSession.playbackState = "playing"; } catch (e) {}
    updateTaninfyMediaSession(track);
  }

  updateTrackButtons();

  if (!autoplay) { isSwitching = false; return; }

  const attempt = audioPlayer.play();
  if (attempt && typeof attempt.then === "function") {
    attempt.then(() => { isSwitching = false; }).catch(err => {
      isSwitching = false;
      if (err && err.name === "AbortError") return;   // آهنگ دیگری جایش آمده
      // مرورگر رد کرد؛ به‌محض آماده شدن یک بار دیگر امتحان کن
      const expected = index;
      audioPlayer.addEventListener("canplay", () => {
        if (currentTrackIndex !== expected) return;
        audioPlayer.play().catch(() => setLoadingState(false));
      }, { once: true });
    });
  } else {
    isSwitching = false;
  }
}

/* پیش‌بارگذاری حذف شد: یک Audio جدا پهنای باند را می‌خورد و در پس‌زمینه
   باعث خالی شدن بافر آهنگ اصلی می‌شد. تابع برای سازگاری خالی ماند. */
function preloadAdjacentTrack() {}

function updateTrackButtons() {
  document.querySelectorAll("#trackList .track").forEach(row => {
    const index = Number(row.dataset.songIndex);
    const active = index === currentTrackIndex && !audioPlayer.paused;
    const sideButton = row.querySelector(".track-play");
    const coverIcon = row.querySelector(".track-cover-play");
    if (sideButton) sideButton.textContent = active ? "Ⅱ" : "▶";
    if (coverIcon) {
      coverIcon.textContent = active ? "Ⅱ" : "▶";
      coverIcon.classList.toggle("active", active);
    }
    row.classList.toggle("is-playing", active);
  });
}

trackList.addEventListener("click", function(event) {
  if (event.target.closest(".heart-btn")) return;
  const row = event.target.closest(".track");
  if (!row) return;
  const index = Number(row.dataset.songIndex);
  if (!Number.isInteger(index) || !songCatalog[index]) return;
  setPlayerTrack(index, true);
});

mainPlay.addEventListener("click", async function(event) {
  event.stopPropagation();
  if (currentTrackIndex < 0) return;
  if (audioPlayer.paused) {
    try { await audioPlayer.play(); }
    catch (error) { nowArtist.textContent = "لینک مستقیم فایل صوتی معتبر نیست"; }
  } else {
    userPaused = true;
    audioPlayer.pause();
  }
});

previousTrack.addEventListener("click", function() {
  if (shuffleEnabled) { playPreviousShuffleTrack(); return; }
  const list = getActivePlaybackIndices();
  if (!list.length) return;
  const pos = list.indexOf(currentTrackIndex);
  setPlayerTrack(list[pos <= 0 ? list.length - 1 : pos - 1], true, activePlaybackIndices);
});

nextTrack.addEventListener("click", function() {
  const list = getActivePlaybackIndices();
  if (!list.length) return;
  const pos = list.indexOf(currentTrackIndex);
  setPlayerTrack(list[pos < 0 || pos >= list.length - 1 ? 0 : pos + 1], true, activePlaybackIndices);
});

/* ---------- بازیابی بعد از قطعی شبکه ---------- */
function reloadKeepingTime() {
  if (currentTrackIndex < 0) return;
  const t = audioPlayer.currentTime || 0;
  isSwitching = true;
  audioPlayer.addEventListener("loadedmetadata", () => {
    try { if (t > 0) audioPlayer.currentTime = t; } catch (_) {}
    audioPlayer.play().catch(() => {}).finally(() => { isSwitching = false; });
  }, { once: true });
  audioPlayer.load();
}

["waiting", "stalled"].forEach(ev => audioPlayer.addEventListener(ev, () => {
  if (currentTrackIndex < 0 || audioPlayer.paused) return;
  clearTimeout(stallTimer);
  stallTimer = setTimeout(() => {
    if (!audioPlayer.paused && audioPlayer.readyState < 3 && retryCount < 3) {
      retryCount++;
      reloadKeepingTime();
    }
  }, 8000);
}));
["playing", "ended", "emptied"].forEach(ev =>
  audioPlayer.addEventListener(ev, () => clearTimeout(stallTimer)));

/* ---------- رویدادهای audio ---------- */
audioPlayer.addEventListener("loadstart", function() {
  if (currentTrackIndex >= 0) setLoadingState(true);
});
audioPlayer.addEventListener("progress", updateBufferProgress);
audioPlayer.addEventListener("loadedmetadata", function() {
  updateBufferProgress();
  updateTaninfyPositionState();
});
audioPlayer.addEventListener("timeupdate", maybeRecordMeaningfulListen);
audioPlayer.addEventListener("canplay", function() {
  setLoadingState(false);
  if (!userPaused && audioPlayer.paused && currentTrackIndex >= 0) audioPlayer.play().catch(() => {});
});

audioPlayer.addEventListener("play", function() {
  userPaused = false;
  updateTaninfyPlaybackState();
  setLoadingState(false);
  playIcon.textContent = "Ⅱ";
  updateTrackButtons();
  updateFullPlayButton();
});

audioPlayer.addEventListener("playing", function() {
  retryCount = 0;
  isSwitching = false;
  if (currentTrackIndex >= 0) updateTaninfyMediaSession(songCatalog[currentTrackIndex]);
  updateTaninfyPlaybackState();
  updateTaninfyPositionState();
});

audioPlayer.addEventListener("pause", function() {
  if (isSwitching && !userPaused && "mediaSession" in navigator) {
    try { navigator.mediaSession.playbackState = "playing"; } catch (e) {}
  }
  // اگر مرورگر هنگام عوض شدن آهنگ (مثلاً با صفحه خاموش) خودش pause زد، دوباره پخش کن
  if (!userPaused && !audioPlayer.ended && currentTrackIndex >= 0 &&
      Date.now() - lastSwitchAt < 15000 && resumeTries < 5) {
    resumeTries++;
    setTimeout(() => {
      if (!userPaused && audioPlayer.paused) audioPlayer.play().catch(() => {});
    }, 150);
  }
  // pause لحظه‌ای هنگام عوض شدن آهنگ یا پایان آهنگ را به نوتیفیکیشن گزارش نکن
  if (!isSwitching && !audioPlayer.ended) {
    updateTaninfyPlaybackState();
    player.classList.remove("is-buffering");
  }
  playIcon.textContent = "▶";
  updateTrackButtons();
  updateFullPlayButton();
});

audioPlayer.addEventListener("ended", function() {
  // «بعدی/قبلی» دستی: از همان مسیر پایان طبیعی آهنگ می‌رویم تا کارت لاک‌اسکرین نپرد
  if (forcedTarget !== null) {
    const target = forcedTarget;
    forcedTarget = null;
    setPlayerTrack(target, true, activePlaybackIndices);
    return;
  }
  if (repeatEnabled) {
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch(() => {});
    return;
  }

  if (shuffleEnabled) { playRandomTrack(); return; }

  if (window.taninfySettings && window.taninfySettings.autoplay === false) {
    updateTaninfyPlaybackState();
    setLoadingState(false);
    playIcon.textContent = "▶";
    updateTrackButtons();
    updateFullPlayButton();
    return;
  }

  const list = getActivePlaybackIndices();
  const pos = list.indexOf(currentTrackIndex);

  if (pos >= 0 && pos < list.length - 1) {
    setPlayerTrack(list[pos + 1], true, activePlaybackIndices);
  } else if (pos === list.length - 1 && Array.isArray(activePlaybackIndices)) {
    if (activeContextIsGlobal) {
      const pool = songCatalog.map((_, i) => i).filter(i => i !== currentTrackIndex);
      const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : currentTrackIndex;
      setPlayerTrack(pick, true, null);
    } else {
      setPlayerTrack(list[0], true, activePlaybackIndices);
    }
  } else {
    updateTaninfyPlaybackState();
    setLoadingState(false);
    playIcon.textContent = "▶";
    updateTrackButtons();
  }
});

audioPlayer.addEventListener("error", function() {
  if (currentTrackIndex < 0) return;
  // یک تا دو بار دوباره تلاش کن، بعد خطا نشان بده
  if (retryCount < 2) {
    retryCount++;
    reloadKeepingTime();
    return;
  }
  isSwitching = false;
  setLoadingState(false);
  nowArtist.textContent = "خطا در دسترسی به فایل صوتی؛ لینک را بررسی کن";
});


/* FAVORITES */
const favoriteKey = "taninfy-favorites";
let favorites = taninfyReadJSON(favoriteKey, [], Array.isArray);

function saveFavorites() {
  taninfySafeStorageSet(favoriteKey, JSON.stringify(favorites));
  persistFavorites();
}

/* Favorites behave like a folder: they play only among themselves. */
function getFavoriteSongIndices() {
  const out = [];
  favorites.forEach(item => {
    const song = getPlaylistSong({ songId: item.songId, title: item.title, artist: item.artist });
    const idx = song ? songCatalog.indexOf(song) : -1;
    if (idx >= 0 && !out.includes(idx)) out.push(idx);
  });
  return out;
}

function renderFavorites() {
  const box = document.getElementById("favoriteList");
  box.innerHTML = "";

  const playBar = document.getElementById("favoritePlayBar");
  if (playBar) playBar.style.display = getFavoriteSongIndices().length ? "flex" : "none";

  if (favorites.length === 0) {
    box.innerHTML = '<p class="form-note">هنوز آهنگی به علاقه‌مندی‌ها اضافه نکردی.</p>';
    return;
  }

  favorites.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "list-item";

    const cover = document.createElement("img");
    cover.className = "favorite-song-cover";
    const favoriteSong = songCatalog.find(song =>
      (item.songId && String(song?.id ?? "") === String(item.songId)) ||
      (song?.title === item.title && song?.artist === item.artist)
    );
    cover.src = favoriteSong?.cover || "";
    cover.alt = `کاور ${item.title || "آهنگ"}`;
    cover.loading = "lazy";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = item.title;
    const artist = document.createElement("span");
    artist.textContent = item.artist;
    info.append(title, artist);

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "حذف";
    remove.addEventListener("click", function() {
      favorites.splice(index, 1);
      saveFavorites();
      renderFavorites();
      syncHearts();
    });

    const favIndex = favoriteSong ? songCatalog.indexOf(favoriteSong) : -1;
    if (favIndex >= 0) {
      [cover, info].forEach(el => {
        el.style.cursor = "pointer";
        el.addEventListener("click", () => setPlayerTrack(favIndex, true, getFavoriteSongIndices()));
      });
    }

    row.append(cover, info, remove);
    box.appendChild(row);
  });
}

document.getElementById("favoritePlayAll")?.addEventListener("click", () => {
  const list = getFavoriteSongIndices();
  if (list.length) setPlayerTrack(list[0], true, list);
});
document.getElementById("favoriteShuffleAll")?.addEventListener("click", () => {
  const list = shuffleItems(getFavoriteSongIndices());
  if (list.length) setPlayerTrack(list[0], true, list);
});

function syncHearts() {
  document.querySelectorAll(".track").forEach(row => {
    const title = row.querySelector(".track-info strong").textContent;
    const artist = row.querySelector(".track-info span").textContent;
    const button = row.querySelector(".heart-btn");
    const found = favorites.some(item => item.title === title && item.artist === artist);
    button.classList.toggle("active", found);
    button.textContent = found ? "♥" : "♡";
  });
}

trackList.addEventListener("click", async function(event) {
  const button = event.target.closest(".heart-btn");
  if (!button) return;

  event.stopPropagation();

  if (window.taninfyAuthReady) await window.taninfyAuthReady;
  if (!window.taninfyCurrentUser) {
    document.getElementById("loginStatus").textContent = "برای لایک کردن آهنگ، اول باید در Taninfy ثبت‌نام کنی.";
    if (typeof showPage === "function") showPage("login");
    return;
  }

  const row = button.closest(".track");
  const title = row.querySelector(".track-info strong").textContent;
  const artist = row.querySelector(".track-info span").textContent;
  const songId = row.dataset.songId;
  const index = favorites.findIndex(item => item.songId === songId || (item.title === title && item.artist === artist));

  if (index >= 0) favorites.splice(index, 1);
  else favorites.push({ songId, title, artist });

  saveFavorites();
  renderFavorites();
  syncHearts();
});


const playlistPickerOverlay = document.getElementById("playlistPickerOverlay");
const playlistPickerList = document.getElementById("playlistPickerList");
const playlistPickerSong = document.getElementById("playlistPickerSong");
const playlistPickerNew = document.getElementById("playlistPickerNew");
const playlistPickerClose = document.getElementById("playlistPickerClose");

function closePlaylistPicker() {
  playlistPickerOverlay?.classList.remove("active");
  playlistPickerOverlay?.setAttribute("aria-hidden", "true");
}

function addCurrentSongToPlaylist(index) {
  const track = songCatalog[currentTrackIndex];
  if (!track || !playlists[index]) return;

  if (!Array.isArray(playlists[index].songs)) playlists[index].songs = [];
  const songId = track.id || String(currentTrackIndex);
  const exists = playlists[index].songs.some(item => item.songId === songId);
  if (!exists) {
    playlists[index].songs.push({
      songId,
      title: track.title || "بدون نام",
      artist: track.artist || "هنرمند نامشخص",
      cover: track.cover || ""
    });
    persistPlaylists();
  }

  if (typeof renderTaninfyPlaylists === "function") renderTaninfyPlaylists();
  closePlaylistPicker();
  showSuccessCheck("آهنگ به پلی لیست اضافه شد");
}

function openPlaylistPicker() {
  const track = songCatalog[currentTrackIndex];
  if (!track) return;

  if (window.taninfyAuthReady) {
    window.taninfyAuthReady.then(() => {
      if (!window.taninfyCurrentUser) {
        document.getElementById("loginStatus").textContent = "برای اضافه کردن آهنگ به پلی لیست، اول وارد حساب شو.";
        if (typeof showPage === "function") showPage("login");
        return;
      }
      renderPlaylistPicker(track);
    });
  } else {
    renderPlaylistPicker(track);
  }
}

function renderPlaylistPicker(track) {
  if (!playlistPickerOverlay || !playlistPickerList) return;
  playlistPickerSong.textContent = `${track.title || "بدون نام"} — ${track.artist || "هنرمند نامشخص"}`;
  playlistPickerList.innerHTML = "";

  playlists.forEach((playlist, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "playlist-picker-item";
    button.textContent = playlist.name;
    button.addEventListener("click", () => addCurrentSongToPlaylist(index));
    playlistPickerList.appendChild(button);
  });

  playlistPickerOverlay.classList.add("active");
  playlistPickerOverlay.setAttribute("aria-hidden", "false");
}

playlistPickerClose?.addEventListener("click", closePlaylistPicker);
playlistPickerOverlay?.addEventListener("click", function(event) {
  if (event.target === playlistPickerOverlay) closePlaylistPicker();
});
playlistPickerNew?.addEventListener("click", function() {
  const name = window.prompt("نام پلی لیست جدید را وارد کن:");
  if (!name || !name.trim()) return;
  const mood = "My playlist";
  playlists.push({ name: name.trim(), mood, songs: [] });
  persistPlaylists();
  addCurrentSongToPlaylist(playlists.length - 1);
});

/* TANINFY CURATED PLAYLISTS */
document.querySelectorAll("[data-curated-browse]").forEach(button => {
  button.addEventListener("click", () => {
    showPage("home");
    setTimeout(() => {
      document.getElementById("tracks")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  });
});

/* PLAYLIST STORAGE — retained for the personal add-to-playlist picker */
const playlistKey = "taninfy-playlists";
// Personal playlists belong to the signed-in account (stored in Firestore),
// so they start empty and are filled in when the account is loaded.
taninfySafeStorageRemove(playlistKey); // drop the old device-wide copy
let playlists = [];

window.setTaninfyPlaylists = function(list) {
  playlists = (Array.isArray(list) ? list : [])
    .filter(playlist => playlist && typeof playlist === "object" && typeof playlist.name === "string" && playlist.name.trim())
    .map(playlist => ({
      ...playlist,
      name: playlist.name.trim(),
      songs: Array.isArray(playlist.songs) ? playlist.songs.filter(song => song && typeof song === "object") : []
    }));
  if (typeof renderTaninfyPlaylists === "function") renderTaninfyPlaylists();
};

function persistPlaylists() {
  if (typeof window.saveTaninfyUserPlaylists !== "function") return Promise.resolve();
  return window.saveTaninfyUserPlaylists(playlists).catch(error => {
    console.warn("Playlists could not be saved to the account.", error);
    alert("پلی لیست روی این دستگاه ذخیره شد، اما در حساب ذخیره نشد. قوانین (Rules) دیتابیس Firebase را برای userPlaylists بررسی کن.");
  });
}

/* Personal playlists are now loaded: refresh the playlist grids. */
if (typeof renderTaninfyPlaylists === "function") renderTaninfyPlaylists();

/* PROFILE */
const profileKey = "taninfy-profile";

function getLocalProfile() {
  return taninfyReadJSON(profileKey, {}, value => value && typeof value === "object" && !Array.isArray(value));
}

function updateMenuProfile(user, profile = {}) {
  const menuProfile = document.getElementById("menuProfile");
  const menuAvatar = document.getElementById("menuProfileAvatar");
  const menuName = document.getElementById("menuProfileName");
  const menuNickname = document.getElementById("menuProfileNickname");

  if (!menuProfile || !menuAvatar || !menuName || !menuNickname) return;

  if (!user) {
    menuProfile.style.display = "none";
    return;
  }

  const name = profile.name || user.displayName || "Taninfy User";
  const nickname = (profile.nickname || name.toLowerCase().replace(/\s+/g, "").slice(0, 18))
    .replace(/^@/, "");

  menuAvatar.src =
    user.photoURL ||
    profile.avatar ||
    "https://ui-avatars.com/api/?name=" +
      encodeURIComponent(name) +
      "&background=3a1823&color=fff&size=128";

  menuName.textContent = name;
  menuNickname.textContent = "@" + nickname;
  menuProfile.style.display = "flex";
}

function renderProfile(user) {
  const guest = document.getElementById("profileGuestPanel");
  const card = document.getElementById("profileCard");
  const edit = document.getElementById("profileEditPanel");
  if (!guest || !card || !edit) return;

  if (!user) {
    guest.style.display = "block";
    card.style.display = "none";
    edit.style.display = "none";
    updateMenuProfile(null);
    return;
  }

  guest.style.display = "none";
  card.style.display = "grid";
  edit.style.display = "block";

  const saved = getLocalProfile();
  const name = saved.name || user.displayName || "Taninfy User";
  const nickname = saved.nickname || name.toLowerCase().replace(/\s+/g, "").slice(0, 18);
  const avatar = user.photoURL || "https://ui-avatars.com/api/?name=" + encodeURIComponent(name) + "&background=3a1823&color=fff&size=256";

  document.getElementById("profileAvatar").src = avatar;
  document.getElementById("profileDisplayName").textContent = name;
  document.getElementById("profileNicknameDisplay").textContent = "@" + nickname.replace(/^@/, "");
  document.getElementById("profileNameDisplay").textContent = name;
  document.getElementById("profileNicknameDisplay2").textContent = "@" + nickname.replace(/^@/, "");
  document.getElementById("profileName").value = name;
  document.getElementById("profileNickname").value = nickname.replace(/^@/, "");

  updateMenuProfile(user, {
    name,
    nickname,
    avatar
  });
}

document.getElementById("profileForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  if (!window.taninfyCurrentUser) {
    document.getElementById("profileStatus").textContent = "اول وارد حساب شو.";
    return;
  }

  const profile = {
    name: document.getElementById("profileName").value.trim(),
    nickname: document.getElementById("profileNickname").value.trim().replace(/^@/, "")
  };

  if (!profile.name || !profile.nickname) {
    document.getElementById("profileStatus").textContent = "نام و نام کاربری را وارد کن.";
    return;
  }

  const saveButton = this.querySelector("button[type=\"submit\"]");
  saveButton.disabled = true;
  document.getElementById("profileStatus").textContent = "در حال بررسی نام کاربری...";

  try {
    if (typeof window.saveTaninfyProfile === "function") {
      await window.saveTaninfyProfile(profile);
    } else {
      // Local fallback only if Firebase profile storage is unavailable.
      taninfySafeStorageSet(profileKey, JSON.stringify(profile));
    }

    taninfySafeStorageSet(profileKey, JSON.stringify(profile));
    renderProfile(window.taninfyCurrentUser);
    document.getElementById("profileStatus").textContent = "پروفایل ذخیره شد.";
    showSuccessCheck("پروفایل با موفقیت ذخیره شد");
  } catch (error) {
    console.error(error);
    document.getElementById("profileStatus").textContent =
      error.code === "username-already-taken"
        ? "این نام کاربری قبلاً استفاده شده. یک نام دیگر انتخاب کن."
        : "ذخیره پروفایل انجام نشد. دوباره امتحان کن.";
  } finally {
    saveButton.disabled = false;
  }
});

document.getElementById("profileLoginBtn").addEventListener("click", function() {
  if (typeof showPage === "function") showPage("login");
});


/* CONTACT FORM */
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("contactStatus").textContent = "فرم آماده است؛ برای ارسال واقعی باید به سرویس دریافت پیام متصل شود.";
});


/* LOGIN / GOOGLE AUTHENTICATION */
// Firebase Authentication is initialized in the module script at the end of the page.

/* FULL SCREEN MUSIC PLAYER */
const fullPlayer = document.getElementById("fullPlayer");
const closeFullPlayer = document.getElementById("closeFullPlayer");
const fullCover = document.getElementById("fullCover");
const fullTitle = document.getElementById("fullTitle");
const fullArtist = document.getElementById("fullArtist");
const fullPlayBtn = document.getElementById("fullPlayBtn");
const fullPrevBtn = document.getElementById("fullPrevBtn");
const fullNextBtn = document.getElementById("fullNextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const fullPlayerMore = document.getElementById("fullPlayerMore");
const fullFavoriteBtn = document.getElementById("fullFavoriteBtn");
const fullPlaylistBtn = document.getElementById("fullPlaylistBtn");
const fullProgress = document.getElementById("fullProgress");
const fullCurrentTime = document.getElementById("fullCurrentTime");
const fullDuration = document.getElementById("fullDuration");

const fullDownloadBtn = document.getElementById("fullDownloadBtn");

async function downloadCurrentSong() {
  const track = songCatalog[currentTrackIndex];
  if (!track || !track.src) {
    alert("لینک دانلود این آهنگ در دسترس نیست.");
    return;
  }
  if (window.taninfyAuthReady) await window.taninfyAuthReady;
  if (!window.taninfyCurrentUser) {
    const status = document.getElementById("loginStatus");
    if (status) status.textContent = "برای دانلود آهنگ، ابتدا ثبت‌نام یا وارد حساب Taninfy شو؛ سپس دوباره روی دانلود بزن.";
    if (typeof showPage === "function") showPage("login");
    return;
  }

  const safeName = ((track.artist || "Taninfy") + " - " + (track.title || "song"))
    .replace(/[\\/:*?"<>|]/g, "-").trim();
  const link = document.createElement("a");
  link.href = track.src;
  link.download = safeName + (String(track.src).match(/\.(mp3|wav|m4a|ogg)(?:[?#]|$)/i)?.[1] ? "." + String(track.src).match(/\.(mp3|wav|m4a|ogg)(?:[?#]|$)/i)[1] : ".mp3");
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}
fullDownloadBtn?.addEventListener("click", downloadCurrentSong);

let shuffleEnabled = false;
let repeatEnabled = false;
let shuffleQueue = [];
let shuffleHistory = [];

function rebuildShuffleQueue() {
  const pool = getActivePlaybackIndices().filter(index => index !== currentTrackIndex);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  shuffleQueue = pool;
}

function playPreviousShuffleTrack() {
  while (shuffleHistory.length) {
    const previousIndex = shuffleHistory.pop();
    if (previousIndex !== currentTrackIndex && songCatalog[previousIndex]) {
      setPlayerTrack(previousIndex, true, activePlaybackIndices);
      return;
    }
  }
  const playbackIndices = getActivePlaybackIndices();
  const position = playbackIndices.indexOf(currentTrackIndex);
  if (position >= 0) {
    setPlayerTrack(playbackIndices[(position - 1 + playbackIndices.length) % playbackIndices.length], true, activePlaybackIndices);
  }
}

function syncFullFavoriteButton(track) {
  if (!fullFavoriteBtn || !track) return;
  const active = favorites.some(item => item.songId === track.id || (item.title === track.title && item.artist === track.artist));
  fullFavoriteBtn.classList.toggle("active", active);
  fullFavoriteBtn.classList.toggle("is-favorited", active);
}

async function toggleCurrentSongFavorite() {
  const track = songCatalog[currentTrackIndex];
  if (!track) return;

  if (window.taninfyAuthReady) await window.taninfyAuthReady;
  if (!window.taninfyCurrentUser) {
    document.getElementById("loginStatus").textContent = "برای لایک کردن آهنگ، اول باید در Taninfy ثبت‌نام کنی.";
    if (typeof showPage === "function") showPage("login");
    return;
  }

  const index = favorites.findIndex(item => item.songId === track.id || (item.title === track.title && item.artist === track.artist));
  if (index >= 0) favorites.splice(index, 1);
  else favorites.push({ songId: track.id || String(currentTrackIndex), title: track.title || "بدون نام", artist: track.artist || "هنرمند نامشخص" });

  saveFavorites();
  renderFavorites();
  syncHearts();
  syncFullFavoriteButton(track);
}

function openFullPlayer(track) {
  if (!track) return;

  fullTitle.textContent = track.title || "Unknown Song";
  fullArtist.textContent = track.artist || "Unknown Artist";

  const fullPlayerBackdrop = document.getElementById("fullPlayerBackdrop");
  updateTrackCoverImage(fullCover, track.cover);
  updateTrackCoverImage(fullPlayerBackdrop, track.cover, null, ".58");

  fullPlayer.classList.add("active");
  syncFullFavoriteButton(track);
  updateFullPlayButton();
}

function closeFullMusicPlayer() {
  fullPlayer.classList.remove("active");
}

closeFullPlayer?.addEventListener("click", closeFullMusicPlayer);

if (fullFavoriteBtn) {
  fullFavoriteBtn.addEventListener("click", function(event) {
    event.stopPropagation();
    toggleCurrentSongFavorite();
  });
}

if (fullPlaylistBtn) {
  fullPlaylistBtn.addEventListener("click", function(event) {
    event.stopPropagation();
    openPlaylistPicker();
  });
}

fullPlayerMore.addEventListener("click", async function() {
  const track = songCatalog[currentTrackIndex];
  if (!track) return;

  try {
    if (navigator.share) {
      await navigator.share({
        title: track.title || "Taninfy",
        text: `${track.title || "Song"} — ${track.artist || "Taninfy"}`
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      fullPlayerMore.title = "Link copied";
      setTimeout(() => fullPlayerMore.title = "More", 1200);
    }
  } catch (error) {}
});

fullPlayer.addEventListener("click", function(event) {
  if (event.target === fullPlayer) closeFullMusicPlayer();
});

fullPlayBtn.addEventListener("click", function() {
  if (audioPlayer.paused) audioPlayer.play().catch(() => {});
  else { userPaused = true; audioPlayer.pause(); }
});

function updateFullPlayButton() {
  fullPlayBtn.innerHTML = audioPlayer.paused ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.6v14.8a.7.7 0 0 0 1.07.6l11.6-7.4a.7.7 0 0 0 0-1.2L8.07 4a.7.7 0 0 0-1.07.6z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2.5" width="6.4" height="19" rx="1.1"/><rect x="13.6" y="2.5" width="6.4" height="19" rx="1.1"/></svg>';
  fullPlayBtn.classList.toggle("is-playing", !audioPlayer.paused);
}

function formatFullTime(seconds) {
  if (!seconds || isNaN(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

audioPlayer.addEventListener("timeupdate", function() {
  if (!audioPlayer.duration) return;

  fullProgress.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  fullCurrentTime.textContent = formatFullTime(audioPlayer.currentTime);
});

audioPlayer.addEventListener("loadedmetadata", function() {
  fullDuration.textContent = formatFullTime(audioPlayer.duration);
  fullCurrentTime.textContent = "0:00";
  fullProgress.value = 0;
});

fullProgress.addEventListener("input", function() {
  if (!audioPlayer.duration) return;
  audioPlayer.currentTime = (this.value / 100) * audioPlayer.duration;
});

fullPrevBtn.addEventListener("click", function() {
  if (shuffleEnabled) { playPreviousShuffleTrack(); return; }
  const playbackIndices = getActivePlaybackIndices();
  if (!playbackIndices.length) return;

  const position = playbackIndices.indexOf(currentTrackIndex);
  const previousPosition = position <= 0 ? playbackIndices.length - 1 : position - 1;
  setPlayerTrack(playbackIndices[previousPosition], true, activePlaybackIndices);
});

fullNextBtn.addEventListener("click", function() {
  const playbackIndices = getActivePlaybackIndices();
  if (!playbackIndices.length) return;

  if (shuffleEnabled) {
    playRandomTrack();
    return;
  }

  const position = playbackIndices.indexOf(currentTrackIndex);
  const nextPosition = position < 0 || position >= playbackIndices.length - 1 ? 0 : position + 1;
  setPlayerTrack(playbackIndices[nextPosition], true, activePlaybackIndices);
});

/* One button, three modes: normal -> shuffle -> repeat current song -> normal */
const SHUFFLE_ICON_HTML = shuffleBtn.innerHTML;
const REPEAT_ONE_ICON_HTML = '<svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/></svg>';
let playbackMode = 0; // 0 = normal, 1 = shuffle, 2 = repeat one

function applyPlaybackMode() {
  shuffleEnabled = playbackMode === 1;
  repeatEnabled = playbackMode === 2;
  shuffleQueue = [];
  shuffleHistory = [];
  if (shuffleEnabled) rebuildShuffleQueue();

  const labels = ["پخش ترتیبی", "پخش تصادفی", "تکرار آهنگ"];
  shuffleBtn.innerHTML = playbackMode === 2 ? REPEAT_ONE_ICON_HTML : SHUFFLE_ICON_HTML;
  shuffleBtn.classList.toggle("active", playbackMode !== 0);
  shuffleBtn.title = labels[playbackMode];
  shuffleBtn.setAttribute("aria-label", labels[playbackMode]);
  repeatBtn.classList.toggle("active", repeatEnabled);
}

shuffleBtn.addEventListener("click", function() {
  playbackMode = (playbackMode + 1) % 3;
  applyPlaybackMode();
});

repeatBtn.addEventListener("click", function() {
  repeatEnabled = !repeatEnabled;
  repeatBtn.classList.toggle("active", repeatEnabled);
  repeatBtn.title = repeatEnabled ? "Repeat song on" : "Repeat";
});

// Change tracks from Android notification/lock-screen controls.
// Wait until the new source is ready before resuming playback; otherwise
// some Android Chrome versions pause the player after a next/previous action.
function playMediaSessionTrack(index) {
  if (!Number.isInteger(index) || !songCatalog[index]) return;
  const d = audioPlayer.duration;
  // آهنگ در حال پخش را به انتها می‌بریم تا «ended» طبیعی رخ دهد؛ این مسیر کارت نوتیفیکیشن را نگه می‌دارد
  if (!audioPlayer.paused && Number.isFinite(d) && d > 1) {
    forcedTarget = index;
    try { audioPlayer.currentTime = d; } catch (e) { forcedTarget = null; }
    if (forcedTarget === index) {
      setTimeout(() => {
        if (forcedTarget === index) {
          forcedTarget = null;
          setPlayerTrack(index, true, activePlaybackIndices);
        }
      }, 1500);
      return;
    }
  }
  setPlayerTrack(index, true, activePlaybackIndices);
}

function advanceMediaSessionTrack(direction) {
  const playbackIndices = getActivePlaybackIndices();
  if (!playbackIndices.length) return;

  let targetIndex = -1;
  if (shuffleEnabled) {
    if (direction > 0) {
      if (playbackIndices.length <= 1) return;
      if (!shuffleQueue.length) rebuildShuffleQueue();
      targetIndex = shuffleQueue.shift();
      if (currentTrackIndex >= 0) shuffleHistory.push(currentTrackIndex);
    } else {
      while (shuffleHistory.length) {
        const previousIndex = shuffleHistory.pop();
        if (playbackIndices.includes(previousIndex) && previousIndex !== currentTrackIndex) {
          targetIndex = previousIndex;
          break;
        }
      }
      if (targetIndex < 0) {
        const position = playbackIndices.indexOf(currentTrackIndex);
        targetIndex = playbackIndices[(position <= 0 ? playbackIndices.length - 1 : position - 1)];
      }
    }
  } else {
    const position = playbackIndices.indexOf(currentTrackIndex);
    if (direction > 0) {
      targetIndex = playbackIndices[position < 0 || position >= playbackIndices.length - 1 ? 0 : position + 1];
    } else {
      targetIndex = playbackIndices[position <= 0 ? playbackIndices.length - 1 : position - 1];
    }
  }

  if (Number.isInteger(targetIndex) && targetIndex !== currentTrackIndex) {
    playMediaSessionTrack(targetIndex);
  }
}

function playRandomTrack() {
  const playbackIndices = getActivePlaybackIndices();
  if (playbackIndices.length <= 1) return;

  if (!shuffleQueue.length) rebuildShuffleQueue();
  const nextIndex = shuffleQueue.shift();
  if (!Number.isInteger(nextIndex) || nextIndex === currentTrackIndex) {
    rebuildShuffleQueue();
    return playRandomTrack();
  }
  if (currentTrackIndex >= 0) shuffleHistory.push(currentTrackIndex);
  setPlayerTrack(nextIndex, true, activePlaybackIndices);
}

/* Clicking the mini-player body opens the large player.
   Its buttons keep their own controls. */
player.addEventListener("click", function(event) {
  if (event.target.closest("button") || event.target.closest("input")) return;

  if (currentTrackIndex >= 0 && songCatalog[currentTrackIndex]) {
    openFullPlayer(songCatalog[currentTrackIndex]);
  }
});

/* INITIALIZE */
renderFavorites();
renderFavoriteArtists();
renderArtistDirectory();
syncHearts();

document.getElementById("artistSearchInput")?.addEventListener("input", () => renderArtistDirectory());
document.getElementById("artistSearchClear")?.addEventListener("click", () => {
  const input = document.getElementById("artistSearchInput");
  if (input) { input.value = ""; input.focus(); }
  renderArtistDirectory();
});

</script>


<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  runTransaction
} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYfNEIpJ_kWOR5XLqgfenBAJOMbmq6Qow",
  authDomain: "taninfy-cc186.firebaseapp.com",
  projectId: "taninfy-cc186",
  storageBucket: "taninfy-cc186.firebasestorage.app",
  messagingSenderId: "209069893864",
  appId: "1:209069893864:web:c78e3bb04cf868e270c15d",
  measurementId: "G-H24NR6WBZE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

window.taninfyListeningStats = { songCounts: {}, artistCounts: {} };
window.loadTaninfyListeningStats = async function(user) {
  if (!user) {
    window.taninfyListeningStats = { songCounts: {}, artistCounts: {} };
    return;
  }
  try {
    const statsRef = doc(db, "listeningStats", user.uid);
    const statsSnap = await getDoc(statsRef);
    window.taninfyListeningStats = statsSnap.exists()
      ? { songCounts: statsSnap.data().songCounts || {}, artistCounts: statsSnap.data().artistCounts || {} }
      : { songCounts: {}, artistCounts: {} };
    if (typeof window.renderTaninfyExplore === "function") window.renderTaninfyExplore();
  } catch (error) {
    console.warn("Listening history could not be loaded.", error);
  }
};

window.recordTaninfyListen = async function(song) {
  const user = window.taninfyCurrentUser;
  if (!user || !song) return;
  const songKey = encodeURIComponent(String(song.id || `${song.artist}-${song.title}`));
  const artistName = String(song.artist || "Unknown");
  const statsRef = doc(db, "listeningStats", user.uid);
  await runTransaction(db, async transaction => {
    const snap = await transaction.get(statsRef);
    const data = snap.exists() ? snap.data() : {};
    const songCounts = { ...(data.songCounts || {}) };
    const artistCounts = { ...(data.artistCounts || {}) };
    songCounts[songKey] = Number(songCounts[songKey] || 0) + 1;
    artistCounts[artistName] = Number(artistCounts[artistName] || 0) + 1;
    transaction.set(statsRef, { songCounts, artistCounts, updatedAt: Date.now() }, { merge: true });
    window.taninfyListeningStats = { songCounts, artistCounts };
  });
  if (typeof window.renderTaninfyExplore === "function") window.renderTaninfyExplore();
};
window.taninfyCurrentUser = null;

function normalizeUsername(value) {
  return String(value || "")
    .trim()
    .replace(/^@/, "")
    .toLocaleLowerCase()
    .replace(/\s+/g, "");
}

window.saveTaninfyProfile = async function(profile) {
  const user = window.taninfyCurrentUser;
  if (!user) throw new Error("not-authenticated");

  const nickname = normalizeUsername(profile.nickname);
  if (!nickname) throw new Error("invalid-username");

  const profileRef = doc(db, "profiles", user.uid);
  const usernameRef = doc(db, "usernames", nickname);

  const currentProfileSnap = await getDoc(profileRef);
  const oldNickname = normalizeUsername(
    currentProfileSnap.exists() ? currentProfileSnap.data().nickname : ""
  );
  const oldUsernameRef = oldNickname ? doc(db, "usernames", oldNickname) : null;

  await runTransaction(db, async (transaction) => {
    const usernameSnap = await transaction.get(usernameRef);

    if (usernameSnap.exists() && usernameSnap.data().uid !== user.uid) {
      const error = new Error("username-already-taken");
      error.code = "username-already-taken";
      throw error;
    }

    if (oldUsernameRef && oldNickname !== nickname) {
      const oldSnap = await transaction.get(oldUsernameRef);
      if (oldSnap.exists() && oldSnap.data().uid === user.uid) {
        transaction.delete(oldUsernameRef);
      }
    }

    transaction.set(usernameRef, {
      uid: user.uid,
      nickname
    });

    transaction.set(profileRef, {
      uid: user.uid,
      name: profile.name,
      nickname,
      avatar: user.photoURL || "",
      updatedAt: Date.now()
    }, { merge: true });
  });

  return { ...profile, nickname };
};

async function loadTaninfyProfile(user) {
  if (!user) return;

  try {
    const snap = await getDoc(doc(db, "profiles", user.uid));

    if (snap.exists()) {
      const remoteProfile = snap.data();
      taninfySafeStorageSet(profileKey, JSON.stringify({
        name: remoteProfile.name || user.displayName || "Taninfy User",
        nickname: remoteProfile.nickname || "",
        avatar: remoteProfile.avatar || user.photoURL || ""
      }));
      renderProfile(user);
    }
  } catch (error) {
    console.warn("Taninfy profile could not be loaded from Firestore.", error);
  }
}
window.saveTaninfyUserPlaylists = async function(list) {
  const user = window.taninfyCurrentUser;
  if (!user) throw new Error("not-authenticated");
  const clean = JSON.parse(JSON.stringify(list || []));
  const updatedAt = Date.now();
  // Local backup first, so playlists survive a refresh even if the database refuses the write.
  taninfySafeStorageSet("taninfy-playlists-" + user.uid, JSON.stringify({ updatedAt, playlists: clean }));
  await setDoc(doc(db, "userPlaylists", user.uid), { uid: user.uid, playlists: clean, updatedAt });
};

window.loadTaninfyUserPlaylists = async function(user) {
  if (typeof window.setTaninfyPlaylists !== "function") return;
  if (!user) { window.setTaninfyPlaylists([]); return; }
  const cacheKey = "taninfy-playlists-" + user.uid;
  const cached = taninfyReadJSON(cacheKey, null, v => v && Array.isArray(v.playlists));
  let remote = null;
  try {
    const snap = await getDoc(doc(db, "userPlaylists", user.uid));
    if (snap.exists()) {
      const data = snap.data();
      remote = { updatedAt: Number(data.updatedAt) || 0, playlists: Array.isArray(data.playlists) ? data.playlists : [] };
    }
  } catch (error) {
    console.warn("User playlists could not be loaded from the account.", error);
  }
  let chosen = remote;
  if (cached && (!remote || (Number(cached.updatedAt) || 0) > remote.updatedAt)) {
    chosen = cached;
    window.saveTaninfyUserPlaylists(cached.playlists).catch(() => {});
  } else if (remote) {
    taninfySafeStorageSet(cacheKey, JSON.stringify(remote));
  }
  window.setTaninfyPlaylists(chosen ? chosen.playlists : []);
};

window.saveTaninfyUserFavorites = async function(data) {
  const user = window.taninfyCurrentUser;
  if (!user) throw new Error("not-authenticated");
  const clean = JSON.parse(JSON.stringify({ songs: data?.songs || [], artists: data?.artists || [] }));
  const updatedAt = Date.now();
  taninfySafeStorageSet("taninfy-favs-" + user.uid, JSON.stringify({ updatedAt, ...clean }));
  await setDoc(doc(db, "userFavorites", user.uid), { uid: user.uid, ...clean, updatedAt });
};

window.loadTaninfyUserFavorites = async function(user) {
  if (typeof window.setTaninfyFavorites !== "function") return;
  if (!user) { window.setTaninfyFavorites({ songs: [], artists: [] }); return; }
  const cacheKey = "taninfy-favs-" + user.uid;
  const cached = taninfyReadJSON(cacheKey, null, v => v && Array.isArray(v.songs));
  let remote = null;
  try {
    const snap = await getDoc(doc(db, "userFavorites", user.uid));
    if (snap.exists()) {
      const d = snap.data();
      remote = { updatedAt: Number(d.updatedAt) || 0, songs: Array.isArray(d.songs) ? d.songs : [], artists: Array.isArray(d.artists) ? d.artists : [] };
    }
  } catch (error) {
    console.warn("Favorites could not be loaded from the account.", error);
  }
  let chosen = remote;
  if (cached && (!remote || (Number(cached.updatedAt) || 0) > remote.updatedAt)) chosen = cached;
  if (!chosen) {
    // First login with account sync: adopt favorites previously kept in this browser.
    const legacy = window.getTaninfyFavorites();
    if (legacy.songs.length || legacy.artists.length) chosen = legacy;
  }
  window.setTaninfyFavorites(chosen || { songs: [], artists: [] });
  if (chosen && chosen !== remote) {
    window.saveTaninfyUserFavorites({ songs: chosen.songs, artists: chosen.artists }).catch(() => {});
  } else if (remote) {
    taninfySafeStorageSet(cacheKey, JSON.stringify(remote));
  }
};

window.taninfyAuthReady = new Promise(resolve => {
  onAuthStateChanged(auth, async user => {
    window.taninfyCurrentUser = user || null;
    renderProfile(user || null);
    if (user) {
      await loadTaninfyProfile(user);
      await window.loadTaninfyListeningStats(user);
    } else {
      await window.loadTaninfyListeningStats(null);
    }
    await window.loadTaninfyUserPlaylists(user || null);
    await window.loadTaninfyUserFavorites(user || null);

    const accountBox = document.getElementById("userAccountBox");
    const loginBtn = document.getElementById("googleLoginBtn");
    const signedAvatar = document.getElementById("signedUserAvatar");
    const signedName = document.getElementById("signedUserName");
    const topLoginLink = document.getElementById("topLoginLink");
    const topAccountLink = document.getElementById("topAccountLink");
    const topAccountAvatar = document.getElementById("topAccountAvatar");
    const topAccountName = document.getElementById("topAccountName");

    if (user) {
      const name = user.displayName || "Taninfy User";
      signedName.textContent = name;
      signedAvatar.src = user.photoURL || "https://ui-avatars.com/api/?name=" + encodeURIComponent(name) + "&background=3a1823&color=fff&size=96";
      accountBox.style.display = "flex";
      if (topLoginLink) topLoginLink.style.display = "none";
      if (topAccountLink) topAccountLink.style.display = "inline-flex";
      if (topAccountAvatar) topAccountAvatar.src = user.photoURL || "https://ui-avatars.com/api/?name=" + encodeURIComponent(name) + "&background=3a1823&color=fff&size=96";
      if (topAccountName) topAccountName.textContent = name;
      loginBtn.textContent = "Google account connected";
      loginBtn.disabled = true;
      loginBtn.style.opacity = ".65";
    } else {
      accountBox.style.display = "none";
      if (topLoginLink) topLoginLink.style.display = "inline-flex";
      if (topAccountLink) topAccountLink.style.display = "none";
      loginBtn.textContent = "Continue with Google";
      loginBtn.disabled = false;
      loginBtn.style.opacity = "1";
    }
    resolve(user || null);
  });
});

window.showSuccessCheck = function(message) {
  const overlay = document.getElementById("successCheckOverlay");
  const text = document.getElementById("successCheckText");
  if (!overlay) return;
  text.textContent = message || "با موفقیت انجام شد";
  overlay.classList.remove("active", "animate");
  void overlay.offsetWidth;
  overlay.classList.add("active", "animate");
  setTimeout(() => overlay.classList.remove("active", "animate"), 1700);
};

document.getElementById("googleLoginBtn").addEventListener("click", async () => {
  const status = document.getElementById("loginStatus");
  const btn = document.getElementById("googleLoginBtn");
  status.textContent = "در حال اتصال به Google...";
  btn.disabled = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const firstLogin = !taninfySafeStorageGet("taninfy-profile");
    renderProfile(result.user);
    status.textContent = "با موفقیت وارد شدی.";
    showSuccessCheck(firstLogin ? "ثبت‌نام با موفقیت انجام شد" : "ورود با موفقیت انجام شد");
    if (firstLogin && typeof showPage === "function") setTimeout(() => showPage("profile"), 1200);
  } catch (error) {
    console.error(error);
    if (error.code === "auth/popup-closed-by-user") status.textContent = "پنجره Google بسته شد.";
    else if (error.code === "auth/unauthorized-domain") status.textContent = "دامنه سایت هنوز در Firebase مجاز نشده است.";
    else status.textContent = "ورود با Google انجام نشد. دوباره امتحان کن.";
    btn.disabled = false;
  }
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  document.getElementById("loginStatus").textContent = "از حساب خارج شدی.";
});
</script>

<style>
/* Taninfy live search results */
.top-search{position:relative}
.top-search-results{
  position:absolute;top:calc(100% + 9px);left:0;right:0;z-index:9999;
  display:none;max-height:min(70vh,440px);overflow:auto;padding:8px;
  background:rgba(16,12,15,.98);border:1px solid rgba(213,160,173,.18);
  border-radius:15px;box-shadow:0 18px 50px rgba(0,0,0,.48);
  backdrop-filter:blur(20px)
}
.top-search-results.active{display:block}
.top-search-group-title{
  padding:8px 10px 5px;color:#d5a0ad;font-size:10px;
  letter-spacing:1px;text-align:right
}
.top-search-result{
  width:100%;display:flex;align-items:center;gap:11px;padding:9px 10px;
  border:0;border-radius:10px;background:transparent;color:#f8f1f3;
  text-align:right;cursor:pointer
}
.top-search-result:hover,.top-search-result:focus-visible{background:rgba(129,26,53,.2);outline:0}
.top-search-result img{
  width:43px;height:43px;flex:0 0 43px;object-fit:cover;border-radius:9px;
  background:#24151a
}
.top-search-result-copy{min-width:0;flex:1}
.top-search-result-copy strong,.top-search-result-copy span{
  display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap
}
.top-search-result-copy strong{font-size:12px;font-weight:600}
.top-search-result-copy span{font-size:10px;color:#a99aa0;margin-top:2px}
.top-search-result-type{font-size:9px;color:#c98193;direction:ltr;white-space:nowrap}
.top-search-empty{padding:18px 10px;text-align:center;color:#a99aa0;font-size:12px}
</style>
<script>
(function(){
  const topSearch = document.getElementById("topMusicSearch");
  if (!topSearch) return;

  const searchWrap = topSearch.closest(".top-search");
  const results = document.createElement("div");
  results.className = "top-search-results";
  results.id = "topMusicSearchResults";
  results.setAttribute("role","listbox");
  searchWrap.appendChild(results);

  // Normalize Arabic/Persian letter variants and whitespace before matching.
  const normalize = value => String(value || "")
    .toLocaleLowerCase()
    .replace(/[يى]/g,"ی")
    .replace(/ك/g,"ک")
    .replace(/أ|إ|آ/g,"ا")
    .replace(/\u0640/g,"")
    .replace(/\s+/g," ")
    .trim();

  const makeResult = ({title,subtitle,kind,cover,onSelect}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "top-search-result";
    button.setAttribute("role","option");

    const img = document.createElement("img");
    img.alt = "";
    if (cover) img.src = cover;
    img.onerror = () => { img.style.visibility = "hidden"; };

    const copy = document.createElement("span");
    copy.className = "top-search-result-copy";
    const strong = document.createElement("strong");
    strong.textContent = title;
    const small = document.createElement("span");
    small.textContent = subtitle || "";
    copy.append(strong,small);

    const type = document.createElement("span");
    type.className = "top-search-result-type";
    type.textContent = kind;
    button.append(img,copy,type);
    button.addEventListener("click", () => {
      results.classList.remove("active");
      onSelect();
    });
    return button;
  };

  function runSearch(){
    const raw = topSearch.value;
    const query = normalize(raw);
    results.innerHTML = "";
    if (!query) {
      results.classList.remove("active");
      return;
    }

    const songs = (Array.isArray(window.songCatalog) ? window.songCatalog :
      (typeof songCatalog !== "undefined" && Array.isArray(songCatalog) ? songCatalog : []))
      .map((song,index)=>({song,index}))
      .filter(({song}) => normalize([
        song?.title,song?.artist,song?.album
      ].join(" ")).includes(query))
      .slice(0,8);

    const playlists = (typeof getTaninfyPlaylists === "function" ? getTaninfyPlaylists() : [])
      .filter(playlist => normalize(playlist?.name).includes(query))
      .slice(0,6);

    if (songs.length) {
      const heading = document.createElement("div");
      heading.className = "top-search-group-title";
      heading.textContent = "آهنگ‌ها";
      results.appendChild(heading);

      songs.forEach(({song,index}) => {
        results.appendChild(makeResult({
          title:song.title || "آهنگ بدون نام",
          subtitle:song.artist || "هنرمند نامشخص",
          kind:"SONG",
          cover:song.cover,
          onSelect:()=>{
            if (typeof setPlayerTrack === "function") setPlayerTrack(index,true);
          }
        }));
      });
    }

    if (playlists.length) {
      const heading = document.createElement("div");
      heading.className = "top-search-group-title";
      heading.textContent = "پلی‌لیست‌ها";
      results.appendChild(heading);

      playlists.forEach(playlist => {
        const refs = Array.isArray(playlist.songs) ? playlist.songs : [];
        const resolved = refs.map(ref => typeof getPlaylistSong === "function" ? getPlaylistSong(ref) : null).filter(Boolean);
        const cover = typeof playlistCover === "function" ? playlistCover(playlist,resolved) : (playlist.cover || "");
        results.appendChild(makeResult({
          title:playlist.name || "Playlist",
          subtitle:`${resolved.length} آهنگ`,
          kind:"PLAYLIST",
          cover,
          onSelect:()=>{
            if (typeof openTaninfyPlaylist === "function") openTaninfyPlaylist(playlist);
          }
        }));
      });
    }

    if (!results.children.length) {
      const empty = document.createElement("div");
      empty.className = "top-search-empty";
      empty.textContent = "نتیجه‌ای پیدا نشد.";
      results.appendChild(empty);
    }
    results.classList.add("active");
  }

  topSearch.addEventListener("input",runSearch);
  topSearch.addEventListener("focus",()=>{if(topSearch.value.trim()) runSearch();});
  topSearch.addEventListener("keydown",event=>{
    if(event.key==="Escape"){
      results.classList.remove("active");
      topSearch.blur();
    }
    if(event.key==="Enter"){
      const first = results.querySelector(".top-search-result");
      if(first){event.preventDefault();first.click();}
    }
  });

  document.addEventListener("click",event=>{
    if(!searchWrap.contains(event.target)) results.classList.remove("active");
  });

  document.querySelectorAll(".sidebar-nav a").forEach(link=>{
    link.addEventListener("click",()=>{
      document.querySelectorAll(".sidebar-nav a").forEach(item=>item.classList.remove("active"));
      link.classList.add("active");
    });
  });
})();
</script>


<script>
/* TANINFY SETTINGS — saved locally on this device */
(function () {
  const storageKey = "taninfy-settings";
  const defaults = {
    theme: "dark", accent: "#d5a0ad", textScale: "1",
    publicProfile: true, showPlaylists: true
  };
  const storedSettings = taninfyReadJSON(
    storageKey,
    null,
    value => value && typeof value === "object" && !Array.isArray(value)
  );
  const settings = { ...defaults, ...(storedSettings || {}) };
  if (!["dark", "light"].includes(settings.theme)) settings.theme = defaults.theme;
  if (typeof settings.accent !== "string" || !/^#[0-9a-f]{6}$/i.test(settings.accent)) settings.accent = defaults.accent;
  if (!["0.95", "1", "1.08"].includes(String(settings.textScale))) settings.textScale = defaults.textScale;
  settings.publicProfile = settings.publicProfile !== false;
  settings.showPlaylists = settings.showPlaylists !== false;
  // Remove obsolete settings left by older versions of the page.
  ["autoplay", "shuffle", "repeat", "volume", "newMusic", "artistNews"].forEach(key => delete settings[key]);
  window.taninfySettings = settings;

  const $ = id => document.getElementById(id);
  function save() {
    const saved = taninfySafeStorageSet(storageKey, JSON.stringify(settings));
    const status = $("settingsStatus");
    if (status) status.textContent = saved ? "تنظیمات ذخیره شد." : "ذخیره‌سازی مرورگر در دسترس نیست.";
  }
  function applyTheme() {
    document.body.classList.toggle("light-theme", settings.theme === "light");
    document.documentElement.style.setProperty("--pink", settings.accent);
    document.documentElement.style.setProperty("--wine2", settings.accent);
    document.documentElement.style.setProperty("--wine", settings.accent);
    // Apply the selected accent to components that previously used hard-coded burgundy colors.
    let accentStyle = document.getElementById("taninfyAccentOverrides");
    if (!accentStyle) {
      accentStyle = document.createElement("style");
      accentStyle.id = "taninfyAccentOverrides";
      document.head.appendChild(accentStyle);
    }
    accentStyle.textContent = `
      /* Self-contained theme overrides — no undefined template variables. */
      body.light-theme {
        --bg:#f4eff1;
        --panel:#ffffff;
        --text:#111111;
        --muted:#5f555a;
        --line:rgba(40,28,33,.14);
      }
      body.light-theme .curated-card,
      body.light-theme .playlist-picker,
      body.light-theme .panel,
      body.light-theme .settings-card {
        color:#111 !important;
      }
      body.light-theme .playlist-detail-song-info strong,
      body.light-theme .playlist-detail-meta h2,
      body.light-theme .playlist-detail-list-head,
      body.light-theme .playlist-detail-kicker,
      body.light-theme .playlist-detail-back,
      body.light-theme .playlist-detail-actions button {
        color:#111 !important;
      }
      body.light-theme .playlist-detail-song-info span,
      body.light-theme .playlist-detail-list-head span:last-child {
        color:#2b2528 !important;
      }
      .btn-primary, .top-login, .segmented-control button.active { background:linear-gradient(135deg, ${settings.accent}, color-mix(in srgb, ${settings.accent} 62%, #171017)) !important; border-color:${settings.accent} !important; }
      /* Keep the navigation bar and its selected state in sync with the chosen accent. */
      .app-sidebar { background:color-mix(in srgb, ${settings.accent} 13%, #100c0f) !important; border-color:color-mix(in srgb, ${settings.accent} 35%, transparent) !important; }
      body.light-theme .app-sidebar { background:color-mix(in srgb, ${settings.accent} 12%, #ffffff) !important; border-color:color-mix(in srgb, ${settings.accent} 32%, #ffffff) !important; }
      .sidebar-nav a.active, .sidebar-nav a:hover, .sidebar-bottom a:hover { background:color-mix(in srgb, ${settings.accent} 25%, transparent) !important; }
      .sidebar-nav a.active, .sidebar-brand strong, .sidebar-logo, .topbar-arrow, .top-search > span { color:${settings.accent} !important; }
      .sidebar-logo { border-color:${settings.accent} !important; }
      .mix, .mix:nth-child(2), .mix:nth-child(3) { background:linear-gradient(135deg, color-mix(in srgb, ${settings.accent} 38%, #171017), #171017) !important; }
      .mix small, .mix::after, .hero h1 em, .profile-kicker, .profile-main p, .custom-accent { color:${settings.accent} !important; }
      .mix::after { background:color-mix(in srgb, ${settings.accent} 20%, transparent) !important; }
      .switch input:checked+span { background:${settings.accent} !important; }
      /* Keep full-player play/pause icon transparent; accent applies only to compact play controls. */
      .play-btn, .track-play { background:${settings.accent} !important; border-color:${settings.accent} !important; color:color-mix(in srgb, ${settings.accent} 35%, #171017) !important; }
      .full-play-btn svg, .play-btn svg, .track-play svg { fill:currentColor !important; }
      .track:hover { background:color-mix(in srgb, ${settings.accent} 10%, transparent) !important; }
      .settings-symbol { color:${settings.accent} !important; background:color-mix(in srgb, ${settings.accent} 13%, transparent) !important; }
      .btn-primary:hover { filter:brightness(1.12); }
    `;
    document.documentElement.style.setProperty("--text-scale", String(Number(settings.textScale) || 1));
    /* body.zoom breaks fixed player/sidebar positioning; keep layout at 1:1. */
    document.body.style.zoom = "1";
    document.body.style.fontSize = `calc(16px * ${Number(settings.textScale) || 1})`;
    document.querySelectorAll("[data-theme-mode]").forEach(btn =>
      btn.classList.toggle("active", btn.dataset.themeMode === settings.theme));
    document.querySelectorAll(".accent-swatch").forEach(btn =>
      btn.classList.toggle("active", btn.dataset.accent.toLowerCase() === settings.accent.toLowerCase()));
    if ($("customAccent")) $("customAccent").value = settings.accent;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = settings.theme === "light" ? "#f4eff1" : "#090809";
  }
  function syncControls() {
    const map = {
      settingPublicProfile:"publicProfile", settingShowPlaylists:"showPlaylists"
    };
    Object.entries(map).forEach(([id,key]) => { if ($(id)) $(id).checked = !!settings[key]; });
    if ($("textScale")) $("textScale").value = settings.textScale;
  }
  document.querySelectorAll("[data-theme-mode]").forEach(btn => btn.addEventListener("click", () => {
    settings.theme = btn.dataset.themeMode; applyTheme(); save();
  }));
  document.querySelectorAll(".accent-swatch").forEach(btn => btn.addEventListener("click", () => {
    settings.accent = btn.dataset.accent; applyTheme(); save();
  }));
  $("customAccent")?.addEventListener("input", e => { settings.accent = e.target.value; applyTheme(); save(); });
  $("textScale")?.addEventListener("change", e => { settings.textScale = e.target.value; applyTheme(); save(); });
  const toggles = {
    settingPublicProfile:"publicProfile", settingShowPlaylists:"showPlaylists"
  };
  Object.entries(toggles).forEach(([id,key]) => $(id)?.addEventListener("change", e => {
    settings[key] = e.target.checked;
    save();
  }));
  $("resetSettings")?.addEventListener("click", () => {
    Object.assign(settings, defaults); Object.keys(settings).forEach(key => { if (!(key in defaults)) delete settings[key]; }); window.taninfySettings = settings;
    applyTheme(); syncControls(); save();
    if ($("settingsStatus")) $("settingsStatus").textContent = "تنظیمات به حالت پیش‌فرض برگشت.";
  });
  applyTheme();
  syncControls();
})();

/* Keep the dedicated playlist view synchronized with the global player. */
if (typeof audioPlayer !== "undefined") {
  audioPlayer.addEventListener("play", updatePlaylistDetailPlaying);
  audioPlayer.addEventListener("pause", updatePlaylistDetailPlaying);
  audioPlayer.addEventListener("ended", updatePlaylistDetailPlaying);
}

</script>




<style>

/* TANINFY — iOS-inspired Explore refinement (scoped to Explore only) */
#page-home{
  --explore-glass:rgba(255,255,255,.045);
  --explore-line:rgba(255,220,230,.10);
  --explore-muted:#aa9ba2;
}
#page-home .explore-heading{gap:14px!important;align-items:center!important;margin-bottom:25px!important}
#page-home .explore-heading h1{font-size:clamp(32px,3vw,42px)!important;letter-spacing:-1.6px!important;font-weight:750!important}
#page-home .explore-heading span{background:rgba(255,255,255,.045)!important;border:1px solid var(--explore-line)!important;border-radius:999px!important;padding:8px 14px!important;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
#page-home .hero{display:none!important;align-items:center;min-height:168px!important;padding:27px 32px!important;margin:0 0 38px!important;position:relative;overflow:hidden;border:1px solid var(--explore-line);border-radius:25px!important;background:radial-gradient(80% 130% at 100% 0%,rgba(154,63,94,.30),transparent 62%),radial-gradient(70% 110% at 0% 100%,rgba(90,38,62,.26),transparent 65%),linear-gradient(135deg,rgba(35,20,29,.96),rgba(16,12,16,.94))!important;box-shadow:0 18px 48px rgba(0,0,0,.20),inset 0 1px rgba(255,255,255,.045)!important}
#page-home .hero:before{content:"TANINFY  /  YOUR PERSONAL SOUNDSPACE";display:block;position:relative;z-index:1;color:#d5a0ad;font-size:10px;letter-spacing:2.2px;font-weight:700;margin-bottom:13px}
#page-home .hero:after{content:"هر حال‌وهوا،\A یک موسیقی برای تو.";white-space:pre-line;display:block;position:absolute;left:32px;top:55px;color:#fff7fa;font-size:clamp(21px,2.3vw,30px);line-height:1.75;font-weight:700;letter-spacing:-.6px;z-index:1}
#page-home .hero-copy,#page-home .visual{display:none!important}
#page-home .hero:before{align-self:flex-start}
#page-home #mixes,#page-home .tracks{position:relative}
#page-home .section-title{display:flex;justify-content:space-between;align-items:center;margin:0 0 17px!important;padding:0 2px}
#page-home .section-title h2{font-size:clamp(18px,1.7vw,23px)!important;font-weight:700!important;letter-spacing:-.45px}
#page-home .section-title p{font-size:12px!important;margin-top:4px;color:var(--explore-muted)!important}
#page-home .section-title:after{border-radius:999px!important;background:rgba(255,255,255,.045)!important;border:1px solid var(--explore-line)!important;padding:7px 15px!important;font-size:11px!important;backdrop-filter:blur(14px)}
#page-home .curated-playlists{gap:20px!important;margin-top:18px!important}
#page-home .curated-card{border-radius:0!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;transition:transform .22s ease!important}
#page-home .curated-card:hover{transform:translateY(-4px)!important;background:transparent!important;border:0!important;box-shadow:none!important}
#page-home .curated-card .curated-cover{border-radius:14px!important;box-shadow:0 8px 22px rgba(0,0,0,.22)!important}
#page-home .curated-info{padding:12px 5px 5px!important}
#page-home .curated-info h2{font-size:14px!important}
#page-home .curated-info p{font-size:11px!important;margin-bottom:10px!important}
#page-home .curated-info button{border-radius:999px!important;background:rgba(213,160,173,.09)!important;border-color:rgba(213,160,173,.20)!important;backdrop-filter:blur(12px)}
#page-home .tracks{margin-top:42px!important}
#page-home #trackList.track-list{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:18px!important}
#page-home #trackList .track{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;min-width:0!important;min-height:0!important;padding:9px!important;border:1px solid var(--explore-line)!important;border-radius:19px!important;background:var(--explore-glass)!important;box-shadow:0 10px 28px rgba(0,0,0,.12)!important;transition:transform .22s ease,border-color .22s ease,background .22s ease!important;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
#page-home #trackList .track:hover{transform:translateY(-3px);background:rgba(255,255,255,.065)!important;border-color:rgba(213,160,173,.27)!important}
#page-home #trackList .track-cover-wrap{width:100%!important;height:auto!important;aspect-ratio:1/1!important;flex:0 0 auto!important;border-radius:13px!important;overflow:hidden!important}
#page-home #trackList .track-cover-thumb{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:13px!important}
#page-home #trackList .track-cover-play{border-radius:13px!important;opacity:0!important;background:rgba(10,7,10,.25)!important;backdrop-filter:blur(2px);transition:opacity .2s ease,background .2s ease!important}
#page-home #trackList .track:hover .track-cover-play,#page-home #trackList .track.is-playing .track-cover-play{opacity:1!important;background:rgba(10,7,10,.38)!important}
#page-home #trackList .track-info{min-width:0!important;padding:11px 4px 3px!important;text-align:left!important}
#page-home #trackList .track-title{display:block!important;color:#fff5f8!important;font-size:13px!important;line-height:1.7!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden!important;min-height:2.9em}
#page-home #trackList .track-artist{display:block!important;color:var(--explore-muted)!important;font-size:10.5px!important;margin-top:2px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
#page-home #trackList .heart-btn{align-self:flex-end!important;margin:0 3px 3px!important;width:30px!important;height:30px!important;border-radius:50%!important;background:rgba(255,255,255,.045)!important;border:1px solid var(--explore-line)!important}
body.light-theme #page-home .hero{background:radial-gradient(80% 130% at 100% 0%,rgba(174,95,120,.20),transparent 62%),linear-gradient(135deg,#fff9fb,#f2e8ed)!important;border-color:rgba(74,35,49,.12)!important}
body.light-theme #page-home .hero:after{color:#34232a}
body.light-theme #page-home .curated-card{background:transparent!important;border:0!important;box-shadow:none!important}
body.light-theme #page-home #trackList .track{background:rgba(255,255,255,.66)!important;border-color:rgba(74,35,49,.11)!important}
body.light-theme #page-home #trackList .track-title{color:#34232a!important}
body.light-theme #page-home #trackList .track-artist{color:#796b71!important}
@media(max-width:1000px){
 #page-home #trackList.track-list{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}
 #page-home .curated-playlists{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(max-width:650px){
 #page-home .explore-heading{flex-wrap:wrap!important;margin-bottom:18px!important}
 #page-home .explore-heading h1{font-size:31px!important}
 #page-home .explore-heading span{font-size:10px!important}
 #page-home .hero{min-height:142px!important;padding:22px 19px!important;border-radius:20px!important;margin-bottom:30px!important}
 #page-home .hero:before{font-size:8px;letter-spacing:1.5px}
 #page-home .hero:after{left:19px;top:48px;font-size:22px;line-height:1.65}
 #page-home .section-title h2{font-size:18px!important}
 #page-home .section-title p{font-size:10px!important}
 #page-home .curated-playlists{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
 #page-home .curated-card{padding:0!important;border-radius:0!important;background:transparent!important;border:0!important;box-shadow:none!important}
 #page-home .curated-card .curated-cover{border-radius:11px!important}
 #page-home .curated-info{padding:9px 3px 4px!important}
 #page-home .curated-info h2{font-size:12px!important}
 #page-home .curated-info p{font-size:10px!important;line-height:1.7!important}
 #page-home .curated-info button{font-size:10px!important;padding:7px 10px!important}
 #page-home .tracks{margin-top:31px!important}
 #page-home #trackList.track-list{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
 #page-home #trackList .track{padding:7px!important;border-radius:15px!important}
 #page-home #trackList .track-cover-wrap,#page-home #trackList .track-cover-thumb{border-radius:10px!important}
 #page-home #trackList .track-info{padding:8px 2px 2px!important}
 #page-home #trackList .track-title{font-size:11.5px!important;min-height:2.9em}
 #page-home #trackList .track-artist{font-size:9.5px!important}
}

</style>

<style>


/* TANINFY: remove the glass tile behind each Explore song cover */
#page-home #trackList .track{
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}
#page-home #trackList .track:hover{
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
  transform: translateY(-2px) !important;
}
#page-home #trackList .track-cover-wrap{
  border-radius: 13px !important;
  box-shadow: none !important;
}
#page-home #trackList .track-info{
  padding: 10px 0 3px !important;
}
#page-home #trackList .heart-btn{
  margin-right: 0 !important;
}

</style>

<style>
/* Requested Taninfy playlist refinements */
#page-home .explore-heading > span{display:none !important;}
/* Playlist cards: remove the glass/card tile behind the square cover. */
.curated-card{
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
  -webkit-backdrop-filter:none !important;
  backdrop-filter:none !important;
}
.curated-card:hover{
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
}
.curated-card .curated-cover{
  border:0 !important;
  box-shadow:none !important;
  background:transparent !important;
}
/* Playlist detail: no favorite-heart column or button on songs. */
.playlist-detail-song{grid-template-columns:30px 52px minmax(0,1fr) auto !important;}
.playlist-detail-song .playlist-detail-song-heart{display:none !important;}
</style>
<style>
/* TANINFY — FIX PLAYLIST SONG SPACING */

/* Desktop / Laptop */
.playlist-detail-song {
  grid-template-columns: 30px 64px minmax(0, 1fr) auto auto !important;
  column-gap: 28px !important;
}

/* فاصله‌ی واقعی بین کاور و اطلاعات آهنگ */
.playlist-detail-song-info {
  min-width: 0 !important;
  padding-right: 8px !important;
}

/* اسم آهنگ */
.playlist-detail-song-info strong {
  display: block !important;
  padding-right: 0 !important;
}

/* اسم خواننده */
.playlist-detail-song-info span {
  display: block !important;
  padding-right: 0 !important;
}


/* Mobile */
@media (max-width: 700px) {
  .playlist-detail-song {
    grid-template-columns: 22px 54px minmax(0, 1fr) 34px 34px !important;
    column-gap: 20px !important;
  }

  .playlist-detail-song-info {
    padding-right: 6px !important;
  }

  .playlist-detail-song-info strong {
    font-size: 11px !important;
  }

  .playlist-detail-song-info span {
    font-size: 9px !important;
  }
}


/* گوشی‌های خیلی کوچک */
@media (max-width: 430px) {
  .playlist-detail-song {
    grid-template-columns: 20px 52px minmax(0, 1fr) 32px 32px !important;
    column-gap: 17px !important;
  }

  .playlist-detail-song-info {
    padding-right: 5px !important;
  }
}
</style>
<script id="homeArtistStripScript">
/* Explore: random artists in a single swipeable line (re-shuffled on every page load) */
(function(){
  const strip=document.getElementById("homeArtistStrip");
  if(!strip||typeof getArtists!=="function")return;
  const MAX=30;
  function render(){
    let artists=[];
    try{artists=getArtists();}catch(e){return;}
    artists=artists.filter(a=>a&&a.name&&a.name!=="هنرمند نامشخص"&&a.songs&&a.songs.length);
    if(!artists.length){strip.parentElement.style.display="none";return;}
    const picked=(typeof shuffleItems==="function"?shuffleItems(artists):artists).slice(0,MAX);
    strip.innerHTML="";
    picked.forEach(artist=>{
      const btn=document.createElement("button");
      btn.type="button";
      btn.className="home-artist-item";
      btn.setAttribute("aria-label","مشاهده پروفایل "+artist.name);
      const photo=document.createElement("div");
      photo.className="home-artist-photo";
      const imgSrc=artist.image||((artist.songs.find(x=>x.song&&x.song.cover)||{}).song||{}).cover||"";
      if(imgSrc){
        const img=document.createElement("img");
        img.src=imgSrc;img.alt=artist.name;img.loading="lazy";img.draggable=false;
        img.addEventListener("error",()=>{img.remove();photo.textContent=artist.name.charAt(0).toUpperCase();});
        photo.appendChild(img);
      }else{
        photo.textContent=artist.name.charAt(0).toUpperCase();
      }
      const name=document.createElement("strong");
      name.textContent=artist.name;
      const count=document.createElement("span");
      count.className="home-artist-count";
      count.textContent=artist.songs.length+" آهنگ";
      btn.append(photo,name,count);
      btn.addEventListener("click",()=>{
        if(strip.dataset.moved==="1")return;
        if(typeof openArtistProfile==="function")openArtistProfile(artist.name,true);
      });
      strip.appendChild(btn);
    });
    strip.scrollLeft=0;
  }
  render();

  /* mouse drag-to-scroll (touch already scrolls natively) */
  let down=false,startX=0,startLeft=0;
  strip.addEventListener("pointerdown",e=>{
    if(e.pointerType!=="mouse")return;
    down=true;startX=e.clientX;startLeft=strip.scrollLeft;strip.dataset.moved="0";
  });
  window.addEventListener("pointermove",e=>{
    if(!down)return;
    const dx=e.clientX-startX;
    if(Math.abs(dx)>5){strip.dataset.moved="1";strip.classList.add("dragging");}
    if(strip.classList.contains("dragging"))strip.scrollLeft=startLeft-dx;
  });
  window.addEventListener("pointerup",()=>{
    if(!down)return;
    down=false;strip.classList.remove("dragging");
    setTimeout(()=>{strip.dataset.moved="0";},0);
  });
})();
</script>
</body>


<style>
/* TANINFY — Spotify-inspired navigation bar, preserving the existing icon order */
.topbar-right{position:relative}
.top-account{
  display:inline-flex;align-items:center;gap:9px;max-width:210px;padding:5px 11px 5px 6px;
  border:1px solid rgba(213,160,173,.18);border-radius:999px;background:rgba(255,255,255,.055);
  color:#f8f1f3;cursor:pointer;transition:background .2s,border-color .2s,transform .2s
}
.top-account:hover,.top-account[aria-expanded="true"]{background:rgba(129,26,53,.28);border-color:rgba(213,160,173,.38)}
.top-account img{width:34px;height:34px;flex:0 0 34px;border-radius:50%;object-fit:cover;border:1px solid rgba(213,160,173,.35)}
.top-account span:not(.account-chevron){overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}
.account-chevron{color:#d5a0ad;font:18px Arial;transition:transform .2s}
.top-account[aria-expanded="true"] .account-chevron{transform:rotate(180deg)}
.account-dropdown{
  position:absolute;top:calc(100% + 12px);right:0;width:220px;padding:10px;z-index:10050;
  border:1px solid rgba(213,160,173,.2);border-radius:19px;
  background:linear-gradient(145deg,rgba(35,20,28,.97),rgba(10,8,10,.98));
  box-shadow:0 18px 55px rgba(0,0,0,.48),inset 0 1px rgba(255,255,255,.045);
  -webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);
  opacity:0;visibility:hidden;pointer-events:none;transform:translateY(-7px) scale(.98);
  transform-origin:top right;transition:opacity .2s ease,transform .2s ease,visibility .2s ease
}
.account-dropdown.open{opacity:1;visibility:visible;pointer-events:auto;transform:translateY(0) scale(1)}
.account-dropdown-heading{padding:8px 11px 10px;color:#d5a0ad;font-size:10px;letter-spacing:1.4px}
.account-dropdown-item{display:flex;align-items:center;gap:12px;width:100%;padding:12px 11px;border:0;border-radius:12px;background:transparent;color:#f4edf0;text-align:right;font:13px "Vazirmatn",Tahoma,sans-serif;cursor:pointer;transition:background .18s,color .18s}
.account-dropdown-item>span{width:22px;color:#d5a0ad;font:21px Arial;text-align:center}
.account-dropdown-item:hover{background:rgba(129,26,53,.25);color:#fff}
.account-dropdown-divider{height:1px;margin:6px 5px;background:rgba(213,160,173,.13)}
.account-logout{color:#e7a0ad}
@media(max-width:650px){
  .app-sidebar{
    left:10px!important;right:10px!important;bottom:9px!important;width:auto!important;height:70px!important;
    padding:5px 8px!important;border:1px solid rgba(213,160,173,.19)!important;border-radius:23px!important;
    background:rgba(22,15,19,.86)!important;box-shadow:0 12px 38px rgba(0,0,0,.42),inset 0 1px rgba(255,255,255,.055)!important;
    -webkit-backdrop-filter:blur(24px) saturate(135%)!important;backdrop-filter:blur(24px) saturate(135%)!important
  }
  .sidebar-nav{height:100%;flex-direction:row;justify-content:space-around;align-items:center;gap:2px}
  .sidebar-nav a{flex:1;min-width:0;height:56px;padding:4px 1px!important;border-radius:15px!important;font-size:9px!important;gap:2px!important}
  .sidebar-nav a span{font-size:20px!important}
  .sidebar-nav a.active{background:rgba(129,26,53,.3)!important;color:#f8f1f3!important}
  main{padding-bottom:88px!important}
  .player{bottom:86px!important}
  .account-dropdown{top:calc(100% + 10px);right:0;width:min(220px,calc(100vw - 24px))}
  .top-account{padding:3px;border-radius:50%;gap:0}
  .top-account img{width:34px;height:34px}
  .top-account span:not(.account-chevron),.account-chevron{display:none}
}
</style>


<style>
/* TANINFY — player reference layout: mobile action dock below, desktop beside */
.full-player {
  flex-direction: row !important;
  gap: clamp(18px, 2.5vw, 30px) !important;
  padding: 24px !important;
}
.full-player-topbar { display: none !important; }

.full-player-content {
  width: min(440px, 42vw) !important;
  height: auto !important;
  max-height: calc(100dvh - 48px) !important;
  padding: 28px !important;
  overflow-y: auto !important;
  scrollbar-width: none !important;
  flex: 0 1 auto !important;
  border: 1px solid rgba(220,205,230,.22) !important;
  border-radius: 34px !important;
  background: linear-gradient(145deg, rgba(65,55,72,.48), rgba(22,18,29,.76)) !important;
  box-shadow: 0 24px 70px rgba(0,0,0,.42) !important;
}
.full-player-content::-webkit-scrollbar { display:none !important; }
.full-cover-wrap {
  width: 100% !important;
  max-width: none !important;
  margin: 0 auto clamp(18px, 3vh, 28px) !important;
  border-radius: 22px !important;
}
.full-song-info { text-align: left !important; }
.full-song-info h1 { text-align:left !important; }
.full-song-info p { text-align:left !important; }
.full-progress-area { margin-top: 4px !important; }
.full-controls { margin-top: clamp(20px, 3vh, 30px) !important; }
.full-player-actions {
  display: flex !important;
  flex: 0 0 auto !important;
  width: min(210px, 20vw) !important;
  height: 82px !important;
  align-self: center !important;
  margin: 0 !important;
  padding: 8px 12px !important;
  gap: 0 !important;
  justify-content: space-around !important;
  border: 1px solid rgba(220,205,230,.2) !important;
  border-radius: 50px !important;
  background: linear-gradient(145deg, rgba(42,34,48,.68), rgba(16,13,20,.72)) !important;
  box-shadow: 0 12px 36px rgba(0,0,0,.35), inset 0 0 20px rgba(255,255,255,.025) !important;
}
.full-action-btn {
  width: 52px !important; height: 52px !important;
  border: 0 !important; background: transparent !important;
  border-radius: 50% !important; font-size: 27px !important;
}

.download-icon-image { width: 40px; height: 30px; object-fit: contain; display: block; }
.favorite-star-svg { width: 38px; height: 38px; display: block; overflow: visible; }
.favorite-star-svg path { fill: transparent; stroke: #fff; stroke-width: 1.8; stroke-linejoin: round; transition: fill .18s ease, stroke-width .18s ease; }
#fullFavoriteBtn.is-favorited .favorite-star-svg path { fill: #fff; stroke: #fff; stroke-width: 1.4; filter: drop-shadow(0 0 4px rgba(255,255,255,.3)); }

.full-action-btn:last-child {
  background: linear-gradient(135deg, rgba(111,20,48,.85), rgba(61,12,31,.88)) !important;
  box-shadow: 0 0 22px rgba(130,25,56,.22) !important;
}
@media (max-width: 700px) {
  .full-player {
    flex-direction: column !important;
    justify-content: center !important;
    gap: 14px !important;
    padding: 18px 0 !important;
  }
  .full-player-content {
    width: min(88vw, 540px) !important;
    max-height: calc(100dvh - 160px) !important;
    padding: clamp(18px, 4.5vw, 28px) !important;
    border-radius: 30px !important;
  }
  .full-cover-wrap { border-radius: 22px !important; margin-bottom: 20px !important; }
  .full-song-info h1 { font-size: clamp(24px, 6vw, 34px) !important; }
  .full-song-info p { font-size: clamp(14px, 3.8vw, 19px) !important; margin-bottom: 22px !important; }
  .full-progress-area { gap: 10px !important; font-size: 13px !important; }
  .full-controls { margin-top: 22px !important; gap: 4px !important; }
  .full-player-actions {
    width: min(88vw, 520px) !important;
    height: 74px !important;
    min-height: 74px !important;
    align-self: center !important;
    border-radius: 50px !important;
  }
}
</style>
</html>


<style>
/* TANINFY — EXPLORE COVER SIZE FIX */
#trackList.track-list{
  grid-template-columns:repeat(3,minmax(0,1fr)) !important;
  gap:34px 24px !important;
}
#trackList .track-cover-wrap{
  width:100% !important;
  aspect-ratio:1 / 1 !important;
  border-radius:16px !important;
}
#trackList .track-cover-thumb{
  width:100% !important;
  height:100% !important;
  border-radius:16px !important;
}
#trackList .track-info{
  padding-top:12px !important;
}
#trackList .track-title{
  font-size:15px !important;
}
#trackList .track-artist{
  font-size:11.5px !important;
}
@media(max-width:1000px){
  #trackList.track-list{
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    gap:28px 18px !important;
  }
}
@media(max-width:650px){
  #trackList.track-list{
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    gap:22px 13px !important;
  }
  #trackList .track-cover-wrap,#trackList .track-cover-thumb{
    border-radius:13px !important;
  }
  #trackList .track-info{padding-top:8px !important;}
  #trackList .track-title{font-size:12.5px !important;}
  #trackList .track-artist{font-size:10.5px !important;}
}
</style>

<style>
/* Final full-player refinements */
.full-player-content { width: min(68vw, 560px) !important; box-sizing: border-box !important; }
.full-play-btn, #fullPlayBtn { background: transparent !important; background-color: transparent !important; background-image: none !important; border: 0 !important; border-color: transparent !important; border-radius: 0 !important; box-shadow: none !important; outline: 0 !important; color: #fff !important; }
.full-play-btn:hover, .full-play-btn:focus, .full-play-btn:active, #fullPlayBtn:hover, #fullPlayBtn:focus, #fullPlayBtn:active { background: transparent !important; background-color: transparent !important; box-shadow: none !important; }
@media (max-width: 700px) { .full-player-content { width: min(88vw, 540px) !important; } }
</style>


<style>
/* TANINFY — bottom navigation fade + refined Spotify-like dock */
@media (max-width:650px){
  body::after{
    content:"";position:fixed;left:0;right:0;bottom:0;height:145px;z-index:28;
    pointer-events:none;
    background:linear-gradient(to bottom,rgba(8,7,8,0) 0%,rgba(8,7,8,.35) 34%,rgba(0,0,0,.88) 78%,#000 100%);
  }
  .app-sidebar{z-index:31!important}
  .sidebar-nav a[data-action="open-search"] span{font-family:Arial,sans-serif;font-size:27px!important;font-weight:400}
  .sidebar-nav a[data-action="open-search"]{cursor:pointer}
}
</style>

<style>
/* TANINFY — flat bottom navigation, larger white icons, upward-fading black backdrop */
@media (max-width:650px){
  .app-sidebar{
    left:0!important;right:0!important;bottom:0!important;width:auto!important;height:76px!important;
    padding:5px 8px 7px!important;
    border:0!important;border-radius:0!important;
    background:transparent!important;box-shadow:none!important;
    -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
    overflow:visible!important;
  }
  .app-sidebar::before{
    content:"";position:absolute;left:0;right:0;bottom:0;height:165px;
    background:linear-gradient(to top,#000 0%,rgba(0,0,0,.96) 24%,rgba(0,0,0,.72) 48%,rgba(0,0,0,.28) 76%,transparent 100%);
    pointer-events:none;z-index:0;
  }
  .sidebar-nav{position:relative;z-index:1;height:100%;align-items:center}
  .sidebar-nav a{
    color:#fff!important;background:transparent!important;
    border:0!important;border-radius:0!important;box-shadow:none!important;
    font-size:10px!important;font-weight:600!important;
  }
  .sidebar-nav a span{font-size:28px!important;line-height:1!important;color:#fff!important}
  .sidebar-nav a.active,.sidebar-nav a:hover{color:#fff!important;background:transparent!important}
  .sidebar-nav a.active span{color:#fff!important}
  body::after{display:none!important}
}
</style>


<style>
/* Dedicated search page */
.search-page-wrap{
  max-width:900px!important;
  padding-top:42px!important;
}
.search-page-wrap .section-title{
  margin-bottom:26px;
}
.search-page-wrap .section-title h1{
  font-size:clamp(26px,4vw,38px);
  color:#fff;
  margin:0 0 5px;
}
.search-page-wrap .section-title p{
  color:#a99aa0;
  margin:0;
}
.search-page-input{
  width:min(100%,680px)!important;
  height:54px!important;
  margin-top:12px;
  border-radius:14px!important;
  box-sizing:border-box;
}
.search-page-input input{font-size:15px!important}
@media(max-width:650px){
  .search-page-wrap{padding-top:24px!important}
  .search-page-input{width:100%!important;height:49px!important}
}
</style>


<!-- =====================================================================
     TANINFY — SIGNATURE DESIGN LAYER  (additive; nothing above was edited)
     To revert: delete everything from this comment to the END comment.
     Accent-aware: uses --pink, so the accent swatches in Settings still work.
     The artists section, player logic and data code are untouched.
====================================================================== -->
<style id="txSignatureLayer">
:root{
  --tx-glow:color-mix(in srgb,var(--pink,#d5a0ad) 34%,transparent);
  --tx-hair:color-mix(in srgb,var(--pink,#d5a0ad) 22%,transparent);
  --tx-ease:cubic-bezier(.2,.7,.2,1);
}

/* ---------- 1. Living background (aurora + film grain) ---------- */
html{background:#080708;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--pink,#d5a0ad) 35%,transparent) transparent}
html:has(body.light-theme){background:#f4eff1}
body,body.light-theme{background:transparent!important}

#txAmbient,#txGrain{position:fixed;inset:0;pointer-events:none;z-index:-1}
#txAmbient{overflow:hidden;opacity:.72;transition:opacity 1.4s ease}
body.tx-playing #txAmbient{opacity:1}
#txAmbient i{position:absolute;border-radius:50%;will-change:transform;
  background:radial-gradient(closest-side,var(--tx-glow),transparent)}
#txAmbient i:nth-child(1){width:72vmax;height:72vmax;right:-24vmax;top:-32vmax;animation:txDrift1 28s ease-in-out infinite alternate}
#txAmbient i:nth-child(2){width:62vmax;height:62vmax;left:-22vmax;bottom:-30vmax;opacity:.8;animation:txDrift2 34s ease-in-out infinite alternate}
#txAmbient i:nth-child(3){width:36vmax;height:36vmax;left:36%;top:30%;opacity:.4;animation:txDrift3 40s ease-in-out infinite alternate}
@keyframes txDrift1{to{transform:translate3d(-10vmax,8vmax,0) scale(1.1)}}
@keyframes txDrift2{to{transform:translate3d(12vmax,-9vmax,0) scale(1.12)}}
@keyframes txDrift3{to{transform:translate3d(-8vmax,-6vmax,0) scale(1.25)}}
#txGrain{opacity:.07;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
body.light-theme #txAmbient{opacity:.5}
body.light-theme #txGrain{opacity:.05;mix-blend-mode:multiply}

/* ---------- 2. Chrome: topbar, sidebar, logo ---------- */
body:not(.light-theme) .topbar{background:color-mix(in srgb,#0c090b 70%,transparent)!important;
  -webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%);border-bottom-color:transparent!important}
body.light-theme .topbar{background:color-mix(in srgb,#faf7f8 78%,transparent)!important;
  -webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%)}
.topbar::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;pointer-events:none;
  background:linear-gradient(90deg,transparent,var(--tx-hair) 20%,color-mix(in srgb,var(--pink,#d5a0ad) 55%,transparent) 50%,var(--tx-hair) 80%,transparent)}

@media(min-width:651px){
  body:not(.light-theme) .app-sidebar{
    background:linear-gradient(180deg,color-mix(in srgb,#100c0f 84%,transparent),color-mix(in srgb,#0a070a 92%,transparent))!important;
    -webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}
}

.sidebar-nav a{position:relative}
.sidebar-nav a::before{content:"";position:absolute;right:-10px;top:24%;bottom:24%;width:3px;border-radius:3px 0 0 3px;
  background:var(--pink,#d5a0ad);box-shadow:0 0 16px 1px var(--pink,#d5a0ad);
  transform:scaleY(0);transition:transform .35s var(--tx-ease)}
.sidebar-nav a.active::before{transform:scaleY(1)}
body.light-theme .sidebar-nav a::before{background:#8c2843;box-shadow:none}
@media(max-width:650px){
  .sidebar-nav a::before{right:30%;left:30%;top:-2px;bottom:auto;width:auto;height:3px;border-radius:0 0 3px 3px;transform:scaleX(0)}
  .sidebar-nav a.active::before{transform:scaleX(1)}
}

.sidebar-logo{position:relative}
.sidebar-logo::after{content:"";position:absolute;inset:-6px;border-radius:50%;pointer-events:none;opacity:.28;
  background:conic-gradient(from 0deg,transparent 0 58%,var(--pink,#d5a0ad) 100%);
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 2px));
          mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 2px));
  animation:txSpin 3.4s linear infinite;animation-play-state:paused;transition:opacity .6s ease}
body.tx-playing .sidebar-logo::after{opacity:1;animation-play-state:running}
@keyframes txSpin{to{transform:rotate(360deg)}}

/* ---------- 3. Explore: editorial heading + reactive equalizer ---------- */
#page-home .explore-heading h1{
  display:inline-flex;align-items:center;gap:18px;line-height:1.05;
  font-size:clamp(34px,5.2vw,72px)!important;letter-spacing:-.045em!important;
  background:linear-gradient(100deg,#fff 0%,#fff 36%,var(--pink,#d5a0ad) 100%);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
#page-home .explore-heading h1::after{content:"";flex:none;width:.62em;height:.5em;border-radius:2px;
  background:
    linear-gradient(var(--pink,#d5a0ad),var(--pink,#d5a0ad)) 0% 100%/.1em 38% no-repeat,
    linear-gradient(var(--pink,#d5a0ad),var(--pink,#d5a0ad)) 25% 100%/.1em 78% no-repeat,
    linear-gradient(var(--pink,#d5a0ad),var(--pink,#d5a0ad)) 50% 100%/.1em 52% no-repeat,
    linear-gradient(var(--pink,#d5a0ad),var(--pink,#d5a0ad)) 75% 100%/.1em 92% no-repeat,
    linear-gradient(var(--pink,#d5a0ad),var(--pink,#d5a0ad)) 100% 100%/.1em 44% no-repeat;
  animation:txEq 1.15s ease-in-out infinite alternate;animation-play-state:paused}
body.tx-playing #page-home .explore-heading h1::after{animation-play-state:running}
@keyframes txEq{
  0%{background-size:.1em 38%,.1em 78%,.1em 52%,.1em 92%,.1em 44%}
  100%{background-size:.1em 90%,.1em 34%,.1em 88%,.1em 30%,.1em 82%}}
body.light-theme #page-home .explore-heading h1{background-image:linear-gradient(100deg,#34232a 0%,#34232a 40%,#8c2843 100%)}

/* numbered section kickers: 01 / 02 */
#page-home .explore-wrap{counter-reset:txsec}
#page-home .section-title{counter-increment:txsec}
#page-home .section-title h2::before{content:"0" counter(txsec);display:block;direction:ltr;text-align:right;
  margin-bottom:7px;font:700 10px/1 Arial,sans-serif;letter-spacing:.32em;color:var(--pink,#d5a0ad);opacity:.85}
body.light-theme #page-home .section-title h2::before{color:#8c2843}

/* small editorial rule on inner page headings (artists page left as-is) */
.page:not(#page-artists) .page-heading small::before{content:"";display:inline-block;width:22px;height:1px;
  margin-inline-end:10px;vertical-align:middle;background:currentColor;opacity:.7}

/* ---------- 4. Cards: 3D tilt, glare, glow, playing state ---------- */
.curated-cover,#trackList .track-cover-wrap{
  transform:perspective(760px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));
  transition:transform .22s var(--tx-ease),box-shadow .35s ease}
.curated-card .curated-cover.tx-tilt,#page-home .curated-card .curated-cover.tx-tilt,
#trackList .track-cover-wrap.tx-tilt,#page-home #trackList .track-cover-wrap.tx-tilt{
  --sc:1.03;
  box-shadow:0 26px 60px -18px rgba(0,0,0,.75),0 0 0 1px var(--tx-hair),0 0 44px -6px var(--tx-glow)!important}
.tx-glare{position:absolute;inset:0;z-index:3;pointer-events:none;border-radius:inherit;opacity:0;transition:opacity .3s ease;
  background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.24),transparent 42%);
  mix-blend-mode:soft-light}
.tx-tilt>.tx-glare{opacity:1}

#page-home #trackList .track.is-playing .track-cover-wrap{
  box-shadow:0 0 0 2px var(--pink,#d5a0ad),0 18px 46px -14px var(--tx-glow)!important}
#page-home #trackList .track.is-playing .track-title{color:var(--pink,#d5a0ad)!important}
body.light-theme #page-home #trackList .track.is-playing .track-title{color:#8c2843!important}

/* ---------- 5. Motion: page fade + staggered card entrance ---------- */
.page.active:not(#page-artists){animation:txPage .5s ease both}
@keyframes txPage{from{opacity:0}to{opacity:1}}
.tx-pre:not(.tx-in){opacity:0}
.tx-in{animation:txRise .75s var(--tx-ease) backwards;animation-delay:calc(var(--i,0)*55ms)}
@keyframes txRise{from{opacity:0;translate:0 26px}to{opacity:1;translate:0 0}}

/* ---------- 6. Buttons, mini-player, full player ---------- */
.btn-primary,.top-login{background-size:180% 100%;background-position:0 0;
  transition:background-position .6s var(--tx-ease),transform .2s ease,box-shadow .3s ease,filter .2s}
.btn-primary:hover,.top-login:hover{background-position:100% 0;transform:translateY(-1px);box-shadow:0 12px 30px -10px var(--tx-glow)}

.mini-player-cover{border-radius:50%!important;animation:txSpin 16s linear infinite;animation-play-state:paused}
body.tx-playing .mini-player-cover{animation-play-state:running;box-shadow:0 0 0 3px var(--tx-hair),0 8px 30px var(--tx-glow)}
body.tx-playing .player-controls .play-main{animation:txPulse 2.2s ease-out infinite}
@keyframes txPulse{0%{box-shadow:0 0 0 0 var(--tx-glow)}70%,100%{box-shadow:0 0 0 14px transparent}}

body.tx-playing .full-player.active .full-cover-wrap{
  filter:drop-shadow(0 28px 48px var(--tx-glow));animation:txBreath 6s ease-in-out infinite}
@keyframes txBreath{50%{transform:scale(1.025)}}

/* ---------- 7. Details ---------- */
::selection{background:color-mix(in srgb,var(--pink,#d5a0ad) 40%,transparent);color:#fff}
:focus-visible{outline:2px solid var(--pink,#d5a0ad);outline-offset:3px}
@media(max-width:650px){#txAmbient i:nth-child(3){display:none}}
</style>

<script id="txSignatureScript">
(function(){
  "use strict";
  if(window.__txLayer||!document.body) return;
  window.__txLayer=true;

  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ambient background */
  var amb=document.createElement("div");
  amb.id="txAmbient";amb.setAttribute("aria-hidden","true");
  amb.innerHTML="<i></i><i></i><i></i>";
  var grain=document.createElement("div");
  grain.id="txGrain";grain.setAttribute("aria-hidden","true");
  document.body.insertBefore(grain,document.body.firstChild);
  document.body.insertBefore(amb,document.body.firstChild);

  /* playback state -> body.tx-playing (read-only listener, player code untouched) */
  var audio=document.getElementById("audioPlayer");
  if(audio){
    var on=function(){document.body.classList.add("tx-playing")};
    var off=function(){document.body.classList.remove("tx-playing")};
    audio.addEventListener("play",on);
    audio.addEventListener("playing",on);
    audio.addEventListener("pause",off);
    audio.addEventListener("ended",off);
    if(!audio.paused) on();
  }

  /* 3D tilt + glare on playlist / track covers */
  if(fine&&!reduce){
    var COVER=".curated-cover,#trackList .track-cover-wrap";
    var raf=0;
    document.addEventListener("pointermove",function(e){
      var el=e.target.closest&&e.target.closest(COVER);
      if(!el||raf) return;
      var cx=e.clientX,cy=e.clientY;
      raf=requestAnimationFrame(function(){
        raf=0;
        var r=el.getBoundingClientRect();
        if(!r.width||!r.height) return;
        var x=(cx-r.left)/r.width,y=(cy-r.top)/r.height;
        if(!el.querySelector(":scope>.tx-glare")){
          var g=document.createElement("i");g.className="tx-glare";g.setAttribute("aria-hidden","true");
          el.appendChild(g);
        }
        el.style.setProperty("--rx",((.5-y)*9).toFixed(2)+"deg");
        el.style.setProperty("--ry",((x-.5)*11).toFixed(2)+"deg");
        el.style.setProperty("--mx",(x*100).toFixed(1)+"%");
        el.style.setProperty("--my",(y*100).toFixed(1)+"%");
        el.classList.add("tx-tilt");
      });
    },{passive:true});
    document.addEventListener("pointerout",function(e){
      var el=e.target.closest&&e.target.closest(COVER);
      if(!el||el.contains(e.relatedTarget)) return;
      el.classList.remove("tx-tilt");
      el.style.removeProperty("--rx");el.style.removeProperty("--ry");
    });
  }

  /* staggered reveal for cards (hidden state is only ever set here, so no-JS = fully visible) */
  if(!reduce&&"IntersectionObserver" in window){
    var SEL=".curated-card,#trackList .track";
    var io=new IntersectionObserver(function(entries){
      var n=0;
      entries.forEach(function(en){
        if(!en.isIntersecting) return;
        en.target.style.setProperty("--i",Math.min(n++,8));
        en.target.classList.add("tx-in");
        io.unobserve(en.target);
      });
    },{threshold:.08,rootMargin:"0px 0px -4% 0px"});
    var watch=function(el){
      if(el.__tx) return;
      el.__tx=1;el.classList.add("tx-pre");io.observe(el);
    };
    var scan=function(root){
      if(root.matches&&root.matches(SEL)) watch(root);
      if(root.querySelectorAll) root.querySelectorAll(SEL).forEach(watch);
    };
    scan(document);
    new MutationObserver(function(muts){
      muts.forEach(function(m){
        m.addedNodes.forEach(function(nd){if(nd.nodeType===1) scan(nd)});
      });
    }).observe(document.body,{childList:true,subtree:true});
  }
})();
</script>
<!-- ====================== END TANINFY SIGNATURE LAYER ====================== -->

<style id="playerScreenshotMatch">
/* ============ TANINFY — FULL PLAYER (matches reference screenshot) ============ */
#fullPlayer{
  --pl-w:min(88vw,440px,calc((100dvh - 44px) / 1.84));
  background:#09090d !important;
  flex-direction:column !important;
  justify-content:center !important;
  align-items:center !important;
  gap:calc(var(--pl-w)*.045) !important;
  padding:max(14px,env(safe-area-inset-top)) 0 max(14px,env(safe-area-inset-bottom)) !important;
  direction:ltr;
  font-family:Roboto,"Vazirmatn",system-ui,-apple-system,"Segoe UI",sans-serif;
}
#fullPlayer .full-player-backdrop,
#fullPlayer .full-player-topbar,
#fullPlayer #repeatBtn{display:none !important}

/* main card */
#fullPlayer .full-player-content{
  width:var(--pl-w) !important;max-width:none !important;height:auto !important;max-height:none !important;
  box-sizing:border-box !important;overflow:visible !important;flex:0 0 auto !important;
  padding:calc(var(--pl-w)*.057) calc(var(--pl-w)*.057) calc(var(--pl-w)*.085) !important;
  justify-content:flex-start !important;text-align:left !important;
  border-radius:calc(var(--pl-w)*.076) !important;
  border:1px solid rgba(255,255,255,.11) !important;
  background:
    radial-gradient(130% 55% at 50% 66%,rgba(112,62,90,.58) 0%,rgba(72,38,58,.34) 42%,rgba(0,0,0,0) 78%),
    linear-gradient(180deg,#15141a 0%,#191320 62%,#14101a 100%) !important;
  -webkit-backdrop-filter:none !important;backdrop-filter:none !important;
  box-shadow:0 30px 70px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.07) !important;
}
#fullPlayer .full-cover-wrap{
  width:100% !important;max-width:none !important;height:auto !important;aspect-ratio:1/1 !important;
  margin:0 0 calc(var(--pl-w)*.07) !important;
  border-radius:calc(var(--pl-w)*.052) !important;overflow:hidden;background:#241c2a !important;
  border:0 !important;box-shadow:none !important;
}
#fullPlayer .full-cover{width:100% !important;height:100% !important;object-fit:cover !important;display:block;border-radius:0 !important}

/* title + artist */
#fullPlayer .full-song-info{text-align:start !important}
#fullPlayer .full-song-info h1{
  margin:0 !important;color:#f7eff4 !important;
  font:600 calc(var(--pl-w)*.062)/1.25 Roboto,"Vazirmatn",system-ui,sans-serif !important;
  letter-spacing:0 !important;unicode-bidi:plaintext;text-align:start !important;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
#fullPlayer .full-song-info p{
  margin:calc(var(--pl-w)*.022) 0 0 !important;color:rgba(200,184,200,.78) !important;
  font:400 calc(var(--pl-w)*.047)/1.3 Roboto,"Vazirmatn",system-ui,sans-serif !important;
  letter-spacing:0 !important;text-transform:none !important;unicode-bidi:plaintext;text-align:start !important;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}

/* progress */
#fullPlayer .full-progress-area{
  display:grid !important;grid-template-columns:auto minmax(0,1fr) auto !important;align-items:center !important;
  gap:calc(var(--pl-w)*.042) !important;margin:calc(var(--pl-w)*.075) 0 0 !important;
  color:rgba(236,228,236,.86) !important;direction:ltr;
  font:400 calc(var(--pl-w)*.037)/1 Roboto,"Vazirmatn",system-ui,sans-serif !important;font-variant-numeric:tabular-nums;
}
#fullPlayer #fullProgress{
  -webkit-appearance:none;appearance:none;width:100%;min-width:0;margin:0;padding:0;
  height:calc(var(--pl-w)*.056) !important;background:transparent !important;outline:0 !important;cursor:pointer;border-radius:0 !important;
}
#fullPlayer #fullProgress::-webkit-slider-runnable-track{
  height:5px;border-radius:99px;
  background:linear-gradient(to right,rgba(255,255,255,.42) 0,rgba(255,255,255,.42) var(--progress,0%),rgba(255,255,255,.2) var(--progress,0%),rgba(255,255,255,.2) 100%);
}
#fullPlayer #fullProgress::-moz-range-track{height:5px;border-radius:99px;background:rgba(255,255,255,.2)}
#fullPlayer #fullProgress::-moz-range-progress{height:5px;border-radius:99px;background:rgba(255,255,255,.42)}
#fullPlayer #fullProgress::-webkit-slider-thumb{
  -webkit-appearance:none;appearance:none;
  width:calc(var(--pl-w)*.056) !important;height:calc(var(--pl-w)*.056) !important;border-radius:50%;
  background:#fff !important;border:0 !important;margin-top:calc((5px - var(--pl-w)*.056)/2);
  box-shadow:0 2px 10px rgba(0,0,0,.5);
}
#fullPlayer #fullProgress::-moz-range-thumb{
  width:calc(var(--pl-w)*.056) !important;height:calc(var(--pl-w)*.056) !important;border-radius:50%;
  background:#fff !important;border:0 !important;box-shadow:0 2px 10px rgba(0,0,0,.5);
}

/* transport controls */
#fullPlayer .full-controls{
  display:grid !important;grid-template-columns:repeat(3,1fr) !important;justify-items:center !important;align-items:center !important;
  width:100% !important;gap:0 !important;margin:calc(var(--pl-w)*.05) 0 0 !important;direction:ltr;
}
#fullPlayer #fullPrevBtn{grid-column:1}
#fullPlayer #fullPlayBtn{grid-column:2}
#fullPlayer #fullNextBtn{grid-column:3}
#fullPlayer .full-control-btn,
#fullPlayer .full-play-btn{
  display:grid !important;place-items:center;padding:0 !important;margin:0;cursor:pointer;
  width:calc(var(--pl-w)*.15) !important;height:calc(var(--pl-w)*.15) !important;min-width:0 !important;min-height:0 !important;
  border:0 !important;border-radius:0 !important;background:transparent !important;box-shadow:none !important;outline:0 !important;
  color:#fff !important;font-size:0 !important;-webkit-tap-highlight-color:transparent;transition:transform .15s ease,opacity .15s ease;
}
#fullPlayer .full-control-btn:active,#fullPlayer .full-play-btn:active{transform:scale(.9)}
#fullPlayer .full-control-btn svg{width:calc(var(--pl-w)*.082);height:calc(var(--pl-w)*.082);fill:currentColor;display:block}
#fullPlayer .full-play-btn svg{width:calc(var(--pl-w)*.092);height:calc(var(--pl-w)*.092);fill:currentColor;display:block}

/* separate pill bar */
#fullPlayer .full-player-actions{
  display:block !important;position:relative;flex:0 0 auto !important;
  width:var(--pl-w) !important;height:calc(var(--pl-w)*.148) !important;min-height:0 !important;
  margin:0 !important;padding:0 !important;box-sizing:border-box;direction:ltr;
  border-radius:999px !important;
  border:1px solid rgba(255,255,255,.1) !important;
  background:linear-gradient(180deg,#1b1620 0%,#171219 100%) !important;
  box-shadow:0 1px 0 rgba(205,72,112,.5),inset 0 -12px 20px -12px rgba(196,62,104,.32),0 16px 34px rgba(0,0,0,.45) !important;
}
#fullPlayer .full-player-actions::before{
  content:"";position:absolute;left:60.6%;top:50%;transform:translateY(-50%);width:1px;height:42%;background:rgba(255,255,255,.2);
}
#fullPlayer .full-action-btn{
  position:absolute;top:50%;transform:translate(-50%,-50%);
  display:grid !important;place-items:center;padding:0 !important;margin:0 !important;cursor:pointer;
  width:calc(var(--pl-w)*.13) !important;height:calc(var(--pl-w)*.13) !important;min-width:0 !important;
  border:0 !important;border-radius:50% !important;background:transparent !important;box-shadow:none !important;
  color:#fff !important;font-size:0 !important;text-shadow:none !important;outline:0;-webkit-tap-highlight-color:transparent;
  transition:transform .15s ease,background .2s ease,border-color .2s ease;
}
#fullPlayer .full-action-btn:hover{transform:translate(-50%,-50%) scale(1.06);background:transparent !important}
#fullPlayer .full-action-btn:active{transform:translate(-50%,-50%) scale(.92)}
#fullPlayer #fullDownloadBtn{left:16.5%}
#fullPlayer #fullFavoriteBtn{left:43.3%}
#fullPlayer #shuffleBtn{
  left:81.3%;width:20.4% !important;height:66% !important;border-radius:999px !important;
  border:1px solid transparent !important;
}
#fullPlayer #shuffleBtn.active{
  background:linear-gradient(180deg,rgba(128,44,76,.62),rgba(92,28,54,.66)) !important;
  border-color:rgba(214,96,134,.38) !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 0 22px rgba(170,50,92,.22) !important;
}
#fullPlayer .full-action-btn .pl-ic{
  width:calc(var(--pl-w)*.062);height:calc(var(--pl-w)*.062);display:block;overflow:visible;
  fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;
}
#fullPlayer #fullFavoriteBtn .pl-ic path{fill:transparent;stroke:#fff;stroke-width:1.9;filter:none;transition:fill .18s ease,stroke .18s ease}
#fullPlayer #fullFavoriteBtn.is-favorited .pl-ic path,
#fullPlayer #fullFavoriteBtn.active .pl-ic path{fill:#ff7ea6;stroke:#ff7ea6;filter:drop-shadow(0 0 6px rgba(255,126,166,.45))}

/* keep the dark look in light theme too */
body.light-theme #fullPlayer{background:#09090d !important}
body.light-theme #fullPlayer .full-player-content{
  background:
    radial-gradient(130% 55% at 50% 66%,rgba(112,62,90,.58) 0%,rgba(72,38,58,.34) 42%,rgba(0,0,0,0) 78%),
    linear-gradient(180deg,#15141a 0%,#191320 62%,#14101a 100%) !important;
  color:#fff !important;
}
body.light-theme #fullPlayer .full-song-info h1,
body.light-theme #fullPlayer .full-control-btn,
body.light-theme #fullPlayer .full-play-btn,
body.light-theme #fullPlayer .full-action-btn{color:#fff !important}
body.light-theme #fullPlayer .full-song-info p{color:rgba(200,184,200,.78) !important}
body.light-theme #fullPlayer .full-progress-area{color:rgba(236,228,236,.86) !important}
body.light-theme #fullPlayer .full-player-actions{border-color:rgba(255,255,255,.1) !important}
</style>
<script id="playerProgressFill">
(function(){
  var inp=document.getElementById('fullProgress'); if(!inp) return;
  function sync(){ inp.style.setProperty('--progress',(parseFloat(inp.value)||0)+'%'); }
  var a=document.getElementById('audioPlayer');
  if(a){ ['timeupdate','loadedmetadata','durationchange','seeked','emptied'].forEach(function(e){ a.addEventListener(e,sync); }); }
  inp.addEventListener('input',sync);
  sync();
})();
</script>

<style id="fullPlayerSongActions">
#fullPlayer .full-song-info{display:flex !important;align-items:flex-start;justify-content:space-between;gap:calc(var(--pl-w)*.03)}
#fullPlayer .full-song-text{flex:1 1 auto;min-width:0}
#fullPlayer .full-song-btns{position:relative;flex:0 0 auto;display:flex;align-items:center;gap:calc(var(--pl-w)*.025);direction:ltr}
#fullPlayer .full-mini-btn{
  display:grid;place-items:center;padding:0;cursor:pointer;
  width:calc(var(--pl-w)*.105);height:calc(var(--pl-w)*.105);
  border-radius:50%;border:1px solid rgba(255,255,255,.14);
  background:rgba(255,255,255,.07);color:#fff;
  transition:transform .15s ease,background .2s ease;-webkit-tap-highlight-color:transparent}
#fullPlayer .full-mini-btn:hover{background:rgba(255,255,255,.14)}
#fullPlayer .full-mini-btn:active{transform:scale(.92)}
#fullPlayer .full-mini-btn svg{width:56%;height:56%;display:block;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round}
#fullPlayer #fullMoreBtn svg{fill:currentColor;stroke:none}
#fullPlayer .full-more-menu{
  position:absolute;right:0;top:calc(100% + 10px);z-index:20;min-width:210px;padding:6px;
  direction:rtl;border-radius:16px;border:1px solid rgba(255,255,255,.12);
  background:rgba(28,22,34,.97);box-shadow:0 18px 44px rgba(0,0,0,.55);
  -webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);
  opacity:0;visibility:hidden;pointer-events:none;transform:translateY(-6px) scale(.97);transform-origin:top right;
  transition:opacity .18s ease,transform .18s ease,visibility .18s ease}
#fullPlayer .full-more-menu.open{opacity:1;visibility:visible;pointer-events:auto;transform:none}
#fullPlayer .full-more-item{
  display:flex;align-items:center;gap:12px;width:100%;padding:12px 12px;border:0;border-radius:11px;
  background:transparent;color:#f4edf0;cursor:pointer;text-align:right;
  font:500 13px "Vazirmatn",Tahoma,sans-serif;transition:background .15s ease}
#fullPlayer .full-more-item:hover{background:rgba(255,255,255,.09)}
#fullPlayer .full-more-item svg{width:19px;height:19px;flex:0 0 19px;stroke:#d5a0ad;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
</style>
<script id="fullPlayerSongActionsScript">
(function(){
  var addBtn=document.getElementById('fullAddBtn');
  var moreBtn=document.getElementById('fullMoreBtn');
  var menu=document.getElementById('fullMoreMenu');
  if(!addBtn||!moreBtn||!menu) return;

  var ICON={
    link:'<svg viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
    user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    share:'<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>'
  };

  function track(){ return (typeof songCatalog!=='undefined') ? songCatalog[currentTrackIndex] : null; }

  function songLink(t){
    var u=new URL(window.location.href);
    u.hash=''; u.search='';
    u.searchParams.set('song', t.id!=null ? t.id : currentTrackIndex);
    return u.toString();
  }

  function toast(msg){
    if(typeof window.showSuccessCheck==='function') window.showSuccessCheck(msg);
  }

  function closeMenu(){
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden','true');
    moreBtn.setAttribute('aria-expanded','false');
  }

  async function copyText(text){
    try{
      if(navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(text); return true; }
    }catch(e){}
    try{
      var ta=document.createElement('textarea');
      ta.value=text; ta.setAttribute('readonly','');
      ta.style.cssText='position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta); ta.select();
      var ok=document.execCommand('copy'); ta.remove(); return ok;
    }catch(e){ return false; }
  }

  async function doCopy(){
    var t=track(); if(!t) return;
    closeMenu();
    var ok=await copyText(songLink(t));
    if(ok) toast('لینک کپی شد');
    else window.prompt('لینک آهنگ را کپی کن:', songLink(t));
  }

  async function doShare(){
    var t=track(); if(!t) return;
    closeMenu();
    var url=songLink(t);
    if(navigator.share){
      try{
        await navigator.share({title:t.title||'Taninfy', text:(t.title||'')+' — '+(t.artist||''), url:url});
      }catch(e){ /* user cancelled */ }
    }else{
      var ok=await copyText(url);
      if(ok) toast('لینک کپی شد');
    }
  }

  function doArtist(name){
    closeMenu();
    if(typeof closeFullMusicPlayer==='function') closeFullMusicPlayer();
    if(typeof openArtistProfile==='function') openArtistProfile(name,true);
  }

  function item(icon,label,handler){
    var b=document.createElement('button');
    b.type='button'; b.className='full-more-item'; b.setAttribute('role','menuitem');
    b.innerHTML=icon+'<span></span>';
    b.lastChild.textContent=label;
    b.addEventListener('click',function(e){ e.stopPropagation(); handler(); });
    return b;
  }

  function buildMenu(){
    var t=track(); if(!t) return false;
    menu.innerHTML='';
    menu.appendChild(item(ICON.link,'کپی لینک',doCopy));
    var names=(typeof splitArtistNames==='function') ? splitArtistNames(t.artist) : [t.artist];
    names.filter(Boolean).forEach(function(n){
      var label=names.length>1 ? 'پروفایل '+n : 'رفتن به پروفایل هنرمند';
      menu.appendChild(item(ICON.user,label,function(){ doArtist(n); }));
    });
    menu.appendChild(item(ICON.share,'اشتراک‌گذاری',doShare));
    return true;
  }

  moreBtn.addEventListener('click',function(e){
    e.stopPropagation();
    if(menu.classList.contains('open')){ closeMenu(); return; }
    if(!buildMenu()) return;
    menu.classList.add('open');
    menu.setAttribute('aria-hidden','false');
    moreBtn.setAttribute('aria-expanded','true');
  });

  addBtn.addEventListener('click',function(e){
    e.stopPropagation();
    closeMenu();
    if(typeof openPlaylistPicker==='function') openPlaylistPicker();
  });

  document.addEventListener('click',function(e){
    if(!menu.contains(e.target) && e.target!==moreBtn) closeMenu();
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeMenu(); });
  var fp=document.getElementById('fullPlayer');
  if(fp) new MutationObserver(function(){ if(!fp.classList.contains('active')) closeMenu(); })
    .observe(fp,{attributes:true,attributeFilter:['class']});
  // changing track closes an open menu
  var au=document.getElementById('audioPlayer');
  if(au) au.addEventListener('loadstart',closeMenu);

  // Opening a shared link (?song=ID) loads that song in the full player (no autoplay: browsers block it)
  try{
    var id=new URLSearchParams(window.location.search).get('song');
    if(id!==null && typeof songCatalog!=='undefined'){
      var idx=songCatalog.findIndex(function(s,i){ return String(s.id!=null?s.id:i)===id; });
      if(idx>=0){
        setPlayerTrack(idx,false,null);
        if(typeof openFullPlayer==='function') openFullPlayer(songCatalog[idx]);
      }
    }
  }catch(e){}
})();
</script>

<style id="playlistSectionsStyle">
.playlist-sections{display:block}
.playlist-section{margin:0 0 42px}
.playlist-section-title{margin:0 0 4px;font-size:clamp(18px,1.7vw,22px);font-weight:700;color:var(--text,#f8f1f3)}
.playlist-section .curated-playlists{margin-top:18px}
.playlist-section .form-note{margin:10px 0 0}
.playlist-cover-empty{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(34px,5vw,54px);color:rgba(255,255,255,.34);background:linear-gradient(145deg,#3a1523,#160c11)}
body.light-theme .playlist-section-title{color:#34232a}
</style>

<!-- =====================================================================
     TANINFY — DESIGN POLISH LAYER (additive; nothing above was edited)
     To revert: delete everything from this comment to the END comment.
====================================================================== -->
<style id="txDesignPass">
/* ---------- Layout: consistent, compact card grids ---------- */
#page-home #trackList.track-list,
#page-home .curated-playlists,
#page-playlist .curated-playlists{
  grid-template-columns:repeat(auto-fill,minmax(190px,1fr)) !important;
  gap:34px 24px !important;
}
#page-home .tracks{margin-top:58px !important}

/* ---------- Headings ---------- */
#page-home .explore-heading{margin-bottom:22px !important}
#page-home .explore-heading h1{font-size:clamp(30px,4vw,52px) !important}
#page-home .section-title::after,.section-title::after{content:none !important;display:none !important}
#page-home .section-title h2{font-size:clamp(19px,1.8vw,24px) !important}
.tx-seeall{
  border:1px solid var(--tx-hair,rgba(213,160,173,.22));background:rgba(255,255,255,.04);color:inherit;
  border-radius:999px;padding:8px 18px;cursor:pointer;white-space:nowrap;
  font:600 12px "Vazirmatn",Tahoma,sans-serif;transition:background .2s,border-color .2s,transform .2s}
.tx-seeall:hover{background:color-mix(in srgb,var(--pink,#d5a0ad) 18%,transparent);border-color:var(--pink,#d5a0ad);transform:translateY(-1px)}
body.light-theme .tx-seeall{color:#34232a;background:rgba(255,255,255,.7)}

/* ---------- Cards: clean text, mixed Persian/English aligns naturally ---------- */
#page-home #trackList .track-info{padding:12px 2px 0 !important}
#page-home #trackList .track-title,
#page-home #trackList .track-artist,
.curated-card .curated-info h2,
.curated-card .playlist-song-count{unicode-bidi:plaintext;text-align:start !important}
#page-home #trackList .track-title{font-size:14px !important;font-weight:650 !important;min-height:0 !important;line-height:1.55 !important;-webkit-line-clamp:1 !important}
#page-home #trackList .track-artist{font-size:12px !important;margin-top:3px !important}
.curated-card .curated-info h2{font-size:15px !important;font-weight:700 !important}
.curated-card .playlist-song-count{font-size:11.5px !important;margin-top:3px !important}
#trackList .track-cover-wrap,.curated-card .curated-cover{
  border-radius:16px !important;
  box-shadow:0 14px 34px -14px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.05) !important}
.curated-card .curated-cover::after{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(to top,rgba(0,0,0,.34),transparent 46%);opacity:0;transition:opacity .3s ease}
.curated-card:hover .curated-cover::after{opacity:1}

/* ---------- Hero banner ---------- */
.tx-hero{
  position:relative;overflow:hidden;isolation:isolate;color:#fff;
  display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);align-items:center;gap:36px;
  margin:0 0 56px;padding:clamp(26px,4.2vw,52px);border-radius:30px;
  border:1px solid rgba(255,255,255,.09);background:#120c10;
  box-shadow:0 34px 80px -34px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,255,255,.06)}
.tx-hero-bg{position:absolute;inset:-40px;z-index:-2;background-size:cover;background-position:center;
  filter:blur(40px) saturate(1.35) brightness(.6);transform:scale(1.15);transition:background-image .6s ease}
.tx-hero::after{content:"";position:absolute;inset:0;z-index:-1;
  background:linear-gradient(to left,rgba(8,6,8,.86) 0%,rgba(8,6,8,.55) 55%,rgba(8,6,8,.22) 100%)}
.tx-hero-kicker{display:block;direction:ltr;text-align:right;margin-bottom:14px;
  font:700 11px/1 Arial,sans-serif;letter-spacing:.3em;color:var(--pink,#d5a0ad)}
.tx-hero-title{margin:0 0 12px;font-size:clamp(36px,5.4vw,66px);line-height:1.12;font-weight:800;letter-spacing:-.02em;color:#fff}
.tx-hero-title em{font-style:normal;background:linear-gradient(100deg,#fff,var(--pink,#d5a0ad));
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.tx-hero-text{margin:0;max-width:470px;color:rgba(255,255,255,.74);font-size:clamp(13px,1.3vw,15px);line-height:2}
.tx-hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.tx-hero-actions .btn{padding:13px 26px;font-size:14px;font-weight:600;border-radius:999px;cursor:pointer}
.tx-hero-actions .btn-secondary{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.18);color:#fff;
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.tx-hero-actions .btn-secondary:hover{background:rgba(255,255,255,.18)}
.tx-hero-feature{
  justify-self:center;width:min(220px,100%);padding:0;border:0;background:transparent;color:inherit;
  cursor:pointer;text-align:start;font:inherit;transform:rotate(-3deg);transition:transform .4s cubic-bezier(.2,.7,.2,1)}
.tx-hero-feature:hover{transform:rotate(0) scale(1.03)}
.tx-hero-cover{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:20px;background:#241820;
  box-shadow:0 30px 60px -18px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.12)}
.tx-hero-meta{display:block;margin-top:14px;unicode-bidi:plaintext}
.tx-hero-meta small{display:block;font:700 10px/1 Arial,sans-serif;letter-spacing:.22em;color:var(--pink,#d5a0ad);margin-bottom:7px}
.tx-hero-meta small,.tx-hero-meta strong,.tx-hero-meta span{unicode-bidi:plaintext;text-align:start}
.tx-hero-meta strong{display:block;font-size:15px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tx-hero-meta span{display:block;font-size:12px;color:rgba(255,255,255,.62);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media(max-width:760px){
  .tx-hero{grid-template-columns:1fr;gap:22px;border-radius:24px;margin-bottom:42px}
  .tx-hero-feature{display:flex;align-items:center;gap:14px;width:100%;transform:none;
    padding:10px;border-radius:18px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}
  .tx-hero-feature:hover{transform:none}
  .tx-hero-cover{width:62px;flex:0 0 62px;border-radius:12px;box-shadow:none}
  .tx-hero-meta{margin:0;min-width:0}
  .tx-hero-actions .btn{padding:12px 22px}
}

/* ---------- Mini player progress ---------- */
.tx-mini-progress{position:absolute;left:0;top:0;height:2px;width:calc(var(--p,0)*1%);z-index:3;pointer-events:none;
  background:linear-gradient(90deg,var(--pink,#d5a0ad),#fff);box-shadow:0 0 10px var(--tx-glow,rgba(213,160,173,.4));transition:width .25s linear}

@media(max-width:650px){
  #page-home #trackList.track-list,
  #page-home .curated-playlists,
  #page-playlist .curated-playlists{grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:24px 14px !important}
  #page-home #trackList .track-title,.curated-card .curated-info h2{font-size:13px !important}
}
</style>

<script id="txDesignPassScript">
(function(){
  "use strict";
  if(window.__txDesign) return; window.__txDesign=true;

  /* 1) Functional "see all" button on the playlists section (replaces the old decorative chip) */
  var mixTitle=document.querySelector('#mixes .section-title');
  if(mixTitle && !mixTitle.querySelector('.tx-seeall')){
    var more=document.createElement('button');
    more.type='button'; more.className='tx-seeall'; more.textContent='مشاهده همه ‹';
    more.addEventListener('click',function(){ if(typeof closeTaninfyPlaylist==='function') closeTaninfyPlaylist(); if(typeof showPage==='function') showPage('playlist',true); });
    mixTitle.appendChild(more);
  }

  /* 2) Hero banner on Explore */
  var anchor=document.querySelector('#page-home .hero');
  var songs=(typeof songCatalog!=='undefined' && Array.isArray(songCatalog))?songCatalog:[];
  var withCover=[]; songs.forEach(function(s,i){ if(s && s.cover) withCover.push(i); });
  if(anchor && withCover.length && !document.getElementById('txHero')){
    var pickIdx=withCover[Math.floor(Math.random()*withCover.length)];
    var pick=songs[pickIdx];
    var h=new Date().getHours();
    var greet = h>=5&&h<12 ? ['صبح بخیر','MORNING'] : h>=12&&h<17 ? ['روز بخیر','AFTERNOON'] : h>=17&&h<21 ? ['عصر بخیر','EVENING'] : ['شب بخیر','NIGHT'];

    var hero=document.createElement('section');
    hero.className='tx-hero'; hero.id='txHero';
    hero.innerHTML=
      '<div class="tx-hero-bg" aria-hidden="true"></div>'+
      '<div class="tx-hero-copy">'+
        '<span class="tx-hero-kicker">TANINFY · '+greet[1]+'</span>'+
        '<h2 class="tx-hero-title"><em></em></h2>'+
        '<p class="tx-hero-text">هر حال‌وهوایی که داری، یک موسیقی مناسبش اینجا هست. یک آهنگ انتخاب کن یا بذار Taninfy برات پخش کنه.</p>'+
        '<div class="tx-hero-actions">'+
          '<button type="button" class="btn btn-primary" id="txHeroShuffle">▶ پخش تصادفی</button>'+
          '<button type="button" class="btn btn-secondary" id="txHeroBrowse">آهنگ‌های منتخب</button>'+
        '</div>'+
      '</div>'+
      '<button type="button" class="tx-hero-feature" id="txHeroFeature">'+
        '<img class="tx-hero-cover" alt="">'+
        '<span class="tx-hero-meta"><small>PICK FOR YOU</small><strong></strong><span></span></span>'+
      '</button>';
    hero.querySelector('.tx-hero-title em').textContent=greet[0];
    hero.querySelector('.tx-hero-bg').style.backgroundImage='url("'+String(pick.cover).replace(/"/g,'%22')+'")';
    var img=hero.querySelector('.tx-hero-cover'); img.src=pick.cover; img.alt=pick.title||'';
    hero.querySelector('.tx-hero-meta strong').textContent=pick.title||'بدون نام';
    hero.querySelector('.tx-hero-meta span').textContent=pick.artist||'';
    anchor.insertAdjacentElement('afterend',hero);

    hero.querySelector('#txHeroFeature').addEventListener('click',function(){ setPlayerTrack(pickIdx,true,null); });
    hero.querySelector('#txHeroShuffle').addEventListener('click',function(){
      var r=Math.floor(Math.random()*songs.length); setPlayerTrack(r,true,null);
    });
    hero.querySelector('#txHeroBrowse').addEventListener('click',function(){
      var t=document.getElementById('tracks'); if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }

  /* 3) Thin progress line on the mini player */
  var player=document.querySelector('.player'), audio=document.getElementById('audioPlayer');
  if(player && audio && !player.querySelector('.tx-mini-progress')){
    var bar=document.createElement('div'); bar.className='tx-mini-progress'; bar.setAttribute('aria-hidden','true');
    player.appendChild(bar);
    var upd=function(){
      var d=audio.duration; var p=(d&&isFinite(d))?(audio.currentTime/d*100):0;
      bar.style.setProperty('--p',p.toFixed(2));
    };
    ['timeupdate','loadedmetadata','emptied','seeked'].forEach(function(e){ audio.addEventListener(e,upd); });
  }
})();
</script>
<!-- ====================== END TANINFY DESIGN POLISH LAYER ====================== -->

<!-- =====================================================================
     TANINFY — BUTTON POLISH (additive). To revert: delete to END comment.
====================================================================== -->
<style id="txButtonPolish">
/* ---------- shared icon sizing ---------- */
#playIcon svg,#playlistDetailPlay svg,#playlistDetailShuffle svg,#playlistDetailFavorite svg,
.playlist-detail-song-play svg,.playlist-detail-song-cover-play svg{display:block;fill:currentColor;stroke:none}
svg.tx-stroke{fill:none!important;stroke:currentColor!important;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}

/* ---------- 1) Playlist action buttons: heart / shuffle / play ---------- */
.playlist-detail-actions{gap:14px!important;margin-top:28px!important;align-items:center}
.playlist-detail-actions .playlist-secondary-action{
  position:relative;width:54px!important;height:54px!important;border-radius:50%!important;font-size:0!important;
  display:grid!important;place-items:center;padding:0;cursor:pointer;
  color:#f3d3dc!important;
  background:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.03))!important;
  border:1px solid rgba(255,255,255,.14)!important;
  -webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:0 8px 22px rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.12)!important;
  transition:transform .2s cubic-bezier(.2,.7,.2,1),background .25s,box-shadow .25s,color .25s,border-color .25s}
.playlist-detail-actions .playlist-secondary-action svg{width:23px;height:23px}
.playlist-detail-actions .playlist-secondary-action:hover{
  transform:translateY(-2px) scale(1.06);color:#fff!important;
  background:linear-gradient(145deg,rgba(194,58,98,.38),rgba(110,24,48,.34))!important;
  border-color:rgba(236,128,166,.5)!important;
  box-shadow:0 12px 28px rgba(150,30,70,.38),inset 0 1px 0 rgba(255,255,255,.16)!important}
.playlist-detail-actions .playlist-secondary-action:active{transform:scale(.92)}
.playlist-detail-actions .playlist-secondary-action.active{
  color:#ff86ab!important;border-color:rgba(255,134,171,.55)!important;
  box-shadow:0 0 0 1px rgba(255,134,171,.18),0 0 26px rgba(255,100,150,.35),inset 0 1px 0 rgba(255,255,255,.12)!important}
#playlistDetailFavorite.active svg{animation:txHeartPop .45s cubic-bezier(.2,1.6,.4,1)}
@keyframes txHeartPop{0%{transform:scale(.6)}60%{transform:scale(1.25)}100%{transform:scale(1)}}

.playlist-detail-actions .playlist-main-action{
  position:relative;width:76px!important;height:76px!important;border-radius:50%!important;font-size:0!important;
  display:grid!important;place-items:center;padding:0;cursor:pointer;color:#fff!important;
  background:radial-gradient(circle at 30% 22%,#e8527c 0%,#b82d57 42%,#6c1630 100%)!important;
  border:1px solid rgba(255,190,208,.38)!important;
  box-shadow:0 14px 34px rgba(170,36,80,.5),0 0 0 6px rgba(190,50,95,.10),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -8px 16px rgba(60,6,22,.35)!important;
  transition:transform .22s cubic-bezier(.2,.7,.2,1),box-shadow .3s}
.playlist-detail-actions .playlist-main-action svg{width:30px;height:30px;filter:drop-shadow(0 2px 4px rgba(60,0,20,.45))}
.playlist-detail-actions .playlist-main-action svg[data-k="play"]{transform:translateX(2px)}
.playlist-detail-actions .playlist-main-action::before{
  content:"";position:absolute;inset:-9px;border-radius:50%;pointer-events:none;
  border:1px solid rgba(236,128,166,.28);opacity:0;transform:scale(.88);transition:opacity .3s,transform .4s}
.playlist-detail-actions .playlist-main-action:hover{transform:scale(1.07);
  box-shadow:0 18px 42px rgba(190,44,92,.62),0 0 0 8px rgba(190,50,95,.14),inset 0 1px 0 rgba(255,255,255,.45),inset 0 -8px 16px rgba(60,6,22,.35)!important}
.playlist-detail-actions .playlist-main-action:hover::before{opacity:1;transform:scale(1)}
.playlist-detail-actions .playlist-main-action:active{transform:scale(.93)}

/* ---------- 2) Song row: play / pause button + cover overlay ---------- */
.playlist-detail-song .playlist-detail-song-play{
  width:44px!important;height:44px!important;border-radius:50%!important;font-size:0!important;
  display:grid!important;place-items:center;padding:0;cursor:pointer;color:#f0c4d0!important;
  background:linear-gradient(145deg,rgba(255,255,255,.08),rgba(255,255,255,.02))!important;
  border:1px solid rgba(240,168,189,.28)!important;
  box-shadow:0 4px 14px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.08)!important;
  transition:transform .2s cubic-bezier(.2,.7,.2,1),background .25s,box-shadow .25s,color .2s,border-color .25s}
.playlist-detail-song .playlist-detail-song-play svg{width:17px;height:17px}
.playlist-detail-song .playlist-detail-song-play svg[data-k="play"]{transform:translateX(1px)}
.playlist-detail-song:hover .playlist-detail-song-play{
  color:#fff!important;transform:scale(1.08);
  background:linear-gradient(145deg,rgba(194,58,98,.5),rgba(110,24,48,.5))!important;
  border-color:rgba(236,128,166,.55)!important;box-shadow:0 8px 20px rgba(150,30,70,.4)!important}
.playlist-detail-song .playlist-detail-song-play:active{transform:scale(.9)}
.playlist-detail-song.is-playing .playlist-detail-song-play{
  color:#fff!important;
  background:radial-gradient(circle at 30% 22%,#e8527c,#a52a50 55%,#651530)!important;
  border-color:rgba(255,190,208,.45)!important;
  box-shadow:0 0 0 4px rgba(214,74,118,.14),0 8px 22px rgba(170,36,80,.5),inset 0 1px 0 rgba(255,255,255,.35)!important}

.playlist-detail-song-cover-wrap .playlist-detail-song-cover-play{
  font-size:0!important;border-radius:10px!important;color:#fff;display:grid;place-items:center;
  background:linear-gradient(to top,rgba(10,5,8,.5),rgba(10,5,8,.28))!important}
.playlist-detail-song-cover-play::before{
  content:"";position:absolute;width:30px;height:30px;border-radius:50%;
  background:rgba(120,24,56,.55);border:1px solid rgba(255,255,255,.28);
  -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:0 4px 14px rgba(0,0,0,.4)}
.playlist-detail-song-cover-play svg{position:relative;width:13px;height:13px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}

/* ---------- 3) Mini player controls ---------- */
.player .player-controls{gap:14px!important}
.player .player-controls .skip-btn{
  width:40px!important;height:40px!important;border-radius:50%!important;color:#e7b6c4!important;
  border:1px solid transparent!important;
  transition:transform .2s cubic-bezier(.2,.7,.2,1),background .2s,color .2s,border-color .2s!important}
.player .player-controls .skip-btn svg{width:20px!important;height:20px!important;stroke-width:1.9!important}
.player .player-controls .skip-btn:hover{
  color:#fff!important;background:rgba(214,74,118,.18)!important;border-color:rgba(236,128,166,.3)!important;transform:scale(1.08)!important}
.player .player-controls .skip-btn:active{transform:scale(.88)!important}

.player .player-controls .play-main{
  width:54px!important;height:54px!important;min-width:54px!important;border-radius:50%!important;
  background:radial-gradient(circle at 30% 22%,#ea5a84 0%,#b82d57 45%,#6a1530 100%)!important;
  border:1px solid rgba(255,190,208,.36)!important;color:#fff!important;
  box-shadow:0 8px 24px rgba(170,36,80,.5),inset 0 1px 0 rgba(255,255,255,.38),inset 0 -6px 12px rgba(60,6,22,.32)!important;
  transition:transform .2s cubic-bezier(.2,.7,.2,1),box-shadow .25s!important}
.player .player-controls .play-main:hover{transform:scale(1.08)!important;
  box-shadow:0 12px 32px rgba(200,50,100,.62),inset 0 1px 0 rgba(255,255,255,.42),inset 0 -6px 12px rgba(60,6,22,.32)!important}
.player .player-controls .play-main:active{transform:scale(.92)!important}
.player .player-controls .play-main .play-icon{font-size:0!important;display:grid;place-items:center;transform:none!important;line-height:0}
.player .player-controls .play-main .play-icon svg{width:21px;height:21px;filter:drop-shadow(0 1px 3px rgba(60,0,20,.5))}
.player .player-controls .play-main .play-icon svg[data-k="play"]{transform:translateX(1.5px)}
.player .play-main .buffer-ring{inset:-4px!important;width:calc(100% + 8px)!important;height:calc(100% + 8px)!important}

@media(max-width:650px){
  .player .player-controls{gap:7px!important}
  .player .player-controls .skip-btn{width:34px!important;height:34px!important}
  .player .player-controls .skip-btn svg{width:18px!important;height:18px!important}
  .player .player-controls .play-main{width:46px!important;height:46px!important;min-width:46px!important}
  .player .player-controls .play-main .play-icon svg{width:18px;height:18px}
  .playlist-detail-actions{gap:11px!important}
  .playlist-detail-actions .playlist-main-action{width:66px!important;height:66px!important}
  .playlist-detail-actions .playlist-main-action svg{width:26px;height:26px}
  .playlist-detail-actions .playlist-secondary-action{width:48px!important;height:48px!important}
  .playlist-detail-song .playlist-detail-song-play{width:40px!important;height:40px!important}
}

/* light theme */
body.light-theme .playlist-detail-actions .playlist-secondary-action{
  color:#5a2338!important;background:linear-gradient(145deg,#fff,#f6e9ee)!important;border-color:rgba(74,35,49,.16)!important;
  box-shadow:0 6px 16px rgba(74,35,49,.14)!important}
body.light-theme .playlist-detail-actions .playlist-secondary-action.active{color:#c22a5c!important}
body.light-theme .playlist-detail-song .playlist-detail-song-play{color:#7a1a38!important;background:#fff!important;border-color:rgba(122,26,56,.25)!important}
body.light-theme .playlist-detail-song.is-playing .playlist-detail-song-play{color:#fff!important;background:radial-gradient(circle at 30% 22%,#e8527c,#a52a50 55%,#651530)!important}
</style>

<script id="txButtonPolishScript">
(function(){
  "use strict";
  if(window.__txBtnPolish) return; window.__txBtnPolish=true;
  var P='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z';
  var I={
    play:'<svg data-k="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a.9.9 0 0 0 1.37.77l10.8-6.8a.9.9 0 0 0 0-1.54L9.37 4.43A.9.9 0 0 0 8 5.2z"/></svg>',
    pause:'<svg data-k="pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4.4" height="15" rx="1.5"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.5"/></svg>',
    heart:'<svg data-k="heart" class="tx-stroke" viewBox="0 0 24 24" aria-hidden="true"><path d="'+P+'"/></svg>',
    heartFill:'<svg data-k="heartFill" viewBox="0 0 24 24" aria-hidden="true"><path d="'+P+'"/></svg>',
    shuffle:'<svg data-k="shuffle" class="tx-stroke" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>'
  };
  var MAP={"▶":"play","⏵":"play","Ⅱ":"pause","⏸":"pause","II":"pause","♡":"heart","♥":"heartFill","⤨":"shuffle"};
  var SEL="#playIcon,#playlistDetailPlay,#playlistDetailShuffle,#playlistDetailFavorite,.playlist-detail-song-play,.playlist-detail-song-cover-play";
  function iconize(el){
    if(!el||el.children.length) return;
    var k=MAP[(el.textContent||"").trim()];
    if(k) el.innerHTML=I[k];
  }
  document.querySelectorAll(SEL).forEach(iconize);
  new MutationObserver(function(ms){
    ms.forEach(function(m){
      var t=m.target;
      if(t.nodeType===1&&t.matches&&t.matches(SEL)) iconize(t);
      m.addedNodes.forEach(function(n){
        if(n.nodeType!==1) return;
        if(n.matches&&n.matches(SEL)) iconize(n);
        if(n.querySelectorAll) n.querySelectorAll(SEL).forEach(iconize);
      });
    });
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
</script>
<!-- =====================================================================
     TANINFY — ARTIST PAGE REDESIGN + REAL FOLLOWERS
     Paste this whole block at the very END of index.html (after the last
     </script>). To revert: delete it.
     Needs: new Firestore rule for artistFollowers (see the chat message).
====================================================================== -->
<style id="txArtistsExtraStyle">
/* artists page search */
.artists-search{position:relative;max-width:540px;margin:4px 0 26px}
.artists-search input{width:100%;height:52px;border-radius:999px;border:1px solid rgba(213,160,173,.26);background:rgba(255,255,255,.05);
  color:#f8f1f3;padding:0 50px 0 46px;font:inherit;font-size:15px;outline:0;direction:rtl;-webkit-appearance:none;appearance:none;
  transition:border-color .2s,background .2s,box-shadow .2s}
.artists-search input::placeholder{color:#8f8086}
.artists-search input:focus{border-color:#d5a0ad;background:rgba(213,160,173,.08);box-shadow:0 0 0 4px rgba(213,160,173,.14)}
.artists-search input::-webkit-search-cancel-button{display:none}
.artists-search-ic{position:absolute;right:18px;top:50%;width:20px;height:20px;margin-top:-10px;fill:none;stroke:#a6536b;stroke-width:2;stroke-linecap:round;pointer-events:none}
.artists-search-clear{position:absolute;left:10px;top:50%;width:32px;height:32px;margin-top:-16px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#f8f1f3;font-size:20px;line-height:1;cursor:pointer}
.artists-search-clear:hover{background:rgba(213,160,173,.25)}
.artists-search-clear[hidden]{display:none}
.artist-directory-empty{grid-column:1/-1;text-align:center;color:#a99ba1;padding:40px 10px;font-size:14px}
body.light-theme .artists-search input{background:#fff;color:#34232a;border-color:rgba(74,35,49,.18)}
body.light-theme .artists-search input:focus{background:#fff;border-color:#8c2843;box-shadow:0 0 0 4px rgba(140,40,67,.12)}
body.light-theme .artists-search-clear{background:rgba(74,35,49,.08);color:#34232a}
body.light-theme .artist-directory-empty{color:#796b71}
/* artist page: shuffle button next to follow / ⋯ */
.txa-round svg.tx-stroke{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
</style>
<style id="txaStyle">
#artistProfile.txa{
  --a:var(--pink,#d5a0ad);
  --a-deep:color-mix(in srgb,var(--a) 42%,#1a0b12);
  --a-soft:color-mix(in srgb,var(--a) 16%,transparent);
  --a-line:color-mix(in srgb,var(--a) 26%,transparent);
  --txa-bg:#080708;--txa-text:#f8f1f3;--txa-muted:#a99ba1;--txa-card:#120d10;
  background:var(--txa-bg)!important;color:var(--txa-text);direction:rtl;
  overflow-x:hidden;overflow-y:auto;font-family:"Vazirmatn",Tahoma,sans-serif;
}
body.light-theme #artistProfile.txa{--txa-bg:#f4eff1;--txa-text:#2b1d23;--txa-muted:#7a6a71;--txa-card:#fff}
body.txa-open{overflow:hidden}
body.txa-open .player{z-index:100002!important}
@media(min-width:651px){body.txa-open .player{left:24px!important}}

/* top bar */
.txa-top{position:absolute;top:0;left:0;right:0;z-index:6;height:68px;padding:0 clamp(16px,3vw,34px);
  display:flex;align-items:center;justify-content:space-between;direction:ltr}
.txa-back{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;
  background:rgba(10,7,9,.45);border:1px solid rgba(255,255,255,.18);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:background .2s,transform .2s}
.txa-back:hover{background:var(--a-soft);transform:scale(1.06)}
.txa-back svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.txa-brand{display:flex;align-items:center;gap:9px;color:#fff;font-size:15px;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.txa-brand b{font-weight:700;letter-spacing:.2px}
.txa-brand span{opacity:.75;font-size:13px}
.txa-brand svg{height:26px;width:auto;fill:var(--a)}

/* hero */
.txa-hero{position:relative;isolation:isolate;min-height:clamp(380px,46vh,470px);display:flex;align-items:flex-end;overflow:hidden}
.txa-cover{position:absolute;inset:0;z-index:-3;width:100%;height:100%;object-fit:cover;object-position:center 22%}
.txa-cover.is-fallback{filter:blur(22px) saturate(1.2) brightness(.7);transform:scale(1.18)}
.txa-hero::before{content:"";position:absolute;inset:0;z-index:-2;
  background:linear-gradient(to left,rgba(8,6,8,.1) 0%,rgba(8,6,8,.55) 55%,rgba(8,6,8,.82) 100%)}
.txa-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:62%;z-index:-1;
  background:linear-gradient(to bottom,transparent,var(--txa-bg))}
.txa-hero-in{width:min(1280px,100% - 2*clamp(16px,3vw,40px));margin:0 auto;padding:96px 0 26px;
  display:flex;align-items:flex-end;gap:clamp(18px,2.4vw,34px)}
.txa-avatar{flex:0 0 auto;width:clamp(120px,15vw,200px);aspect-ratio:1;border-radius:50%;padding:3px;
  background:linear-gradient(145deg,var(--a),var(--a-deep));
  box-shadow:0 24px 60px -16px rgba(0,0,0,.8),0 0 50px -8px var(--a-line)}
.txa-avatar img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#1a1014;border:3px solid #0d0a0c}
.txa-info{min-width:0;flex:1;color:#fff}
.txa-info h1{margin:0;display:flex;align-items:center;gap:12px;font-size:clamp(34px,5vw,60px);line-height:1.1;font-weight:700;
  letter-spacing:-.5px;unicode-bidi:plaintext;text-shadow:0 4px 24px rgba(0,0,0,.55)}
.txa-info h1 svg{flex:0 0 auto;width:.5em;height:.5em;fill:var(--a)}
.txa-tag{margin:8px 0 0;color:rgba(255,255,255,.78);font-size:clamp(13px,1.4vw,16px)}
.txa-stats{margin:10px 0 0;color:rgba(255,255,255,.66);font-size:13px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}
.txa-stats i{width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.6}
.txa-actions{display:flex;align-items:center;gap:12px;margin-top:20px}
.txa-follow{min-width:150px;height:48px;padding:0 26px;border-radius:999px;cursor:pointer;color:#fff;
  font:600 14px "Vazirmatn",Tahoma,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:9px;
  background:linear-gradient(135deg,color-mix(in srgb,var(--a) 70%,#3a0d1b),color-mix(in srgb,var(--a) 38%,#170b10));
  border:1px solid var(--a-line);box-shadow:0 12px 30px -10px var(--a-line);transition:transform .2s,box-shadow .25s,background .25s}
.txa-follow:hover{transform:translateY(-2px)}
.txa-follow:disabled{opacity:.6;cursor:wait}
.txa-follow.is-following{background:rgba(255,255,255,.04);color:var(--a);border:1.5px solid var(--a);
  box-shadow:0 0 0 1px var(--a-soft),0 0 28px -8px var(--a-line)}
.txa-follow svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.txa-round{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;
  background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.2);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:background .2s,transform .2s}
.txa-round:hover{background:var(--a-soft);transform:scale(1.06)}
.txa-round svg{width:22px;height:22px;fill:currentColor}

/* tabs */
.txa-tabs-wrap{width:min(1280px,100% - 2*clamp(16px,3vw,40px));margin:0 auto}
.txa-tabs{display:flex;gap:clamp(4px,2vw,26px);border-bottom:1px solid var(--a-line);overflow-x:auto;scrollbar-width:none}
.txa-tabs::-webkit-scrollbar{display:none}
.txa-tab{position:relative;flex:0 0 auto;padding:14px clamp(12px,2vw,24px);border:0;background:transparent;cursor:pointer;
  color:var(--txa-muted);font:600 15px "Vazirmatn",Tahoma,sans-serif;transition:color .2s}
.txa-tab:hover{color:var(--txa-text)}
.txa-tab::after{content:"";position:absolute;left:10%;right:10%;bottom:-1px;height:3px;border-radius:3px 3px 0 0;
  background:var(--a);box-shadow:0 0 16px var(--a);transform:scaleX(0);transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.txa-tab.active{color:var(--a)}
.txa-tab.active::after{transform:scaleX(1)}

/* body */
.txa-body{width:min(1280px,100% - 2*clamp(16px,3vw,40px));margin:0 auto;padding:28px 0 150px;
  display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:28px;align-items:start}
.txa-pane{display:none}
.txa-body[data-tab="songs"] [data-pane="songs"],
.txa-body[data-tab="albums"] [data-pane="albums"],
.txa-body[data-tab="playlists"] [data-pane="playlists"]{display:block}
.txa-body:not([data-tab="songs"]):not([data-tab="about"]) .txa-about{display:none}
.txa-body:not([data-tab="songs"]):not([data-tab="about"]){grid-template-columns:minmax(0,1fr)}
.txa-body[data-tab="about"]{grid-template-columns:minmax(0,760px)}
.txa-body[data-tab="about"] .txa-main{display:none}
.txa-sec-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 18px}
.txa-sec-head h2{margin:0;font-size:20px;font-weight:700}
.txa-count{color:var(--txa-muted);font-size:12px}
.txa-chip{display:inline-flex;align-items:center;gap:8px;padding:6px 8px 6px 14px;border-radius:999px;cursor:pointer;
  background:var(--a-soft);border:1px solid var(--a-line);color:var(--a);font:600 12px "Vazirmatn",Tahoma,sans-serif}
.txa-chip b{font-size:16px;line-height:1;font-weight:400}
.txa-empty{padding:34px 10px;text-align:center;color:var(--txa-muted);font-size:13px}

/* song cards */
.txa-songs{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px}
.txa-song{position:relative;overflow:hidden;aspect-ratio:1/1.12;border-radius:18px;cursor:pointer;isolation:isolate;
  background:var(--txa-card);border:1px solid var(--a-line);outline:0;
  box-shadow:0 16px 38px -18px rgba(0,0,0,.75);transition:transform .3s cubic-bezier(.2,.7,.2,1),border-color .25s,box-shadow .3s}
.txa-song:hover,.txa-song:focus-visible{transform:translateY(-4px);border-color:var(--a);box-shadow:0 22px 48px -16px var(--a-line)}
.txa-song img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.txa-song:hover img{transform:scale(1.06)}
.txa-song-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,rgba(8,5,8,.9) 0%,rgba(8,5,8,.35) 48%,rgba(8,5,8,.08) 100%)}
.txa-song-play{position:absolute;left:50%;top:40%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;display:grid;place-items:center;
  color:#fff;background:rgba(20,10,15,.5);border:1px solid rgba(255,255,255,.28);
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background .25s,transform .25s,box-shadow .25s}
.txa-song:hover .txa-song-play{background:color-mix(in srgb,var(--a) 55%,#2a0c18);transform:scale(1.08)}
.txa-song.is-playing .txa-song-play{background:color-mix(in srgb,var(--a) 70%,#2a0c18);box-shadow:0 0 0 6px var(--a-soft),0 0 30px var(--a-line)}
.txa-song.is-playing{border-color:var(--a)}
.txa-song-play svg{width:22px;height:22px;fill:currentColor}
.txa-song-meta{position:absolute;left:14px;right:46px;bottom:12px;color:#fff;direction:ltr}
.txa-song-meta strong,.txa-song-meta span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext;text-align:start}
.txa-song-meta strong{font-size:15px;font-weight:700}
.txa-song-meta span{font-size:12px;color:rgba(255,255,255,.66);margin-top:1px}
.txa-dots{position:absolute;right:8px;bottom:9px;width:34px;height:34px;border:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;
  background:transparent;color:#fff;transition:background .2s}
.txa-dots:hover{background:rgba(255,255,255,.16)}
.txa-dots svg{width:20px;height:20px;fill:currentColor}

/* album / playlist cards */
.txa-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:22px 16px}
.txa-tile{cursor:pointer;text-align:start;background:transparent;border:0;padding:0;color:inherit;font:inherit;transition:transform .25s}
.txa-tile:hover{transform:translateY(-4px)}
.txa-tile img,.txa-tile .txa-tile-ph{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;background:#21141a;
  border:1px solid var(--a-line);box-shadow:0 14px 34px -16px rgba(0,0,0,.7)}
.txa-tile-ph{display:grid!important;place-items:center;font-size:42px;color:var(--a)}
.txa-tile strong{display:block;margin-top:11px;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;unicode-bidi:plaintext}
.txa-tile span{display:block;margin-top:2px;font-size:12px;color:var(--txa-muted)}

/* about card */
.txa-about{position:relative;overflow:hidden;padding:24px;border-radius:22px;
  background:linear-gradient(145deg,color-mix(in srgb,var(--a) 9%,var(--txa-card)),var(--txa-card));
  border:1px solid var(--a-line);box-shadow:0 20px 50px -26px rgba(0,0,0,.8)}
.txa-about h2{margin:0 0 12px;font-size:19px;font-weight:700;position:relative}
.txa-bio{margin:0;color:var(--txa-muted);font-size:13.5px;line-height:2.05;position:relative;white-space:pre-line}
.txa-bio.clamp{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.txa-more{margin:10px 0 0;padding:7px 14px;border-radius:999px;border:1px solid var(--a-line);background:transparent;cursor:pointer;
  color:var(--txa-text);font:12px "Vazirmatn",Tahoma,sans-serif;position:relative}
.txa-more:hover{background:var(--a-soft)}
.txa-facts{list-style:none;margin:18px 0 0;padding:16px 0 0;border-top:1px solid var(--a-line);display:grid;gap:12px;position:relative}
.txa-facts li{display:flex;align-items:center;gap:11px;font-size:13px;color:var(--txa-muted)}
.txa-facts svg{width:19px;height:19px;flex:0 0 19px;stroke:var(--a);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.txa-facts b{color:var(--txa-text);font-weight:600}
.txa-wave{position:absolute;left:-12px;bottom:-14px;width:150px;height:130px;opacity:.28;pointer-events:none}
.txa-wave rect{fill:var(--a)}

/* song menu */
.txa-menu{position:fixed;z-index:100010;min-width:210px;padding:6px;border-radius:15px;direction:rtl;
  background:rgba(24,16,21,.98);border:1px solid var(--a-line);box-shadow:0 18px 44px rgba(0,0,0,.55);
  -webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:txaPop .16s ease}
body.light-theme .txa-menu{background:rgba(255,255,255,.98)}
@keyframes txaPop{from{opacity:0;transform:scale(.96) translateY(-4px)}}
.txa-menu button{display:flex;align-items:center;gap:11px;width:100%;padding:11px 12px;border:0;border-radius:10px;background:transparent;cursor:pointer;
  color:var(--txa-text,#f4edf0);font:500 13px "Vazirmatn",Tahoma,sans-serif;text-align:right}
body:not(.light-theme) .txa-menu button{color:#f4edf0}
body.light-theme .txa-menu button{color:#2b1d23}
.txa-menu button:hover{background:var(--a-soft)}
.txa-menu svg{width:18px;height:18px;stroke:var(--pink,#d5a0ad);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}

@media(max-width:900px){
  .txa-body{grid-template-columns:minmax(0,1fr)!important}
  .txa-about{order:2}
}
@media(max-width:650px){
  .txa-hero{min-height:420px}
  .txa-hero-in{flex-direction:column;align-items:flex-start;gap:14px;padding-top:84px}
  .txa-avatar{width:clamp(130px,38vw,170px)}
  .txa-hero::before{background:linear-gradient(to bottom,rgba(8,6,8,.2),rgba(8,6,8,.55))}
  .txa-follow{flex:1;min-width:0}
  .txa-actions{width:100%}
  .txa-songs{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .txa-song{aspect-ratio:1/1.05;border-radius:15px}
  .txa-song-play{width:46px;height:46px;margin:-23px 0 0 -23px}
  .txa-song-play svg{width:18px;height:18px}
  .txa-song-meta strong{font-size:13px}
  .txa-song-meta span{font-size:11px}
  .txa-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
  .txa-body{padding-bottom:170px}
}
@media(prefers-reduced-motion:reduce){.txa-song,.txa-song img,.txa-tile{transition:none}}
</style>

<script id="txaGlue">
/* ---------- A) Real followers: shared helpers (classic script) ---------- */
window.txFollowersReady = new Promise(function(res){ window.__txFRes = res; });
(function(){
  "use strict";
  var fKey = function(name){ return encodeURIComponent(artistKey(name)); };
  window.txaFollowKey = fKey;

  /* Keep artistFollowers/{artist}/users/{uid} in step with the user's followed-artist list.
     Wraps saveFavoriteArtists + setTaninfyFavorites so EVERY follow/unfollow path is covered
     (artist page, artists directory, favorites page, login sync). */
  function safeGet(k){ try{ return JSON.parse(localStorage.getItem(k)||"null"); }catch(e){ return null; } }
  function safeSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }

  var syncing = Promise.resolve();
  function syncFollows(){
    syncing = syncing.then(async function(){
      var user = window.taninfyCurrentUser;
      if(!user) return;
      try{ await window.txFollowersReady; }catch(e){ return; }
      var cacheKey = "tx-follow-synced-" + user.uid;
      var current = {};
      (favoriteArtists||[]).forEach(function(a){ if(a && a.name) current[fKey(a.name)] = 1; });
      var prev = window.__txPrev && window.__txPrev.uid === user.uid
        ? window.__txPrev.keys
        : (function(){ var c = safeGet(cacheKey); var o={}; (Array.isArray(c)?c:[]).forEach(function(k){o[k]=1;}); return o; })();
      var jobs = [];
      Object.keys(current).forEach(function(k){ if(!prev[k] || !window.__txPrev) jobs.push(window.txFollowers.set(k,user.uid,true)); });
      Object.keys(prev).forEach(function(k){ if(!current[k]) jobs.push(window.txFollowers.set(k,user.uid,false)); });
      try{ await Promise.all(jobs); }
      catch(e){ console.warn("Follower counts could not be updated (check Firestore rules for artistFollowers).", e); return; }
      window.__txPrev = { uid:user.uid, keys:current };
      safeSet(cacheKey, Object.keys(current));
    });
    return syncing;
  }

  var origSave = window.saveFavoriteArtists;
  window.saveFavoriteArtists = function(){
    var r = origSave.apply(this, arguments);
    window.__txSyncP = syncFollows();
    return r;
  };
  var origSet = window.setTaninfyFavorites;
  window.setTaninfyFavorites = function(){
    var r = origSet.apply(this, arguments);
    window.__txSyncP = syncFollows();
    return r;
  };

  /* ---------- B) The artist page ---------- */
  var root = document.getElementById("artistProfile");
  if(!root) return;
  root.classList.add("txa");

  var I = {
    back:'<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
    play:'<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6a.9.9 0 0 0 1.37.77l10.8-6.8a.9.9 0 0 0 0-1.54L9.37 4.43A.9.9 0 0 0 8 5.2z"/></svg>',
    pause:'<svg viewBox="0 0 24 24"><rect x="6" y="4.5" width="4.4" height="15" rx="1.5"/><rect x="13.6" y="4.5" width="4.4" height="15" rx="1.5"/></svg>',
    dots:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    shuffle:'<svg class="tx-stroke" viewBox="0 0 24 24"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>',
    more:'<svg viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18.5" cy="12" r="1.8"/></svg>',
    check:'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    badge:'<svg viewBox="0 0 24 24"><path d="M12 1.8 14.6 4l3.4-.2.9 3.3 2.9 1.8-1.1 3.2 1.1 3.2-2.9 1.8-.9 3.3-3.4-.2L12 22.2 9.4 20l-3.4.2-.9-3.3-2.9-1.8 1.1-3.2-1.1-3.2L5.1 7.1 6 3.8 9.4 4z"/><path d="m8.2 12.2 2.6 2.6 5-5.2" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    note:'<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    users:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/></svg>',
    cal:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    link:'<svg viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
    heart:'<svg viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    bars:'<svg viewBox="0 0 28 26"><rect x="1" y="8" width="2.6" height="10" rx="1.3"/><rect x="6" y="3" width="2.6" height="20" rx="1.3"/><rect x="11" y="10" width="2.6" height="6" rx="1.3"/><rect x="16" y="1" width="2.6" height="24" rx="1.3"/><rect x="21" y="6" width="2.6" height="14" rx="1.3"/></svg>'
  };
  var waveSvg='<svg class="txa-wave" viewBox="0 0 150 130" aria-hidden="true">'+
    [[8,50,30],[26,30,70],[44,14,102],[62,38,54],[80,6,118],[98,32,66],[116,52,26],[134,64,2]]
    .map(function(b){return '<rect x="'+b[0]+'" y="'+b[1]+'" width="7" height="'+(130-b[1]-b[2]%40)+'" rx="3.5"/>';}).join("")+'</svg>';

  root.innerHTML =
    '<div class="txa-top"><button class="txa-back" id="txaBack" type="button" aria-label="بازگشت">'+I.back+'</button>'+
      '<div class="txa-brand">'+I.bars+'<b>Taninfy</b><span>/ طنین‌فای</span></div></div>'+
    '<header class="txa-hero">'+
      '<img class="txa-cover" id="txaCover" alt="">'+
      '<div class="txa-hero-in">'+
        '<div class="txa-avatar"><img id="txaAvatar" alt=""></div>'+
        '<div class="txa-info">'+
          '<h1><span id="txaName"></span><span id="txaBadge" hidden>'+I.badge+'</span></h1>'+
          '<p class="txa-tag" id="txaTag"></p>'+
          '<div class="txa-stats" id="txaStats"></div>'+
          '<div class="txa-actions">'+
            '<button class="txa-follow" id="txaFollow" type="button"></button>'+
            '<button class="txa-round" id="txaShuffle" type="button" aria-label="پخش تصادفی آهنگ‌های این هنرمند" title="پخش تصادفی">'+I.shuffle+'</button>'+
            '<button class="txa-round" id="txaShare" type="button" aria-label="اشتراک‌گذاری پروفایل">'+I.more+'</button>'+
          '</div>'+
        '</div>'+
      '</div>'+
    '</header>'+
    '<div class="txa-tabs-wrap"><nav class="txa-tabs" id="txaTabs" role="tablist">'+
      '<button class="txa-tab active" data-tab="songs" role="tab" type="button">آهنگ‌ها</button>'+
      '<button class="txa-tab" data-tab="albums" role="tab" type="button">آلبوم‌ها</button>'+
      '<button class="txa-tab" data-tab="playlists" role="tab" type="button">پلی‌لیست‌ها</button>'+
      '<button class="txa-tab" data-tab="about" role="tab" type="button">درباره</button>'+
    '</nav></div>'+
    '<div class="txa-body" id="txaBody" data-tab="songs">'+
      '<section class="txa-main">'+
        '<div class="txa-pane" data-pane="songs" id="txaPaneSongs"></div>'+
        '<div class="txa-pane" data-pane="albums" id="txaPaneAlbums"></div>'+
        '<div class="txa-pane" data-pane="playlists" id="txaPanePlaylists"></div>'+
      '</section>'+
      '<aside class="txa-about" id="txaAbout">'+waveSvg+
        '<h2>درباره هنرمند</h2><p class="txa-bio clamp" id="txaBio"></p>'+
        '<button class="txa-more" id="txaBioMore" type="button" hidden>مشاهده بیشتر ⌄</button>'+
        '<ul class="txa-facts" id="txaFacts"></ul>'+
      '</aside>'+
    '</div>';

  var $ = function(id){ return document.getElementById(id); };
  var cur = null;                 // {artist, meta, key, followers, album}
  var fa = function(n){ return Number(n).toLocaleString("fa-IR"); };
  var esc = function(v){ return typeof escapeHtml==="function" ? escapeHtml(v) : String(v); };

  function metaFor(name){
    var list = Array.isArray(window.TANINFY_ARTISTS) ? window.TANINFY_ARTISTS : [];
    var k = artistKey(name);
    for(var i=0;i<list.length;i++){
      var e=list[i]; if(!e||!e.name) continue;
      if(artistKey(e.name)===k) return e;
      if(splitArtistNames(e.name).some(function(n){return artistKey(n)===k;})) return e;
    }
    return {};
  }

  /* ----- header ----- */
  function renderStats(){
    var n = cur.artist.songs.length;
    var f = cur.followers==null ? "…" : fa(cur.followers);
    $("txaShuffle").style.display = n ? "" : "none";
    $("txaStats").innerHTML = '<span>'+f+' دنبال‌کننده</span><i></i><span>'+fa(n)+' آهنگ</span>';
    var facts = $("txaFacts");
    var rows = '<li>'+I.note+'<span><b>'+fa(n)+'</b> آهنگ</span></li>'+
      '<li>'+I.users+'<span><b>'+f+'</b> دنبال‌کننده</span></li>';
    if(cur.meta.since) rows += '<li>'+I.cal+'<span>از <b>'+esc(String(cur.meta.since).replace(/\d/g,function(d){return "۰۱۲۳۴۵۶۷۸۹"[d];}))+'</b></span></li>';
    facts.innerHTML = rows;
  }
  function renderFollow(){
    var on = isFavoriteArtist(cur.artist.name);
    var b = $("txaFollow");
    b.classList.toggle("is-following", on);
    b.innerHTML = on ? 'دنبال شده '+I.check : 'دنبال کردن '+I.plus;
  }
  async function refreshCount(){
    var key = cur.key;
    try{
      await window.txFollowersReady;
      var n = await window.txFollowers.count(key);
      if(cur && cur.key===key){ cur.followers = n; renderStats(); }
    }catch(e){
      console.warn("Follower count unavailable.", e);
      if(cur && cur.key===key){ cur.followers = cur.followers==null ? 0 : cur.followers; renderStats(); }
    }
  }

  /* ----- songs ----- */
  function songList(){
    var all = cur.album ? cur.album.songs : cur.artist.songs;
    return all.filter(function(x){ return x && x.song; });
  }
  function renderSongs(){
    var list = songList(), ctx = list.map(function(x){return x.index;});
    var head = '<div class="txa-sec-head"><h2>آهنگ‌ها</h2><span class="txa-count">'+fa(list.length)+' آهنگ</span>'+
      (cur.album ? '<button type="button" class="txa-chip" id="txaChip">آلبوم: '+esc(cur.album.name)+' <b>×</b></button>' : '')+'</div>';
    if(!list.length){ $("txaPaneSongs").innerHTML = head+'<div class="txa-empty">هنوز آهنگی برای این هنرمند اضافه نشده.</div>'; return; }
    $("txaPaneSongs").innerHTML = head+'<div class="txa-songs">'+list.map(function(x){
      var s=x.song;
      return '<article class="txa-song" tabindex="0" role="button" data-index="'+x.index+'" aria-label="پخش '+esc(s.title||"آهنگ")+'">'+
        '<img src="'+esc(s.cover||"")+'" alt="" loading="lazy"><div class="txa-song-shade"></div>'+
        '<span class="txa-song-play">'+I.play+'</span>'+
        '<div class="txa-song-meta"><strong>'+esc(s.title||"بدون نام")+'</strong><span>'+esc(s.artist||cur.artist.name)+'</span></div>'+
        '<button type="button" class="txa-dots" aria-label="گزینه‌ها">'+I.dots+'</button></article>';
    }).join("")+'</div>';
    $("txaPaneSongs").dataset.ctx = JSON.stringify(ctx);
    $("txaChip")?.addEventListener("click", function(){ cur.album=null; renderSongs(); });
    updatePlaying();
  }
  function updatePlaying(){
    root.querySelectorAll(".txa-song").forEach(function(c){
      var idx = Number(c.dataset.index);
      var on = idx===currentTrackIndex && !audioPlayer.paused;
      c.classList.toggle("is-playing", on);
      var p = c.querySelector(".txa-song-play"); if(p) p.innerHTML = on ? I.pause : I.play;
    });
  }
  ["play","pause","ended","loadstart"].forEach(function(e){ audioPlayer.addEventListener(e, updatePlaying); });

  /* ----- albums + playlists ----- */
  function renderAlbums(){
    var al = cur.artist.albums;
    $("txaPaneAlbums").innerHTML = '<div class="txa-sec-head"><h2>آلبوم‌ها</h2><span class="txa-count">'+fa(al.length)+' آلبوم</span></div>'+
      (al.length ? '<div class="txa-tiles">'+al.map(function(a,i){
        return '<button type="button" class="txa-tile" data-album="'+i+'"><img src="'+esc(a.cover||"")+'" alt="" loading="lazy"><strong>'+esc(a.name)+'</strong><span>'+fa(a.songs.length)+' آهنگ</span></button>';
      }).join("")+'</div>' : '<div class="txa-empty">آلبومی ثبت نشده.</div>');
  }
  function artistPlaylists(){
    var k = artistKey(cur.artist.name);
    return getTaninfyPlaylists().filter(function(pl){
      return (Array.isArray(pl.songs)?pl.songs:[]).some(function(ref){
        var s = getPlaylistSong(ref);
        return s && splitArtistNames(s.artist).some(function(n){return artistKey(n)===k;});
      });
    });
  }
  function renderPlaylists(){
    var pls = artistPlaylists();
    $("txaPanePlaylists").innerHTML = '<div class="txa-sec-head"><h2>پلی‌لیست‌ها</h2><span class="txa-count">'+fa(pls.length)+' پلی‌لیست</span></div>'+
      (pls.length ? '<div class="txa-tiles">'+pls.map(function(pl,i){
        var songs=(pl.songs||[]).map(getPlaylistSong).filter(Boolean);
        var cover = playlistCover(pl,songs);
        return '<button type="button" class="txa-tile" data-pl="'+i+'">'+(cover?'<img src="'+esc(cover)+'" alt="" loading="lazy">':'<div class="txa-tile-ph">♫</div>')+
          '<strong>'+esc(pl.name||"Playlist")+'</strong><span>'+fa(songs.length)+' آهنگ</span></button>';
      }).join("")+'</div>' : '<div class="txa-empty">این هنرمند هنوز در پلی‌لیستی نیست.</div>');
    $("txaPanePlaylists")._pls = pls;
  }

  /* ----- tabs ----- */
  function setTab(t){
    $("txaBody").dataset.tab = t;
    root.querySelectorAll(".txa-tab").forEach(function(b){ b.classList.toggle("active", b.dataset.tab===t); });
    if(t==="albums") renderAlbums();
    if(t==="playlists") renderPlaylists();
    root.scrollTo({top: Math.max(0, $("txaTabs").offsetTop - 70), behavior:"smooth"});
  }
  $("txaTabs").addEventListener("click", function(e){
    var b = e.target.closest(".txa-tab"); if(b) setTab(b.dataset.tab);
  });

  /* ----- open ----- */
  function openArtist(name, addHistory){
    if(addHistory===undefined) addHistory = true;
    var artist = getArtists().find(function(a){ return artistKey(a.name)===artistKey(name); });
    if(!artist) return;
    var meta = metaFor(artist.name);
    cur = { artist:artist, meta:meta, key:fKey(artist.name), followers:null, album:null };

    var avatar = artist.image || meta.image || "";
    var cover = meta.cover || "";
    var coverEl = $("txaCover");
    coverEl.classList.toggle("is-fallback", !cover);
    coverEl.removeAttribute("src");
    var cSrc = cover || avatar || (artist.songs[0] && artist.songs[0].song.cover) || "";
    if(cSrc) coverEl.src = cSrc;
    var av = $("txaAvatar"); av.removeAttribute("src");
    var aSrc = avatar || (artist.songs[0] && artist.songs[0].song.cover) || "";
    if(aSrc) av.src = aSrc; av.alt = artist.name;

    $("txaName").textContent = artist.name;
    $("txaBadge").hidden = !meta.verified;
    $("txaTag").textContent = meta.tagline || meta.genre || artist.genre || "";
    $("txaTag").style.display = $("txaTag").textContent ? "" : "none";

    var bio = meta.bio || "";
    var bioEl = $("txaBio");
    bioEl.textContent = bio || "هنوز توضیحی برای این هنرمند ثبت نشده است.";
    bioEl.classList.add("clamp");
    var moreBtn = $("txaBioMore"); moreBtn.hidden = bio.length < 140; moreBtn.textContent = "مشاهده بیشتر ⌄";

    renderStats(); renderFollow(); renderSongs();
    setTab("songs");
    root.scrollTop = 0;

    root.classList.add("active");
    root.setAttribute("aria-hidden","false");
    if(typeof searchSuggestions!=="undefined") searchSuggestions.classList.remove("active");
    if(addHistory) history.pushState({taninfy:true,artist:artist.name},"","#artist-"+encodeURIComponent(artist.name));
    refreshCount();
  }
  window.openArtistProfile = openArtist;

  /* ----- events ----- */
  $("txaBack").addEventListener("click", function(){ closeArtistProfile(true); });
  $("txaBioMore").addEventListener("click", function(){
    var c = $("txaBio").classList.toggle("clamp");
    this.textContent = c ? "مشاهده بیشتر ⌄" : "کمتر ⌃";
  });

  $("txaFollow").addEventListener("click", async function(){
    if(!cur) return;
    var btn = this, a = cur.artist, key = cur.key;
    btn.disabled = true;
    var before = isFavoriteArtist(a.name);
    var ok = await toggleFavoriteArtist({ name:a.name, image:a.image||"" });
    if(!ok){ btn.disabled = false; closeArtistProfile(false); return; }   // not signed in → login page opens
    var after = isFavoriteArtist(a.name);
    if(cur && cur.key===key){
      renderFollow();
      if(after!==before && cur.followers!=null){ cur.followers = Math.max(0, cur.followers + (after?1:-1)); renderStats(); }
    }
    try{ await window.__txSyncP; }catch(e){}
    if(cur && cur.key===key) await refreshCount();
    btn.disabled = false;
    if(typeof showSuccessCheck==="function") showSuccessCheck(after ? "دنبال شد" : "دنبال کردن لغو شد");
  });

  /* shuffle play: only this artist's songs */
  $("txaShuffle").addEventListener("click", function(){
    if(!cur) return;
    var ctx = [];
    cur.artist.songs.forEach(function(x){ if(x && x.song && ctx.indexOf(x.index)<0) ctx.push(x.index); });
    if(!ctx.length) return;
    var pick = ctx[Math.floor(Math.random()*ctx.length)];
    setPlayerTrack(pick, true, ctx);          // queue = this artist's songs only
    playbackMode = 1; applyPlaybackMode();    // shuffle on, rebuilt from the artist's queue
    if(typeof showSuccessCheck==="function") showSuccessCheck("پخش تصادفی: "+cur.artist.name);
  });

  $("txaShare").addEventListener("click", async function(){
    if(!cur) return;
    var u = new URL(location.href); u.search=""; u.hash = "artist-"+encodeURIComponent(cur.artist.name);
    var url = u.toString();
    try{
      if(navigator.share){ await navigator.share({title:cur.artist.name+" · Taninfy", url:url}); return; }
      await navigator.clipboard.writeText(url);
      if(typeof showSuccessCheck==="function") showSuccessCheck("لینک پروفایل کپی شد");
    }catch(e){}
  });

  $("txaPaneAlbums").addEventListener("click", function(e){
    var t = e.target.closest(".txa-tile"); if(!t) return;
    cur.album = cur.artist.albums[Number(t.dataset.album)] || null;
    renderSongs(); setTab("songs");
  });
  $("txaPanePlaylists").addEventListener("click", function(e){
    var t = e.target.closest(".txa-tile"); if(!t) return;
    var pl = ($("txaPanePlaylists")._pls||[])[Number(t.dataset.pl)]; if(!pl) return;
    closeArtistProfile(false);
    openTaninfyPlaylist(pl);
  });

  /* song cards + ⋮ menu */
  var menuEl = null;
  function closeMenu(){ if(menuEl){ menuEl.remove(); menuEl=null; } }
  async function toggleSongFav(idx){
    var s = songCatalog[idx]; if(!s) return;
    if(window.taninfyAuthReady) await window.taninfyAuthReady;
    if(!window.taninfyCurrentUser){
      var st=$("loginStatus"); if(st) st.textContent="برای لایک کردن آهنگ، اول باید در Taninfy ثبت‌نام کنی.";
      closeArtistProfile(false); showPage("login"); return;
    }
    var i = favorites.findIndex(function(f){ return f.songId===s.id || (f.title===s.title && f.artist===s.artist); });
    if(i>=0) favorites.splice(i,1);
    else favorites.push({ songId:s.id||String(idx), title:s.title||"بدون نام", artist:s.artist||"هنرمند نامشخص" });
    saveFavorites(); renderFavorites(); syncHearts();
    if(typeof showSuccessCheck==="function") showSuccessCheck(i>=0 ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
  }
  async function copySongLink(idx){
    var s = songCatalog[idx]; if(!s) return;
    var u = new URL(location.href); u.hash=""; u.search=""; u.searchParams.set("song", s.id!=null ? s.id : idx);
    try{ await navigator.clipboard.writeText(u.toString()); if(typeof showSuccessCheck==="function") showSuccessCheck("لینک آهنگ کپی شد"); }
    catch(e){ window.prompt("لینک آهنگ را کپی کن:", u.toString()); }
  }
  function openMenu(btn, idx){
    closeMenu();
    var s = songCatalog[idx]; if(!s) return;
    var isFav = favorites.some(function(f){ return f.songId===s.id || (f.title===s.title && f.artist===s.artist); });
    menuEl = document.createElement("div"); menuEl.className="txa-menu"; menuEl.setAttribute("role","menu");
    menuEl.innerHTML = '<button type="button" data-a="fav">'+I.heart+'<span>'+(isFav?"حذف از علاقه‌مندی‌ها":"افزودن به علاقه‌مندی‌ها")+'</span></button>'+
                       '<button type="button" data-a="link">'+I.link+'<span>کپی لینک آهنگ</span></button>';
    document.body.appendChild(menuEl);
    var r = btn.getBoundingClientRect(), w = menuEl.offsetWidth, h = menuEl.offsetHeight;
    menuEl.style.left = Math.max(8, Math.min(innerWidth-w-8, r.right-w)) + "px";
    menuEl.style.top  = (r.bottom+h+12 > innerHeight ? Math.max(8, r.top-h-6) : r.bottom+6) + "px";
    menuEl.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      var a = b.dataset.a; closeMenu();
      if(a==="fav") toggleSongFav(idx); else copySongLink(idx);
    });
  }
  document.addEventListener("click", function(e){ if(menuEl && !menuEl.contains(e.target) && !e.target.closest(".txa-dots")) closeMenu(); });
  root.addEventListener("scroll", closeMenu, {passive:true});

  function playCard(card){
    var idx = Number(card.dataset.index); if(!songCatalog[idx]) return;
    var ctx=[]; try{ ctx = JSON.parse($("txaPaneSongs").dataset.ctx||"[]"); }catch(e){}
    if(currentTrackIndex===idx && !audioPlayer.paused){ userPaused=true; audioPlayer.pause(); return; }
    if(currentTrackIndex===idx && audioPlayer.paused){ audioPlayer.play().catch(function(){}); return; }
    setPlayerTrack(idx, true, ctx.length ? ctx : null);
  }
  $("txaPaneSongs").addEventListener("click", function(e){
    var d = e.target.closest(".txa-dots");
    var card = e.target.closest(".txa-song"); if(!card) return;
    if(d){ e.stopPropagation(); openMenu(d, Number(card.dataset.index)); return; }
    playCard(card);
  });
  $("txaPaneSongs").addEventListener("keydown", function(e){
    if(e.key!=="Enter" && e.key!==" ") return;
    var card = e.target.closest(".txa-song"); if(!card || e.target.closest(".txa-dots")) return;
    e.preventDefault(); playCard(card);
  });

  /* body class (lifts the mini-player above the overlay) */
  new MutationObserver(function(){ document.body.classList.toggle("txa-open", root.classList.contains("active")); closeMenu(); })
    .observe(root,{attributes:true,attributeFilter:["class"]});

  /* deep link: index.html#artist-Name */
  window.addEventListener("load", function(){
    var m = location.hash.match(/^#artist-(.+)$/);
    if(m){ try{ openArtist(decodeURIComponent(m[1]), false); }catch(e){} }
  });
})();
</script>

<script type="module" id="txaFirebase">
import { getApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getFirestore, doc, setDoc, deleteDoc, collection, getCountFromServer }
  from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

const db = getFirestore(getApp());

/* One tiny document per (artist, follower): artistFollowers/{artist}/users/{uid}.
   The follower number on the page is simply the count of those documents, so it
   can never drift, and following twice can never count twice. */
window.txFollowers = {
  async count(key){
    const snap = await getCountFromServer(collection(db, "artistFollowers", key, "users"));
    return snap.data().count;
  },
  async set(key, uid, on){
    const ref = doc(db, "artistFollowers", key, "users", uid);
    if(on) await setDoc(ref, { uid, at: Date.now() });
    else await deleteDoc(ref);
  }
};
window.__txFRes && window.__txFRes();
</script>
<!-- ====================== END TANINFY ARTIST PAGE ====================== -->

<!-- ====================== END TANINFY BUTTON POLISH ====================== -->

<style id="exploreRedesign">
/* =====================================================================
   TANINFY — EXPLORE REDESIGN  (matches the reference screenshot)
   Additive layer. To revert: delete this <style> + the matching <script>
   and restore your old #page-home markup.
   Colors follow --pink / --wine2, so the accent picker in Settings works.
====================================================================== */
#page-home.page{padding-top:10px}
.ex-wrap{
  --ex-pink:var(--pink,#d5a0ad);
  --ex-wine:#841a38; /* fixed wine: Settings overwrites --wine2 with the accent colour */
  --ex-deep:color-mix(in srgb,var(--ex-wine) 38%,#0a0507);
  --ex-text:#f8f1f3;
  --ex-muted:#a3949b;
  --ex-line:rgba(255,255,255,.09);
  padding-bottom:150px;
}
.ex-wrap button{font-family:inherit}

/* ---------- header: search + "Explore." ---------- */
.ex-head{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:6px 0 26px}
.ex-title{
  margin:0;direction:ltr;color:var(--ex-text);font-weight:400;font-style:italic;
  font-family:"Instrument Serif",Georgia,"Times New Roman",serif;
  font-size:clamp(46px,5.2vw,72px);line-height:1;letter-spacing:-.025em;
}
.ex-title span{color:var(--ex-pink)}
.ex-search{
  width:min(460px,100%);height:56px;padding:0 22px;border-radius:999px;cursor:text;
  display:flex;align-items:center;justify-content:flex-start;gap:12px;
  border:1px solid var(--ex-line);background:rgba(255,255,255,.035);color:#8f8086;
  font-size:14px;transition:border-color .2s,background .2s;
}
.ex-search:hover{border-color:color-mix(in srgb,var(--ex-pink) 45%,transparent);background:rgba(255,255,255,.055)}
.ex-search svg{width:21px;height:21px;flex:none;fill:none;stroke:var(--ex-pink);stroke-width:2;stroke-linecap:round}

/* ---------- mood chips ---------- */
.ex-moods{display:flex;align-items:center;gap:14px;margin:0 0 26px;overflow-x:auto;scrollbar-width:none;padding:2px 1px}
.ex-moods::-webkit-scrollbar{display:none}
.ex-moods-label{color:var(--ex-muted);font-size:16px;white-space:nowrap;margin-inline-end:4px}
.ex-chip{
  flex:none;padding:12px 30px;border-radius:999px;cursor:pointer;
  border:1px solid rgba(255,255,255,.13);background:transparent;color:#f3e9ec;
  font-size:15px;font-weight:600;transition:background .25s,color .25s,border-color .25s,transform .2s;
}
.ex-chip:hover{border-color:var(--ex-pink);transform:translateY(-1px)}
.ex-chip.active{background:var(--ex-pink);border-color:var(--ex-pink);color:#3a0b17}

/* ---------- hero ---------- */
.ex-hero{
  --hero-bg:color-mix(in srgb,var(--ex-wine) 66%,#0b0709);
  position:relative;isolation:isolate;overflow:hidden;
  min-height:clamp(400px,34vw,567px);margin-bottom:60px;
  display:flex;align-items:center;justify-content:flex-start;
  padding:0 clamp(28px,4.6vw,70px);border-radius:48px;
  background-color:var(--hero-bg);
  background-image:radial-gradient(60% 90% at 88% 12%,rgba(255,255,255,.055),transparent 70%);
  transition:background-color .7s ease;
}
.ex-hero[data-mood="calm"]{--hero-bg:color-mix(in srgb,var(--ex-wine) 40%,#0b0709)}
.ex-hero[data-mood="energy"]{--hero-bg:color-mix(in srgb,var(--ex-wine) 86%,#0b0709)}
.ex-hero[data-mood="nostalgia"]{--hero-bg:color-mix(in srgb,var(--ex-wine) 52%,#120709)}

.ex-disc{position:absolute;left:-5.4%;top:1%;height:98%;aspect-ratio:1;z-index:0;pointer-events:none}
.ex-vinyl{
  position:relative;width:100%;height:100%;border-radius:50%;
  background:
    radial-gradient(circle at 50% 50%,transparent 0 34%,rgba(255,255,255,.0) 34%),
    repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,.055) 0 1px,transparent 1px 5px),
    conic-gradient(from 30deg,#0b0709,#171013 18%,#0b0709 36%,#191114 58%,#0b0709 80%,#171013);
  box-shadow:0 30px 80px rgba(0,0,0,.45);
  animation:exSpin 16s linear infinite;animation-play-state:paused;
}
.ex-vinyl::before{ /* label */
  content:"";position:absolute;left:50%;top:50%;width:42%;aspect-ratio:1;border-radius:50%;
  transform:translate(-50%,-50%);
  background:
    radial-gradient(circle,#090507 0 6.5%,transparent 6.8%),
    conic-gradient(from 20deg,#f4d3dc,#8f1d44,#f7dfe6,#b24a69,#e9b3c3,#7e1738,#f4d3dc);
  box-shadow:0 0 0 2px rgba(255,255,255,.05);
}
.ex-hero.is-on .ex-vinyl{animation-play-state:running}
@keyframes exSpin{to{transform:rotate(360deg)}}

.ex-hero-body{position:relative;z-index:2;max-width:min(580px,54%);display:flex;flex-direction:column;align-items:flex-start}
.ex-hero-tag{
  padding:10px 20px;border-radius:999px;font-size:14px;color:#f0dfe4;
  border:1px solid color-mix(in srgb,var(--ex-pink) 38%,transparent);
}
.ex-hero h2{
  margin:34px 0 16px;color:#fff;font-weight:900;line-height:1.12;
  font-size:clamp(54px,7.6vw,114px);letter-spacing:-.02em;
}
.ex-hero p{margin:0;font-size:clamp(15px,1.4vw,20px);color:rgba(255,240,244,.86);line-height:1.9}
.ex-hero-actions{display:flex;align-items:center;gap:28px;margin-top:38px}
.ex-hero-btn{
  min-width:170px;height:74px;padding:0 44px;border:0;border-radius:999px;cursor:pointer;
  background:#f7eff1;color:#4b0f20;font-size:20px;font-weight:700;
  box-shadow:0 14px 34px rgba(0,0,0,.28);transition:transform .2s,box-shadow .2s;
}
.ex-hero-btn:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 18px 40px rgba(0,0,0,.36)}
.ex-bars{display:flex;align-items:center;gap:7px;height:54px}
.ex-bars i{
  display:block;width:4px;height:100%;border-radius:4px;transform-origin:center;
  background:linear-gradient(#f6dce4,#dfa2b5);
  transform:scaleY(var(--s,1));
}
.ex-hero.is-on .ex-bars i{animation:exBar 1.1s ease-in-out infinite alternate;animation-delay:calc(var(--d,0)*-.11s)}
@keyframes exBar{0%{transform:scaleY(.28)}100%{transform:scaleY(1)}}

/* ---------- section headings ---------- */
.ex-h{margin:0;color:var(--ex-text);font-size:clamp(26px,2.6vw,38px);font-weight:800;letter-spacing:-.01em}
.ex-sec .ex-h{margin-bottom:26px}

/* ---------- "برای هر لحظه" cards ---------- */
.ex-cards{display:grid;grid-template-columns:1.78fr 1fr 1fr;gap:22px;height:clamp(300px,30vw,415px)}
.ex-card{
  position:relative;display:block;padding:0;border:0;overflow:hidden;cursor:pointer;
  border-radius:38px;text-align:right;color:#fff;transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s;
}
.ex-card:hover{transform:translateY(-6px);box-shadow:0 26px 60px -20px rgba(0,0,0,.8)}
.ex-card strong{display:block;font-weight:800;line-height:1.2}
.ex-card small{display:block;margin-top:8px;font-size:15px;opacity:.78}

.ex-card.v-wide{background:color-mix(in srgb,var(--ex-wine) 16%,#0a0507);border:1px solid var(--ex-line)}
.ex-card.v-wide i{position:absolute;left:25%;top:30%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%)}
.ex-card.v-wide .c1{height:128%;background:color-mix(in srgb,var(--ex-wine) 42%,#0a0507)}
.ex-card.v-wide .c2{height:82%;background:var(--ex-wine)}
.ex-card.v-wide .c3{height:44%;background:var(--ex-pink)}
.ex-card.v-wide .ex-txt{position:absolute;right:38px;bottom:34px}
.ex-card.v-wide strong{font-size:clamp(28px,3vw,46px)}

.ex-card.v-arch{
  border-radius:999px 999px 38px 38px;
  background:repeating-linear-gradient(-23deg,var(--ex-wine) 0 54px,color-mix(in srgb,var(--ex-wine) 52%,#0a0507) 54px 108px);
}
.ex-card.v-arch .ex-txt{
  position:absolute;inset:auto 24px 24px 24px;padding:24px 28px;border-radius:30px;background:#050304;
}
.ex-card.v-arch strong{font-size:clamp(20px,1.9vw,28px)}
.ex-card.v-arch small{color:#b3a4aa;font-size:14px;opacity:1}

.ex-card.v-note{background:var(--ex-pink);color:#4b0f20}
.ex-card.v-note svg{position:absolute;left:-6%;top:-6%;width:84%;fill:var(--ex-wine)}
.ex-card.v-note .ex-txt{position:absolute;right:30px;bottom:30px}
.ex-card.v-note strong{font-size:clamp(26px,2.5vw,38px)}
.ex-card.v-note small{opacity:.8}

/* ---------- hot list + genres ---------- */
.ex-split{display:grid;grid-template-columns:1.62fr 1fr;gap:56px;margin-top:72px;align-items:start}
.ex-hot{
  scroll-margin-top:90px;padding:36px 26px 26px;border-radius:42px;
  border:1px solid var(--ex-line);
  background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.012));
}
.ex-hot-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 22px 24px}
.ex-hot-head .ex-h{font-size:clamp(24px,2.3vw,34px)}
.ex-clear{
  padding:8px 16px;border-radius:999px;cursor:pointer;font-size:13px;white-space:nowrap;
  border:1px solid color-mix(in srgb,var(--ex-pink) 40%,transparent);background:transparent;color:var(--ex-pink);
}
.ex-clear:hover{background:color-mix(in srgb,var(--ex-pink) 14%,transparent)}
.ex-clear[hidden]{display:none}

.ex-row{
  display:grid;grid-template-columns:62px 80px minmax(0,1fr) auto auto;align-items:center;gap:20px;
  margin-bottom:12px;padding:12px 20px 12px 24px;border-radius:28px;cursor:pointer;outline:0;
  border:1px solid rgba(255,255,255,.06);background:rgba(255,255,255,.02);
  transition:background .2s,border-color .2s,transform .2s;
}
.ex-row:hover,.ex-row:focus-visible{background:rgba(255,255,255,.05);border-color:color-mix(in srgb,var(--ex-pink) 30%,transparent)}
.ex-row.is-current{border-color:color-mix(in srgb,var(--ex-pink) 45%,transparent);background:color-mix(in srgb,var(--ex-wine) 18%,transparent)}
.ex-row.is-current .ex-info strong{color:var(--ex-pink)}
.ex-row.is-current .ex-rank{-webkit-text-stroke-color:#fff}
.ex-rank{
  text-align:center;font-size:56px;font-weight:300;line-height:1;color:transparent;
  -webkit-text-stroke:1.6px var(--ex-pink);transition:-webkit-text-stroke-color .2s;
}
.ex-cover{
  position:relative;display:block;width:80px;height:80px;border-radius:21px;overflow:hidden;
  background:linear-gradient(145deg,var(--ex-wine),#14090d);box-shadow:0 8px 22px rgba(0,0,0,.4);
}
.ex-cover img{width:100%;height:100%;object-fit:cover;display:block}
.ex-cover::after{ /* play glyph on hover / equalizer when playing */
  content:"";position:absolute;inset:0;opacity:0;transition:opacity .2s;
  background:rgba(8,4,6,.5) center/26px no-repeat url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'><path d='M7 4.6v14.8a.7.7 0 0 0 1.07.6l11.6-7.4a.7.7 0 0 0 0-1.2L8.07 4a.7.7 0 0 0-1.07.6z'/></svg>");
}
.ex-row:hover .ex-cover::after{opacity:1}
.ex-row.is-playing .ex-cover::after{
  opacity:1;
  background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'><rect x='5' y='3' width='5' height='18' rx='1.2'/><rect x='14' y='3' width='5' height='18' rx='1.2'/></svg>");
}
.ex-info{min-width:0}
.ex-info strong{display:block;color:var(--ex-text);font-size:clamp(16px,1.4vw,20px);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ex-info span{display:block;margin-top:3px;color:var(--ex-muted);font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ex-dur{min-width:44px;text-align:center;color:var(--ex-muted);font-size:15px;font-variant-numeric:tabular-nums}
.ex-heart{
  width:56px;height:56px;border-radius:50%;cursor:pointer;display:grid;place-items:center;
  border:1px solid rgba(255,255,255,.18);background:transparent;color:#fff;font-size:20px;line-height:1;
  transition:background .2s,border-color .2s,transform .2s;
}
.ex-heart:hover{transform:scale(1.08);border-color:var(--ex-pink)}
.ex-heart.active{background:var(--ex-wine);border-color:var(--ex-wine)}
.ex-empty{padding:40px 10px;text-align:center;color:var(--ex-muted)}
.ex-more{
  display:block;margin:16px auto 6px;padding:11px 30px;border-radius:999px;cursor:pointer;font-size:14px;
  border:1px solid rgba(255,255,255,.14);background:transparent;color:var(--ex-pink);transition:background .2s;
}
.ex-more:hover{background:rgba(255,255,255,.05)}
.ex-more[hidden]{display:none}

.ex-genres .ex-h{margin-bottom:30px}
.ex-genre-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.ex-genre{
  position:relative;height:clamp(130px,12.4vw,181px);padding:0 26px 22px;cursor:pointer;
  display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:right;
  border:1px solid transparent;color:#fff;border-radius:28px;
  transition:transform .25s cubic-bezier(.2,.7,.2,1),outline-color .2s;
  outline:2px solid transparent;outline-offset:4px;
}
.ex-genre:hover{transform:translateY(-4px)}
.ex-genre strong{font-size:clamp(24px,2.2vw,32px);font-weight:800;line-height:1.2}
.ex-genre small{margin-top:3px;font-size:13px;opacity:.75}
.ex-genre.g-pop{background:var(--ex-wine);border-radius:88px 28px 28px 28px}
.ex-genre.g-rap{background:#110c0f;border-color:var(--ex-line)}
.ex-genre.g-trad{background:var(--ex-pink);color:#4b0f20;border-radius:28px 28px 28px 28px}
.ex-genre.g-inst{background:color-mix(in srgb,var(--ex-wine) 48%,#0a0507);border-radius:28px 28px 88px 28px}
.ex-genre.active{outline-color:#fff4f7}
.ex-genre.active::after{
  content:"✓";position:absolute;top:16px;left:18px;width:30px;height:30px;border-radius:50%;
  display:grid;place-items:center;font-size:16px;font-weight:700;background:#fff4f7;color:#4b0f20;
}

/* ---------- extra sections kept from the old page (artists + all songs) ---------- */
#page-home .home-artists,#page-home .tracks{margin-top:72px!important}

/* ---------- mini player, sidebar, topbar (to match the reference) ---------- */
.player{
  height:84px!important;border-radius:28px!important;border:1px solid rgba(255,255,255,.1)!important;
  background:linear-gradient(135deg,rgba(24,15,20,.93),rgba(9,6,8,.95))!important;
}
.player-inner{height:84px!important}
.player-controls{gap:26px!important}
.player-controls .play-main{
  width:60px!important;height:60px!important;min-width:60px!important;border:0!important;
  background:radial-gradient(circle at 35% 25%,#f0508a,#b01c52 58%,#7e1239)!important;
  box-shadow:0 0 0 6px rgba(214,48,104,.13),0 10px 30px rgba(214,48,104,.38)!important;
}
.mini-player-cover{width:54px!important;height:54px!important;min-width:54px!important}
.now-playing strong{font-size:15px!important;font-weight:700}
.now-playing span{font-size:12px!important}
.player-label{letter-spacing:2.5px!important;opacity:.55!important}
.sidebar-nav a.active{background:rgba(255,255,255,.07)!important;color:var(--ex-pink,#d5a0ad)!important}
.sidebar-nav a.active span{color:var(--ex-pink,#d5a0ad)}
body:not(.light-theme) .topbar{
  background:linear-gradient(to bottom,rgba(8,7,8,.9),rgba(8,7,8,0))!important;
  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
}
.topbar::after{display:none!important}

/* ---------- light theme ---------- */
body.light-theme .ex-wrap{--ex-text:#34232a;--ex-muted:#796b71;--ex-line:rgba(74,35,49,.14)}
body.light-theme .ex-search{background:#fff;color:#796b71;border-color:rgba(74,35,49,.16)}
body.light-theme .ex-chip{color:#34232a;border-color:rgba(74,35,49,.2)}
body.light-theme .ex-chip.active{color:#3a0b17;border-color:var(--ex-pink)}
body.light-theme .ex-hot{background:#fff;border-color:rgba(74,35,49,.12)}
body.light-theme .ex-row{background:#fbf6f8;border-color:rgba(74,35,49,.1)}
body.light-theme .ex-heart{color:#34232a;border-color:rgba(74,35,49,.25)}
body.light-theme .ex-heart.active{color:#fff}
body.light-theme .ex-genre.g-rap{background:#fff;color:#34232a}
body.light-theme .ex-card.v-arch small{color:#b3a4aa}

/* ---------- responsive ---------- */
@media(max-width:1000px){
  .ex-split{grid-template-columns:1fr;gap:44px;margin-top:56px}
  .ex-genre{height:150px}
  .ex-cards{grid-template-columns:1fr 1fr;grid-auto-rows:260px;height:auto}
  .ex-card.v-wide{grid-column:1/-1}
  .ex-hero-body{max-width:62%}
}
@media(max-width:650px){
  .ex-head{flex-wrap:wrap;gap:14px;margin-bottom:18px}
  .ex-title{font-size:46px}
  .ex-search{height:50px;width:100%}
  .ex-moods{gap:10px;margin-bottom:20px}
  .ex-chip{padding:10px 22px;font-size:14px}
  .ex-moods-label{font-size:14px}
  .ex-hero{min-height:430px;padding:0 24px;border-radius:34px;margin-bottom:44px}
  .ex-hero-body{max-width:100%}
  .ex-disc{left:-46%;top:auto;bottom:-12%;height:78%;opacity:.5}
  .ex-hero h2{font-size:56px;margin:24px 0 12px}
  .ex-hero-actions{gap:16px;margin-top:26px}
  .ex-hero-btn{height:58px;min-width:130px;padding:0 30px;font-size:17px}
  .ex-bars{height:40px;gap:5px}
  .ex-cards{grid-auto-rows:220px;gap:14px}
  .ex-card{border-radius:28px}
  .ex-card.v-arch{border-radius:999px 999px 28px 28px}
  .ex-card.v-arch .ex-txt{inset:auto 12px 12px 12px;padding:16px 18px;border-radius:22px}
  .ex-card.v-wide .ex-txt{right:24px;bottom:22px}
  .ex-card.v-note .ex-txt{right:20px;bottom:20px}
  .ex-hot{padding:24px 12px 16px;border-radius:30px}
  .ex-hot-head{margin:0 10px 18px}
  .ex-row{grid-template-columns:34px 58px minmax(0,1fr) auto auto;gap:11px;padding:10px 12px;border-radius:22px}
  .ex-rank{font-size:34px}
  .ex-cover{width:58px;height:58px;border-radius:16px}
  .ex-info span{font-size:12px}
  .ex-dur{display:none}
  .ex-heart{width:44px;height:44px;font-size:17px}
  .ex-genre-grid{gap:14px}
  .ex-genre{height:120px;padding:0 18px 16px;border-radius:22px}
  .ex-genre.g-pop{border-radius:60px 22px 22px 22px}
  .ex-genre.g-inst{border-radius:22px 22px 60px 22px}
  .player{height:70px!important;border-radius:22px!important}
  .player-inner{height:70px!important}
  .player-controls .play-main{width:46px!important;height:46px!important;min-width:46px!important}
  .player-controls{gap:14px!important}
  .mini-player-cover{width:44px!important;height:44px!important;min-width:44px!important}
}

</style>

<script id="exploreRedesignScript">
/* =====================================================================
   TANINFY — EXPLORE REDESIGN SCRIPT
   Reads everything from your existing globals (songCatalog, setPlayerTrack,
   favorites, ...). Songs come from songs.js, so no data is duplicated here.
====================================================================== */
(function () {
  "use strict";
  if (window.__exploreRedesign) return;
  window.__exploreRedesign = true;

  const $ = id => document.getElementById(id);
  const catalog = (typeof songCatalog !== "undefined" && Array.isArray(songCatalog)) ? songCatalog : [];
  const audio = $("audioPlayer");
  const norm = s => String(s || "").trim().toLowerCase();
  const fa = n => Number(n).toLocaleString("fa-IR");
  const faStr = s => String(s).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);

  /* songs without title/src (the empty placeholders at the end of songs.js) are skipped */
  const allIdx = catalog.map((_, i) => i).filter(i => catalog[i] && catalog[i].title && catalog[i].src);

  /* ---------- seeded shuffle: the "weekly" order is stable for the whole week ---------- */
  function mulberry32(a) {
    return function () {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function shuffle(arr, rnd) {
    const a = [...arr], r = rnd || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const now = new Date();
  const weekSeed = now.getFullYear() * 100 + Math.floor((now - new Date(now.getFullYear(), 0, 1)) / (7 * 864e5));

  /* =====================================================================
     GENRES  — edit this list to add / rename genres.
     `match` = the exact genre names used in songs.js.
  ===================================================================== */
  const GENRES = [
    { key: "pop",  label: "پاپ",    cls: "g-pop",  match: ["Pop", "Pop Rock", "Synth-pop", "Dream Pop"] },
    { key: "rap",  label: "رپ",     cls: "g-rap",  match: ["Hip-Hop"] },
    { key: "trad", label: "سنتی",   cls: "g-trad", match: ["Traditional"] },
    { key: "inst", label: "بی‌کلام", cls: "g-inst", match: ["New Age", "Classical", "Soundtrack"] }
  ];
  GENRES.forEach(g => {
    g.set = new Set(g.match.map(norm));
    g.idx = allIdx.filter(i => g.set.has(norm(catalog[i].genre)));
  });

  /* =====================================================================
     MOODS (chips + hero)
  ===================================================================== */
  const MOODS = {
    night:     { label: "شب‌گردی", title: "شهر خوابه.",       desc: "بیس آروم، خیابون خالی و صدایی که تا صبح همراهته.",       tag: "میکس امشب · ساخته‌شده برای تو",     genres: ["R&B", "Dream Pop", "Synth-pop", "Soul", "Alternative", "Pop"] },
    calm:      { label: "آرامش",   title: "نفس بکش.",         desc: "پیانو، نور کم و سکوتی که دلت می‌خواست.",                    tag: "میکس آرامش · برای شب‌های آروم",     genres: ["New Age", "Classical", "Folk", "Indie Folk", "Jazz", "Soundtrack"] },
    energy:    { label: "انرژی",   title: "صداشو زیاد کن.",   desc: "ریتم تند، بیس سنگین و انرژی برای تمام روز.",                tag: "میکس انرژی · پر از ضرب",           genres: ["Hip-Hop", "Rock", "Pop Rock", "Rock & Roll", "Blues Rock", "Indie Rock", "Progressive Rock"] },
    nostalgia: { label: "دلتنگی",  title: "یادش بخیر.",       desc: "آهنگ‌هایی که یه گوشه از دلت رو پیدا می‌کنن.",              tag: "میکس دلتنگی · خاطره‌های قدیمی",     genres: ["Traditional", "Arabesk", "Soul", "Blues Rock", "Folk", "Pop"] }
  };

  /* round-robin across genres so one big genre (Pop) can't take over a mix */
  function buildMix(genreNames, cap) {
    const groups = genreNames
      .map(name => shuffle(allIdx.filter(i => norm(catalog[i].genre) === norm(name))))
      .filter(g => g.length);
    const out = [];
    for (let round = 0; out.length < cap && groups.some(g => round < g.length); round++) {
      groups.forEach(g => { if (round < g.length && out.length < cap) out.push(g[round]); });
    }
    return out;
  }

  let moodKey = "night";
  let heroQueue = [];

  const hero = $("exHero");
  const heroBtn = $("exHeroBtn");

  function currentIdx() {
    try { return typeof currentTrackIndex === "number" ? currentTrackIndex : -1; } catch (_) { return -1; }
  }
  const isPlaying = () => !!audio && !audio.paused && !audio.ended && currentIdx() >= 0;
  const heroPlaying = () => isPlaying() && heroQueue.includes(currentIdx());

  function renderHero() {
    const m = MOODS[moodKey];
    hero.dataset.mood = moodKey;
    $("exHeroTag").textContent = m.tag;
    $("exHeroTitle").textContent = m.title;
    $("exHeroDesc").textContent = m.desc;
    syncPlaying();
  }

  function setMood(key, userClick) {
    if (!MOODS[key]) return;
    const wasPlayingHero = heroPlaying();
    moodKey = key;
    heroQueue = buildMix(MOODS[key].genres, 40);
    document.querySelectorAll(".ex-chip").forEach(c => {
      const on = c.dataset.mood === key;
      c.classList.toggle("active", on);
      c.setAttribute("aria-selected", on);
    });
    renderHero();
    if (userClick && wasPlayingHero && heroQueue.length) setPlayerTrack(heroQueue[0], true, heroQueue);
  }

  heroBtn.addEventListener("click", () => {
    if (!heroQueue.length) return;
    const cur = currentIdx();
    if (cur >= 0 && heroQueue.includes(cur)) {
      $("mainPlay").click();          // same toggle as the mini-player button
    } else {
      heroQueue = buildMix(MOODS[moodKey].genres, 40);
      setPlayerTrack(heroQueue[0], true, heroQueue);
    }
  });
  document.querySelectorAll(".ex-chip").forEach(c => c.addEventListener("click", () => setMood(c.dataset.mood, true)));

  /* equalizer bars */
  (function () {
    const bars = $("exBars");
    const heights = [.82, .9, 1, .74, .95, .88, 1, .78, .92, .84, 1, .76, .9, .86, .98];
    heights.forEach((h, i) => {
      const b = document.createElement("i");
      b.style.setProperty("--s", h);
      b.style.setProperty("--d", i % 7);
      bars.appendChild(b);
    });
  })();

  /* =====================================================================
     "برای هر لحظه" — 3 big cards (your curated playlists, with fallbacks)
  ===================================================================== */
  const NOTE_SVG = '<svg viewBox="0 0 220 220" aria-hidden="true"><polygon points="60,26 172,-6 172,36 60,68"/><rect x="60" y="26" width="14" height="132"/><rect x="158" y="-6" width="14" height="136"/><ellipse cx="42" cy="158" rx="36" ry="27" transform="rotate(-18 42 158)"/><ellipse cx="140" cy="132" rx="36" ry="27" transform="rotate(-18 140 132)"/></svg>';
  const FALLBACK_MIXES = [
    { title: "جاده‌ی شبانه", genres: ["R&B", "Dream Pop", "Synth-pop", "Soul"] },
    { title: "باران و چای",  genres: ["Folk", "Indie Folk", "Jazz", "Soul"] },
    { title: "تمرکز عمیق",   genres: ["New Age", "Classical", "Soundtrack"] }
  ];

  function buildCards() {
    const box = $("exCards");
    box.innerHTML = "";
    const items = [];

    const curated = (typeof getCuratedPlaylists === "function") ? getCuratedPlaylists() : [];
    curated.slice(0, 3).forEach(pl => {
      const n = (Array.isArray(pl.songs) ? pl.songs : [])
        .map(ref => (typeof getPlaylistSong === "function" ? getPlaylistSong(ref) : null)).filter(Boolean).length;
      items.push({ title: pl.name || "پلی‌لیست", count: n, open: () => openTaninfyPlaylist(pl) });
    });
    while (items.length < 3) {
      const f = FALLBACK_MIXES[items.length];
      const q = buildMix(f.genres, 30);
      items.push({ title: f.title, count: q.length, open: () => { if (q.length) setPlayerTrack(q[0], true, q); } });
    }

    const variants = ["v-wide", "v-arch", "v-note"];
    items.forEach((it, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "ex-card " + variants[i];
      let inner = "";
      if (i === 0) inner = '<i class="c1"></i><i class="c2"></i><i class="c3"></i>';
      if (i === 2) inner = NOTE_SVG;
      card.innerHTML = inner + '<span class="ex-txt"><strong></strong><small></small></span>';
      card.querySelector("strong").textContent = it.title;
      card.querySelector("small").textContent = fa(it.count) + " آهنگ";
      card.addEventListener("click", it.open);
      box.appendChild(card);
    });
  }

  /* =====================================================================
     HOT LIST  +  GENRES
     Click a genre  ->  the weekly list shows that genre's songs on top.
  ===================================================================== */
  const MAX_SHOWN = 30, STEP = 5;
  let activeGenre = null;
  let shown = STEP;
  const listCache = {};

  function hotIndices() {
    const key = activeGenre || "all";
    if (listCache[key]) return listCache[key];
    const base = activeGenre ? GENRES.find(g => g.key === activeGenre).idx : allIdx;
    const shuffled = shuffle(base, mulberry32(weekSeed + hash(key)));
    /* songs that have a cover look better in the list, so they go first */
    const out = [...shuffled.filter(i => catalog[i].cover), ...shuffled.filter(i => !catalog[i].cover)];
    return (listCache[key] = out);
  }

  const durCache = new Map();
  function fmtDur(sec) {
    if (!isFinite(sec) || sec <= 0) return "";
    return faStr(Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0"));
  }
  function loadDuration(idx, el) {
    const s = catalog[idx];
    if (!s || !s.src) return;
    if (durCache.has(s.src)) { el.textContent = durCache.get(s.src); return; }
    const fallback = () => { if (!el.textContent) el.textContent = s.language || ""; };
    const a = new Audio();
    a.preload = "metadata";
    const done = () => { a.removeAttribute("src"); try { a.load(); } catch (_) {} };
    a.addEventListener("loadedmetadata", () => {
      const t = fmtDur(a.duration);
      if (t) { durCache.set(s.src, t); el.textContent = t; } else fallback();
      done();
    }, { once: true });
    a.addEventListener("error", () => { fallback(); done(); }, { once: true });
    setTimeout(fallback, 4000);
    a.src = s.src;
  }

  function isFav(idx) {
    const s = catalog[idx];
    if (!s || typeof favorites === "undefined") return false;
    const id = s.id || String(idx);
    return favorites.some(f => f.songId === id || (f.title === s.title && f.artist === s.artist));
  }

  function buildRow(idx, pos) {
    const s = catalog[idx];
    const row = document.createElement("article");
    row.className = "ex-row";
    row.dataset.idx = idx;
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.innerHTML =
      '<span class="ex-rank"></span>' +
      '<span class="ex-cover"><img alt="" loading="lazy" draggable="false"></span>' +
      '<div class="ex-info"><strong></strong><span></span></div>' +
      '<span class="ex-dur"></span>' +
      '<button class="ex-heart" type="button">♥</button>';
    row.querySelector(".ex-rank").textContent = fa(pos + 1);
    const img = row.querySelector("img");
    if (s.cover) { img.src = s.cover; img.addEventListener("error", () => img.remove()); } else img.remove();
    row.querySelector("strong").textContent = s.title || "بدون نام";
    row.querySelector(".ex-info span").textContent = s.artist || "هنرمند نامشخص";
    row.setAttribute("aria-label", "پخش " + (s.title || "آهنگ"));
    const heart = row.querySelector(".ex-heart");
    heart.setAttribute("aria-label", "افزودن به علاقه‌مندی‌ها");
    heart.classList.toggle("active", isFav(idx));
    loadDuration(idx, row.querySelector(".ex-dur"));
    return row;
  }

  function renderList() {
    const list = $("exList");
    const all = hotIndices();
    const slice = all.slice(0, shown);
    list.innerHTML = "";
    if (!slice.length) {
      list.innerHTML = '<p class="ex-empty">آهنگی در این ژانر پیدا نشد.</p>';
    } else {
      slice.forEach((idx, pos) => list.appendChild(buildRow(idx, pos)));
    }
    const g = activeGenre && GENRES.find(x => x.key === activeGenre);
    $("exHotTitle").textContent = g ? "داغ‌ترین‌های " + g.label : "داغ‌ترین‌های هفته";
    $("exClear").hidden = !g;
    $("exMore").hidden = shown >= Math.min(all.length, MAX_SHOWN);
    syncPlaying();
  }

  {
    const list = $("exList");
    list.addEventListener("click", e => {
      const row = e.target.closest(".ex-row");
      if (!row) return;
      const idx = Number(row.dataset.idx);
      if (e.target.closest(".ex-heart")) { toggleFav(idx); return; }
      if (idx === currentIdx() && audio && audio.src) { $("mainPlay").click(); return; }
      setPlayerTrack(idx, true, hotIndices());
    });
    list.addEventListener("keydown", e => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("ex-row")) {
        e.preventDefault();
        e.target.click();
      }
    });
  }

  $("exMore").addEventListener("click", () => { shown = Math.min(shown + STEP, MAX_SHOWN); renderList(); });

  async function toggleFav(idx) {
    const s = catalog[idx];
    if (!s) return;
    if (window.taninfyAuthReady) await window.taninfyAuthReady;
    if (!window.taninfyCurrentUser) {
      const st = $("loginStatus");
      if (st) st.textContent = "برای لایک کردن آهنگ، اول باید در Taninfy ثبت‌نام کنی.";
      if (typeof showPage === "function") showPage("login");
      return;
    }
    const id = s.id || String(idx);
    const at = favorites.findIndex(f => f.songId === id || (f.title === s.title && f.artist === s.artist));
    if (at >= 0) favorites.splice(at, 1);
    else favorites.push({ songId: id, title: s.title, artist: s.artist });
    saveFavorites(); renderFavorites(); syncHearts();
  }

  /* keep my hearts in sync whenever the site re-syncs its own */
  function syncMyHearts() {
    document.querySelectorAll(".ex-row").forEach(r => {
      r.querySelector(".ex-heart").classList.toggle("active", isFav(Number(r.dataset.idx)));
    });
  }
  if (typeof window.syncHearts === "function") {
    const original = window.syncHearts;
    window.syncHearts = function () { original.apply(this, arguments); syncMyHearts(); };
  }

  /* ---------- genres ---------- */
  function renderGenres() {
    const box = $("exGenres");
    box.innerHTML = "";
    GENRES.forEach(g => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ex-genre " + g.cls + (activeGenre === g.key ? " active" : "");
      b.setAttribute("aria-pressed", activeGenre === g.key);
      b.innerHTML = "<strong></strong><small></small>";
      b.querySelector("strong").textContent = g.label;
      b.querySelector("small").textContent = fa(g.idx.length) + " آهنگ";
      b.addEventListener("click", () => selectGenre(activeGenre === g.key ? null : g.key));
      box.appendChild(b);
    });
  }

  /* also float the genre's songs to the top of the big "all songs" grid below */
  function floatInTrackGrid() {
    const tl = $("trackList");
    if (!tl || typeof window.renderTaninfyExplore !== "function") return;
    window.renderTaninfyExplore();                       // fresh grid
    const g = activeGenre && GENRES.find(x => x.key === activeGenre);
    if (g) {
      const rows = [...tl.querySelectorAll(".track")]
        .filter(r => g.set.has(norm((catalog[Number(r.dataset.songIndex)] || {}).genre)));
      rows.reverse().forEach(r => tl.prepend(r));
    }
    if (typeof syncHearts === "function") syncHearts();
  }

  function selectGenre(key) {
    activeGenre = key;
    shown = STEP;
    renderGenres();
    renderList();
    floatInTrackGrid();
    const hot = $("exHot").getBoundingClientRect();
    if (hot.top < 0 || hot.top > window.innerHeight * 0.7) $("exHot").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("exClear").addEventListener("click", () => selectGenre(null));

  /* ---------- playback state -> UI ---------- */
  function syncPlaying() {
    const playing = isPlaying();
    const cur = currentIdx();
    hero.classList.toggle("is-on", playing);
    heroBtn.textContent = heroPlaying() ? "توقف" : "پخش";
    document.querySelectorAll(".ex-row").forEach(r => {
      const same = Number(r.dataset.idx) === cur;
      r.classList.toggle("is-current", same);
      r.classList.toggle("is-playing", same && playing);
    });
  }
  ["loadstart", "play", "playing", "pause", "ended", "emptied"].forEach(ev => audio && audio.addEventListener(ev, syncPlaying));

  /* search box -> your real search page */
  $("exSearchBtn").addEventListener("click", () => {
    if (typeof showPage === "function") showPage("search", true);
    setTimeout(() => { const i = $("topMusicSearch"); if (i) i.focus({ preventScroll: true }); }, 80);
  });

  /* ---------- go ---------- */
  setMood("night", false);
  buildCards();
  renderGenres();
  renderList();
})();

</script>
