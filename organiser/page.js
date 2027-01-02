// page "Organise a quiz for your class": the number of this browser, from 3 people on the organiser certificate with the real number, and from 10 on the line for the CV
(()=>{const $=i=>document.getElementById(i),D=JSON.parse($('words').textContent),T=D.js,ROOT=new URL(document.body.dataset.root,location.href).href,KEY='stuketquiz-organiser',ref=ORG.ref();
const read=k=>{try{return JSON.parse(ORG.get(k))||{}}catch{return {}}};
// the quiz with the newest certificate of this browser: its link is the one to send
const last=Object.keys(D.quiz).map(k=>({...read('stuketquiz-'+k),k})).filter(s=>s.no&&s.date).sort((a,b)=>a.date<b.date?1:-1)[0];
let S=read(KEY),run=0,wait;const save=()=>ORG.set(KEY,JSON.stringify(S));
function drawOrganiser(cv,o){cv.width=CW;cv.height=CH;const c=cv.getContext('2d'),I='#111',B='#2b5fd0',G='#565b66',L=132,W=CW-2*L,F=(w,p)=>{c.font=`${w} ${p}px Inter, system-ui, sans-serif`},sp=x=>{try{c.letterSpacing=x}catch{}};
 c.fillStyle='#fff';c.fillRect(0,0,CW,CH);c.lineWidth=10;c.strokeStyle=I;rr(c,40,40,CW-80,CH-80,58);c.stroke();
 if(MARK.naturalWidth)c.drawImage(MARK,L-6,112,112,112);c.fillStyle=I;c.textBaseline='alphabetic';F(700,60);sp('-1.5px');c.fillText('Stuket',L+126,189);sp('0px');F(600,42);c.textAlign='right';c.fillText('Organiser certificate',CW-L,186);c.textAlign='left';
 const n=o.name||'Your name';c.fillStyle=o.name?I:'#a9aeb9';sp('-3px');fit(c,n,W,128,46,700);c.fillText(n,L-4,470);sp('0px');
 c.fillStyle=I;F(400,48);c.fillText('organised the free online quizzes by Stuket for others.',L,578);
 const Z=116,g=(W-10*Z)/9,y=650;for(let i=0;i<Math.min(o.n,10);i++){const x=L+i*(Z+g);rr(c,x+4,y+4,Z-8,Z-8,16);c.fillStyle=B;c.fill();c.strokeStyle='#fff';c.lineWidth=11;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x+36,y+60);c.lineTo(x+52,y+77);c.lineTo(x+82,y+42);c.stroke()}
 c.fillStyle=I;const t=`${o.n} people took part and passed through this link (${o.code}).`;fit(c,t,W,44,30,600);c.fillText(t,L,842);
 F(600,36);c.fillText(o.date,L,968);F(400,32);c.fillStyle=G;c.fillText('No. '+o.no,L,1014);c.textAlign='right';c.fillStyle=I;F(600,36);c.fillText('Subham Agrawal',CW-L,968);c.fillStyle=G;F(400,32);c.fillText('Founder, Stuket',CW-L,1014);c.textAlign='left';
 F(400,26);c.fillText('Counted by new Stuket accounts. Not a job, a course or an award. stuket.in: free search for jobs and internships in India.',L,1120)}
const draw=async()=>{const r=++run,o={name:nameOf($('name').value),n:S.n,code:ORG.mine(),date:day(S.date)};o.no=await certNo('organiser',o.code,o.name,S.n,S.date);await fontsReady;if(r===run)drawOrganiser($('c-org'),o)};
// the line is true for what was sent: one quiz by its subject, several without one
const line=()=>{const t=[...new Set(ORG.sent().map(k=>D.quiz[k]&&D.quiz[k][1]).filter(Boolean))];return `Organised ${t.length===1?'an online quiz on '+t[0]:t.length?'free online quizzes':'a free online quiz'} for my class, ${S.n} people took part (${day(S.date).replace(/^\d+ /,'')})`};
function change(n){if(n<ORG.CERT){$('done').hidden=true;return}const fresh=S.n!==n||!S.date;if(fresh){const d=new Date();S={...S,n,date:[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};save()}
 if($('done').hidden||fresh)$('cv').value=line();if($('done').hidden){$('name').value=nameOf(S.name||(last&&last.name)||'');$('done').hidden=false}$('cvbox').hidden=n<ORG.LINE;$('cvwait').hidden=n>=ORG.LINE;draw()}
$('name').oninput=()=>{S.name=nameOf($('name').value);save();$('err').hidden=true;clearTimeout(wait);wait=setTimeout(draw,120)};
const keep=f=>async()=>{if(!nameOf($('name').value)){$('err').textContent=T.errName;$('err').hidden=false;$('name').focus();return}clearTimeout(wait);await draw();const b=await f();if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Stuket organiser certificate'+(b.type==='application/pdf'?'.pdf':'.png');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)};
$('png').onclick=keep(()=>new Promise(r=>$('c-org').toBlob(r,'image/png')));$('pdf').onclick=keep(()=>toPdf($('c-org')));$('cvcopy').onclick=()=>ORG.copy($('cv').value,$('cvcopy'),{...T,failed:''});
// who made a certificate before this page existed gets the code here
const code=last?ORG.code():'';if(!code)return;$('o-quiz').textContent=D.quiz[last.k][0];$('first').className='btn line';
ORG.box($,{slug:last.k,quiz:D.quiz[last.k][2],score:last.score,link:ROOT+last.k+'/?ref='+code,T,here:true,change,count:step=>{try{new Image().src=`https://stuket.in/api/v1/quiz-steps/${last.k}/${step}/${ref||'direct'}?n=${Math.random().toString(36).slice(2,9)}`}catch{}}})})();
