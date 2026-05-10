// Get the username from localStorage and display it
const userNameElement = document.getElementById('user-name');
const storedUsername = localStorage.getItem('username');
if (storedUsername) {
    userNameElement.textContent = storedUsername;
}

let yesScale = 1;
let noScale = 1;

const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const question = document.getElementById("question");
const image = document.getElementById("display-image");

noBtn.addEventListener("click", () => {
    // Yes grows
    yesScale += 0.25;
    yesBtn.style.transform = `scale(${yesScale})`;

    // No shrinks
    noScale -= 0.15;
    noBtn.style.transform = `scale(${noScale})`;

    if (noScale <= 0.3) {
        noBtn.style.display = "none";
    }
});

yesBtn.addEventListener("click", () => {
    // Navigate to bluecardafter.html
    window.location.href = "bluecardafter.html";
});
