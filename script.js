const CORRECT_PASSWORD = "baby143";

/* PASSWORD */
function checkPassword(){
  const pass = password.value;
  const name = gfName.value.trim();
  if(pass===CORRECT_PASSWORD && name){
    lockScreen.style.display="none";
    mainContent.style.display="block";
    bgMusic.play();
    nameBig.innerText=name;
    startTyping(name);
    startCamera();
    startFireworks();
    setTimeout(()=>nameFirework(name),2000);
    setTimeout(startRainbowHearts,5000);
  }else{
    errorText.innerText="Wrong Password 💔";
    lockScreen.classList.add("shake");
    setTimeout(()=>lockScreen.classList.remove("shake"),400);
  }
}

/* TYPING */
function startTyping(name){
  const txt=`Dear ${name}, happy new year! you make my days better just by being me 💖`;
  let i=0;
  typingText.innerHTML="";
  (function t(){
    if(i<txt.length){
      typingText.innerHTML+=txt[i++];
      setTimeout(t,60);
    }
  })();
}

/* CAMERA */
const ctx=photo.getContext("2d");
function startCamera(){
  navigator.mediaDevices.getUserMedia({video:true})
    .then(s=>video.srcObject=s);
}
function capture(){
  photo.width=video.videoWidth;
  photo.height=video.videoHeight;
  ctx.drawImage(video,0,0);
}
function savePhoto(){
  const a=document.createElement("a");
  a.href=photo.toDataURL();
  a.download="memory.png";
  a.click();
}
function sendWhatsApp(){
  window.open("https://wa.me/?text=Happy New Year ❤️","_blank");
}

/* FIREWORKS */
const fw=document.getElementById("fireworks");
const fctx=fw.getContext("2d");
fw.width=innerWidth; fw.height=innerHeight;
window.onresize=()=>{fw.width=innerWidth;fw.height=innerHeight;}

let sparks=[];
function fire(){
  const x=Math.random()*fw.width;
  const y=Math.random()*fw.height/2;
  for(let i=0;i<30;i++){
    sparks.push({
      x,y,
      vx:(Math.random()-0.5)*5,
      vy:(Math.random()-0.5)*5,
      life:80,
      color:`hsl(${Math.random()*360},100%,60%)`
    });
  }
}
function draw(){
  fctx.clearRect(0,0,fw.width,fw.height);
  sparks.forEach((p,i)=>{
    fctx.fillStyle=p.color;
    fctx.font="18px serif";
    fctx.fillText("❤️",p.x,p.y);
    p.x+=p.vx; p.y+=p.vy; p.life--;
    if(p.life<=0) sparks.splice(i,1);
  });
  requestAnimationFrame(draw);
}
function startFireworks(){
  draw();
  setInterval(fire,900);
}

/* NAME FIREWORK */
function nameFirework(name){
  fctx.font="bold 90px Arial";
  fctx.fillStyle="white";
  fctx.textAlign="center";
  fctx.fillText(name,fw.width/2,fw.height/2);
}

/* RAINBOW HEARTS */
function startRainbowHearts(){
  setInterval(fire,600);
}
