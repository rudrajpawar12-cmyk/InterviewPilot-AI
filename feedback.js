// ===================================
// InterviewPilot AI - Feedback Engine
// ===================================

const scoreElement = document.getElementById("overallScore");

const skills = {
    communication: 94,
    confidence: 91,
    technical: 96,
    problem: 89,
    leadership: 86
};

// ======================
// Animate Overall Score
// ======================

function animateScore(target){

    let value = 0;

    const timer = setInterval(()=>{

        value++;

        scoreElement.innerHTML = value + "%";

        const degree = value * 3.6;

        document.querySelector(".scoreCircle").style.background =
        `conic-gradient(
            #3b82f6 ${degree}deg,
            #8b5cf6 ${degree}deg,
            #1f2937 ${degree}deg
        )`;

        if(value >= target){

            clearInterval(timer);

        }

    },18);

}

// ======================
// Animate Progress Bars
// ======================

window.onload = () => {

    animateScore(94);

    setTimeout(()=>{

        document.getElementById("communication").style.width =
        skills.communication + "%";

        document.getElementById("confidence").style.width =
        skills.confidence + "%";

        document.getElementById("technical").style.width =
        skills.technical + "%";

        document.getElementById("problem").style.width =
        skills.problem + "%";

        document.getElementById("leadership").style.width =
        skills.leadership + "%";

    },500);

};

// ======================
// Download Button
// ======================

document.getElementById("downloadBtn").onclick = () => {

    showToast("📄 AI Report downloaded successfully!");

};

// ======================
// Toast Notification
// ======================

function showToast(message){

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },500);

    },3000);

}

const style = document.createElement("style");

style.innerHTML = `

.toast{

position:fixed;

right:30px;

bottom:30px;

padding:16px 24px;

background:#111827;

border:1px solid rgba(255,255,255,.08);

border-radius:14px;

color:white;

font-weight:600;

opacity:0;

transform:translateY(30px);

transition:.4s;

box-shadow:0 20px 40px rgba(0,0,0,.35);

z-index:9999;

}

.toast.show{

opacity:1;

transform:translateY(0);

}

`;

document.head.appendChild(style);

// ======================
// Fake AI Status Updates
// ======================

const titles = [

"Generating AI Insights...",

"Analyzing Confidence...",

"Evaluating Communication...",

"Preparing Final Report...",

"Calculating Interview Score..."

];

setInterval(()=>{

    document.title =
    titles[Math.floor(Math.random()*titles.length)];

},2500);

// ======================
// Floating Recommendation
// ======================

setTimeout(()=>{

    showToast("⭐ Recommendation: Ready for Product-Based Companies");

},5000);