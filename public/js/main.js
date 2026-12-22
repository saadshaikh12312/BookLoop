let navTogglerBtn = document.querySelector(".menu-icon");
let collapse = document.querySelector(".navbar-collapse");
let container = document.querySelector(".container-fluid");

// menu toggling effect
navTogglerBtn.addEventListener("click", () => {
    // icon toggle
    navTogglerBtn.classList.toggle("fa-bars");
    navTogglerBtn.classList.toggle("fa-xmark");

    // layout adjust
    container.classList.toggle("nav-icon-toggle-mg");

    // OPEN
    if (!collapse.classList.contains("show")) {
        collapse.classList.add("show", "navbar-collapse-show");
        collapse.classList.remove("navbar-collapse-hide");
        return;
    }

    // CLOSE with animation
    collapse.classList.add("navbar-collapse-hide");

    setTimeout(() => {
        collapse.classList.remove("show", "navbar-collapse-show", "navbar-collapse-hide");
    }, 400);
});

// when click on any link in side bar then side bar is closed
document.querySelectorAll(".navbar-collapse .nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navTogglerBtn.click();
    });
});

// user toggling effect
let userIcon = document.querySelector(".account-icon");
let userToggler = document.querySelector(".user-toggler");

userIcon.addEventListener("click", () => {
    // OPEN
    if (!userToggler.classList.contains("user-toggler-show")) {
        userToggler.classList.add("user-toggler-show");
        userToggler.classList.remove("user-toggler-hide");
        return;
    }

    // CLOSE with animation
    userToggler.classList.add("user-toggler-hide");

    setTimeout(() => {
        userToggler.classList.remove("user-toggler-show", "user-toggler-hide");
    }, 400);
});

if (document.querySelector(".account-icon-lg")) {
    let userIcon = document.querySelector(".account-icon-lg");
    userIcon.addEventListener("click", () => {
        console.log(userToggler)
        if (!userToggler.classList.contains("user-toggler-show-lg")) {
            userToggler.classList.add("user-toggler-show-lg");
            userToggler.classList.remove("user-toggler-hide-lg");
            return;
        }
        // CLOSE with animation
        userToggler.classList.add("user-toggler-hide-lg");

        setTimeout(() => {
            userToggler.classList.remove("user-toggler-show-lg", "user-toggler-hide");
        }, 400);
    })
}


// -------------------- hide flash message after 5s -------------------- 
let flash = document.querySelector(".flash");
if (flash) {
    setTimeout(() => {
        flash.style.display = "none";
    }, 5000);
}


//--------------- auto typing effect in search bar ------------------
const searchInputs = document.querySelectorAll(".nav-search-input");

const words = [
    "Title",
    "Subject",
    "University",
    "Location",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function typeEffect() {
    clearTimeout(typingTimer);
    if (!searchInputs.length || document.hidden) return;
    if (reduceMotion.matches) {
        searchInputs.forEach(input => { input.placeholder = "Search"; });
        return;
    }

    const currentWord = words[wordIndex];
    charIndex += isDeleting ? -1 : 1;
    searchInputs.forEach(input => { input.placeholder = currentWord.slice(0, charIndex); });
    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        delay = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 100;
    }

    typingTimer = setTimeout(typeEffect, delay);
}

document.addEventListener("visibilitychange", typeEffect);
reduceMotion.addEventListener("change", typeEffect);
typeEffect();
