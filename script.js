const text = [
"Tell me about yourself...",
"Explain your strongest project...",
"Why should we hire you?",
"What are your strengths?",
"Describe a challenge you solved."
];

const typing = document.getElementById("typing");

let sentence = 0;

let letter = 0;

let deleting = false;

function type(){

const current = text[sentence];

if(!deleting){

typing.textContent=current.substring(0,letter);

letter++;

if(letter>current.length){

deleting=true;

setTimeout(type,1500);

return;

}

}

else{

typing.textContent=current.substring(0,letter);

letter--;

if(letter<0){

deleting=false;

sentence++;

if(sentence>=text.length){

sentence=0;

}

}

}

setTimeout(type,deleting?40:80);

}

type();

const stats=document.querySelectorAll(".stats h2");

stats.forEach(stat=>{

const target=parseInt(stat.innerText);

let value=0;

const interval=setInterval(()=>{

value+=Math.ceil(target/50);

if(value>=target){

value=target;

clearInterval(interval);

}

stat.innerText=value+(stat.innerText.includes("%")?"%":"+");

},25);

});