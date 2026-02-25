const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll ('.reveal-text, .reveal-card').forEach(el => {
    observer.observe(el);
});

let currentSlide = 0;
const slides = document.querySelectorAll('.bg-slide');
const dots = document.querySelectorAll('.dot');

function changeSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

setInterval(() => {
    let next = (currentSlide + 1) % slides.length;
    changeSlide(next);
}, 5000);