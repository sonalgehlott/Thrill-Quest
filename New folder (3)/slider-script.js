// coding with nick

const body = document.body
const slides = document.querySelectorAll('.slide')
const leftBtn = document.getElementById('left')
const rightBtn = document.getElementById('right')

let activeSlide = 0

rightBtn.addEventListener('click', () => {
  activeSlide++

  if (activeSlide > slides.length - 1) {
    activeSlide = 0
  }

  setBgToBody()
  setActiveSlides()
})


leftBtn.addEventListener('click', () => {
  activeSlide--

  if (activeSlide < 0 ) {
    activeSlide = slides.length - 1
  }

  setBgToBody()
  setActiveSlides()
})

setBgToBody()


function setBgToBody() {
  body.style.backgroundImage = slides[activeSlide].style.backgroundImage
}

function setActiveSlides() {
  slides.forEach((slide) => slide.classList.remove('active'))

  slides[activeSlide].classList.add('active')
}
const intervalTime = 3000; // Change slide every 5000 milliseconds (5 seconds)

function autoSlide() {
  activeSlide++;

  if (activeSlide > slides.length - 1) {
    activeSlide = 0;
  }

  setBgToBody();
  setActiveSlides();
}

let slideInterval = setInterval(autoSlide, intervalTime);

// Pause the slideshow when the left or right arrow is clicked
leftBtn.addEventListener('click', () => {
  clearInterval(slideInterval);
  slideInterval = setInterval(autoSlide, intervalTime);
});

rightBtn.addEventListener('click', () => {
  clearInterval(slideInterval);
  slideInterval = setInterval(autoSlide, intervalTime);
});
