//variables
const toggleBtn = document.getElementById("toggle-btn");
const body = document.querySelector("body");
const text = document.getElementById("text");

let darkModeEnabled = localStorage.getItem("dark-Mode") === "true";
//fonction pour changer le texte du bouton
const enabledarkMode = () => {
    body.classList.add("dark-mode-theme");
    toggleBtn.classList.add("toggle-btn");
    text.innerHTML = "mode sombre activé";
    localStorage.setItem("dark-Mode", "true");
}

const enableLightMode = () => {
    body.classList.remove("dark-mode-theme");
    toggleBtn.classList.remove("toggle-btn");
    text.innerHTML = "mode clair activé";
    localStorage.setItem("dark-Mode", "false");
}

toggleBtn.onclick = function() {
    darkModeEnabled = localStorage.getItem("dark-Mode");
    if (darkModeEnabled === "true") {
        enableLightMode();
    } else {
        enabledarkMode();
    }
};