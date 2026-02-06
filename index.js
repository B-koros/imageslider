const slides = document.querySelectorAll(".slides img");
let slideIndex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlider);

function initializeSlider() {
  if (slides.length > 0) {
    slides[slideIndex].classList.add("displaySlider");
  //  intervalId = setInterval(nextSlide, 5000); uncommentto  make it autoslide
  }
}

function showSlide(index) {
  slides.forEach((slide) => {
    slide.classList.remove("displaySlider");
  });

  slides[index].classList.add("displaySlider");
}

function nextSlide() {
  slideIndex++;

  if (slideIndex >= slides.length) {
    slideIndex = 0;
  }

  showSlide(slideIndex);
}

function prevSlide() {
  slideIndex--;

  if (slideIndex < 0) {
    slideIndex = slides.length - 1;
  }

  showSlide(slideIndex);
}
