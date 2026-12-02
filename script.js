const cats=[
{name:"Компьютерное железо",color:"#258fbd",icon:"🖥️"},
{name:"История информатики",color:"#d85c83",icon:"📚"},
{name:"Логика",color:"#269b78",icon:"🧠"},
{name:"IT-загадки",color:"#b15bc9",icon:"🔍"}
];
const bank={
"Компьютерное железо":[
["Какое устройство выполняет основные вычисления?",["Монитор","Процессор","Клавиатура","Колонки"],1],
["Для чего нужна оперативная память?",["Для временного хранения данных","Для печати","Для Wi-Fi","Для охлаждения"],0],
["Что используют для долговременного хранения файлов?",["Кулер","Видеокарта","SSD или HDD","Блок питания"],2],
["Какое устройство обрабатывает графику?",["Видеокарта","Микрофон","Сканер","Маршрутизатор"],0]],
"История информатики":[
["Кого называют одним из основоположников вычислительной техники?",["Чарльза Бэббиджа","Исаака Ньютона","Альберта Эйнштейна","Галилео Галилея"],0],
["Как называлась проектируемая машина Чарльза Бэббиджа?",["Аналитическая машина","Телеграф","Тьюринг-1","Механический браузер"],0],
["Что такое компьютер?",["Устройство для обработки данных","Только игровая приставка","Устройство записи звука","Любой экран"],0],
["Кто предложил модель машины Тьюринга?",["Алан Тьюринг","Тим Бернерс-Ли","Билл Гейтс","Стив Джобс"],0]],
"Логика":[
["Продолжи последовательность: 2, 4, 8, 16, ...",["18","24","32","30"],2],
["В 5 папках лежит по 2 файла. Сколько всего файлов?",["7","10","12","15"],1],
["Все программисты умеют решать задачи. Алексей — программист. Что верно?",["Алексей умеет решать задачи","Не умеет решать задачи","Алексей — компьютер","Нельзя сделать вывод"],0],
["Какое число лишнее: 3, 6, 9, 12, 14, 15?",["6","9","14","15"],2]],
"IT-загадки":[
["Какую клавишу нажимают для перехода на новую строку?",["Shift","Enter","Esc","Tab"],1],
["Я храню файлы и подключаюсь к компьютеру через USB. Что я?",["Флеш-накопитель","Мышь","Монитор","Процессор"],0],
["У меня есть окна, рабочий стол и меню. Что я?",["Браузер","Операционная система","Текстовый файл","Клавиатура"],1],
["Я состою из нулей и единиц. Что я?",["Двоичный код","Азбука Морзе","Цветовая палитра","Таблица умножения"],0]]
};

const TOTAL_ROUNDS=20;
const canvas=document.querySelector("#wheel"),ctx=canvas.getContext("2d"),TAU=2*Math.PI,step=TAU/cats.length;
let angle=0,spinning=false,round=0,score=0,locked=false,used={},playerName="";
const $=id=>document.getElementById(id);

function draw(){
 ctx.clearRect(0,0,600,600);
 cats.forEach((c,i)=>{
  const a=angle+i*step-Math.PI/2,b=a+step,m=a+step/2;
  ctx.beginPath();ctx.moveTo(300,300);ctx.arc(300,300,278,a,b);ctx.closePath();ctx.fillStyle=c.color;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle="#fff";ctx.stroke();
  ctx.save();ctx.translate(300+Math.cos(m)*188,300+Math.sin(m)*188);ctx.rotate(m+Math.PI/2);
  ctx.textAlign="center";ctx.fillStyle="#fff";ctx.font="22px Arial";ctx.fillText(c.icon,0,-10);ctx.font="bold 13px Arial";
  if(c.name==="Компьютерное железо"){ctx.fillText("Компьютерное",0,12);ctx.fillText("железо",0,29)}
  else if(c.name==="История информатики"){ctx.fillText("История",0,12);ctx.fillText("информатики",0,29)}
  else ctx.fillText(c.name,0,14);
  ctx.restore();
 });
 ctx.beginPath();ctx.arc(300,300,278,0,TAU);ctx.strokeStyle="#fff";ctx.lineWidth=7;ctx.stroke();
}
function stats(){$("round").textContent=`${round} / ${TOTAL_ROUNDS}`;$("score").textContent=score}
$("categories").innerHTML=cats.map(c=>`<li><i class="dot" style="background:${c.color}"></i>${c.icon} ${c.name}</li>`).join("");

$("registrationForm").addEventListener("submit",e=>{
 e.preventDefault();
 const entered=$("nickname").value.trim();
 if(!entered){$("registrationError").textContent="Пожалуйста, введи ник или название группы.";return}
 playerName=entered;
 $("playerName").textContent=playerName;
 $("registration").classList.add("hidden");
 $("gameLayout").classList.remove("hidden");
 $("hint").textContent=`Удачи, ${playerName}! Нажми на кнопку, чтобы начать.`;
 $("gameLayout").scrollIntoView({behavior:"smooth",block:"start"});
});

function spin(){
 if(spinning||round>=TOTAL_ROUNDS)return;
 spinning=true;$("spinBtn").disabled=true;$("question").classList.add("hidden");$("hint").textContent="Колесо вращается...";
 const from=angle,to=from+(5+Math.random()*4)*TAU+Math.random()*TAU,start=performance.now(),duration=4200;
 function frame(now){
  const p=Math.min((now-start)/duration,1),ease=1-Math.pow(1-p,4);
  angle=from+(to-from)*ease;draw();
  if(p<1)requestAnimationFrame(frame);
  else{
   angle=((angle%TAU)+TAU)%TAU;draw();spinning=false;
   const idx=Math.floor((((-angle)%TAU+TAU)%TAU)/step)%cats.length;
   showQuestion(cats[idx]);
  }
 }
 requestAnimationFrame(frame);
}
function showQuestion(cat){
 round++;stats();$("hint").textContent="Выпала категория: "+cat.name;
 $("category").textContent=cat.icon+" "+cat.name.toUpperCase();$("number").textContent=`ВОПРОС ${round} / ${TOTAL_ROUNDS}`;
 const pool=bank[cat.name];used[cat.name]??=[];
 let options=pool.map((_,i)=>i).filter(i=>!used[cat.name].includes(i));
 if(!options.length){used[cat.name]=[];options=pool.map((_,i)=>i)}
 const qIndex=options[Math.floor(Math.random()*options.length)];used[cat.name].push(qIndex);const q=pool[qIndex];
 $("questionText").textContent=q[0];$("answers").innerHTML="";$("feedback").textContent="";$("feedback").className="";
 $("next").classList.add("hidden");locked=false;
 q[1].forEach((answer,i)=>{
  const b=document.createElement("button");b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+answer;
  b.onclick=()=>check(i,q[2],b);$("answers").appendChild(b);
 });
 $("question").classList.remove("hidden");$("question").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function check(choice,right,chosen){
 if(locked)return;locked=true;
 [...$("answers").children].forEach((b,i)=>{b.disabled=true;if(i===right)b.classList.add("correct")});
 if(choice===right){score++;$("feedback").textContent="Верно! +1 балл 🎉";$("feedback").className="good"}
 else{chosen.classList.add("wrong");$("feedback").textContent="Неверно. Правильный ответ отмечен зелёным.";$("feedback").className="bad"}
 stats();$("next").textContent=round===TOTAL_ROUNDS?"Посмотреть результат →":"Следующий раунд →";$("next").classList.remove("hidden");
}
function next(){
 $("question").classList.add("hidden");
 if(round===TOTAL_ROUNDS){
  $("gameLayout").classList.add("hidden");$("result").classList.remove("hidden");
  $("resultPlayer").textContent=playerName;$("finalScore").textContent=score;
  $("resultTitle").textContent=`Отличная работа, ${playerName}!`;
  $("message").textContent=score>=18?"Невероятный результат! Вы настоящие мастера IT!":score>=14?"Отличная работа! Вы хорошо разбираетесь в IT.":score>=10?"Неплохо! Продолжайте тренироваться.":"Хорошее начало! Продолжайте изучать информатику.";
  return;
 }
 $("spinBtn").disabled=false;$("hint").textContent="Крути колесо для следующего раунда!";
}
function restart(){
 angle=0;spinning=false;round=0;score=0;locked=false;used={};playerName="";
 $("result").classList.add("hidden");$("gameLayout").classList.add("hidden");$("question").classList.add("hidden");
 $("registration").classList.remove("hidden");$("nickname").value="";$("registrationError").textContent="";
 $("spinBtn").disabled=false;$("hint").textContent="Нажми на кнопку, чтобы начать";stats();draw();
 window.scrollTo({top:0,behavior:"smooth"});
}
$("spinBtn").addEventListener("click",spin);
$("next").addEventListener("click",next);
$("restart").addEventListener("click",restart);
stats();draw();
