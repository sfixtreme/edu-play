const games=[
{id:'quiz',name:'Quiz Challenge',desc:'Jawab soalan pilihan berganda.',icon:'🧠',color:'#fff0d1',type:'quiz',subject:'all'},
{id:'matching',name:'Match It',desc:'Padankan perkataan dengan maksud.',icon:'🧩',color:'#e5f4ff',type:'matching',subject:'Bahasa Melayu'},
{id:'wordsearch',name:'Word Hunter',desc:'Cari perkataan tersembunyi.',icon:'🔎',color:'#e6f8ef',type:'wordsearch',subject:'English'},
{id:'memory',name:'Memory Master',desc:'Ingat dan cari pasangan kad.',icon:'🃏',color:'#f4eaff',type:'memory',subject:'Pengetahuan Am'},
{id:'math',name:'Math Adventure',desc:'Selesaikan cabaran matematik.',icon:'➗',color:'#fff0ed',type:'math',subject:'Matematik'},
{id:'crossword',name:'Crossword Kids',desc:'Lengkapkan jawapan berdasarkan petunjuk.',icon:'🔠',color:'#e9efff',type:'crossword',subject:'Bahasa Melayu'},
{id:'scramble',name:'Word Scramble',desc:'Susun huruf menjadi perkataan.',icon:'🔤',color:'#fff0d1',type:'scramble',subject:'English'},
{id:'science',name:'Science Explorer',desc:'Teroka fakta sains melalui kuiz.',icon:'🔬',color:'#e5f8f2',type:'science',subject:'Sains'},
{id:'truefalse',name:'Betul atau Salah',desc:'Nilai kenyataan yang diberi.',icon:'⚖️',color:'#fce9ef',type:'truefalse',subject:'Pengetahuan Am'},
{id:'ordering',name:'Susun & Lengkapkan',desc:'Susun langkah mengikut urutan.',icon:'🪜',color:'#e8f0ff',type:'ordering',subject:'Sains'},
{id:'spot',name:'Spot the Difference',desc:'Perhatikan dua set simbol dan cari beza.',icon:'👀',color:'#fff3dc',type:'spot',subject:'Pengetahuan Am'},
{id:'quest',name:'Learning Quest',desc:'Lalui lima cabaran untuk tamatkan misi.',icon:'🚀',color:'#e8f7ff',type:'quest',subject:'all'}
];
const banks={
'Bahasa Melayu':[
['Apakah kata nama bagi “Ali membaca buku”?','Ali','membaca','buku','membaca', 'Ali'],
['Pilih ejaan yang betul.','sekolah','skolah','sekola','sekolah'],
['Apakah lawan bagi perkataan “tinggi”?','rendah','besar','panjang','rendah'],
['Pilih kata kerja.','berlari','cantik','meja','berlari'],
['Apakah tanda baca di akhir ayat tanya?','Tanda soal (?)','Noktah (.)','Koma (,)','Tanda soal (?)']
],
'English':[
['What is the plural of “child”?','childs','children','childes','children'],
['Choose the opposite of “hot”.','warm','cold','dry','cold'],
['Which one is an animal?','pencil','rabbit','table','rabbit'],
['Complete: I ___ a student.','am','is','are','am'],
['What is the English word for “buku”?','book','bag','board','book']
],
'Matematik':[
['Berapakah 7 × 6?','36','42','48','42'],
['125 + 75 = ?','190','200','210','200'],
['Berapakah separuh daripada 80?','20','30','40','40'],
['9 × 8 = ?','72','64','81','72'],
['Jika ada 24 gula-gula dibahagi sama rata kepada 4 orang, setiap orang mendapat…','4','6','8','6']
],
'Sains':[
['Apakah sumber tenaga utama bagi Bumi?','Bulan','Matahari','Angin','Matahari'],
['Organ manakah digunakan untuk bernafas?','Paru-paru','Perut','Jantung','Paru-paru'],
['Air membeku menjadi…','wap','ais','hujan','ais'],
['Haiwan yang makan tumbuhan sahaja disebut…','karnivor','omnivor','herbivor','herbivor'],
['Apakah keadaan air pada suhu bilik?','cecair','pepejal','gas','cecair']
],
'Sejarah':[
['Bendera Malaysia dikenali sebagai…','Jalur Gemilang','Bendera Merdeka','Sang Saka','Jalur Gemilang'],
['Apakah ibu negara Malaysia?','Johor Bahru','Kuala Lumpur','Kuantan','Kuala Lumpur'],
['Hari Kebangsaan Malaysia disambut pada…','31 Ogos','16 September','1 Mei','31 Ogos'],
['Apakah nama bunga kebangsaan Malaysia?','Orkid','Bunga raya','Melur','Bunga raya'],
['Malaysia mencapai kemerdekaan pada tahun…','1957','1963','1970','1957']
],
'Pengetahuan Am':[
['Berapakah bilangan hari dalam seminggu?','5','7','8','7'],
['Haiwan manakah dikenali sebagai raja rimba?','Harimau','Singa','Gajah','Singa'],
['Warna yang terhasil daripada campuran biru dan kuning ialah…','Hijau','Ungu','Jingga','Hijau'],
['Apakah planet tempat kita tinggal?','Marikh','Bumi','Zuhrah','Bumi'],
['Berapakah bilangan bulan dalam setahun?','10','11','12','12']
]};
const pairs=[['Matahari','Sun'],['Buku','Book'],['Kucing','Cat'],['Air','Water']];
let activeGame=null,questions=[],qIndex=0,score=0,selected=null,answered=false,sound=true,memoryFirst=null,memoryLock=false;
const $=id=>document.getElementById(id);
function getProgress(){try{return JSON.parse(localStorage.getItem('eduPlayProgress')||'{"stars":0,"played":0,"best":0}')}catch(e){return {stars:0,played:0,best:0}}}
function saveProgress(p){localStorage.setItem('eduPlayProgress',JSON.stringify(p));renderProgress()}
function renderProgress(){let p=getProgress();$('totalStars').textContent=p.stars;$('gamesPlayed').textContent=p.played;$('bestScore').textContent=p.best+'%'}
function currentFilters(){return {year:$('yearFilter').value,subject:$('subjectFilter').value}}
function renderGames(){let f=currentFilters();let list=games.filter(g=>(f.subject==='all'||g.subject==='all'||g.subject===f.subject));$('gameGrid').innerHTML=list.map(g=>`<article class="game-card" tabindex="0" role="button" data-game="${g.id}"><div class="game-icon" style="background:${g.color}">${g.icon}</div><h3>${g.name}</h3><p>${g.desc}</p><div class="card-bottom"><span class="tag">${g.subject==='all'?'Pelbagai subjek':g.subject}</span><span class="play-link">Main sekarang →</span></div></article>`).join('');$('resultCount').textContent=list.length+' permainan';document.querySelectorAll('[data-game]').forEach(el=>{el.addEventListener('click',()=>startGame(el.dataset.game));el.addEventListener('keydown',e=>{if(e.key==='Enter')startGame(el.dataset.game)})})}
function makeQuestions(type){let f=currentFilters(),sub=f.subject==='all'?'Matematik':f.subject;let bank=banks[sub]||banks['Matematik'];if(type==='science')bank=banks['Sains'];if(type==='quest')bank=[...banks['Bahasa Melayu'],...banks['Matematik'],...banks['Sains']];return bank.slice(0,5).map(a=>({q:a[0],opts:a.slice(1,4),ans:a[4]}))}
function startGame(id){activeGame=games.find(g=>g.id===id);qIndex=0;score=0;selected=null;answered=false;questions=makeQuestions(activeGame.type);$('gameModal').classList.remove('hidden');$('gameTitle').textContent=activeGame.name;$('gameCategory').textContent=activeGame.subject==='all'?'CABARAN PELBAGAI SUBJEK':activeGame.subject.toUpperCase();$('gameYear').textContent=$('yearFilter').value==='all'?'Tahun 1–6':$('yearFilter').value;renderQuestion()}
function renderQuestion(){selected=null;answered=false;$('nextQuestion').disabled=true;$('nextQuestion').textContent='Semak jawapan';$('questionProgress').textContent=`Soalan ${qIndex+1}/${questions.length}`;$('gameScore').textContent='⭐ '+score;$('progressFill').style.width=(qIndex/questions.length*100)+'%';let item=questions[qIndex];let type=activeGame.type;
if(type==='memory'){renderMemory();return}
if(type==='matching'){renderMatching();return}
if(type==='scramble'){renderScramble();return}
if(type==='wordsearch'){renderWordSearch();return}
if(type==='crossword'){renderCrossword();return}
if(type==='ordering'){renderOrdering();return}
if(type==='spot'){renderSpot();return}
let q=item.q,opts=[...item.opts];if(type==='truefalse'){const statements=[['Matahari ialah sumber tenaga utama Bumi.','Betul'],['Air membeku menjadi wap.','Salah'],['Paru-paru membantu manusia bernafas.','Betul'],['Seminggu mempunyai lapan hari.','Salah'],['Bumi ialah sebuah planet.','Betul']];const st=statements[qIndex];item={q:st[0],opts:['Betul','Salah'],ans:st[1]};q=item.q;opts=item.opts}
if(type==='math'){q=item.q}
$('gameContent').innerHTML=`<p class="question">${q}</p><div class="answers">${opts.map((o,i)=>`<button class="answer-btn" data-answer="${o}">${String.fromCharCode(65+i)}. ${o}</button>`).join('')}</div><div class="feedback" id="feedback"></div>`;
document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>chooseAnswer(b,item,type));
}
function chooseAnswer(btn,item,type){if(answered)return;answered=true;let correct=btn.dataset.answer===item.ans;document.querySelectorAll('[data-answer]').forEach(b=>{if(b.dataset.answer===item.ans)b.classList.add('correct')});if(!correct)btn.classList.add('wrong');if(correct){score+=20;beep(true)}else beep(false);$('feedback').textContent=correct?'Bagus! Jawapan betul. ⭐':'Belum tepat. Jawapan: '+item.ans;$('gameScore').textContent='⭐ '+score;$('nextQuestion').disabled=false;$('nextQuestion').textContent=qIndex===questions.length-1?'Lihat keputusan':'Soalan seterusnya'}
function advance(){if(!answered)return;if(qIndex<questions.length-1){qIndex++;renderQuestion()}else finishGame()}
function finishGame(){let percent=Math.round(score/(questions.length*20)*100),stars=Math.round(percent/20);let p=getProgress();p.stars+=stars;p.played++;p.best=Math.max(p.best,percent);saveProgress(p);$('progressFill').style.width='100%';$('gameContent').innerHTML=`<div class="result-box"><div class="big-star">🏆</div><h3>Cabaran selesai!</h3><p>Skor anda</p><b>${percent}%</b><p>${score} daripada ${questions.length*20} mata · ${stars} bintang diperoleh</p><button class="primary-btn" onclick="startGame('${activeGame.id}')">Main sekali lagi ↻</button></div>`;$('questionProgress').textContent='Selesai';$('nextQuestion').disabled=true;$('nextQuestion').textContent='Selesai'}
function renderMemory(){let symbols=['🐸','🐸','🚲','🚲','🌻','🌻','🐠','🐠'];symbols.sort(()=>Math.random()-.5);$('gameContent').innerHTML=`<p class="question">Cari semua pasangan gambar yang sama.</p><div class="memory-grid">${symbols.map((s,i)=>`<button class="memory-card" data-memory="${i}" data-value="${s}">?</button>`).join('')}</div><div class="feedback" id="feedback">Cari 4 pasangan.</div>`;let first=null,lock=false,matches=0;document.querySelectorAll('[data-memory]').forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('open')||b.classList.contains('matched'))return;b.textContent=b.dataset.value;b.classList.add('open');if(!first){first=b;return}lock=true;if(first.dataset.value===b.dataset.value){first.classList.add('matched');b.classList.add('matched');matches++;score+=5;$('gameScore').textContent='⭐ '+score;first=null;lock=false;if(matches===4){answered=true;$('feedback').textContent='Semua pasangan ditemui!';$('nextQuestion').disabled=false;$('nextQuestion').textContent='Lihat keputusan'}}else{setTimeout(()=>{first.textContent='?';b.textContent='?';first.classList.remove('open');b.classList.remove('open');first=null;lock=false},650)}})}
function renderMatching(){let left=pairs.map(p=>p[0]),right=pairs.map(p=>p[1]).sort(()=>Math.random()-.5);$('gameContent').innerHTML=`<p class="question">Pilih padanan bahasa Inggeris yang betul.</p><div class="answers">${left.map((x,i)=>`<button class="answer-btn" data-left="${x}">${x}</button>`).join('')}${right.map(x=>`<button class="answer-btn" data-right="${x}">${x}</button>`).join('')}</div><div class="feedback" id="feedback">Padankan sekurang-kurangnya tiga pasangan.</div>`;let l=null,done=0;document.querySelectorAll('[data-left]').forEach(b=>b.onclick=()=>{l=b.dataset.left;document.querySelectorAll('[data-left]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')});document.querySelectorAll('[data-right]').forEach(b=>b.onclick=()=>{if(!l)return;let match=pairs.find(x=>x[0]===l)?.[1]===b.dataset.right;if(match){b.classList.add('correct');document.querySelector(`[data-left="${l}"]`).classList.add('correct');score+=5;done++;$('gameScore').textContent='⭐ '+score;$('feedback').textContent='Padanan betul! '+done+'/4';l=null;if(done===4){answered=true;$('nextQuestion').disabled=false;$('nextQuestion').textContent='Lihat keputusan'}}else{$('feedback').textContent='Cuba lagi.';beep(false)}})}
function renderScramble(){let words=['SCHOOL','APPLE','FRIEND','GARDEN','PENCIL'];let word=words[qIndex%words.length],scr=word.split('').sort(()=>Math.random()-.5).join('');$('gameContent').innerHTML=`<p class="question">Susun huruf ini menjadi perkataan yang betul.</p><div class="question" style="text-align:center;letter-spacing:8px;color:#315d9b">${scr}</div><input class="input-answer" id="wordInput" placeholder="Taip jawapan anda" autocomplete="off"><div class="feedback" id="feedback"></div>`;$('nextQuestion').disabled=false;$('nextQuestion').textContent='Semak jawapan';$('nextQuestion').onclick=()=>{if(answered){advance();return}answered=true;let ok=$('wordInput').value.trim().toUpperCase()===word;if(ok){score+=20;beep(true)}$('feedback').textContent=ok?'Tepat!':'Jawapan: '+word;$('gameScore').textContent='⭐ '+score;$('nextQuestion').textContent=qIndex===4?'Lihat keputusan':'Soalan seterusnya'}}
function renderWordSearch(){let word=['CAT','BOOK','SUN','FISH','TREE'][qIndex%5];let chars=word.split('').concat(['A','R','M','P','L']).sort(()=>Math.random()-.5);$('gameContent').innerHTML=`<p class="question">Cari perkataan: <b>${word}</b></p><div class="answers">${chars.map((c,i)=>`<button class="answer-btn" data-letter="${c}">${c}</button>`).join('')}</div><div class="feedback" id="feedback">Pilih huruf mengikut turutan.</div>`;let typed='';document.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{typed+=b.dataset.letter;b.classList.add('selected');if(typed.length>=word.length){answered=true;let ok=typed===word;if(ok)score+=20;$('feedback').textContent=ok?'Hebat! Perkataan ditemui.':'Cuba lagi pada pusingan seterusnya.';$('gameScore').textContent='⭐ '+score;$('nextQuestion').disabled=false;$('nextQuestion').textContent=qIndex===4?'Lihat keputusan':'Seterusnya'}})}
function renderCrossword(){let item=questions[qIndex];let answer=item.ans.toUpperCase();$('gameContent').innerHTML=`<p class="question">${item.q}</p><input class="input-answer" id="wordInput" placeholder="Taip jawapan"><div class="feedback" id="feedback"></div>`;$('nextQuestion').disabled=false;$('nextQuestion').textContent='Semak jawapan';$('nextQuestion').onclick=()=>{if(answered){advance();return}answered=true;let ok=$('wordInput').value.trim().toUpperCase()===answer;if(ok)score+=20;$('feedback').textContent=ok?'Betul!':'Jawapan: '+answer;$('gameScore').textContent='⭐ '+score;$('nextQuestion').textContent=qIndex===4?'Lihat keputusan':'Seterusnya'}}
function renderOrdering(){let arr=['Biji benih','Anak pokok','Pokok matang','Bunga dan buah'];let shuffled=[...arr].sort(()=>Math.random()-.5);$('gameContent').innerHTML=`<p class="question">Susun peringkat pertumbuhan pokok mengikut urutan.</p><div class="answers">${shuffled.map((x,i)=>`<button class="answer-btn" data-order="${x}">${x}</button>`).join('')}</div><div class="feedback" id="feedback">Pilih mengikut urutan yang betul.</div>`;let picked=[];document.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>{if(b.classList.contains('selected'))return;picked.push(b.dataset.order);b.classList.add('selected');b.textContent=picked.length+'. '+b.dataset.order;if(picked.length===4){answered=true;let ok=picked.every((x,i)=>x===arr[i]);if(ok)score=20;$('feedback').textContent=ok?'Susunan tepat!':'Urutan betul: '+arr.join(' → ');$('gameScore').textContent='⭐ '+score;$('nextQuestion').disabled=false;$('nextQuestion').textContent='Lihat keputusan'}})}
function renderSpot(){let a=['🍎 🐟 🚗 🌳 🏠','🍎 🐟 🚕 🌳 🏠'][qIndex%2];$('gameContent').innerHTML=`<p class="question">Bandingkan dua baris. Apakah simbol yang berubah?</p><div class="question" style="text-align:center;font-size:30px;letter-spacing:7px">🍎 🐟 🚗 🌳 🏠<br>🍎 🐟 🚕 🌳 🏠</div><div class="answers"><button class="answer-btn" data-spot="Kereta">Kereta</button><button class="answer-btn" data-spot="Pokok">Pokok</button><button class="answer-btn" data-spot="Ikan">Ikan</button><button class="answer-btn" data-spot="Rumah">Rumah</button></div><div class="feedback" id="feedback"></div>`;document.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{answered=true;let ok=b.dataset.spot==='Kereta';if(ok)score+=20;b.classList.add(ok?'correct':'wrong');$('feedback').textContent=ok?'Bagus, anda nampak perbezaannya!':'Perhatikan simbol kereta.';$('gameScore').textContent='⭐ '+score;$('nextQuestion').disabled=false;$('nextQuestion').textContent=qIndex===4?'Lihat keputusan':'Seterusnya'})}
function beep(ok){if(!sound)return;try{let c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=ok?660:220;g.gain.value=.06;o.start();o.stop(c.currentTime+.12)}catch(e){}}
$('nextQuestion').onclick=advance;$('closeGame').onclick=closeGame;$('quitGame').onclick=closeGame;function closeGame(){$('gameModal').classList.add('hidden')}
$('yearFilter').onchange=renderGames;$('subjectFilter').onchange=()=>{document.querySelectorAll('.subject-card').forEach(b=>b.classList.toggle('active',b.dataset.subject===$('subjectFilter').value));renderGames()};
document.querySelectorAll('.subject-card').forEach(b=>b.onclick=()=>{$('subjectFilter').value=b.dataset.subject;document.querySelectorAll('.subject-card').forEach(x=>x.classList.toggle('active',x===b));renderGames();$('games').scrollIntoView({behavior:'smooth'})});
$('soundToggle').onclick=()=>{sound=!sound;$('soundToggle').textContent='♫ Bunyi: '+(sound?'ON':'OFF')};
$('resetProgress').onclick=()=>{if(confirm('Padam semua rekod pada peranti ini?')){localStorage.removeItem('eduPlayProgress');renderProgress()}};
$('gameModal').addEventListener('click',e=>{if(e.target===$('gameModal'))closeGame()});
renderGames();renderProgress();
if('serviceWorker'in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
