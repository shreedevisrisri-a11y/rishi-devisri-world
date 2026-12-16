/* =====================================
   STEP 1: PASSCODE LOCK (1221)
===================================== */

const SECRET_PIN = "1221";
let enteredPin = "";
let isPinUnlocked = false;

function updatePinHearts() {
    const hearts = document.querySelectorAll("#pinHearts .pin-heart");
    hearts.forEach((heart, index) => {
        if (index < enteredPin.length) {
            heart.textContent = "♥";
            heart.classList.add("filled");
        } else {
            heart.textContent = "♡";
            heart.classList.remove("filled");
        }
    });
}

function pressPin(digit) {
    if (isPinUnlocked || enteredPin.length >= 4) return;

    enteredPin += digit;
    document.getElementById("lockStatus").innerHTML = "&nbsp;";
    updatePinHearts();

    if (enteredPin.length === 4) {
        checkPin();
    }
}

function deletePin() {
    if (isPinUnlocked || enteredPin.length === 0) return;

    enteredPin = enteredPin.slice(0, -1);
    document.getElementById("lockStatus").innerHTML = "&nbsp;";
    updatePinHearts();
}

function checkPin() {
    if (isPinUnlocked) return;

    const status = document.getElementById("lockStatus");
    const heartsRow = document.getElementById("pinHearts");

    if (enteredPin === SECRET_PIN) {
        isPinUnlocked = true;
        status.textContent = "Unlocked! ♡";
        document.getElementById("lockNextBtn").classList.remove("hidden");

        for (let i = 0; i < 12; i++) {
            createHeart();
        }
    } else {
        status.textContent = "Oops! Try our birthday code, MAMA 💕";
        heartsRow.classList.remove("shake");
        void heartsRow.offsetWidth;
        heartsRow.classList.add("shake");

        setTimeout(() => {
            enteredPin = "";
            updatePinHearts();
        }, 450);
    }
}

function goToLoveMeter() {
    showPage("loveMeterPage");
}


/* =====================================
   STEP 2: INTERACTIVE LOVE METER TEST
===================================== */

function updateLoveMeter(rawValue) {
    const val = Number(rawValue);
    const catStage = document.getElementById("catStage");
    const msgEl = document.getElementById("meterMessage");
    const pctEl = document.getElementById("meterPercent");
    const nextBtn = document.getElementById("meterNextBtn");
    const needle = document.getElementById("gaugeNeedle");

    // Rotate needle smoothly from -90deg (0%) to +90deg (100%+)
    const clampedForAngle = Math.min(val, 100);
    const angle = -90 + (clampedForAngle / 100) * 180;
    needle.setAttribute("transform", `rotate(${angle} 160 160)`);

    // Display percentage (goes beyond 100% like the video!)
    let displayPercent = `${val}%`;
    if (val > 100 && val <= 104) displayPercent = "200%";
    else if (val > 104 && val <= 108) displayPercent = "500%";
    else if (val > 108 && val <= 112) displayPercent = "1000%";
    else if (val > 112) displayPercent = "∞%";

    pctEl.textContent = displayPercent;

    // Update cat mood, text & Next button visibility
    if (val === 0) {
        catStage.dataset.mood = "neutral";
        msgEl.textContent = "How much do you love me?";
        nextBtn.classList.add("hidden");
    } else if (val < 30) {
        catStage.dataset.mood = "cry";
        msgEl.textContent = "Only that much?";
        nextBtn.classList.add("hidden");
    } else if (val < 55) {
        catStage.dataset.mood = "sad";
        msgEl.textContent = "That hurts...";
        nextBtn.classList.add("hidden");
    } else if (val < 80) {
        catStage.dataset.mood = "neutral";
        msgEl.textContent = "Half? Seriously?";
        nextBtn.classList.add("hidden");
    } else if (val < 100) {
        catStage.dataset.mood = "happy";
        msgEl.textContent = "Aww, that's more like it!";
        nextBtn.classList.add("hidden");
    } else {
        catStage.dataset.mood = "ecstatic";
        msgEl.textContent = "Correct answer!";
        nextBtn.classList.remove("hidden");
    }
}

function unlockFullSite() {
    document.getElementById("mainNavbar").classList.remove("hidden");
    showPage("welcome");

    for (let i = 0; i < 18; i++) {
        createHeart();
    }
}


/* =====================================
   LIVE LOVE COUNTER (30 OCT 2024 9:02 AM)
===================================== */

const startLoveDate = new Date(2024, 9, 30, 9, 2, 0);

function updateLiveLoveCounter() {
    const daysEl = document.getElementById("counterDays");
    const hoursEl = document.getElementById("counterHours");
    const minutesEl = document.getElementById("counterMinutes");
    const secondsEl = document.getElementById("counterSeconds");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const now = new Date();
    const diffMs = Math.max(0, now.getTime() - startLoveDate.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = days;
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateLiveLoveCounter();
setInterval(updateLiveLoveCounter, 1000);


/* =====================================
   PAGE NAVIGATION
===================================== */

const allPages = [
    "lockPage", "loveMeterPage",
    "welcome", "story", "firstMessage", "eyes",
    "gallery", "lovableMoments", "loveCorner", "quizPage",
    "catchGame", "memoryGame", "tapGame",
    "surpriseGame", "promises", "letter"
];

function showPage(id) {
    stopCatchGame();
    stopTapGame();
    closePhoto();
    closeVideo();

    allPages.forEach(page => {
        const el = document.getElementById(page);
        if (el) el.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");

    document.getElementById("navLinks").classList.remove("show");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function openGame(id) {
    showPage(id);
}


/* =====================================
   FLOATING HEARTS
===================================== */

const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart-float";

    const symbols = ["💗", "💕", "💖", "♡", "🌸", "✨"];

    heart.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 650);


/* =====================================
   PHOTO GALLERY (60 IMAGES ONLY)
===================================== */

const captions = [
    "My favourite person in this whole world. ❤️",
    "A moment I wish I could live again and again. 🥹",
    "You are my favourite kind of happiness. 💗",
    "Every little moment with you is special. 🎀",
    "Your smile is my favourite view. 😘",
    "If happiness had a face, it would look like you. 🌷",
    "My forever favourite boy. ❤️",
    "One picture, a million beautiful feelings. 💕",
    "My happy place will always be beside you. 🫶",
    "I wish I could save every second with you. 💌",
    "Just you and me, making our own little world. 💗",
    "My cutest blessing, my chella kutty. 🧸",
    "This moment will always live in my heart. ❤️",
    "I never get tired of looking at you. ✨",
    "You make ordinary days feel magical. 🌎",
    "The reason behind my biggest smile. 🥰",
    "My MAMA, my safe place, my happiness. 💕",
    "A little moment with my favourite human. 💗",
    "If I could choose again, I would still choose you. ❤️",
    "Every day gives me another reason to love you. 🌸",
    "My favourite notification, my favourite person. 🧸",
    "Together is my favourite place to be. 💞",
    "Some moments are too precious for words. 🥹",
    "I wish time would stop when I'm with you. 💗",
    "You are the sweetest part of my story. ✨",
    "My world becomes brighter when you're around. 💖",
    "A smile that can fix my whole day. ❤️",
    "One of those little moments I'll treasure forever. 💌",
    "Every chapter with you is my favourite. 📖",
    "No matter what, I'll keep choosing you. 💗",
    "My favourite human, always and forever. 🫶",
    "A beautiful moment with my beautiful boy. 🌷",
    "You are my sweetest adventure. 🎀",
    "Our little world, our own happiness. ❤️",
    "I found a home in your smile. 💕",
    "My forever person, my favourite love. 🥹",
    "This is what my happiness looks like. 📸",
    "The best part of every single day is you. 💗",
    "My heart knows where it belongs. ❤️",
    "More moments, more smiles, more love. 💌",
    "My favourite view will always be YOU. 😘",
    "Just us, just love, just forever. 💞",
    "I love every little thing about us. ❤️",
    "Every glance from you still gives me butterflies. 🦋💗",
    "You are my calm in every storm, MAMA. 🌸❤️",
    "With you, even silence feels so sweet. 🥹💕",
    "My heart smiles every time I see us together. 😘",
    "Another memory locked safely inside my heart. 🔐💗",
    "You + Me = My favourite place in the universe. 🌎❤️",
    "Thank you for loving me the way you do, thangoo. 🧸",
    "Every day with you feels like a little celebration. 🎀✨",
    "My eyes always search for you in every crowd. 👀❤️",
    "So many laughs, so much love, and still just beginning. 💕",
    "You are the best thing that ever happened to me. 🥹💗",
    "Holding onto your hand is my favourite habit. 🤝❤️",
    "No words needed—just look at how happy we are! 🥰",
    "My forever comfort person, my chella kutty. 🌷💖",
    "Every picture tells the story of how much I adore you. 💌",
    "Still falling for you harder every single day, MAMA. 😘❤️",
    "12:21 — Two souls, one heart, endless memories. 💞"
];

const galleryGrid = document.getElementById("galleryGrid");
const totalPhotos = 60;
let currentPhoto = 0;

for (let i = 1; i <= totalPhotos; i++) {
    const card = document.createElement("div");
    card.className = "gallery-item";

    const img = document.createElement("img");
    img.src = `images/our${i}.jpeg`;
    img.alt = "Our Little World";
    img.loading = "lazy";

    img.onerror = function () {
        card.remove();
    };

    card.appendChild(img);

    card.onclick = () => openPhoto(i - 1);

    galleryGrid.appendChild(card);
}

function openPhoto(index) {
    currentPhoto = index;

    document.getElementById("lightboxImage").src =
        `images/our${currentPhoto + 1}.jpeg`;

    document.getElementById("lightboxCaption").textContent =
        captions[currentPhoto] || "Every moment with you is special. ❤️";

    document.getElementById("lightbox").classList.remove("hidden");

    document.body.style.overflow = "hidden";
}

function changePhoto(direction) {
    currentPhoto =
        (currentPhoto + direction + totalPhotos) % totalPhotos;

    openPhoto(currentPhoto);
}

function closePhoto() {
    const lightbox = document.getElementById("lightbox");

    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
}


/* =====================================
   OUR LOVABLE MOMENTS (15 VIDEOS ONLY)
===================================== */

const videoCaptions = [
    "A tiny clip of pure happiness with you, MAMA. 🥹❤️",
    "Him & I — my favourite little world in motion. 💗",
    "Our cute filters and endless laughter together! 🧸💕",
    "Being silly with you is my favourite thing ever. 😘",
    "Every second with you feels like magic, thangoo. ✨❤️",
    "Just look at us — happiest when we are together! 🌸",
    "My chella kutty making every moment unforgettable. 🎀💗",
    "Little moments like this live rent-free in my heart. 💌",
    "Cuteness overload whenever we're around each other! 🥰",
    "Walking side by side with my forever person. 🫶❤️",
    "Two hearts, a million giggles, one sweet story. 💕",
    "Saved this little memory just to replay our love. 🎞️💗",
    "You always know how to make me smile so big, MAMA! 😘",
    "My favourite video, my favourite boy, my everything. ❤️",
    "Forever cherishing all our lovable moments together! 🥹💞"
];

const videoGrid = document.getElementById("videoGrid");
const totalVideos = 15;
let currentVideo = 0;

for (let i = 1; i <= totalVideos; i++) {
    const card = document.createElement("div");
    card.className = "gallery-item";

    const vid = document.createElement("video");
    vid.src = `videos/v${i}.mp4#t=0.5`;
    vid.muted = true;
    vid.playsInline = true;
    vid.preload = "metadata";

    vid.onerror = function () {
        card.remove();
    };

    const badge = document.createElement("div");
    badge.className = "video-badge";
    badge.textContent = "▶";

    card.appendChild(vid);
    card.appendChild(badge);

    card.onclick = () => openVideo(i - 1);

    videoGrid.appendChild(card);
}

function openVideo(index) {
    currentVideo = index;

    const videoEl = document.getElementById("lightboxVideo");
    videoEl.src = `videos/v${currentVideo + 1}.mp4`;

    document.getElementById("videoLightboxCaption").textContent =
        videoCaptions[currentVideo] || "Our lovable moment together. ❤️";

    document.getElementById("videoLightbox").classList.remove("hidden");
    document.body.style.overflow = "hidden";

    videoEl.play().catch(() => {});
}

function changeVideo(direction) {
    currentVideo =
        (currentVideo + direction + totalVideos) % totalVideos;

    openVideo(currentVideo);
}

function closeVideo() {
    const videoLightbox = document.getElementById("videoLightbox");
    const videoEl = document.getElementById("lightboxVideo");

    if (videoEl) {
        videoEl.pause();
        videoEl.removeAttribute("src");
        videoEl.load();
    }

    if (videoLightbox) {
        videoLightbox.classList.add("hidden");
    }
    document.body.style.overflow = "";
}

document.addEventListener("keydown", function (e) {
    // Allow keyboard digits on Passcode Lock page
    if (!document.getElementById("lockPage").classList.contains("hidden")) {
        if (e.key >= "0" && e.key <= "9") pressPin(e.key);
        if (e.key === "Backspace") deletePin();
        if (e.key === "Enter" && isPinUnlocked) goToLoveMeter();
        return;
    }

    if (!document.getElementById("videoLightbox").classList.contains("hidden")) {
        if (e.key === "ArrowRight") changeVideo(1);
        if (e.key === "ArrowLeft") changeVideo(-1);
        if (e.key === "Escape") closeVideo();
        return;
    }

    if (document.getElementById("lightbox").classList.contains("hidden")) {
        return;
    }

    if (e.key === "ArrowRight") changePhoto(1);
    if (e.key === "ArrowLeft") changePhoto(-1);
    if (e.key === "Escape") closePhoto();
});


/* =====================================
   LOVE QUIZ - 15 QUESTIONS
===================================== */

const questions = [
    {
        q: "Who noticed whom first in the canteen?",
        a: ["Devisri noticed Rishi", "Rishi noticed Devisri", "Both together", "Nobody"],
        correct: 1,
        msg: "Awww! Rishi's first little glance! 🥹"
    },
    {
        q: "Who searched for Instagram ID for two weeks?",
        a: ["Devisri", "Rishi", "Both", "Friends"],
        correct: 1,
        msg: "He really wanted to find his Kuttachi! 💗"
    },
    {
        q: "Who sent the first message?",
        a: ["Devisri", "Rishi", "Both together", "Nobody"],
        correct: 1,
        msg: "That special Hii nga! 💌"
    },
    {
        q: "What was our first message?",
        a: ["Hello", "I love you", "Hii nga", "Good morning"],
        correct: 2,
        msg: "Just two little words, but a beautiful beginning! ❤️"
    },
    {
        q: "When did our first message happen?",
        a: ["30 October 2024", "31 October 2024", "26 August 2025", "12 February 2025"],
        correct: 0,
        msg: "30.10.2024 – our first little hello! 💕"
    },
    {
        q: "When did our friendship begin?",
        a: ["12.02.2024", "21.02.2024", "31.10.2024", "26.08.2025"],
        correct: 2,
        msg: "31 October 2024 – friendship beginning! 🌷"
    },
    {
        q: "How long were we friends before committing?",
        a: ["One month", "One year", "One week", "Two years"],
        correct: 1,
        msg: "One year of friendship and so many feelings! 🥹"
    },
    {
        q: "When did we become a couple?",
        a: ["30.10.2024", "31.10.2024", "26.08.2025", "21.02.2025"],
        correct: 2,
        msg: "26 August 2025 – our forever began! ❤️"
    },
    {
        q: "Who said I love you first?",
        a: ["Rishi", "Devisri", "Both at the same time", "Nobody"],
        correct: 1,
        msg: "Kuttachi said it first! 💗"
    },
    {
        q: "What is our secret love code?",
        a: ["11:11", "12:12", "12:21", "21:12"],
        correct: 2,
        msg: "12:21 – our special code! 💞"
    },
    {
        q: "When is Rishi's birthday?",
        a: ["21 February", "12 February", "26 August", "31 October"],
        correct: 1,
        msg: "February 12 – our MAMA's birthday! 🎂"
    },
    {
        q: "When is Devisri's birthday?",
        a: ["12 February", "31 October", "21 February", "26 August"],
        correct: 2,
        msg: "February 21 – our Kuttachi's birthday! 🎂"
    },
    {
        q: "What does Devisri call Rishi?",
        a: ["Kuttachi", "MAMA", "Mahh", "All of these"],
        correct: 1,
        msg: "MAMA, THANGOOO, CHELLA KUTTYYY! 😘"
    },
    {
        q: "What does Rishi call Devisri?",
        a: ["Kuttachi", "Chello kutty", "Mahh", "All of these"],
        correct: 3,
        msg: "His Kuttachi, his thangoo, his chello kutty! 💕"
    },
    {
        q: "What is our favourite future plan?",
        a: ["Forget our memories", "Stop talking", "Keep making memories together", "Never meet again"],
        correct: 2,
        msg: "Of course! More memories, more love, forever! ❤️"
    }
];

let quizIndex = 0;
let quizScore = 0;
let answered = false;

function startQuiz() {
    quizIndex = 0;
    quizScore = 0;

    showPage("quizPage");
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("questionText").classList.remove("hidden");
    document.getElementById("questionNumber").classList.remove("hidden");
    document.getElementById("answers").classList.remove("hidden");
    document.getElementById("quizFeedback").classList.remove("hidden");

    loadQuestion();
}

function loadQuestion() {
    answered = false;

    const item = questions[quizIndex];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${quizIndex + 1} / ${questions.length}`;

    document.getElementById("progressBar").style.width =
        ((quizIndex + 1) / questions.length * 100) + "%";

    document.getElementById("questionText").textContent = item.q;

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextQuestion").classList.add("hidden");

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    item.a.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.onclick = () => selectAnswer(index, button);

        answers.appendChild(button);
    });
}

function selectAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const item = questions[quizIndex];
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => button.disabled = true);

    if (index === item.correct) {
        quizScore++;
        selectedButton.classList.add("correct");
        document.getElementById("quizFeedback").textContent =
            "CORRECT! 💗 " + item.msg;
    } else {
        selectedButton.classList.add("wrong");
        buttons[item.correct].classList.add("correct");

        document.getElementById("quizFeedback").textContent =
            "Oops, chella kutty! 💕 " + item.msg;
    }

    const nextButton = document.getElementById("nextQuestion");
    nextButton.textContent =
        quizIndex === questions.length - 1 ? "SEE MY RESULT ❤️" : "NEXT QUESTION →";

    nextButton.classList.remove("hidden");
}

function nextQuestion() {
    quizIndex++;

    if (quizIndex < questions.length) {
        loadQuestion();
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    document.getElementById("questionText").classList.add("hidden");
    document.getElementById("questionNumber").classList.add("hidden");
    document.getElementById("answers").classList.add("hidden");
    document.getElementById("quizFeedback").classList.add("hidden");
    document.getElementById("nextQuestion").classList.add("hidden");

    document.getElementById("quizResult").classList.remove("hidden");

    document.getElementById("finalScore").textContent =
        `${quizScore} / ${questions.length} 💗`;

    let message;
    let description;

    if (quizScore === 15) {
        message = "PERFECT MAMA! 🥹❤️";
        description = "You remember every little detail about us. My heart is so happy!";
    } else if (quizScore >= 11) {
        message = "MY SMART CHELLA KUTTY! 💕";
        description = "You know our story so beautifully. Lots of kisses!";
    } else if (quizScore >= 6) {
        message = "AWWW MY THANGOO! 🧸";
        description = "We still have so many memories to make together!";
    } else {
        message = "COME HERE MAMA! 😘";
        description = "Let's read our story together and make more memories!";
    }

    document.getElementById("finalMessage").textContent = message;
    document.getElementById("finalDescription").textContent = description;
}


/* =====================================
   CATCH MY LOVE GAME (FIXED)
===================================== */

let catchScore = 0;
let catchTime = 20;
let catchTimer = null;
let spawnTimer = null;
let catchRunning = false;

function openCatchGame() {
    showPage("catchGame");
    resetCatchUI();
}

function resetCatchUI() {
    stopCatchGame();
    catchScore = 0;
    catchTime = 20;

    document.getElementById("catchScore").textContent = "0";
    document.getElementById("catchTime").textContent = "20";
    document.getElementById("catchResult").textContent = "";

    const area = document.getElementById("catchArea");
    area.innerHTML = `
        <p id="catchInstructions">Ready to catch my love?</p>
        <button type="button" class="primary-btn" id="catchStart" onclick="startCatchGame()">START 💗</button>
    `;
}

function startCatchGame() {
    stopCatchGame();

    catchScore = 0;
    catchTime = 20;
    catchRunning = true;

    document.getElementById("catchScore").textContent = "0";
    document.getElementById("catchTime").textContent = "20";
    document.getElementById("catchResult").textContent = "";

    const area = document.getElementById("catchArea");
    area.innerHTML = "";

    spawnCatchHeart();

    catchTimer = setInterval(() => {
        catchTime--;
        document.getElementById("catchTime").textContent = catchTime;

        if (catchTime <= 0) {
            finishCatchGame();
        }
    }, 1000);

    spawnTimer = setInterval(spawnCatchHeart, 650);
}

function spawnCatchHeart() {
    if (!catchRunning) return;

    const area = document.getElementById("catchArea");
    if (!area) return;

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "falling-heart";
    heart.textContent = ["💗", "💖", "💕"][Math.floor(Math.random() * 3)];

    heart.style.left = (5 + Math.random() * 80) + "%";
    heart.style.top = "0px";
    heart.style.animationDuration = (2.2 + Math.random() * 1.3) + "s";

    const catchIt = function (e) {
        e.preventDefault();
        if (!catchRunning || heart.dataset.caught) return;

        heart.dataset.caught = "1";
        catchScore++;
        document.getElementById("catchScore").textContent = catchScore;
        heart.remove();
    };

    heart.addEventListener("pointerdown", catchIt);
    heart.addEventListener("click", catchIt);

    area.appendChild(heart);

    setTimeout(() => {
        if (heart.parentNode) heart.remove();
    }, 3800);
}

function finishCatchGame() {
    stopCatchGame();

    document.getElementById("catchArea").innerHTML = `
        <h2>TIME UP! 💗</h2>
        <button type="button" class="primary-btn" onclick="startCatchGame()">PLAY AGAIN 💗</button>
    `;

    document.getElementById("catchResult").textContent =
        `You caught ${catchScore} hearts! My heart belongs to you, MAMA! ❤️`;
}

function stopCatchGame() {
    catchRunning = false;

    clearInterval(catchTimer);
    clearInterval(spawnTimer);
    catchTimer = null;
    spawnTimer = null;
}


/* =====================================
   MEMORY MATCH GAME
===================================== */

const memorySymbols = [
    "💗", "💌", "🧸", "🌷",
    "💖", "🎀", "❤️", "✨"
];

let memoryCards = [];
let firstCard = null;
let secondCard = null;
let lockMemory = false;
let matchedPairs = 0;
let moves = 0;
let memoryTimeout = null;

function startMemoryGame() {
    clearTimeout(memoryTimeout);

    showPage("memoryGame");

    matchedPairs = 0;
    moves = 0;
    firstCard = null;
    secondCard = null;
    lockMemory = false;

    document.getElementById("moves").textContent = 0;
    document.getElementById("memoryResult").textContent = "";

    memoryCards = [...memorySymbols, ...memorySymbols]
        .sort(() => Math.random() - 0.5);

    const grid = document.getElementById("memoryGrid");
    grid.innerHTML = "";

    memoryCards.forEach((symbol) => {
        const button = document.createElement("button");

        button.className = "memory-card-item";
        button.textContent = "❔";
        button.dataset.symbol = symbol;

        button.onclick = () => flipCard(button);

        grid.appendChild(button);
    });
}

function flipCard(card) {
    if (lockMemory || card.classList.contains("matched") ||
        card === firstCard) return;

    card.textContent = card.dataset.symbol;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    document.getElementById("moves").textContent = moves;

    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        firstCard = null;
        secondCard = null;

        if (matchedPairs === memorySymbols.length) {
            document.getElementById("memoryResult").textContent =
                `YOU DID IT MAMA! 🥹 All pairs matched in ${moves} moves! ❤️`;
        }
    } else {
        lockMemory = true;

        memoryTimeout = setTimeout(() => {
            firstCard.textContent = "❔";
            secondCard.textContent = "❔";

            firstCard = null;
            secondCard = null;
            lockMemory = false;
        }, 850);
    }
}


/* =====================================
   HEART TAP GAME (FIXED)
===================================== */

let tapScore = 0;
let tapTime = 5;
let tapTimer = null;
let tapRunning = false;

function startTapGame() {
    showPage("tapGame");
    stopTapGame();

    tapScore = 0;
    tapTime = 5;
    tapRunning = true;

    document.getElementById("tapScore").textContent = "0";
    document.getElementById("tapTime").textContent = "5";
    document.getElementById("tapResult").textContent = "GO GO GO! TAP THE HEART! 💗";

    const button = document.getElementById("tapButton");
    button.disabled = false;

    tapTimer = setInterval(() => {
        tapTime--;

        document.getElementById("tapTime").textContent = tapTime;

        if (tapTime <= 0) {
            finishTapGame();
        }
    }, 1000);
}

function tapHeart() {
    if (!tapRunning) return;

    tapScore++;
    document.getElementById("tapScore").textContent = tapScore;

    if (tapScore >= 10) {
        finishTapGame();
    }
}

function finishTapGame() {
    stopTapGame();

    document.getElementById("tapButton").disabled = true;

    if (tapScore >= 10) {
        document.getElementById("tapResult").textContent =
            "WOW! You won my heart, MAMA! ❤️";
    } else {
        document.getElementById("tapResult").textContent =
            "You tapped " + tapScore + " hearts! My heart is already yours! 💗";
    }
}

function stopTapGame() {
    tapRunning = false;
    clearInterval(tapTimer);
    tapTimer = null;

    const button = document.getElementById("tapButton");
    if (button) button.disabled = true;
}


/* =====================================
   SECRET SURPRISE GAME (FIXED - ALWAYS OPENABLE)
===================================== */

const giftMessages = [
    "You are my favourite person in the whole world! ❤️",
    "If I could choose again, I would still choose you, MAMA! 💗",
    "One tight hug and a million kisses for my chella kutty! 😘",
    "12:21 – My favourite code, my favourite person, my forever love! 💌"
];

let openedGifts = new Set();

function openSurpriseGame() {
    showPage("surpriseGame");
    openedGifts.clear();

    const buttons = document.querySelectorAll(".gift-grid button");
    buttons.forEach(btn => {
        btn.textContent = "🎁";
        btn.disabled = false;
    });

    document.getElementById("giftMessage").textContent =
        "Your surprise is waiting... 💌";
}

function revealGift(index) {
    openedGifts.add(index);

    const buttons = document.querySelectorAll(".gift-grid button");
    buttons[index].textContent = "💝";

    let msg = giftMessages[index];
    if (openedGifts.size === 4) {
        msg += " YOU UNLOCKED ALL MY LOVE! 🥹❤️";
    }

    document.getElementById("giftMessage").textContent = msg;

    for (let i = 0; i < 6; i++) {
        createHeart();
    }
}


/* =====================================
   LOVE LETTER
===================================== */

function openLetter() {
    document.getElementById("envelope").classList.add("hidden");

    const letter = document.getElementById("letterContent");

    letter.classList.remove("hidden");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    for (let i = 0; i < 20; i++) {
        createHeart();
    }
}