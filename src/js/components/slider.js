const slider = document.querySelector('.slider');
const stage = slider.querySelector('.slider__stage');
const dots = slider.querySelectorAll('.slider__dot');
let current = 0;
let startX;
let dragged = false;

function showSlide(index) {
  current = (index + dots.length) % dots.length;
  dots.forEach((dot, i) => {
    dot.ariaPressed = i === current;
    stage.children[i].hidden = i !== current;
  });
}

dots.forEach((dot, i) => { dot.onclick = () => showSlide(i); });
stage.onpointerdown = (event) => {
  dragged = false;
  startX = event.clientX;
  stage.setPointerCapture(event.pointerId);
};
stage.onpointerup = (event) => {
  const delta = event.clientX - startX;
  dragged = Math.abs(delta) > 35;
  if (dragged) showSlide(current - Math.sign(delta));
};
stage.onclick = (event) => {
  if (!dragged || !event.detail) showSlide(current + 1);
};
slider.onkeydown = (event) => {
  if (event.key === 'ArrowLeft') showSlide(current - 1);
  if (event.key === 'ArrowRight') showSlide(current + 1);
};
