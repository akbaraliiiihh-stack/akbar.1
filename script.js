const text = [
    "BCA Student",
    "Web Developer",
    "Frontend Learner",
    "Tech Enthusiast"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 100;
const eraseSpeed = 60;
const delay = 1500;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const current = text[textIndex];

    if (!isDeleting) {
        typingElement.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) {
            isDeleting = true;
            setTimeout(typeEffect, delay);
            return;
        }
    } else {
        typingElement.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % text.length;
            charIndex = 0;
        }
    }

    setTimeout(typeEffect, isDeleting ? eraseSpeed : speed);
}

window.onload = () => {
    typeEffect();
};

// Reveal animation on scroll
const revealElements = document.querySelectorAll("section");

function revealOnScroll() {
    const trigger = window.innerHeight - 100;

    revealElements.forEach(section => {
        const top = section.getBoundingClientRect().top;

        if (top < trigger) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
}

revealElements.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
