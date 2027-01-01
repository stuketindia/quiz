// draws the certificate; the same picture is the start screen, the progress and the result
const CW=1754,CH=1240,MARK=new Image();MARK.src='../mark.png';
const fontsReady=Promise.all([document.fonts.load('700 100px Inter'),document.fonts.load('600 40px Inter'),document.fonts.load('400 40px Inter'),MARK.decode().catch(()=>{})]).catch(()=>{});
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function fit(c,t,w,px,min,wt){for(;px>min;px-=4){c.font=`${wt} ${px}px Inter, system-ui, sans-serif`;if(c.measureText(t).width<=w)break}c.font=`${wt} ${px}px Inter, system-ui, sans-serif`}
let QRC=null; // squares of the QR code to this quiz, and its address in words
function drawCert(cv,o){cv.width=CW;cv.height=CH;const c=cv.getContext('2d'),I='#111',B='#2b5fd0',G='#565b66',L=132,F=(w,p)=>{c.font=`${w} ${p}px Inter, system-ui, sans-serif`};
 c.fillStyle='#fff';c.fillRect(0,0,CW,CH);c.lineWidth=10;c.strokeStyle=I;rr(c,40,40,CW-80,CH-80,58);c.stroke();
 if(MARK.naturalWidth)c.drawImage(MARK,L-6,112,112,112);c.fillStyle=I;c.textBaseline='alphabetic';F(700,60);try{c.letterSpacing='-1.5px'}catch{}c.fillText('Stuket',L+126,189);
 try{c.letterSpacing='0px'}catch{}F(600,42);c.textAlign='right';c.fillText('Certificate',CW-L,186);c.textAlign='left';
 const n=o.name||'Your name';c.fillStyle=o.name?I:'#a9aeb9';try{c.letterSpacing='-3px'}catch{}fit(c,n,CW-2*L,128,46,700);c.fillText(n,L-4,o.org?462:490);try{c.letterSpacing='0px'}catch{}
 if(o.org){c.fillStyle=G;fit(c,o.org,CW-2*L,44,26,400);c.fillText(o.org,L,534)}
 c.fillStyle=I;const t=o.score==null?`passed the ${o.title}`:`passed the ${o.title} with ${o.score} of 10 right answers.`;fit(c,t,CW-2*L,48,30,400);c.fillText(t,L,o.org?634:606);
 const S=116,g=(CW-2*L-10*S)/9,y=714;for(let i=0;i<10;i++){const x=L+i*(S+g),m=o.marks?o.marks[i]:null;rr(c,x+4,y+4,S-8,S-8,16);if(m===1){c.fillStyle=B;c.fill();c.strokeStyle='#fff';c.lineWidth=11;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x+36,y+60);c.lineTo(x+52,y+77);c.lineTo(x+82,y+42);c.stroke()}else{c.strokeStyle=I;c.lineWidth=6;c.stroke()}}
 c.fillStyle=I;F(600,36);c.fillText(o.date||'',L,968);F(400,32);c.fillStyle=G;c.fillText(o.no?`No. ${o.no}`:(o.wait||''),L,1014);
 c.textAlign='right';c.fillStyle=I;F(600,36);c.fillText('Subham Agrawal',CW-L,968);c.fillStyle=G;F(400,32);c.fillText('Founder, Stuket',CW-L,1014);c.textAlign='left';
 if(QRC&&!o.wait){const [n,h]=QRC.q.split(':'),N=+n,m=Math.floor(168/N),x0=612,y0=Math.round(898+(168-m*N)/2);c.fillStyle=I;for(let k=0;k<N*N;k++)if(parseInt(h[k>>2],16)>>(3-k%4)&1)c.fillRect(x0+k%N*m,y0+Math.floor(k/N)*m,m,m);const x1=x0+m*N+26;F(600,30);c.fillText('Take the same quiz',x1,968);c.fillStyle=G;fit(c,QRC.u,1300-x1,28,18,400);c.fillText(QRC.u,x1,1012)}
 c.fillStyle=G;F(400,26);c.fillText('Online quiz with 10 questions, not an official examination. stuket.in is a free search for jobs and internships in India.',L,1120)}
const day=d=>{d=d?new Date(d):new Date();return d.getDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()]+' '+d.getFullYear()};
const clean=(s,n)=>(s||'').replace(/[\u0000-\u001f<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
// names and colleges: letters of every script, no digits, so no phone number or prize can stand in a shared certificate
const nameOf=s=>clean((s||'').replace(/[^\p{L}\p{M} .'’-]/gu,' '),50),orgOf=s=>clean((s||'').replace(/[^\p{L}\p{M} .,&()'’-]/gu,' '),70);
async function certNo(slug,mail,name,score,date){const b=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(['stuket',slug,mail.toLowerCase(),name,score,date].join('|')))),A='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';let s='';for(let i=0;i<8;i++)s+=A[b[i]%32];return slug.slice(0,2).toUpperCase()+'-'+s.slice(0,4)+'-'+s.slice(4)}
// one picture on an A4 page, written by hand so that no outside library is needed
function toPdf(cv){const j=atob(cv.toDataURL('image/jpeg',.93).split(',')[1]),O=[];let s='%PDF-1.4\n';const add=t=>{O.push(s.length);s+=`${O.length} 0 obj\n${t}\nendobj\n`},d='q 842 0 0 595 0 0 cm /I Do Q';
 add('<</Type/Catalog/Pages 2 0 R>>');add('<</Type/Pages/Kids[3 0 R]/Count 1>>');add('<</Type/Page/Parent 2 0 R/MediaBox[0 0 842 595]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>');add(`<</Length ${d.length}>>stream\n${d}\nendstream`);add(`<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n${j}\nendstream`);
 const x=s.length;s+=`xref\n0 6\n0000000000 65535 f \n${O.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;const b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return new Blob([b],{type:'application/pdf'})}
