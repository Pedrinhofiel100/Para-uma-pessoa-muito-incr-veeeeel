const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* =====================
   ÁUDIO
===================== */

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

musicButton.addEventListener("click", () => {

    if(!musicPlaying){

        music.play();

        musicButton.classList.add("rotating");

        musicPlaying = true;

    }else{

        music.pause();

        musicButton.classList.remove("rotating");

        musicPlaying = false;

    }

});

/* =====================
   ESTRELAS
===================== */

const stars = [];

for(let i=0;i<250;i++){

    stars.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:Math.random()*2+1,
        speed:Math.random()*0.5+0.1
    });

}

let shootingStar = null;

function createShootingStar(){

    shootingStar = {
        x:Math.random()*canvas.width,
        y:0
    };

}

setInterval(createShootingStar,7000);

function animateSky(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "white";

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI*2
        );

        ctx.fill();

        star.y += star.speed;

        if(star.y > canvas.height){

            star.y = 0;
            star.x = Math.random()*canvas.width;

        }

    });

    if(shootingStar){

        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.moveTo(
            shootingStar.x,
            shootingStar.y
        );

        ctx.lineTo(
            shootingStar.x-80,
            shootingStar.y-20
        );

        ctx.stroke();

        shootingStar.x += 15;
        shootingStar.y += 10;

        if(
            shootingStar.y >
            canvas.height
        ){

            shootingStar = null;

        }

    }

    requestAnimationFrame(
        animateSky
    );

}

animateSky();

/* =====================
   GRAMA
===================== */

const garden =
document.getElementById("garden");

for(let i=0;i<800;i++){

    const blade =
    document.createElement("div");

    blade.classList.add("blade");

    blade.style.left =
    (i*(window.innerWidth/800))
    +"px";

    blade.style.height =
    (20+Math.random()*50)
    +"px";

    blade.style.animationDuration =
    (2+Math.random()*4)
    +"s";

    garden.appendChild(blade);

}

/* =====================
   FLORES
===================== */

const flowers = [];

const flowerTypes = [
    "🌹",
    "🌷",
    "🌸",
    "🌺",
    "🌻"
];

const bouquetBtn =
document.getElementById(
"bouquetBtn"
);

garden.addEventListener(
"click",
(e)=>{

    const flower =
    document.createElement("div");

    flower.classList.add(
    "flower"
    );

    flower.innerHTML =
    flowerTypes[
        Math.floor(
            Math.random()*
            flowerTypes.length
        )
    ];

    flower.style.left =
    e.offsetX+"px";

    flower.style.top =
    e.offsetY+"px";

    garden.appendChild(
    flower
    );

    setTimeout(()=>{

        flower.classList.add(
        "grown"
        );

    },50);

    flowers.push(flower);

    if(flowers.length >= 10){

        bouquetBtn.style.display =
        "inline-block";

    }

});

/* =====================
   MENSAGENS
===================== */

const messageBox =
document.getElementById(
"messageBox"
);

const messages = [

"✨ Você é incrível!",
"🌹 Seu sorriso ilumina o mundo.",
"🦋 Continue acreditando nos seus sonhos.",
"🌷 Você é muito especial.",
"💖 Nunca esqueça seu valor.",
"🌸 Seu brilho é único.",
"🌺 Você merece felicidade.",
"⭐ Você é mais brilhante que as estrelas.",
"💐 Cada dia é uma nova oportunidade.",
"🌙 Você ilumina até as noites mais escuras.",
"❤️ Seu coração é lindo.",
"🌻 Continue florescendo.",
"🌠 Você pode conquistar tudo.",
"✨ O mundo é melhor com você.",
"🩷 Você é uma pessoa rara.",
"🌹 Nunca deixe sua luz apagar.",
"🦋 Você inspira pessoas.",
"💖 Você merece todo amor do mundo.",
"🌷 Sua presença faz diferença.",
"⭐ Você é extraordinária."

];

function showMessage(){

    messageBox.innerHTML =
    messages[
        Math.floor(
            Math.random()*
            messages.length
        )
    ];

    messageBox.style.display =
    "block";

    setTimeout(()=>{

        messageBox.style.display =
        "none";

    },3000);

}

/* =====================
   BORBOLETAS
===================== */

function createButterfly(){

    const butterfly =
    document.createElement("div");

    butterfly.classList.add(
    "butterfly"
    );

    butterfly.innerHTML =
    "🦋";

    butterfly.style.left =
    "-50px";

    butterfly.style.top =
    (100+Math.random()*250)
    +"px";

    document.body.appendChild(
    butterfly
    );

    let x = -50;

    const speed =
    Math.random()*2+1;

    const fly =
    setInterval(()=>{

        x += speed;

        butterfly.style.left =
        x+"px";

        butterfly.style.top =
        (
            parseFloat(
                butterfly.style.top
            ) +
            Math.sin(x/30)
        ) + "px";

        if(
            x >
            window.innerWidth+50
        ){

            clearInterval(fly);

            butterfly.remove();

        }

    },16);

    butterfly.addEventListener(
    "click",
    showMessage
    );

    butterfly.addEventListener(
    "touchstart",
    showMessage
    );

}

setInterval(
createButterfly,
2500
);

/* =====================
   BUQUÊ
===================== */

const bouquet =
document.getElementById(
"bouquet"
);

bouquetBtn.addEventListener(
"click",
()=>{

    const centerX =
    window.innerWidth/2;

    const centerY =
    window.innerHeight/2;

    flowers.forEach(
    (flower,index)=>{

        flower.style.left =
        (
            centerX +
            Math.cos(index)*80
        ) + "px";

        flower.style.top =
        (
            centerY +
            Math.sin(index)*60
        ) + "px";

        flower.style.transform =
        "rotate(1440deg)";

    });

    setTimeout(()=>{

        bouquet.innerHTML =
        "💐";

        bouquet.classList.add(
        "show"
        );

        if(musicPlaying){

            bouquet.classList.add(
            "beat"
            );

        }

        for(let i=0;i<60;i++){

            const sparkle =
            document.createElement(
            "div"
            );

            sparkle.classList.add(
            "sparkle"
            );

            sparkle.innerHTML =
            "✨";

            sparkle.style.left =
            (
                centerX +
                Math.random()*300 -
                150
            ) + "px";

            sparkle.style.top =
            (
                centerY +
                Math.random()*300 -
                150
            ) + "px";

            document.body.appendChild(
            sparkle
            );

            setTimeout(()=>{

                sparkle.remove();

            },1000);

        }

    },2200);

});

/* =====================
   REDIMENSIONAR
===================== */

window.addEventListener(
"resize",
()=>{

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

});