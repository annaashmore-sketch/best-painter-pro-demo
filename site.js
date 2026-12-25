const nav=document.getElementById('nav'),menu=document.querySelector('.menu');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
const drops=[...nav.querySelectorAll('details')];
drops.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)drops.forEach(o=>{if(o!==d)o.open=false})}));
document.addEventListener('click',e=>{if(!nav.contains(e.target))drops.forEach(d=>d.open=false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){drops.forEach(d=>{if(d.open){d.open=false;d.firstElementChild.focus()}});if(nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}}});
document.querySelectorAll('form.lead').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  const body=[...new FormData(f)].filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n');
  location.href=f.getAttribute('action')+'?subject='+encodeURIComponent('Painting company inquiry')+'&body='+encodeURIComponent(body)}));
const c=document.getElementById('calc');
if(c){const g=i=>Math.max(0,parseFloat(document.getElementById(i).value)||0),m=n=>'$'+Math.round(n).toLocaleString('en-US'),t=(i,v)=>document.getElementById(i).textContent=v;
  const run=()=>{const jobs=g('bids')*Math.min(10,g('win'))/10,rev=jobs*g('job'),s=g('spend')*12,r=document.getElementById('roi');t('rev',m(rev));t('jobs',+jobs.toFixed(1));t('three',m(rev*3));r.hidden=!s;if(s)r.textContent='That is '+'$'+(rev/s).toFixed(2)+' in revenue for every $1 spent on marketing.'};
  c.addEventListener('input',run);c.addEventListener('submit',e=>e.preventDefault());run()}

// Homepage step form
document.querySelectorAll('.quiz').forEach(f=>{const S=[...f.querySelectorAll('fieldset')],er=f.querySelector('.err'),bk=f.querySelector('.back');let n=0;
function go(k){const d=k<n?'l':'r';n=k;S.forEach((x,i)=>{x.hidden=i!==k;x.classList.remove('l','r')});S[k].classList.add(d);f.querySelector('.bar i').style.width=[33,66,100,100][k]+'%';bk.hidden=k===0||k===3;er.textContent='';(S[k].querySelector('input')||S[k].querySelector('legend')).focus({preventScroll:true})}
function next(){const i=S[n].querySelector('input');if(i){const v=i.value.trim(),ph=i.name==='phone';if(ph?v.replace(/\D/g,'').length<10:!v){er.textContent=ph?'Please enter your cell phone with the area code.':'Please enter your name.';i.focus();return}if(!ph)f.querySelector('.fn').textContent=', '+v.split(/\s+/)[0]}go(n+1)}
f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('shut'))return;b===bk?go(n-1):next()});f.addEventListener('submit',e=>e.preventDefault());f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();next()}})});
// Homepage changing headlines and roller
(()=>{const q=document.querySelector('.q:not(.in)');if(!q)return;const r=q.querySelector('.rot'),S=[...r.querySelectorAll('.sl')],D=[...r.querySelectorAll('.dots button:not(.pz)')],P=r.querySelector('.pz'),R=q.querySelector('.roller'),C=[...q.querySelectorAll('.coat')],N=[...r.querySelectorAll('.n')],HUE=['#f58220','#ffc23d','#8fcbf0','#ff9f3f','#9bd6b0'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,W=matchMedia('(max-width:820px)').matches?100:78;let i=0,coat=0,t,raf,stop=still;C.forEach(c=>{if(!c.firstElementChild)c.append(document.createElement('i'))});
function draw(k,c,ms){const e=C[c].firstElementChild,v=Math.min(1,ms/1500),u=v<.5?2*v*v:1-Math.pow(2-2*v,2)/2;e.style.background=HUE[k];e.style.clipPath=`inset(0 ${(1-u)*100}% 0 0)`;R.style.cssText=v<1?`display:block;left:calc(${W*u}% - 34px);--c:${HUE[k]}`:'display:none';
if(k===1){const x=Math.min(1,Math.max(0,(ms-1100)/1900)),y=1-Math.pow(1-x,3);N.forEach(n=>n.textContent=Math.round(n.dataset.n*y).toLocaleString('en-US'))}}
function show(k,first){i=k;S.forEach((x,j)=>x.classList.toggle('on',j===k));D.forEach((x,j)=>x.classList.toggle('on',j===k));cancelAnimationFrame(raf);if(!first){C[coat].firstElementChild.style.clipPath='none';coat=1-coat}q.insertBefore(C[coat],R);
if(still)draw(k,coat,1e4);else{const b=performance.now();(function f(w){const m=Math.max(0,w-b);draw(k,coat,m);if(m<3100)raf=requestAnimationFrame(f)})(b)}plan()}
function plan(){clearTimeout(t);P.textContent=stop?'Play':'Pause';if(!stop)t=setTimeout(()=>show((i+1)%S.length),i===1?8500:7500)}
D.forEach((d,j)=>d.onclick=()=>{stop=true;show(j)});P.onclick=()=>{stop=!stop;stop?plan():show((i+1)%S.length)};
['focusin','pointerdown','input','click'].forEach(v=>q.querySelector('.quiz').addEventListener(v,()=>{if(!stop){stop=true;plan()}}));show(0,true)})();

// Search graphic plays when it scrolls into view
(()=>{const g=document.querySelector('.gs');if(!g||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return;g.classList.add('wait');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){g.classList.remove('wait');g.classList.add('go');o.disconnect()}},{threshold:.35}).observe(g)})();

// A paint roller changes the photos
(()=>{const b=document.querySelector('.ps');if(!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const I=[...b.querySelectorAll('img')],p=b.querySelector('.pt'),r=b.querySelector('.rl'),z=b.querySelector('.ppz'),H=['#f58220','#2872b0','#f7b52c','#c93d21','#20404f'];let i=0,h=0,t,see=false,stop=false,busy=false;
I.forEach(x=>x.loading='eager');b.classList.add('js');I[0].classList.add('on');
function roll(){const n=(i+1)%I.length,c=H[h++%H.length],A=I[n];if(!A.complete||!A.naturalWidth)return plan();busy=true;A.style.clipPath='inset(0 100% 0 0)';A.classList.add('nxt');r.style.background='linear-gradient(90deg,#0003,#fff7 45%,#0002),'+c;r.style.display='block';const s=performance.now();
(function f(w){const v=Math.min(1,Math.max(0,w-s)/1900),u=v<.5?2*v*v:1-Math.pow(2-2*v,2)/2,a=-.1+u*1.2,q=Math.max(0,Math.min(1,a));A.style.clipPath=`inset(0 ${100-q*100}% 0 0)`;r.style.left=`calc(${a*100}% - 27px)`;
if(v<1)return requestAnimationFrame(f);I[i].classList.remove('on');A.classList.remove('nxt');A.classList.add('on');A.style.clipPath='';r.style.display='none';i=n;busy=false;plan()})(s)}
function plan(){clearTimeout(t);if(see&&!stop&&!busy)t=setTimeout(roll,2800)}
z.onclick=()=>{stop=!stop;z.textContent=stop?'Play':'Pause';plan()};
new IntersectionObserver(e=>{see=e[0].isIntersecting;plan()},{threshold:.3}).observe(b)})();

// Homepage form waits inside a floating bubble. Hover or click opens it.
(()=>{const a=document.querySelector('.ask');if(!a)return;const b=a.querySelector('.bub'),f=a.querySelector('.quiz'),x=a.querySelector('.shut');let keep=false,t;a.classList.add('js');
function set(o){clearTimeout(t);a.classList.toggle('open',o);b.setAttribute('aria-expanded',o);if(!o)keep=false}
b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')set(true)});
b.addEventListener('click',()=>{set(true);keep=true;const i=f.querySelector('fieldset:not([hidden]) input');setTimeout(()=>i&&i.focus({preventScroll:true}),60)});
f.addEventListener('pointerenter',()=>clearTimeout(t));f.addEventListener('focusin',()=>keep=true);f.addEventListener('pointerdown',()=>keep=true);
f.addEventListener('pointerleave',()=>{if(!keep)t=setTimeout(()=>set(false),700)});
x.addEventListener('click',()=>{set(false);setTimeout(()=>b.focus({preventScroll:true}),60)});
a.addEventListener('keydown',e=>{if(e.key==='Escape'&&a.classList.contains('open')){set(false);setTimeout(()=>b.focus({preventScroll:true}),60)}})})();
