const screens=document.querySelectorAll(".screen");
const bg=document.getElementById("bg");
const good=document.getElementById("correct");
const bad=document.getElementById("wrong");

let player="",level="",step=0,score=0,time=10,timer;

const quiz={
 EASY:[
  {q:"Cell is unit of life?",a:["Yes","No"],c:0},
 ],
 MEDIUM:[
  {q:"Heart pumps blood?",a:["Yes","No"],c:0}
 ],
 HARD:[
  {q:"DNA has proteins?",a:["Yes","No"],c:1}
 ]
};

function show(id){
 screens.forEach(s=>s.classList.remove("active"));
 document.getElementById(id).classList.add("active");
}

function goLevels(){
 player=name.value;
 bg.play();
 show("levels");
}

function startQuiz(l){
 level=l;step=0;score=0;
 show("quiz");load();
}

function load(){
 let q=quiz[level][step];
 question.innerText=q.q;
 options.innerHTML="";
 q.a.forEach((o,i)=>{
  let b=document.createElement("button");
  b.innerText=o;
  b.onclick=()=>check(i);
  options.appendChild(b);
 });
 progress.innerText=`${step+1}/${quiz[level].length}`;
}

function check(i){
 if(i===quiz[level][step].c){score++;good.play()}
 else bad.play();
 step++;
 step<quiz[level].length?load():finish();
}

function finish(){
 save();
 badgeText.innerHTML=`${player} scored ${score}`;
 show("badge");
}

function save(){
 let d=JSON.parse(localStorage.getItem("bio"))||[];
 d.push({player,score,level});
 localStorage.setItem("bio",JSON.stringify(d));
}

function showScores(){
 show("scores");
 list.innerHTML="";
 JSON.parse(localStorage.getItem("bio")||"[]")
 .slice(-5).reverse()
 .forEach(s=>{
  let li=document.createElement("li");
  li.innerText=`${s.player} ⭐${s.score} (${s.level})`;
  list.appendChild(li);
 });
}

/* DRAG GAME */
document.querySelectorAll(".drag").forEach(d=>{
 d.ondragstart=e=>e.dataTransfer.setData("id",e.target.id);
});
document.querySelectorAll(".drop").forEach(d=>{
 d.ondragover=e=>e.preventDefault();
 d.ondrop=e=>{
  let id=e.dataTransfer.getData("id");
  if(id===d.dataset.match){good.play();alert("Correct!")}
  else bad.play();
 }
});

/* SPEED ROUND */
let speedQ=[
 {q:"Plants make food?",a:true},
 {q:"Lungs pump blood?",a:false}
];
let s=0;

function startSpeed(){
 s=0;score=0;
 show("speed");nextSpeed();
}

function nextSpeed(){
 if(s>=speedQ.length){finish();return;}
 speedQn.innerText=speedQ[s].q;
 time=5;
 timer=setInterval(()=>{
  time--;timerEl.innerText=time;
  if(time<=0){clearInterval(timer);s++;nextSpeed()}
 },1000);
}

function speedAns(a){
 clearInterval(timer);
 if(a===speedQ[s].a)score++;
 s++;nextSpeed();
}
