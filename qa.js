// question pages: the code of the newest link counts for the quiz behind the button; counts the visit without a name
(()=>{const q=new URLSearchParams(location.search),c=(q.get('ref')||q.get('utm_source')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24),s=document.body.dataset.quiz,own=/^(certificate|cert|qa|pdf|friend|home)$/;let r='';try{r=localStorage.getItem('stuketquiz-ref')||''}catch{}if(c&&(!r||!own.test(c)))r=c;r=r||'qa';try{localStorage.setItem('stuketquiz-ref',r)}catch{}
for(const a of document.querySelectorAll('a[href^="../"]'))if(!/\.(png|pdf|css)$/.test(a.getAttribute('href')))a.href=a.getAttribute('href')+'?ref='+r;
try{new Image().src=`https://stuket.in/api/v1/quiz-steps/qa-${s}/open/${c||'direct'}?n=${Math.random().toString(36).slice(2,9)}`}catch{}})();
