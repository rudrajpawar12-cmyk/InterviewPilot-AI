// ==============================
// InterviewPilot AI Dashboard
// ==============================

// Animated Counter
function animateValue(id, endValue, suffix = "") {
    const element = document.getElementById(id);

    if (!element) return;

    let start = 0;
    const duration = 1500;
    const increment = endValue / (duration / 20);

    const counter = setInterval(() => {

        start += increment;

        if (start >= endValue) {
            start = endValue;
            clearInterval(counter);
        }

        element.innerHTML = Math.floor(start) + suffix;

    }, 20);
}

// Run Counters
window.onload = () => {

    animateValue("score", 91, "%");

    animateValue("resumeScore", 88, "%");

    animateValue("count", 12);

};

// ==============================
// Fake Live Notifications
// ==============================

const notifications = [

    "✅ Google Interview Completed",

    "🤖 AI Feedback Generated",

    "📄 Resume Improved by AI",

    "🎯 Amazon Interview Added",

    "⭐ Confidence Score Increased",

    "🚀 New Company Questions Available"

];

function showNotification(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    },100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },500);

    },3000);

}

// Random Notification

setInterval(()=>{

    const random = notifications[Math.floor(Math.random()*notifications.length)];

    showNotification(random);

},7000);

// ==============================
// Card Hover Glow
// ==============================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(59,130,246,.18),
        rgba(255,255,255,.05))`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background="rgba(255,255,255,.05)";

    });

});

// ==============================
// Fake AI Status
// ==============================

const titles = [

"Analyzing Voice...",

"Evaluating Confidence...",

"Matching Resume...",

"Predicting HR Questions...",

"Generating AI Feedback...",

"Optimizing Interview Score..."

];

setInterval(()=>{

    document.title=titles[Math.floor(Math.random()*titles.length)];

},2500);

// ==============================
// Greeting
// ==============================

const hour=new Date().getHours();

const heading=document.querySelector(".topbar h1");

if(hour<12){

heading.innerHTML="Good Morning ☀️";

}

else if(hour<18){

heading.innerHTML="Good Afternoon 👋";

}

else{

heading.innerHTML="Good Evening 🌙";

}

// ==============================
// Progress Bar Animation
// ==============================

const bars=document.querySelectorAll(".bar");

bars.forEach((bar,index)=>{

    const original=bar.style.height;

    bar.style.height="0px";

    setTimeout(()=>{

        bar.style.transition="1s ease";

        bar.style.height=original;

    },index*180);

});

// ==============================
// Toast CSS Injection
// ==============================

const style=document.createElement("style");

style.innerHTML=`

.toast{

position:fixed;

right:30px;

bottom:30px;

padding:15px 22px;

background:#111827;

border:1px solid rgba(255,255,255,.1);

border-radius:14px;

color:white;

opacity:0;

transform:translateY(30px);

transition:.4s;

z-index:9999;

box-shadow:0 20px 40px rgba(0,0,0,.4);

}

.toast.show{

opacity:1;

transform:translateY(0);

}

`;

document.head.appendChild(style);