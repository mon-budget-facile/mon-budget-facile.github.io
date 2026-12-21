const CLE='defi52';let fait=new Set();
try{fait=new Set(JSON.parse(localStorage.getItem(CLE)||'[]'))}catch(e){}
const garder=()=>{try{localStorage.setItem(CLE,JSON.stringify([...fait]))}catch(e){}};
let M=[],but=0;
function montants(b,o){ // en centimes, l'arrondi est réparti pour tomber juste
  const c=Math.round(b*100),t=[];let cum=0,av=0;
  for(let i=1;i<=52;i++){cum+=o==='f'?1/52:i/1378;const v=Math.round(c*cum);t.push(v-av);av=v}
  return o==='i'?t.reverse():t;
}
function bilan(){
  const v=M.reduce((a,x,i)=>a+(fait.has(i)?x:0),0)/100;
  $('o').innerHTML=`<p class="k">À la fin de l’année</p><p class="n">${eur(but,Number.isInteger(but)?0:2)}</p><dl>`
  +ligne('Première semaine',eur(M[0]/100))+ligne('Dernière semaine',eur(M[51]/100))+ligne('Moyenne par mois',eur(but/12))
  +ligne('Déjà versé',eur(v),`${fait.size} semaine${fait.size>1?'s':''} sur 52`)+ligne('Reste à verser',eur(Math.max(but-v,0)))+'</dl>';
}
lancer(()=>{
  but=nb('but');M=montants(but,choix('o'));
  const d=$('d').value?new Date($('d').value+'T12:00'):new Date();
  $('grille').innerHTML=M.map((x,i)=>{const q=new Date(d);q.setDate(q.getDate()+7*i);
    return `<label><input type="checkbox" data-i="${i}"${fait.has(i)?' checked':''}><b>${eur(x/100)}</b><small>S${i+1}, ${q.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}</small></label>`}).join('');
  bilan();
});
$('grille').addEventListener('change',e=>{const i=+e.target.dataset.i;e.target.checked?fait.add(i):fait.delete(i);garder();bilan()});
$('rz').addEventListener('click',()=>{fait.clear();garder();document.querySelectorAll('#grille input').forEach(c=>c.checked=false);bilan()});
$('pr').addEventListener('click',()=>print());
