const NET=0.7812,MIN=4.20,ENT9=3.96,ENTMIN=2.65;
lancer(()=>{
  const plein=choix('a')==='52',h=nb('h'),j=Math.min(nb('j'),7);
  $('ls').hidden=plein;$('lm').hidden=h<=45;
  const s=plein?52:Math.min(nb('s'),46);
  const brut=choix('t')==='brut'?nb('taux'):nb('taux')/NET;
  const hn=Math.min(h,45),hs=Math.max(h-45,0),maj=1+Math.max(nb('m'),10)/100;
  const hm=h*s/12,sb=brut*(hn+hs*maj)*s/12,sn=sb*NET;
  const hj=j?h/j:0,emin=j?Math.max(ENTMIN,ENT9*hj/9):0;
  $('em').textContent=j?`(minimum ${eur(emin)})`:'';
  const ent=$('en').value.trim()?nb('en'):emin;
  // 52 semaines payées = 47 semaines d'accueil + 5 semaines de congés
  const jm=j*(plein?47:s)/12,te=ent*jm,tr=nb('r')*jm;
  let o=`<p class="k">Total moyen à verser par mois</p><p class="n">${eur(sn+te+tr)}</p><dl>`
   +ligne('Salaire net mensualisé',eur(sn))+ligne('Salaire brut mensualisé',eur(sb))
   +ligne('Heures mensualisées',dec(hm)+' h')
   +ligne('Entretien',eur(te),`${dec(jm)} jours par mois en moyenne`)
   +(tr?ligne('Repas',eur(tr)):'')+'</dl>';
  if(brut&&brut<MIN-0.004)o+=`<p class="al">Ce tarif est sous le minimum conventionnel de ${eur(MIN)} brut (environ ${eur(MIN*NET)} net) par heure.</p>`;
  if(ent<emin-0.005)o+=`<p class="al">L’entretien est sous le minimum de ${eur(emin)} pour ${dec(hj)} h par jour.</p>`;
  o+=`<p class="no">${plein?'Congés payés compris.':'Congés payés à verser en plus.'} Le net est une estimation.</p>`;
  $('o').innerHTML=o;
});
