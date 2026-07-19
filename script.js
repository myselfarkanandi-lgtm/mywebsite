// Current request count
let count = 0;

// Romantic messages
const requests = [

"🥺 Please don't break my heart...",
"❤️ Just give me one chance...",
"🌹 I promise I'll always respect you.",
"💖 You're the reason I smile every day.",
"🥰 My heart chose only you.",
"🌸 I will always support you.",
"💕 Life feels beautiful with you.",
"✨ Please think once again.",
"🌷 I really mean every word.",
"💞 You are so special to me.",
"🌹 I don't want to lose you.",
"❤️ I'll always stand beside you.",
"🥹 Your smile means everything.",
"💍 Let me make you happy.",
"💖 Please trust my love.",
"🌺 My heart belongs to you.",
"🥰 Every heartbeat says your name.",
"❤️ You're my favorite person.",
"🌹 One last chance, please...",
"🥺 Say YES... Please ❤️"

];

// Change page
function nextPage(page){

document.querySelectorAll(".page").forEach(p=>{

p.classList.remove("active");

});

document.getElementById("page"+page).classList.add("active");

}

// YES
function yesClicked(){

nextPage(4);

heartExplosion();

}

// NO
function noClicked(){

nextPage(3);

changeMessage();

}

// Change request message
function changeMessage(){

document.getElementById("requestText").innerHTML=requests[count];

count++;

if(count>=requests.length){

count=0;

}

}

// Escaping button

const move=document.getElementById("moveBtn");

move.addEventListener("mouseover",()=>{

let x=Math.random()*80;

let y=Math.random()*80;

move.style.position="absolute";

move.style.left=x+"vw";

move.style.top=y+"vh";

});

// Heart Explosion

function heartExplosion(){

for(let i=0;i<60;i++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animation="fly 3s linear forwards";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},3000);

}

}

// Animation

const style=document.createElement("style");

style.innerHTML=`

@keyframes fly{

0%{

transform:translateY(0) scale(1);

opacity:1;

}

100%{

transform:translateY(-120vh) scale(2);

opacity:0;

}

}

`;

document.head.appendChild(style);