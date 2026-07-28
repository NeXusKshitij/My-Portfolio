// Loader

const loader = document.getElementById("loader");
const text = document.getElementById("loadingText");

setTimeout(() => {
    text.innerHTML = "AND AWAY WE GO! 🏎️";
}, 2500);

setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.transition = "1s";
}, 4200);

setTimeout(() => {
    loader.style.display = "none";
}, 5200);

// Scroll Reveal

window.addEventListener("scroll", () => {

    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((item) => {

        const windowHeight = window.innerHeight;

        const revealTop = item.getBoundingClientRect().top;

        if(revealTop < windowHeight - 120){

            item.classList.add("active");

        }

    });

});