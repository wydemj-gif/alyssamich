/* =========================================
   OUR LITTLE UNIVERSE
   SCRIPT.JS PART 1
========================================= */

/* =========================================
   LOADING SCREEN
========================================= */

const isMobile = window.matchMedia("(max-width: 768px)").matches;

window.addEventListener("load",()=>{

    const loading = document.getElementById(
        "loading-screen"
    );

    setTimeout(()=>{

        loading.style.opacity="0";

        setTimeout(()=>{

            loading.style.display="none";

        },1000);

    },4000);

    createAmbientStars();

});

function createAmbientStars() {
    const fragment = document.createDocumentFragment();
    const starCount = isMobile ? 8 : 20;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("span");
        star.className = "ambient-star";
        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";
        star.style.animationDelay = Math.random() * 8 + "s";
        star.style.animationDuration = (8 + Math.random() * 6) + "s";
        fragment.appendChild(star);
    }

    document.body.appendChild(fragment);
}




/* =========================================
   PASSWORD SYSTEM
========================================= */

const correctPassword = "08142025";
const startJourney = document.getElementById("startJourney");
const gameButtons = document.querySelectorAll(".game-card button");
const heartCollector = document.getElementById("heartCollector");
const heartButton = document.getElementById("heartButton");
let gameInteractionsAttached = false;
let heartCount = 0;
let game1Completed = false;
let game2Completed = false;
let game3Completed = false;

function showMessageModal(title, message) {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(5, 0, 20, 0.72)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = "2000";
    overlay.style.padding = "20px";
    overlay.innerHTML = `
        <div style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(16px); border-radius: 24px; padding: 28px 24px; max-width: 520px; width: 100%; max-height: 85vh; overflow-y: auto; text-align: center; color: white; box-shadow: 0 18px 50px rgba(0,0,0,0.35);">
            <h3 style="margin: 0 0 12px; font-size: 1.3rem;">${title}</h3>
            <p style="margin: 0 0 16px; line-height: 1.7; color: rgba(255,255,255,0.9); white-space: pre-line;">${message}</p>
            <button style="margin-top: 6px;">Close</button>
        </div>
    `;
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay || event.target.tagName === "BUTTON") {
            overlay.remove();
        }
    });
    document.body.appendChild(overlay);
}

function attachGameInteractions() {
    if (gameInteractionsAttached || !gameButtons.length) return;
    gameInteractionsAttached = true;

    gameButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            if (button.disabled) return;

            if (button.id === "heartButton") {
                playHeartCollectGame();
            } else if (index === 1) {
                startPuzzle();
            } else {
                openGift();
            }
        });
    });
}

function playHeartCollectGame() {
    if (heartCount >= 11) {
        showMessageModal("Game 1", "You already collected all 11 hearts. My love for you is endless. ❤️");
        return;
    }

    heartCount += 1;
    createHearts(3);

    if (heartCollector) {
        const heart = document.createElement("span");
        heart.className = "heart-dot";
        heart.textContent = "❤️";
        heartCollector.appendChild(heart);
    }

    if (heartCount >= 11) {
        game1Completed = true;
        if (heartButton) {
            heartButton.textContent = "Completed 💖";
        }
        showMessageModal("Game 1 Complete", "You gathered every tiny heart, and with each one, you reminded me how much I adore you. Thank you for being my favorite miracle, my sweetest love, and my forever. 💙");
        revealUnlockedContent();
    } else {
        showMessageModal("Game 1", `You collected heart ${heartCount} of 11. Every little bit feels like a soft reminder that you are the sweetest part of my life. 💖`);
    }
}

if (startJourney) {
    startJourney.addEventListener("click", () => {
        const heroSection = document.querySelector(".hero");
        const introSection = document.querySelector(".intro");
        const proposalSection = document.getElementById("proposal");

        if (heroSection) {
            heroSection.style.display = "none";
        }

        if (introSection) {
            introSection.style.display = "none";
        }

        if (proposalSection) {
            proposalSection.classList.add("visible");
            setTimeout(() => {
                proposalSection.scrollIntoView({ behavior: "smooth", block: "start" });
                window.scrollBy({ top: -30, behavior: "smooth" });
            }, 120);
        }

        if (typeof music !== "undefined" && music && typeof music.play === "function") {
            music.play().catch(() => {});
        }
    });
}

const passwordInput =
document.getElementById("password");

const unlockButton =
document.getElementById("unlock");

const passwordMessage =
document.getElementById("passwordMessage");

const unlockableContent =
document.getElementById("unlockableContent");

unlockButton.addEventListener(
"click",
()=>{

    let enteredPassword =
    passwordInput.value;

    if(enteredPassword === correctPassword){

        passwordMessage.innerHTML =
        "❤️ Welcome to our universe, loveee!";

        passwordMessage.style.color =
        "#ff9ed8";

        if (unlockableContent) {
            setTimeout(() => {
                unlockableContent.classList.add("visible");
                unlockableContent.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 400);
        }

        document.querySelectorAll(
        ".game-card button"
        )
        .forEach(btn=>{

            btn.disabled=false;

            btn.innerHTML="Play ❤️";

        });

        if (heartButton) {
            heartButton.textContent = "Collect ❤️";
        }

        attachGameInteractions();

        createHearts(20);

        createRosePetals(15);

    }

    else{

        passwordMessage.innerHTML =
        "❌ Wrong password, try again loveee";

        passwordMessage.style.color =
        "#ff5555";

        passwordInput.value="";

    }

});




/* =========================================
   MUSIC SYSTEM
========================================= */

const music =
document.getElementById("bgMusic");

const musicButton =
document.getElementById("musicButton");

let musicPlaying=false;

musicButton.addEventListener(
"click",
()=>{

    if(musicPlaying){

        music.pause();

        musicButton.innerHTML =
        "🎵";

        musicPlaying=false;

    }

    else{

        music.play();

        musicButton.innerHTML =
        "⏸️";

        musicPlaying=true;

    }

});




/* =========================================
   ROSE PETALS
========================================= */

function createRosePetals(amount){

    const container =
    document.getElementById(
    "rose-container"
    );

    const reducedAmount = isMobile ? Math.ceil(amount * 0.5) : amount;

    for(let i=0;i<reducedAmount;i++){

        let petal =
        document.createElement(
        "div"
        );

        petal.className =
        "rose-petal";

        petal.innerHTML =
        "🌹";

        petal.style.left =
        Math.random()*100+"%";

        petal.style.animationDuration =
        (5+Math.random()*5)+"s";

        petal.style.animationDelay =
        Math.random()*5+"s";

        container.appendChild(
        petal
        );

    }

}



/* =========================================
   FLOATING HEARTS
========================================= */

function createHearts(amount){

    const container =
    document.getElementById(
    "heart-container"
    );

    const reducedAmount = isMobile ? Math.ceil(amount * 0.5) : amount;

    for(let i=0;i<reducedAmount;i++){

        let heart =
        document.createElement(
        "div"
        );

        heart.className =
        "floating-heart";

        heart.innerHTML =
        "❤️";

        heart.style.left =
        Math.random()*100+"%";

        heart.style.animationDuration =
        (12+Math.random()*12)+"s";

        heart.style.animationDelay =
        Math.random()*5+"s";

        heart.addEventListener("click", () => {
            showMessageModal("A Little Heartbeat for You", "You found a tiny heartbeat from my heart. I’m always thinking of you, loveee. 💙\n\nEvery beat says: I love you, and I’m still choosing you, always. 🫶");
            createConfetti();
            heart.remove();
        });

        container.appendChild(
        heart
        );

    }

}



/* AUTO EFFECT START */

setTimeout(()=>{

    createRosePetals(10);

    createHearts(10);

},4500);



/* =========================================
   RELATIONSHIP COUNTER
========================================= */

/*
   Relationship Start:
   August 14, 2025

   Monthsary:
   August 14, 2026

*/

const relationshipDate =
new Date("August 14, 2025 00:00:00");

function updateCounter(){

    const now =
    new Date();

    const difference =
    now - relationshipDate;

    const seconds =
    Math.floor(
        difference / 1000
    );

    const minutes =
    Math.floor(
        seconds / 60
    );

    const hours =
    Math.floor(
        minutes / 60
    );

    const days =
    Math.floor(
        hours / 24
    );

    const months =
    Math.floor(
        days / 30.44
    );

    document.getElementById(
        "months"
    ).innerHTML =
    months;

    document.getElementById(
        "days"
    ).innerHTML =
    days;

    document.getElementById(
        "hours"
    ).innerHTML =
    hours % 24;

    document.getElementById(
        "minutes"
    ).innerHTML =
    minutes % 60;

    document.getElementById(
        "seconds"
    ).innerHTML =
    seconds % 60;

}

setInterval(
updateCounter,
1000
);

updateCounter();


/* =========================================
   FOREVER QUESTION
========================================= */

const yesButton =
document.getElementById(
"yesButton"
);

const noButton =
document.getElementById(
"noButton"
);

const proposalResult =
document.getElementById(
"proposalResult"
);

const passwordSection =
document.getElementById("passwordSection");

if(yesButton){

    yesButton.addEventListener(
    "click",
    ()=>{

        proposalResult.innerHTML =

        `
        ❤️🥹

        Thank you loveee...

        I promise to continue choosing you.

        More memories,
        more laughs,
        more adventures,
        and more years together.

        ❤️

        `;

        if (passwordSection) {
            setTimeout(() => {
                passwordSection.classList.add("visible");
                passwordSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 600);
        }

        createHearts(40);

        createFireworks();

    });

}

/* =========================================
   FUNNY NO BUTTON
========================================= */

if(noButton){

    noButton.addEventListener(
    "mouseover",
    ()=>{

        let x =
        Math.random()*300-150;

        let y =
        Math.random()*200-100;

        noButton.style.transform =

        `
        translate(${x}px,${y}px)
        `;

    });

}

/* =========================================
   FIREWORKS
========================================= */

function createFireworks(){

    const container =
    document.querySelector(
    ".firework-container"
    );

    for(
    let i=0;
    i<50;
    i++
    ){

        let fire =
        document.createElement(
        "span"
        );

        fire.className =
        "firework";

        fire.style.left =
        "50%";

        fire.style.top =
        "50%";

        fire.style.setProperty(
        "--x",
        `${Math.random()*500-250}px`
        );

        fire.style.setProperty(
        "--y",
        `${Math.random()*500-250}px`
        );

        container.appendChild(
        fire
        );

    }

}

/* =========================================
   MYSTERY GIFT SYSTEM
========================================= */

let giftOpened =
false;

function openGift(){

    if(giftOpened)
    return;

    giftOpened=true;

    const reveal = document.createElement("div");
    reveal.style.position = "fixed";
    reveal.style.inset = "0";
    reveal.style.background = "rgba(8, 2, 25, 0.9)";
    reveal.style.display = "flex";
    reveal.style.alignItems = "center";
    reveal.style.justifyContent = "center";
    reveal.style.zIndex = "2500";
    reveal.innerHTML = `
        <div style="text-align:center; color:white; padding:28px; max-width:440px; border-radius:24px; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.2); backdrop-filter:blur(18px); box-shadow:0 24px 60px rgba(0,0,0,0.35);">
            <div style="font-size:3rem; margin-bottom:10px;">🎁✨</div>
            <h3 style="margin:0 0 12px; font-size:1.35rem;">A Little Surprise for You</h3>
            <p style="margin:0 0 16px; line-height:1.7; color:rgba(255,255,255,0.92);">Loveee, ikaw ang pinakamagandang regalo na dumating sa buhay ko. Sa bawat araw, ikaw ang dahilan kung bakit ang mundo ko ay mas maganda. ❤️</p>
            <button style="margin-top:6px;">Open My Heart</button>
        </div>
    `;
    reveal.addEventListener("click", (event) => {
        if (event.target === reveal || event.target.tagName === "BUTTON") {
            reveal.remove();
            game3Completed = true;
            showMessageModal("Game 3 Complete", "A little surprise for you, because even the smallest moments with you feel like a treasure I never want to lose. You are my favorite gift, my comfort, and the love I will always choose. 💗");
            revealUnlockedContent();
        }
    });
    document.body.appendChild(reveal);

    createHearts(30);
    createFireworks();

}

/* =========================================
   PUZZLE GAME FOUNDATION
========================================= */

let puzzlePieces = [];
let puzzleBoard = document.getElementById("puzzleBoard");
let puzzleButton = document.getElementById("puzzleButton");
let puzzleSolved = false;

function renderPuzzle() {
    if (!puzzleBoard) return;

    puzzleBoard.innerHTML = "";

    puzzlePieces.forEach((value, index) => {
        const tile = document.createElement("button");
        tile.className = "puzzle-tile";
        tile.dataset.index = index;

        if (value === "") {
            tile.classList.add("empty");
            tile.textContent = "";
        } else {
            tile.textContent = value;
        }

        tile.addEventListener("click", () => {
            movePuzzleTile(index);
        });

        puzzleBoard.appendChild(tile);
    });

    const isSolved = puzzlePieces.every((value, index) => value === index + 1 || (index === puzzlePieces.length - 1 && value === ""));
    if (isSolved && puzzleSolved) {
        game2Completed = true;
        puzzleBoard.classList.add("success");
        showMessageModal("Game 2 Complete", "You completed the puzzle, and it felt like my heart found its way back to you all over again. Every little piece reminds me that loving you is the sweetest thing I could ever do. 💫");
        revealUnlockedContent();
    } else {
        puzzleBoard.classList.remove("success");
    }
}

function movePuzzleTile(index) {
    if (puzzleSolved) return;

    const emptyIndex = puzzlePieces.indexOf("");
    const isAdjacent = Math.abs(index - emptyIndex) === 1 || Math.abs(index - emptyIndex) === 2;

    if (!isAdjacent) return;

    [puzzlePieces[index], puzzlePieces[emptyIndex]] = [puzzlePieces[emptyIndex], puzzlePieces[index]];
    renderPuzzle();

    if (puzzlePieces.every((value, index) => value === index + 1 || (index === puzzlePieces.length - 1 && value === ""))) {
        puzzleSolved = true;
        renderPuzzle();
    }
}

function startPuzzle() {
    if (!puzzleBoard) return;

    puzzleSolved = false;
    puzzlePieces = [1, 2, 3, ""];
    puzzlePieces.sort(() => Math.random() - 0.5);

    if (puzzleButton) {
        puzzleButton.disabled = false;
        puzzleButton.textContent = "Play Again 💖";
    }

    renderPuzzle();
    showMessageModal("Puzzle Time", "Arrange the tiles so the heart puzzle is complete. ❤️");
}

if (puzzleButton) {
    puzzleButton.addEventListener("click", () => {
        startPuzzle();
    });
}

/* =========================================
   EXTRA SURPRISES
========================================= */

let foundHearts = 0;
let giftBoxCreated = false;

function revealUnlockedContent() {
    const sectionsToReveal = document.querySelectorAll('.hidden-after-games');
    if (game1Completed && game2Completed && game3Completed) {
        sectionsToReveal.forEach((section) => section.classList.add('visible'));
        setTimeout(() => {
            showMessageModal('Happy 11th Monthsary, Loveee', 'Hi loveee! 🤍\n\nHappy 11th Monthsary sa atin! 🥹🎉 Grabe, hindi ko namalayan na umabot na pala tayo ng 11 months. Ang bilis ng panahon, parang kailan lang nagsisimula pa lang tayong mag-usap at mas makilala ang isa\'t isa. Ngayon, ang dami na nating memories na sabay nating nabuo. ❤️\n\nUna sa lahat, gusto kitang pasalamatan. 🥺🤍 Salamat dahil dumating ka sa buhay ko. Salamat dahil pinili mong mahalin ako kahit alam mong hindi ako perpekto. Salamat sa lahat ng pag-intindi, sa pasensya mo, sa effort mo, at sa pagmamahal na araw-araw mong pinaparamdam sa akin. 🌷\n\nSa loob ng 11 months, ang dami na nating pinagdaanan. Hindi lang puro saya at kilig ang relasyon natin. Dumaan din tayo sa tampuhan, hindi pagkakaintindihan, lungkot, at mga araw na pareho tayong napapagod. 😔 Pero sa kabila ng lahat ng iyon, nandito pa rin tayo. Hindi tayo sumuko. Pinili nating mag-usap, magkaintindihan, at ayusin ang mga problema natin. ❤️\n\nLoveee, gusto kong malaman mo na napakasaya ko dahil ikaw ang naging partner ko. 🥹❤️ Ang dami mong naitulong sa buhay ko kahit minsan hindi mo napapansin. Kapag masaya ako, ikaw ang una kong gustong kwentuhan. Kapag pagod ako, ikaw ang gusto kong kausap. Kapag may problema ako, gumagaan ang pakiramdam ko basta alam kong nandiyan ka. 🤍\n\nHindi mo kailangan gumawa ng mamahaling surprise para mapasaya ako. Kahit simpleng “Good morning,” “Kumain ka na ba?” o “Ingat ka.” sapat na iyon para mapasaya ang buong araw ko. 🥺🌷\n\nMarami pa tayong kailangang matutunan bilang mag-partner. Alam kong may mga pagkakataon pa rin na magkakamali tayo. Pero gusto kong malaman mo na handa akong matuto, handa akong magbago kung kinakailangan, at handa akong gawin ang lahat para mas maging maayos ang relasyon natin. ❤️\n\nHappy 11th Monthsary, loveee! 🎉❤️\n\nMaraming salamat sa lahat ng pagmamahal mo, sa pag-aalaga mo, sa pag-intindi mo, at sa pagpili mo sa akin sa bawat araw. Sana hindi lang 11 months ang ipagdiwang natin. Sana dumating ang panahon na tatawanan na lang natin itong mga unang months natin habang mas marami pa tayong alaalang nabubuo. 🥹✨\n\n🤍 Ikaw ang paborito kong tao.\n🌷 Ikaw ang pahinga ko kapag napapagod ako.\n🏡 Ikaw ang tahanan ko.\n❤️ At ikaw ang gusto kong makasama habang buhay.\n\nHappy 11th Monthsary ulit, loveee! 🥺🤍\n\nI love you so much. Ngayon, bukas, at sa lahat ng susunod pang araw. ❤️🌷✨');
        }, 800);
    }
}

function createGiftBox() {
    if (giftBoxCreated || document.querySelector('.gift-box')) return;
    giftBoxCreated = true;

    const gift = document.createElement('div');
    gift.className = 'gift-box';
    gift.innerHTML = '🎁';
    gift.style.position = 'fixed';
    gift.style.right = '24px';
    gift.style.top = '24px';
    gift.style.zIndex = '1800';
    gift.style.fontSize = '42px';
    gift.style.cursor = 'pointer';
    gift.style.animation = 'heartbeat 1.2s infinite';
    document.body.appendChild(gift);

    gift.addEventListener('click', () => {
        gift.style.transform = 'scale(1.3) rotate(360deg)';
        setTimeout(() => {
            showMessageModal('Secret Gift', 'My sweetest gift for you is this promise: I will keep choosing you, loving you, and making beautiful memories with you for as long as forever allows. Ikaw ang dahilan kung bakit ang bawat araw ko ay mas maganda, mas maliwanag, at mas meaningful. Salamat sa bawat ngiti, sa bawat yakap, sa bawat araw na pinili mo akong mahalin. You are my comfort, my joy, my favorite person, and the love I will carry in my heart every single day. Happy Happy 11 months of loveeee, iloveyouuuu always, at sobra-sobrang mahal kita 💙💙💙');
            createConfetti();
            createFireworks();
            gift.remove();
        }, 700);
    });
}

function createConfetti() {
    for (let i = 0; i < 90; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.innerHTML = '✨';
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.fontSize = '18px';
        confetti.style.animationDuration = (2 + Math.random() * 4) + 's';
        confetti.style.zIndex = '2600';
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 6000);
    }
}

document.querySelectorAll('.secret-heart').forEach((heart) => {
    heart.addEventListener('click', () => {
        if (heart.classList.contains('found')) return;

        heart.classList.add('found');
        heart.style.display = 'none';
        foundHearts += 1;
        showMessageModal('Hidden Heart Found', `You found heart ${foundHearts} of 5. ❤️`);

        if (foundHearts === 5) {
            showMessageModal('Congratulations', 'You found all hidden hearts. Another surprise is unlocked. ❤️');
            createFireworks();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.photo-card').forEach((card) => {
        card.addEventListener('click', () => {
            const message = card.getAttribute('data-message');
            if (message) {
                showMessageModal('A Memory for You', message);
            }
        });
    });

    createGiftBox();
});
