const $ = id => document.getElementById(id);

const colors = ['#74fbd1','#b4a1ff','#ffad80','#69baff'];

const data = [

 ['Glucosa','Carbohidratos','C6H12O6','Fuente de energía celular.'],

 ['Almidón','Carbohidratos','Polímero','Reserva energética vegetal.'],

 ['Fosfolípidos','Lípidos','Bicapa','Forman las membranas celulares.'],

 ['Triglicéridos','Lípidos','Reserva','Almacenan energía a largo plazo.'],

 ['Enzimas','Proteínas','Catalizador','Aceleran reacciones químicas.'],

 ['ADN','Ácidos nucleicos','A, T, C, G','Almacena información genética.']

];

// Ilustraciones vectoriales conceptuales, no fórmulas estructurales.

function art(i){

 let shapes=''; const c=colors[i%4];

 if(i===5){for(let j=0;j<12;j++){let y=15+j*14,x=50*Math.sin(j*.6);shapes+=`<path d="M${150-x} ${y} H${150+x}" stroke="#7695aa" stroke-width="3"/><circle cx="${150-x}" cy="${y}" r="6" fill="${c}"/><circle cx="${150+x}" cy="${y}" r="6" fill="#74fbd1"/>`;}}

 else if(i===2){for(let j=0;j<9;j++){let x=35+j*28;shapes+=`<circle cx="${x}" cy="45" r="9" fill="${c}"/><circle cx="${x}" cy="135" r="9" fill="${c}"/><path d="M${x-3} 55 l-4 27 M${x+3} 55 l4 27 M${x-3} 125 l-4 -27 M${x+3} 125 l4 -27" stroke="#b4a1ff" stroke-width="3"/>`;}}

 else {let n=i===0?6:12;let pts=Array.from({length:n},(_,j)=>[150+65*Math.cos(j*6.283/n),90+58*Math.sin(j*6.283/n)]);shapes+=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="5"/>`;pts.forEach(([x,y],j)=>{shapes+=`<circle cx="${x}" cy="${y}" r="${i===4?14:9}" fill="${colors[j%4]}"/>`;});}

 return `<svg viewBox="0 0 300 180" role="img" aria-label="Ilustración conceptual de ${data[i][0]}">${shapes}</svg>`;

}

function render(filter='Todas'){

 $('cards').innerHTML=data.map((d,i)=>filter==='Todas'||d[1]===filter?`<article class="card reveal">${art(i)}<small>${d[1]}</small><h3>${d[0]}</h3><b>${d[2]}</b><p>${d[3]}</p></article>`:'').join('');

}

['Todas',...new Set(data.map(d=>d[1]))].forEach((f,i)=>{let b=document.createElement('button');b.textContent=f;b.className='filter'+(i?'':' active');b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(f);};$('filters').append(b);});render();

$('gallery').innerHTML=data.map((d,i)=>`<button data-i="${i}">${art(i)}${d[0]}</button>`).join('');

$('gallery').onclick=e=>{let b=e.target.closest('button');if(b){$('large').innerHTML=art(+b.dataset.i);$('photo').showModal();}};$('close').onclick=()=>$('photo').close();

const ctx=$('enzyme').getContext('2d'), graph=$('chart').getContext('2d');

let rate=1;

function update(){let t=+$('temp').value,p=+$('ph').value;rate=Math.exp(-(((t-37)/19)**2)-((p-7)/2.5)**2);$('tempOut').value=t;$('phOut').value=p;$('activity').value=Math.round(rate*100)+'%';$('bar').style.width=rate*100+'%';graph.clearRect(0,0,440,190);graph.strokeStyle='#56717d';graph.beginPath();graph.moveTo(30,15);graph.lineTo(30,160);graph.lineTo(420,160);graph.stroke();graph.strokeStyle=colors[0];graph.lineWidth=3;graph.beginPath();for(let x=0;x<=80;x++){let y=160-135*Math.exp(-(((x-37)/19)**2)-((p-7)/2.5)**2);if(x===0)graph.moveTo(30+x*4.8,y);else graph.lineTo(30+x*4.8,y);}graph.stroke();graph.fillStyle='#fff';graph.beginPath();graph.arc(30+t*4.8,160-135*rate,6,0,7);graph.fill();graph.font='12px Arial';graph.fillText('0 °C',30,180);graph.fillText('80 °C',380,180);}

$('temp').oninput=$('ph').oninput=update;update();

let phase=0;function animate(){phase+=.015;let s='';for(let j=0;j<24;j++){let y=20+j*18,x=110*Math.sin(j*.43+phase);s+=`<path d="M${210-x} ${y} H${210+x}" stroke="#456d7e" stroke-width="3"/><circle cx="${210-x}" cy="${y}" r="9" fill="#74fbd1"/><circle cx="${210+x}" cy="${y}" r="9" fill="#b4a1ff"/>`;}$('dna').innerHTML=s;ctx.clearRect(0,0,560,300);ctx.fillStyle='#74fbd1';ctx.beginPath();ctx.arc(280,150,70,.6,5.68);ctx.lineTo(280,150);ctx.closePath();ctx.fill();for(let j=0;j<12;j++){let a=phase*(.3+rate)*4+j*2.4;ctx.fillStyle=colors[j%4];ctx.beginPath();ctx.arc(280+210*Math.sin(a),150+105*Math.cos(a*1.2),8,0,7);ctx.fill();}requestAnimationFrame(animate);}animate();

const pc=$('particles').getContext('2d');$('particles').width=1000;$('particles').height=600;for(let i=0;i<100;i++){pc.fillStyle='#74fbd155';pc.beginPath();pc.arc(Math.random()*1000,Math.random()*600,Math.random()*2+1,0,7);pc.fill();}

const questions=[['¿Qué molécula almacena información genética?',['ADN','Glucosa','Triglicérido'],0],['¿Qué hacen las enzimas?',['Eliminan el ADN','Aceleran reacciones','Crean átomos'],1],['¿Qué forma la bicapa celular?',['Almidón','Glucosa','Fosfolípidos'],2]];let q=0,score=0,answered=false;function quiz(){answered=false;$('feedback').textContent='';$('question').textContent=questions[q][0];$('answers').innerHTML='';questions[q][1].forEach((a,i)=>{let b=document.createElement('button');b.textContent=a;b.onclick=()=>{if(answered)return;answered=true;let ok=i===questions[q][2];score+=Number(ok);$('feedback').textContent=ok?'¡Correcto!':'Respuesta: '+questions[q][1][questions[q][2]];};$('answers').append(b);});}quiz();$('next').onclick=()=>{if(!answered)return;if(q===questions.length-1){$('feedback').textContent=`Resultado: ${score}/3. Pulsa siguiente para reiniciar.`;q=-1;score=0;answered=true;return;}q++;quiz();};$('form').onsubmit=e=>{e.preventDefault();$('message').textContent='Consulta registrada en esta demostración. No se envió a un servidor.';e.target.reset();};
