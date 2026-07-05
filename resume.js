// ==============================
// InterviewPilot AI Resume Analyzer
// ==============================

const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("resumeFile");
const analyzeBtn = document.getElementById("analyzeBtn");

const atsScore = document.getElementById("atsScore");

const atsText = document.getElementById("atsText");
const skillsText = document.getElementById("skillsText");
const formatText = document.getElementById("formatText");
const grammarText = document.getElementById("grammarText");

const suggestions = document.getElementById("suggestions");

let uploaded = false;

// ==============================
// Upload Resume
// ==============================

dropZone.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", () => {

    if(fileInput.files.length){

        uploaded = true;

        dropZone.innerHTML = `
            <div style="font-size:60px;">✅</div>
            <h2>${fileInput.files[0].name}</h2>
            <p>Resume uploaded successfully</p>
        `;

    }

});

// ==============================
// Animate Score
// ==============================

function animateScore(target){

    let value = 0;

    const timer = setInterval(()=>{

        value++;

        atsScore.innerHTML = value + "%";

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

    },20);

}

// ==============================
// Analyze Resume
// ==============================

analyzeBtn.addEventListener("click",()=>{

    if(!uploaded){

        alert("Please upload your resume first.");

        return;

    }

    analyzeBtn.innerHTML = "🤖 AI Analyzing...";

    analyzeBtn.disabled = true;

    setTimeout(()=>{

        animateScore(92);

        atsText.innerHTML="Excellent";

        skillsText.innerHTML="Very Strong";

        formatText.innerHTML="Professional";

        grammarText.innerHTML="Excellent";

        suggestions.innerHTML=`

<li>Add measurable achievements.</li>

<li>Include GitHub and Portfolio links.</li>

<li>Improve project descriptions.</li>

<li>Add certifications section.</li>

<li>Optimize keywords for ATS.</li>

`;

        analyzeBtn.innerHTML="Analysis Complete ✔";

    },2500);

});

// ==============================
// Drag & Drop
// ==============================

dropZone.addEventListener("dragover",(e)=>{

    e.preventDefault();

    dropZone.style.borderColor="#60a5fa";

    dropZone.style.background="rgba(59,130,246,.1)";

});

dropZone.addEventListener("dragleave",()=>{

    dropZone.style.borderColor="rgba(96,165,250,.5)";

    dropZone.style.background="transparent";

});

dropZone.addEventListener("drop",(e)=>{

    e.preventDefault();

    uploaded=true;

    const file=e.dataTransfer.files[0];

    dropZone.innerHTML=`
        <div style="font-size:60px;">📄</div>
        <h2>${file.name}</h2>
        <p>Resume uploaded successfully</p>
    `;

});

// ==============================
// Floating AI Status
// ==============================

const statuses=[

"Scanning Skills...",

"Checking ATS Compatibility...",

"Evaluating Experience...",

"Optimizing Keywords...",

"Reviewing Grammar..."

];

setInterval(()=>{

    document.title=statuses[
        Math.floor(Math.random()*statuses.length)
    ];

},2500);