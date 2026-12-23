
const intro = document.getElementById("intro");
const letter = document.getElementById("letter");
const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

function openLetter() {
    intro.style.display = "none";
    letter.style.display = "block";

    music.play().then(() => {
        musicButton.innerHTML = "⏸ Pause Music";
    }).catch(() => {
        musicButton.innerHTML = "▶ Play Music";
    });
}

function closeLetter() {
    letter.style.display = "none";
    intro.style.display = "block";
}

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            musicButton.innerHTML = "⏸ Pause Music";
        }).catch(() => {
            musicButton.innerHTML = "▶ Play Music";
        });
    } else {
        music.pause();
        musicButton.innerHTML = "▶ Play Music";
    }
}

// Floating hearts
const hearts = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = "♥";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);
