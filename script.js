'use strict';
// Image lightbox: enlarge the original images without leaving the portfolio.
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxCaption = document.querySelector('#lightbox-caption');
let previousFocus = null;
document.querySelectorAll('[data-full]').forEach(button => {
  button.addEventListener('click', () => {
    previousFocus = button;
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.querySelector('img').alt;
    lightboxCaption.textContent = button.dataset.caption;
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else window.open(button.dataset.full, '_blank', 'noopener');
  });
});
document.querySelector('#close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => { if (previousFocus) previousFocus.focus(); });

// Browser adaptation of the documented 280 × 360 Processing composition.
function drawComposition(canvas, shade) {
  const ctx = canvas.getContext('2d');
  const gray = Math.round(shade);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 280, 360);
  ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray})`;
  function triangle(ax, ay, bx, by, cx, cy) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
  }
  ctx.fillRect(0, 40, 80, 40);
  ctx.fillRect(200, 40, 80, 40);
  triangle(40, 160, 120, 80, 200, 160);
  ctx.fillRect(40, 160, 160, 120);
  triangle(0, 280, 0, 320, 80, 320);
  triangle(200, 320, 280, 280, 280, 320);
  ctx.fillStyle = '#fff'; ctx.fillRect(80, 240, 40, 40);
  ctx.strokeStyle = "rgb(50, 50, 50)"; ctx.lineWidth = 1; ctx.strokeRect(80.5, 240.5, 39, 39);
}
const canvas = document.querySelector('#animation-canvas');
const slider = document.querySelector('#shade');
const output = document.querySelector('#shade-value');
const play = document.querySelector('#play-toggle');
let shade = 160, direction = 2, timer = null;
function render() { drawComposition(canvas, shade); slider.value = shade; output.value = shade; }
function stop() { if (timer !== null) window.clearInterval(timer); timer = null; play.textContent = 'Play animation'; play.setAttribute('aria-pressed', 'false'); }
function start() {
  if (timer !== null) return;
  play.textContent = 'Pause animation'; play.setAttribute('aria-pressed', 'true');
  timer = window.setInterval(() => {
    shade += direction;
    if (shade >= 230) { shade = 230; direction = -2; }
    if (shade <= 60) { shade = 60; direction = 2; }
    render();
  }, 1000 / 30);
}
play.addEventListener('click', () => { if (timer === null) start(); else stop(); });
slider.addEventListener('input', () => { stop(); shade = Number(slider.value); render(); });
document.querySelector('#reset').addEventListener('click', () => { stop(); shade = 160; direction = 2; render(); });
render();
