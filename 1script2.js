const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

let scale = 1;

// زر NO يهرب
noBtn.addEventListener("mouseover", () => {

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // تكبير زر YES
    scale += 0.1;
    yesBtn.style.transform = 'scale(${scale})';

    // إنشاء قلب
    createHeart();
});

// عند الضغط على YES
yesBtn.addEventListener("click", () => {

    document.body.innerHTML = `
        <div style="
            display:flex;
            justify-content:center;
            align-items:center;
            flex-direction:column;
            height:100vh;
            background:#ffe4ef;
            text-align:center;
        ">
            <h1 style="font-size:60px;color:#ff2d7a;">
                💖 YAY!! 💖
            </h1>

            <h2 style="font-size:35px;">
                You made me the happiest person ever! 🌸
            </h2>

            <p style="font-size:70px;">💍💖🌹</p>
        </div>
    `;

});

// مطر قلوب
function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left = Math.random()*window.innerWidth+"px";

    heart.style.top = "-30px";

    heart.style.fontSize = (20+Math.random()*30)+"px";

    heart.style.pointerEvents="none";

    document.body.appendChild(heart);

    let y=-30;

    const fall=setInterval(()=>{

        y+=5;

        heart.style.top=y+"px";

        if(y>window.innerHeight){

            clearInterval(fall);

            heart.remove();

        }

    },20);

}

setInterval(createHeart,500);