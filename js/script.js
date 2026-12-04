const particles = document.getElementById("particles");

function createParticle() {
    if (!particles) return;

    const particle = document.createElement("div");
    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (5 + Math.random() * 7) + "s";
    particle.style.opacity = Math.random();

    particles.appendChild(particle);

    setTimeout(() => particle.remove(), 12000);
}

setInterval(createParticle, 250);


// ==========================================
// SCENE NAVIGATION
// ==========================================

function showScene(sceneId) {
    document.querySelectorAll(".scene").forEach(scene => {
        scene.classList.remove("active");
    });

    const nextScene = document.getElementById(sceneId);

    if (nextScene) {
        nextScene.classList.add("active");
        nextScene.scrollTop = 0;
    }
}

document.getElementById("enterBtn").addEventListener("click", () => {
    showScene("garden");
});


// ==========================================
// SCENE 3: FLOWER WISHES
// ==========================================

document.querySelectorAll(".flower").forEach(flower => {
    flower.addEventListener("click", () => {
        document.getElementById("wishBox").textContent =
            flower.dataset.wish;
    });
});

document.getElementById("gardenContinue").addEventListener("click", () => {
    showScene("shootingStars");
});


// ==========================================
// SCENE 4: SHOOTING STAR WISHES
// ==========================================

document.querySelectorAll(".wish-star").forEach(star => {
    star.addEventListener("click", () => {
        document.getElementById("starWish").textContent =
            star.dataset.wish;

        star.style.color = "#ff76c8";
        star.style.transform = "scale(1.5)";
    });
});

document.getElementById("starContinue").addEventListener("click", () => {
    showScene("friendship");
});


// ==========================================
// SCENE 5: FRIENDSHIP STORY
// ==========================================

document.getElementById("storyContinue").addEventListener("click", () => {
    showScene("gallery");
});


// ==========================================
// SCENE 6: PHOTO GALLERY MODAL
// ==========================================


// FLOATING PHOTO SLIDESHOW
const memoryPhotos = Array.from({ length: 16 }, (_, index) => ({
    src: `assets/images/photo${index + 1}.jpeg`,
    caption: [
        "A moment to remember ❤️",
        "Little moments, big memories ✨",
        "One for the memories 💗",
        "Unforgettable moments 🌸",
        "Some memories stay forever 💜",
        "A special part of our story 🌟",
        "Smiles that say everything 😊",
        "A memory worth keeping 💫",
        "The little things mean the most 💕",
        "Together in our own little world 🌷",
        "A day to remember 🦋",
        "More memories, more reasons to smile 💖",
        "Our story in a picture 📸",
        "A beautiful moment with you 🌻",
        "Forever grateful for these memories 💝",
        "And many more memories to come ❤️"
    ][index]
}));

let currentMemory = 0;
const slideshowImage = document.getElementById("slideshowImage");
const slideshowCaption = document.getElementById("slideshowCaption");
const slideNumber = document.getElementById("slideNumber");
const dotsContainer = document.getElementById("slideshowDots");
const slideDots = memoryPhotos.map((_, index) => {
    const dot = document.createElement("button");
    dot.className = `slide-dot${index === 0 ? " active" : ""}`;
    dot.dataset.slide = index;
    dot.setAttribute("aria-label", `Photo ${index + 1}`);
    dotsContainer.appendChild(dot);
    dot.addEventListener("click", () => {
        showMemory(index);
        resetSlideshowTimer();
    });
    return dot;
});

function showMemory(index) {
    currentMemory = (index + memoryPhotos.length) % memoryPhotos.length;
    const memory = memoryPhotos[currentMemory];

    slideshowImage.classList.remove("image-missing");
    slideshowImage.src = memory.src;
    slideshowImage.alt = memory.caption;
    slideshowImage.onerror = () => slideshowImage.classList.add("image-missing");

    slideshowCaption.textContent = memory.caption;
    slideNumber.textContent = `${currentMemory + 1} / ${memoryPhotos.length}`;

    slideDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === currentMemory);
    });
}

document.getElementById("prevPhoto").addEventListener("click", () => {
    showMemory(currentMemory - 1);
    resetSlideshowTimer();
});
document.getElementById("nextPhoto").addEventListener("click", () => {
    showMemory(currentMemory + 1);
    resetSlideshowTimer();
});
let slideshowTimer = setInterval(() => showMemory(currentMemory + 1), 4000);
function resetSlideshowTimer() {
    clearInterval(slideshowTimer);
    slideshowTimer = setInterval(() => showMemory(currentMemory + 1), 4000);
}

document.getElementById("galleryContinue").addEventListener("click", () => {
    showScene("memoryJar");
});


// ==========================================
// SCENE 7: MEMORY JAR
// ==========================================

document.querySelectorAll(".memory-note").forEach(note => {

    note.addEventListener("click", () => {

        document.getElementById("memoryMessage").textContent =
            note.dataset.message;

        note.style.background = "#ff9bd8";
        note.style.color = "#40102f";
    });

});

document.getElementById("jarContinue").addEventListener("click", () => {
    showScene("reasons");
});


// ==========================================
// SCENE 8: WHY YOU ARE SPECIAL
// ==========================================

const specialReasons = [

    "Your smile can make an ordinary day beautiful. ❤️",

    "You have a special place in this little universe. 🌸",

    "Your presence makes moments memorable. 💗",

    "You deserve every beautiful thing life has to offer. ✨",

    "Some friendships are special beyond explanation. 💜",

    "You are unique in your own beautiful way. 🌟",

    "Simply because you're Kaveri! ❤️"

];

let reasonIndex = 0;

function revealReason() {

    document.getElementById("reasonMessage").textContent =
        specialReasons[reasonIndex];

    reasonIndex = (reasonIndex + 1) % specialReasons.length;
}

document.getElementById("reasonNext").addEventListener("click", revealReason);

document.getElementById("reasonHeart").addEventListener("click", revealReason);

document.getElementById("reasonHeart").addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        revealReason();
    }

});

document.getElementById("reasonContinue").addEventListener("click", () => {
    showScene("voiceMessage");
});


// ==========================================
// SCENE 9: SPOKEN BIRTHDAY MESSAGE
// ==========================================

document.getElementById("playVoice").addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {

        document.getElementById("voiceHint").textContent =
            "Speech playback is not supported by this browser.";

        return;
    }

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(

        "Happy Birthday Kaveri! I hope your day is filled with happiness, laughter and beautiful memories. Always keep smiling. You deserve the best things in life. From Kotresh."

    );

    message.rate = 0.9;
    message.pitch = 1.1;
    message.lang = "en-IN";

    window.speechSynthesis.speak(message);

    document.getElementById("voiceHint").textContent =
        "Playing your birthday message…";

    message.onend = () => {

        document.getElementById("voiceHint").textContent =
            "Message finished. You can play it again.";

    };

});

document.getElementById("stopVoice").addEventListener("click", () => {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    document.getElementById("voiceHint").textContent =
        "Message stopped.";

});

document.getElementById("voiceContinue").addEventListener("click", () => {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    showScene("birthdayCake");

});


// ==========================================
// SCENE 10: BIRTHDAY CAKE AND CANDLES
// ==========================================

let birthdaySongPlayed = false;

function playBirthdayMelody() {
    if (birthdaySongPlayed) return;
    birthdaySongPlayed = true;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const audioContext = new AudioContextClass();
    const notes = [
        [392, 0.00], [392, 0.25], [440, 0.50], [392, 0.75],
        [523, 1.00], [494, 1.50], [392, 2.00], [392, 2.25],
        [440, 2.50], [392, 2.75], [587, 3.00], [523, 3.50]
    ];

    notes.forEach(([frequency, start]) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.16, audioContext.currentTime + start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + start + 0.22);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start(audioContext.currentTime + start);
        oscillator.stop(audioContext.currentTime + start + 0.24);
    });
}

document.getElementById("blowCandles").addEventListener("click", () => {
    document.getElementById("flameTwo").style.display = "none";
    document.getElementById("flameZero").style.display = "none";

    document.getElementById("cakeWish").textContent =
        "May all your wishes come true, Kaveri! ❤️";

    document.getElementById("blowCandles").textContent = "HAPPY BIRTHDAY! 🎶";
    playBirthdayMelody();
});

document.getElementById("cakeContinue").addEventListener("click", () => {
    showScene("surpriseGift");
});


// ==========================================
// SCENE 11: SURPRISE GIFT
// ==========================================

let surpriseOpened = false;

function openGift() {

    if (surpriseOpened) return;

    document.getElementById("giftBox").textContent = "💝";

    document.getElementById("giftMessage").textContent =

        "Your greatest gift is a collection of beautiful memories and a friendship worth celebrating. ❤️";

    surpriseOpened = true;
}

document.getElementById("giftBox").addEventListener("click", openGift);

document.getElementById("giftBox").addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();
        openGift();

    }

});

document.getElementById("giftContinue").addEventListener("click", () => {
    showScene("timeCapsule");
});


// ==========================================
// SCENE 12: TIME CAPSULE
// ==========================================

document.getElementById("capsuleContinue").addEventListener("click", () => {
    showScene("finalLetter");
});


// ==========================================
// SCENE 13: FINAL LETTER AND RESTART
// ==========================================

document.getElementById("restartJourney").addEventListener("click", () => {

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    reasonIndex = 0;
    surpriseOpened = false;

    document.getElementById("reasonMessage").textContent =
        "Tap the heart to discover a reason.";

    document.getElementById("giftBox").textContent = "🎁";

    document.getElementById("giftMessage").textContent =
        "Tap the gift to open it!";

    document.getElementById("flameTwo").style.display = "block";
    document.getElementById("flameZero").style.display = "block";
    birthdaySongPlayed = false;
    document.getElementById("blowCandles").textContent = "BLOW THE CANDLES ✨";

    document.getElementById("cakeWish").textContent = "";

    document.querySelectorAll(".memory-note").forEach(note => {

        note.style.background = "";
        note.style.color = "";

    });

    document.querySelectorAll(".wish-star").forEach(star => {

        star.style.color = "";
        star.style.transform = "";

    });

    showScene("welcome");

});