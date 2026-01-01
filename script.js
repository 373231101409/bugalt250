
let data=[], index=0, batch=0;
let stat={correct:0, wrong:0};
const ranges=[[0,40],[40,80],[80,120],[120,160],[160,200],[200,250]];
let answeredInBatch=0;

fetch('questions.json')
 .then(r=>r.json())
 .then(d=>{data=d; show();});

function show(){
 let [s,e]=ranges[batch];
 if(index < s) index=s;

 if(index>=e){
  let total=e-s;
  let empty=total-answeredInBatch;
  document.getElementById('question').innerText="";
  document.getElementById('options').innerHTML="";
  document.getElementById('result').innerText=
   `Партия ${batch+1} завершена
Правильных: ${stat.correct}
Неправильных: ${stat.wrong}
Неотвеченных: ${empty}`;
  return;
 }

 document.getElementById('result').innerText="";
 let q=data[index];
 document.getElementById('title').innerText=`Партия ${batch+1} — Вопрос ${index+1}`;
 document.getElementById('question').innerText=q.question;
 let o=document.getElementById('options'); o.innerHTML="";

 q.options.forEach((t,i)=>{
  let d=document.createElement('div');
  d.className='option';
  d.innerText=t;
  d.onclick=()=>answer(i);
  o.appendChild(d);
 });
}

function answer(choice){
 let q=data[index];
 let opts=document.querySelectorAll('.option');
 opts.forEach((o,i)=>{
  if(i===q.correct) o.classList.add('correct');
  if(i===choice && choice!==q.correct) o.classList.add('wrong');
 });
 answeredInBatch++;
 if(choice===q.correct) stat.correct++; else stat.wrong++;
 setTimeout(()=>{ index++; show(); },700);
}

function nextBatch(){
 batch++;
 if(batch>=ranges.length) batch=ranges.length-1;
 index=ranges[batch][0];
 stat={correct:0,wrong:0};
 answeredInBatch=0;
 show();
}

function restart(){
 batch=0; index=0;
 stat={correct:0,wrong:0};
 answeredInBatch=0;
 show();
}

function finish(){
 let [s,e]=ranges[batch];
 let total=e-s;
 let empty=total-answeredInBatch;
 alert(`Тест завершён
Правильных: ${stat.correct}
Неправильных: ${stat.wrong}
Неотвеченных: ${empty}`);
}
