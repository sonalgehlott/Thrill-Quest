var slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides");
    var dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}

// Auto Slide
var slideInterval = setInterval(function () {
    plusSlides(1);
}, 3000);

// Pause the slideshow when the left or right arrow is clicked
document.getElementById('left').addEventListener('click', function() {
    clearInterval(slideInterval);
});

document.getElementById('right').addEventListener('click', function() {
    clearInterval(slideInterval);
});

// Resume the slideshow after a delay
function resumeSlideInterval() {
    slideInterval = setInterval(function () {
        plusSlides(1);
    }, 3000);
}

document.getElementById('left').addEventListener('click', resumeSlideInterval);
document.getElementById('right').addEventListener('click', resumeSlideInterval);
