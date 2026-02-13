let currentPage = 1;

function showPage(num) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page' + num).classList.add('active');
}

function nextPage() {
  currentPage++;
  showPage(currentPage);
}

function rightAnswer() {
  nextPage();
}

function wrongAnswer() {
  alert("Try again 😊");
}

/* Slideshow */
let index = 0;
const slides = document.querySelectorAll('.slide');

function showSlides() {
  slides.forEach(s => s.style.opacity = 0);
  index++;
  if (index > slides.length) index = 1;
  slides[index - 1].style.opacity = 1;
  setTimeout(showSlides, 2500);
}

showSlides();