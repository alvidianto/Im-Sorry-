// ==========================
// SCRIPT.JS
// ==========================

const envelope = document.getElementById("envelope");
const opening = document.getElementById("opening");
const mainCard = document.getElementById("mainCard");
const typingText = document.getElementById("typingText");
const loveBtn = document.getElementById("loveBtn");
const loveEmoji = document.getElementById("loveEmoji");
const flowerContainer = document.getElementById("flowerContainer");
const confettiContainer = document.getElementById("confettiContainer");
const fireworks = document.getElementById("fireworks");
const bgMusic = document.getElementById("bgMusic");

const message = `Maaf ya tadi aku marah-marah gara-gara main game sampai bikin kamu bad mood.

Itu murni salah aku, kamu nggak salah kok.

Aku nyesel udah ngeluarin emosi ke kamu.

Aku janji bakal belajar buat nggak marah-marah lagi dan lebih jaga sikap.

Semoga kamu mau maafin aku ya.

Love you 😔❤️🌹🌷`;

let index = 0;
let opened = false;

// ==========================
// BUKA AMPLOP
// ==========================

envelope.addEventListener("click", () => {

    if(opened) return;

    opened = true;

    envelope.classList.add("open");

    createGlow();

    setTimeout(() => {

        opening.style.opacity = "0";

    },1200);

    setTimeout(() => {

        opening.style.display = "none";

        mainCard.style.display = "flex";

        typeMessage();

        try{
            bgMusic.play();
        }catch(e){}

    },1800);

});

// ==========================
// TYPING EFFECT
// ==========================

function typeMessage(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        typingText.scrollTop = typingText.scrollHeight;

        index++;

        setTimeout(typeMessage,35);

    }else{

        loveBtn.style.display = "inline-block";

    }

}

// ==========================
// GLOW
// ==========================

function createGlow(){

    envelope.animate([

        {
            transform:"scale(1)"
        },

        {
            transform:"scale(1.12)"
        },

        {
            transform:"scale(1)"
        }

    ],{

        duration:900

    });

}

// ==========================
// TOMBOL LOVE
// ==========================

loveBtn.addEventListener("click", () => {

    loveEmoji.style.display = "block";

    loveBtn.disabled = true;

    loveBtn.innerHTML = "❤️ Love You ❤️";

    launchConfetti();

    launchFireworks();

});

// ==========================
// HATI & BUNGA
// ==========================

setInterval(() => {

    const item = document.createElement("div");

    item.className = "fall";

    item.innerHTML = Math.random() > .5 ? "❤️" : "🌸";

    item.style.left = Math.random()*100 + "vw";

    item.style.fontSize = (18 + Math.random()*18) + "px";

    item.style.animationDuration = (4 + Math.random()*4) + "s";

    flowerContainer.appendChild(item);

    setTimeout(()=>{

        item.remove();

    },8000);

},250);

// ==========================
// CONFETTI
// ==========================

function launchConfetti(){

    for(let i=0;i<180;i++){

        const c=document.createElement("div");

        c.className="fall";

        c.innerHTML=["🎉","✨","💖","🌸","❤️"][Math.floor(Math.random()*5)];

        c.style.left=Math.random()*100+"vw";

        c.style.fontSize=(18+Math.random()*20)+"px";

        c.style.animationDuration=(2+Math.random()*2)+"s";

        confettiContainer.appendChild(c);

        setTimeout(()=>{

            c.remove();

        },5000);

    }

}

// ==========================
// FIREWORKS
// ==========================

function launchFireworks(){

    for(let i=0;i<8;i++){

        setTimeout(()=>{

            createFirework();

        },i*400);

    }

}

function createFirework(){

    const x=Math.random()*window.innerWidth;
    const y=Math.random()*(window.innerHeight*0.6)+50;

    for(let i=0;i<35;i++){

        const p=document.createElement("div");

        p.style.position="fixed";
        p.style.left=x+"px";
        p.style.top=y+"px";
        p.style.width="8px";
        p.style.height="8px";
        p.style.borderRadius="50%";
        p.style.background=`hsl(${Math.random()*360},100%,70%)`;
        p.style.pointerEvents="none";
        p.style.zIndex="9999";

        fireworks.appendChild(p);

        const angle=(Math.PI*2*i)/35;
        const distance=80+Math.random()*70;

        p.animate([
            {
                transform:"translate(0,0) scale(1)",
                opacity:1
            },
            {
                transform:`translate(${Math.cos(angle)*distance}px,${Math.sin(angle)*distance}px) scale(0)`,
                opacity:0
            }
        ],{
            duration:1200,
            easing:"ease-out"
        });

        setTimeout(()=>p.remove(),1300);

    }

}

// ==========================
// PARTICLES
// ==========================

for(let i=0;i<25;i++){

    const dot=document.createElement("div");

    dot.style.position="fixed";
    dot.style.width="4px";
    dot.style.height="4px";
    dot.style.borderRadius="50%";
    dot.style.background="rgba(255,255,255,.7)";
    dot.style.left=Math.random()*100+"vw";
    dot.style.top=Math.random()*100+"vh";
    dot.style.pointerEvents="none";
    dot.style.zIndex="-1";

    document.body.appendChild(dot);

    dot.animate([
        {transform:"translateY(0px)",opacity:.2},
        {transform:"translateY(-30px)",opacity:1},
        {transform:"translateY(0px)",opacity:.2}
    ],{
        duration:2500+Math.random()*2500,
        iterations:Infinity
    });

}

// ==========================
// END
// ==========================
