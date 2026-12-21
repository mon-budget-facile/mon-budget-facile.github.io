lancer(()=>{
  const op=$('act').selectedOptions[0].dataset,t=op.t.split(',').map(Number),vente=op.n==='v';
  const mois={m:1,t:3,a:12}[choix('p')],ca=nb('ca'),an=ca*12/mois,ac=$('acre').value;
  const cot=ca*t[ac==='n'?0:ac==='a'?1:2]/100,cfp=ca*t[4]/100,ch=ca*t[5]/100,vl=choix('vl')==='o'?ca*t[3]/100:0;
  const tot=cot+cfp+ch+vl;
  let o=`<p class="k">Total à payer sur cette période</p><p class="n">${eur(tot)}</p><dl>`
   +ligne('Cotisations sociales',eur(cot),`${dec(t[ac==='n'?0:ac==='a'?1:2])} % du chiffre d’affaires`)
   +ligne('Formation (CFP)',eur(cfp),`${dec(t[4])} %`)
   +(ch?ligne('Taxe de chambre',eur(ch),'Non due jusqu’à 5 000 € par an'):'')
   +(vl?ligne('Versement libératoire',eur(vl),`${dec(t[3])} %`):'')
   +ligne('Il vous reste',eur(ca-tot),vl?'Impôt payé, avant dépenses':'Avant impôt et dépenses')
   +ligne('À mettre de côté',ca?dec(Math.round(tot/ca*1000)/10)+' %':'0 %')+'</dl>';
  const micro=vente?203100:83600,tva=vente?85000:37500;
  if(an>micro)o+=`<p class="al">À ce rythme, ${eur(an,0)} par an : vous dépassez le plafond de la micro-entreprise (${eur(micro,0)}).</p>`;
  else if(an>tva)o+=`<p class="al">À ce rythme, ${eur(an,0)} par an : vous dépassez la franchise de TVA (${eur(tva,0)}). La TVA devient due.</p>`;
  $('o').innerHTML=o+'<p class="no">Estimation. Le montant affiché par l’Urssaf fait foi.</p>';
});
