let slides = document.querySelectorAll(".slide");
let currentSlide = 0;
let isScrolling = false;

function showSlide(index) {
    slides[index].scrollIntoView({
        behavior: "smooth"
    });
}

window.addEventListener("wheel", (e) => {
    if (isScrolling) return;

    isScrolling = true;

    if (e.deltaY > 0) {
        // Scroll Down
        if (currentSlide < slides.length - 1) {
            currentSlide++;
        }
    } else {
        // Scroll Up
        if (currentSlide > 0) {
            currentSlide--;
        }
    }

    showSlide(currentSlide);

    setTimeout(() => {
        isScrolling = false;
    }, 800);
});