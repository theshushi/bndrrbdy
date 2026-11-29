const pages = document.querySelectorAll(".page");

const nextButtons = document.querySelectorAll(".next-btn");
const prevButtons = document.querySelectorAll(".prev-btn");

const music = document.getElementById("bgMusic");

let currentPage = 0;

/* Show Page */

function showPage(index){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

}

/* Next Buttons */

nextButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentPage < pages.length - 1){

            currentPage++;

            showPage(currentPage);

        }

    });

});

/* Previous Buttons */

prevButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentPage > 0){

            currentPage--;

            showPage(currentPage);

        }

    });

});

/* Music Start */

const startMusicButton =
document.querySelector(".start-music");

if(startMusicButton){

    startMusicButton.addEventListener("click",()=>{

        music.play().catch(()=>{});

    });

}

/* Floating Hearts */

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["❤","💖","💕","🌷"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize =
        (Math.random()*18 + 14) + "px";

    heart.style.animationDuration =
        (Math.random()*5 + 6) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,700);

/* First Page */

showPage(currentPage);