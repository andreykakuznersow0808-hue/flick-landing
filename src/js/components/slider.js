const slider = document.querySelector('.slider');
const stage = slider.querySelector('.slider__stage');
const dots = slider.querySelectorAll('.slider__dot');
let current = 0;
let startX;

function showSlide(index) {
  current = (index + dots.length) % dots.length;
  dots.forEach((dot, i) => {
    dot.ariaPressed = i === current;
    stage.children[i].hidden = i !== current;
  });
}

dots.forEach((dot, i) => { dot.onclick = () => showSlide(i); });
stage.onpointerdown = (event) => {
  startX = event.clientX;
  stage.setPointerCapture(event.pointerId);
};
stage.onclick = (event) => {
  const backwards = event.detail && event.clientX - startX > 35;
  showSlide(current + (backwards ? -1 : 1));
};
slider.onkeydown = (event) => {
  if (event.key === 'ArrowLeft') showSlide(current - 1);
  if (event.key === 'ArrowRight') showSlide(current + 1);
};
