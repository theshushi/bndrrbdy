const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".next-btn");
const prevButtons = document.querySelectorAll(".prev-btn");
const music = document.getElementById("bgMusic");
const stickersContainer = document.getElementById("stickers-container") || document.body;

const SECRET_PASSWORD = "2304";
const STITCH_STICKERS = [
    "images/stitch1.png",
    "images/stitch2.png",
    "images/stitch3.png",
    "images/stitch4.png",
    "images/stitch5.png",
    "images/stitch6.png",
    "images/stitch7.png"

];
const FLOATING_EMOJIS = ["💙", "💙", "✨", "💙", "💙"];

const DEFAULT_HEART_LETTER = `Happiest birthday karuuu🌸!
I wish apki har wish purii ho
And i wishhhhh that m apke har birthday pe sth houu🤓
I wish you smile like a pookie bndrr all the time😚💕
`;

let currentPage = 0;

/* Password Gate */
function checkPassword(){
    const input = document.getElementById("passwordInput");
    const errorMsg = document.getElementById("errorMessage");
    const lockScreen = document.getElementById("password-screen");

    if(!input || !lockScreen) return;

    if(input.value.trim() === SECRET_PASSWORD){
        lockScreen.classList.add("hidden");
        if(errorMsg) errorMsg.textContent = "";
    } else {
        if(errorMsg) errorMsg.textContent = "Wrong code, try again!";
        input.value = "";
        input.focus();
    }
}

const passwordInput = document.getElementById("passwordInput");
if(passwordInput){
    passwordInput.addEventListener("keydown", (e)=>{
        if(e.key === "Enter") checkPassword();
    });
}

/* Show Page */
function showPage(index){
    pages.forEach(page=>{
        page.classList.remove("active");
    });

    if(pages[index]){
        currentPage = index;
        pages[index].classList.add("active");
    }
}

/* Next & Previous Buttons */
nextButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        if(currentPage < pages.length - 1){
            showPage(currentPage + 1);
        }
    });
});

prevButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        if(currentPage > 0){
            showPage(currentPage - 1);
        }
    });
});

/* Music Start */
const startMusicButton = document.querySelector(".start-music");
if(startMusicButton && music){
    startMusicButton.addEventListener("click",()=>{
        music.play().catch(()=>{});
    });
}

/* Slide 1 -> Slide 2 (4 Balloons) */
const openBalloonsBtn = document.getElementById("openBalloonsBtn");
if(openBalloonsBtn){
    openBalloonsBtn.addEventListener("click", ()=>{
        showPage(1);
    });
}

/* 4 Sparkle Balloons -> Pop Words -> Line -> Cake */
const balloonItems = document.querySelectorAll(".balloon-item");
const balloonLine = document.getElementById("balloonLine");
const cakeStage = document.getElementById("cakeStage");
let poppedCount = 0;

balloonItems.forEach(balloon => {
    balloon.addEventListener("click", () => {
        if(balloon.classList.contains("popped")) return;
        balloon.classList.add("popped");
        poppedCount++;

        const words = Array.from(document.querySelectorAll(".balloon-item.popped"))
            .map(el => el.dataset.word);

        if(balloonLine){
            balloonLine.textContent = words.join(" ... ");
        }

        if(poppedCount === balloonItems.length){
            setTimeout(() => {
                if(balloonLine) balloonLine.textContent = "you are so special ✨";
                if(cakeStage) cakeStage.style.display = "flex";
                cakeStage.style.flexDirection = "column";
                cakeStage.style.alignItems = "center";
            }, 450);
        }
    });
});

/* Blow Out Candle */
const cakeTrigger = document.getElementById("cakeTrigger");
const cakeImage = document.getElementById("cakeImage");
const cakeStatus = document.getElementById("cakeStatus");
const afterCakeNav = document.getElementById("afterCakeNav");

if(cakeTrigger){
    cakeTrigger.addEventListener("click", () => {
        cakeTrigger.classList.add("blown");
        if(cakeImage) cakeImage.src = "images/cake-blown.png";
        if(cakeStatus) cakeStatus.textContent = "Wish made! ✨💨";
        if(afterCakeNav) afterCakeNav.style.display = "flex";
    });
}

/* Slide 4: Envelope -> Auto-Typing Letter -> Click Screen to Advance */
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const envelopeStage = document.getElementById("envelopeStage");
const letterBox = document.getElementById("letterBox");
const typedLetterText = document.getElementById("typedLetterText");
const letterHint = document.getElementById("letterHint");
const letterNextBtn = document.getElementById("letterNextBtn");

let typingTimer = null;
let letterFinished = false;

function startTypingLetter(text){
    if(!typedLetterText) return;
    clearInterval(typingTimer);
    typedLetterText.textContent = "";
    letterFinished = false;
    let idx = 0;

    typingTimer = setInterval(() => {
        typedLetterText.textContent += text.charAt(idx);
        idx++;
        if(idx >= text.length){
            clearInterval(typingTimer);
            letterFinished = true;
            if(letterHint) letterHint.style.display = "block";
            if(letterNextBtn) letterNextBtn.style.display = "inline-block";
        }
    }, 32);
}

if(openEnvelopeBtn){
    openEnvelopeBtn.addEventListener("click", () => {
        if(envelopeStage) envelopeStage.style.display = "none";
        if(letterBox) letterBox.style.display = "block";
        startTypingLetter(DEFAULT_HEART_LETTER);
    });
}

if(letterBox){
    letterBox.addEventListener("click", (e) => {
        e.stopPropagation();
        if(!letterFinished){
            clearInterval(typingTimer);
            if(typedLetterText) typedLetterText.textContent = DEFAULT_HEART_LETTER;
            letterFinished = true;
            if(letterHint) letterHint.style.display = "block";
            if(letterNextBtn) letterNextBtn.style.display = "inline-block";
        } else if(currentPage === 3){
            showPage(4);
        }
    });
}

document.addEventListener("click", () => {
    if(currentPage === 3 && letterFinished && letterBox && letterBox.style.display !== "none"){
        showPage(4);
    }
});

/* Slide 5: Click Gift -> Pop Up Little GIF + Short Message Below */
const giftTriggerBtn = document.getElementById("giftTriggerBtn");
const giftPopup = document.getElementById("giftPopup");

if(giftTriggerBtn && giftPopup){
    giftTriggerBtn.addEventListener("click", () => {
        giftPopup.classList.add("open");
    });
}

/* Attach Tap Pop Interaction */
function enableTapPop(el){
    el.addEventListener("click", () => {
        el.classList.remove("tapped");
        void el.offsetWidth;
        el.classList.add("tapped");
    });
}

/* Floating Stitch Stickers */
function createStitchSticker(){
    if(!STITCH_STICKERS.length) return;

    const sticker = document.createElement("img");
    sticker.classList.add("stitch-sticker");
    sticker.src = STITCH_STICKERS[Math.floor(Math.random() * STITCH_STICKERS.length)];
    sticker.alt = "";

    enableTapPop(sticker);

    const isMobile = window.innerWidth <= 600;
    const size = isMobile
        ? (Math.random() * 14 + 24) // 24px to 38px on mobile
        : (Math.random() * 22 + 28); // 28px to 50px on larger screens

    sticker.style.width = size + "px";
    sticker.style.height = "auto";
    sticker.style.left = Math.random() * 92 + "vw";
    sticker.style.animationDuration = (Math.random() * 6 + 7) + "s";

    stickersContainer.appendChild(sticker);

    setTimeout(()=>{
        sticker.remove();
    }, 13500);
}
/* Floating Emojis */
function createFloatingEmoji(){
    if(!FLOATING_EMOJIS.length) return;

    const emoji = document.createElement("div");
    emoji.classList.add("stitch-sticker");
    emoji.textContent = FLOATING_EMOJIS[Math.floor(Math.random() * FLOATING_EMOJIS.length)];

    enableTapPop(emoji);

    const fontSize = Math.random() * 16 + 22;
    emoji.style.fontSize = fontSize + "px";
    emoji.style.lineHeight = "1";
    emoji.style.left = Math.random() * 94 + "vw";
    emoji.style.animationDuration = (Math.random() * 5 + 6) + "s";

    stickersContainer.appendChild(emoji);

    setTimeout(()=>{
        emoji.remove();
    }, 12000);
}

setInterval(createStitchSticker, 1300);
setInterval(createFloatingEmoji, 900);
createStitchSticker();
createFloatingEmoji();

/* First Page */
showPage(currentPage);