const $=i=>document.getElementById(i);
const nb=i=>{const v=parseFloat(String($(i).value).replace(/\s/g,'').replace(',','.'));return isFinite(v)&&v>0?v:0};
const eur=(x,d=2)=>x.toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:d,maximumFractionDigits:d});
const dec=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2});
const choix=n=>document.querySelector(`input[name=${n}]:checked`).value;
const ligne=(a,b,s)=>`<div><dt>${a}${s?`<small>${s}</small>`:''}</dt><dd>${b}</dd></div>`;
const lancer=f=>{$('f').addEventListener('input',f);$('f').addEventListener('submit',e=>e.preventDefault());f()};
