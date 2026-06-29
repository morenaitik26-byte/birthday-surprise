// ==============================
// Get Pages
// ==============================

const pages = document.querySelectorAll(".page");

const welcome = document.getElementById("welcome");
const countdown = document.getElementById("countdown");
const cake = document.getElementById("cake");
const letter = document.getElementById("letter");
const gift = document.getElementById("gift");

// ==============================
// Get Buttons
// ==============================

const startBtn = document.getElementById("startBtn");
const nextCake = document.getElementById("nextCake");
const cakeBtn = document.getElementById("cakeBtn");
const giftBtn = document.getElementById("giftBtn");
const openGiftBtn = document.getElementById("openGiftBtn");
const giftBox = document.getElementById("giftBox");
const finalMessage = document.getElementById("finalMessage");

// ==============================
// Music
// ==============================

const bgMusic = document.getElementById("bgMusic");
const birthdaySong = document.getElementById("birthdaySong");

// ==============================
// Hide All Pages
// ==============================

function hideAllPages() {
    pages.forEach(page => {
        page.classList.add("hidden");
    });
}

// ==============================
// Welcome → Countdown
// ==============================

startBtn.addEventListener("click", () => {

    if (bgMusic) {
        bgMusic.volume = 0.4;
        bgMusic.play().catch(() => {});
    }

    nextCake.style.display = "none";

    hideAllPages();

    countdown.classList.remove("hidden");

});

// ==============================
// Continue → Cake
// ==============================

nextCake.addEventListener("click", () => {

    hideAllPages();

    cake.classList.remove("hidden");

});

// ==============================
// Cake → Letter
// ==============================

cakeBtn.addEventListener("click", () => {

    // Hide candle flames

    document.querySelectorAll(".flame").forEach(flame => {

        flame.style.display = "none";

    });

    // Play birthday song

    if (birthdaySong) {

        birthdaySong.play().catch(() => {});

    }

    setTimeout(() => {

        hideAllPages();

        letter.classList.remove("hidden");

    }, 2000);

});

// ==============================
// Letter → Gift
// ==============================

giftBtn.addEventListener("click", () => {

    hideAllPages();

    gift.classList.remove("hidden");

});

openGiftBtn?.addEventListener("click", () => {
    if (giftBox) {
        giftBox.classList.add("open");
    }

    if (openGiftBtn) {
        openGiftBtn.style.display = "none";
    }

    if (finalMessage) {
        finalMessage.classList.remove("hidden");
    }
});

// ==============================
// Countdown Timer
// ==============================

// Change this date if needed
const targetDate = new Date("2026-06-30T00:00:00").getTime();

function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
        document.getElementById("days").innerText = "0";
        document.getElementById("hours").innerText = "0";
        document.getElementById("minutes").innerText = "0";
        document.getElementById("seconds").innerText = "0";
        nextCake.style.display = "inline-block";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
    nextCake.style.display = "none";
}

updateCountdown();
const x = setInterval(updateCountdown, 1000);