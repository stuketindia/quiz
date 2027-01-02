// "Organise this quiz for your class": the own code of this browser, the number of people who came through it, and the code of the link a visitor came with.
// The number comes from a file with codes and counts only (campus/root/organiser/count.py). Nothing here may stop a quiz: every failure is silent.
const ORG=(()=>{const CODE='stuketquiz-mycode',N='stuketquiz-people',SENT='stuketquiz-sent',REF='stuketquiz-ref',FILE='https://raw.githubusercontent.com/stuketindia/stuketindia.github.io/organiser/organiser.json',OWN=/^(certificate|cert|qa|pdf|friend|home|organiser)$/,F=/^f-[a-z0-9]{6}$/;
const get=k=>{try{return localStorage.getItem(k)||''}catch{return ''}},set=(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch{return false}};
const mine=()=>{const c=get(CODE);return F.test(c)?c:''};
// a browser that can't keep the code gets none: its number could never be shown. No x in new codes: Inter draws 3x9 with a multiplication sign
const code=()=>{let c=mine();if(c)return c;try{c='f-'+[...crypto.getRandomValues(new Uint8Array(6))].map(b=>'abcdefghijklmnopqrstuvwyz0123456789'[b%35]).join('')}catch{return ''}return set(CODE,c)?c:''};
// the newest link of a channel counts; our own buttons don't replace it, nobody is their own guest, and who was invited by a classmate stays their guest
const ref=()=>{const q=new URLSearchParams(location.search),now=(q.get('ref')||q.get('utm_source')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24),old=get(REF);if(!now||now===mine()||(old&&(OWN.test(now)||(F.test(old)&&!/^(f|b|wa)-/.test(now)))))return old;set(REF,now);return now};
const people=()=>Math.max(0,parseInt(get(N),10)||0);
const load=async()=>{const c=mine();if(c)try{const a=new AbortController();setTimeout(()=>a.abort(),8000);const r=await fetch(FILE+'?t='+Math.floor(Date.now()/6e4),{cache:'no-store',signal:a.signal});if(r.ok){const j=await r.json(),n=Object.hasOwn(j.c,c)?j.c[c]:0;if(Number.isInteger(n)&&n>=0)set(N,String(n))}}catch{}return people()};
const sent=()=>get(SENT).split(',').filter(Boolean),send=slug=>{const s=new Set(sent());s.add(slug);set(SENT,[...s].join(','))};
const fill=(t,o)=>t.replace(/\{(\w+)\}/g,(m,x)=>x in o?o[x]:m);
// two marks: three squares up to the certificate, then ten up to the line for the CV
const CERT=3,LINE=10,squares=(el,n)=>{const all=n<CERT?CERT:LINE;el.classList.toggle('three',all===CERT);el.textContent='';for(let i=0;i<all;i++){const b=document.createElement('i');if(i<n){b.className='yes';b.textContent='✓'}el.append(b)}};
const copy=async(t,b,T)=>{const o=b.dataset.t||(b.dataset.t=b.textContent);let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove();b.focus()}b.textContent=ok?T.copied:T.failed+t;if(ok)setTimeout(()=>b.textContent=o,1600)};
// squares, words and the two buttons are the same under a certificate and on the organiser page. o: slug, quiz, score, link, T (words), count (our step counter)
const box=($,o)=>{const T=o.T,show=n=>{squares($('o-track'),n);$('o-count').textContent=fill(n<CERT?T.so:n<LINE?T.done:T.all,{n});$('o-ready').hidden=n<CERT||!!o.here;$('o-send').classList.toggle('line',!$('o-ready').hidden);if(o.change)o.change(n)};
 $('o-send').href='https://wa.me/?text='+encodeURIComponent(fill(T.text,{quiz:o.quiz,n:o.score,link:o.link}));$('o-send').onclick=()=>{send(o.slug);o.count('org-send')};$('o-copy').onclick=()=>{send(o.slug);o.count('org-copy');copy(o.link,$('o-copy'),T)};
 let t=0;const look=()=>{if(Date.now()-t<6e4)return;t=Date.now();load().then(show).catch(()=>{})};show(people());look();if(!box.on){box.on=true;document.addEventListener('visibilitychange',()=>{if(!document.hidden)box.look()})}box.look=look;$('o-box').hidden=false};
return{CERT,LINE,code,mine,ref,people,load,sent,box,copy,get,set}})();
