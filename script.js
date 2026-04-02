/* Dark mode */
const darkModeBtn = document.querySelector(".darkMode");
let root = document.documentElement;
let toggle = 1;

darkModeBtn.addEventListener('click', function () {
    if (toggle === 1){
        root.style.setProperty('--background-image', "url(mood-board.jpg)");
        root.style.setProperty('--background-color', "black");
        root.style.setProperty('--text-color', "white");
        root.style.setProperty('--background', "linear-gradient(to right, #032f52, #004af1, #000043, #e900a2, #fd68fe)");

    } else {
        root.style.setProperty('--background-image', "url(moodboard-sombre.jpg)");
        root.style.setProperty('--background-color', "grey");
        root.style.setProperty('--text-color', "black");
        root.style.setProperty('--background', "linear-gradient(to right, #020b12, #011954, #00003e, #650044, #2b002a)");
    }
    toggle = -toggle
})