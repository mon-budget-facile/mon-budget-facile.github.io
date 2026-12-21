lancer(()=>{
  const r=nb('rev'),n=['Besoins','Envies','Épargne'],p=[.5,.3,.2];
  let o='';
  p.forEach((q,i)=>{
    const c=r*q,saisi=$('d'+i).value.trim()!=='',d=nb('d'+i),e=d-c;
    let m=`${q*100} % du revenu`;
    if(saisi&&r){m=`Aujourd’hui : ${eur(d,0)}, soit ${Math.round(d/r*100)} %. `;
      m+=Math.abs(e)<1?'Vous y êtes.':i<2?(e>0?`${eur(e,0)} de trop.`:`Il reste ${eur(-e,0)} de marge.`):(e<0?`Il manque ${eur(-e,0)}.`:`${eur(e,0)} de mieux que le repère.`)}
    const l=saisi&&r?Math.min(d/r*100,100):q*100;
    o+=`<div class="pt"><p><span>${n[i]}</span><strong>${eur(c,0)}</strong></p><div class="bar"><b style="width:${l}%"></b></div><small>${m}</small></div>`;
  });
  $('o').innerHTML=o+`<dl>${ligne('Épargne sur un an',eur(r*.2*12,0))}</dl>`;
});
