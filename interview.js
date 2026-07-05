// ===============================
// InterviewPilot AI
// Mock Interview Engine
// ===============================

const questions = [

"Tell me about yourself.",

"Why do you want to join our company?",

"What is your biggest strength?",

"Describe a challenging project you worked on.",

"How do you handle deadlines?",

"Where do you see yourself in five years?"

];

const answers = [

"I'm a passionate software developer with strong problem solving skills.",

"I'm interested in building scalable software and learning continuously.",

"My biggest strength is adapting quickly and writing clean code.",

"I built an AI based interview preparation platform called InterviewPilot AI.",

"I prioritize work, break tasks into milestones and stay consistent.",

"I see myself becoming a senior software engineer leading impactful projects."

];

let index = 0;

const question = document.getElementById("question");

const transcript = document.getElementById("transcript");

const startBtn = document.getElementById("startBtn");

const nextBtn = document.getElementById("nextBtn");

const finishBtn = document.getElementById("finishBtn");

function typeText(element,text,speed=35){

element.innerHTML="";

let i=0;

const timer=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

}

},speed);

}

function askQuestion(){

if(index>=questions.length){

finishInterview();

return;

}

question.innerHTML="🤖 Thinking...";

setTimeout(()=>{

typeText(question,questions[index]);

},800);

}

startBtn.onclick=()=>{

index=0;

transcript.innerHTML="";

askQuestion();

};

nextBtn.onclick=()=>{

if(index>=questions.length){

finishInterview();

return;

}

const block=document.createElement("div");

block.style.marginBottom="20px";

block.innerHTML=`

<div style="color:#60a5fa;font-weight:700;margin-bottom:8px;">

AI

</div>

<div style="margin-bottom:12px;">

${questions[index]}

</div>

<div style="color:#22c55e;font-weight:700;margin-bottom:8px;">

You

</div>

<div>

${answers[index]}

</div>

<hr style="margin-top:20px;border-color:#1f2937;">

`;

transcript.appendChild(block);

transcript.scrollTop=transcript.scrollHeight;

index++;

askQuestion();

};

finishBtn.onclick=finishInterview;

function finishInterview(){

question.innerHTML="Interview Completed ✅";

const score=Math.floor(Math.random()*8)+90;

const popup=document.createElement("div");

popup.className="resultPopup";

popup.innerHTML=`

<div class="popupCard">

<h1>Interview Complete 🎉</h1>

<h2>${score}%</h2>

<p>Communication : Excellent</p>

<p>Confidence : Strong</p>

<p>Technical Skills : Very Good</p>

<p>Recommendation : Ready for Interviews</p>

<button onclick="location.href='feedback.html'">

View AI Feedback

</button>

</div>

`;

document.body.appendChild(popup);

}

const style=document.createElement("style");

style.innerHTML=`

.resultPopup{

position:fixed;

inset:0;

display:flex;

justify-content:center;

align-items:center;

background:rgba(0,0,0,.75);

backdrop-filter:blur(12px);

z-index:999;

}

.popupCard{

width:520px;

background:#0f172a;

padding:40px;

border-radius:24px;

text-align:center;

border:1px solid rgba(255,255,255,.08);

animation:popup .4s ease;

}

.popupCard h1{

margin-bottom:20px;

}

.popupCard h2{

font-size:72px;

color:#3b82f6;

margin-bottom:25px;

}

.popupCard p{

margin:12px 0;

color:#cbd5e1;

}

.popupCard button{

margin-top:30px;

padding:16px 28px;

border:none;

border-radius:12px;

cursor:pointer;

background:linear-gradient(135deg,#3b82f6,#8b5cf6);

color:white;

font-size:16px;

font-weight:700;

}

@keyframes popup{

from{

transform:scale(.8);

opacity:0;

}

to{

transform:scale(1);

opacity:1;

}

}

`;

document.head.appendChild(style);