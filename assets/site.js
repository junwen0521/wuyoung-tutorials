
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('tutorial-lang',a.dataset.lang)}catch(e){}}));
const video=document.querySelector('video');
document.querySelectorAll('[data-format]').forEach(btn=>btn.addEventListener('click',()=>{
 const time=video.currentTime||0,playing=!video.paused;
 video.src=btn.dataset.src;video.poster=btn.dataset.poster;
 video.classList.toggle('vertical',btn.dataset.format==='9x16');
 document.querySelectorAll('[data-format]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 video.load();video.addEventListener('loadedmetadata',()=>{video.currentTime=Math.min(time,video.duration||0);if(playing)video.play().catch(()=>{});},{once:true});
}));
const range=document.querySelector('.range');
if(range){const after=document.querySelector('.compare .after');const update=()=>after.style.clipPath='inset(0 0 0 '+range.value+'%)';range.addEventListener('input',update);update();}
const calc=document.querySelector('.calc');
if(calc){const output=document.querySelector('#calc-output');const update=()=>{
 const vals=[...calc.querySelectorAll('input')].map(i=>i.value===''?NaN:Number(i.value));
 if(vals.some(v=>!Number.isFinite(v))||vals[2]<=0){output.textContent=output.dataset.empty;return;}
 output.textContent=((vals[0]-vals[1])/vals[2]).toLocaleString(document.documentElement.lang,{maximumFractionDigits:2});
};calc.addEventListener('input',update);update();}
