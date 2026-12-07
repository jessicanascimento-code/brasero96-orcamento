/* Site do Brasero 96: desenha preços, sabores e opções a partir dos dados
   (Supabase quando configurado; senão os dados padrão de js/dados.js). */
{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const brl=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CFG=window.B96_CONFIG||{},PAD=window.B96_PADRAO;
const ON=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
const merge=d=>{const o=Object.assign({},PAD,d||{});o.personalizado=Object.assign({},PAD.personalizado,o.personalizado);if(!Array.isArray(o.personalizado.sabores))o.personalizado.sabores=PAD.personalizado.sabores;return o};
let D=PAD;
try{const c=JSON.parse(localStorage.getItem(ON?'b96-cache':'b96-demo')||'null');if(c&&c.precos)D=merge(c)}catch(e){}

const digits=v=>String(v||'').replace(/\D/g,'');
const fmtFone=v=>{let d=digits(v);if(d.startsWith('55')&&d.length>11)d=d.slice(2);if(d.length===11)return `(${d.slice(0,2)}) ${d[2]} ${d.slice(3,7)}-${d.slice(7)}`;if(d.length===10)return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;return v};
const waNum=()=>{const d=digits(D.contato.whatsapp);return d.length<=11?'55'+d:d};
const precos=()=>[...D.precos].filter(p=>p.convidados>0).sort((a,b)=>a.convidados-b.convidados);

const ICON={tempo:'M12 6v6l4 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',grelha:'M4 10h16l-2 6H6l-2-6Zm3 6-2 5m12-5 2 5M8 6c0-1 1-1 1-2m3 2c0-1 1-1 1-2m3 2c0-1 1-1 1-2',fogo:'M12 3s1 3-1 5.5C9.5 10 8 11.5 8 14a4 4 0 0 0 8 0c0-1.7-.8-3-1.5-3.7.1 1.3-.5 2.3-1.4 2.6.6-3-.6-6.7-1.1-9.9Z',equipe:'M16 20v-2a4 4 0 0 0-8 0v2M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 9v-2a3 3 0 0 0-2-2.8M5 20v-2a3 3 0 0 1 2-2.8',chave:'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z',limpa:'M5 21h14M7 21l1-8h8l1 8M10 13V4a2 2 0 0 1 4 0v9'};

function render(){
  const P=precos(),S=D.sabores.filter(s=>s.nome&&s.nome.trim());
  const nB=S.filter(s=>!s.premium).length,nP=S.length;
  const minB=Math.min(...P.map(p=>p.brasa)),minP=Math.min(...P.map(p=>p.premium));
  const pb=D.pacotes.brasa,pp=D.pacotes.premium,X=D.personalizado,h=D.geral.horas;
  const eB=esc0('brasa'),eP=esc0('premium');
  const K={horas:`${h} horas`,ateSab:`${nP} sabores`,ateSabL:`você escolhe ${eB} ou ${eP}, conforme o pacote`,minAll:P.length?brl(Math.min(minB,minP)):'',descOff:`${D.pagamento.desconto}% off`,entr:`ou ${D.pagamento.entrada}% para reservar a data`,
    nomeB:pb.nome,nomeP:pp.nome,descB:pb.descricao,descP:pp.descricao,sabB:`Você escolhe ${eB} sabores entre ${nB} disponíveis.`,sabP:`Você escolhe ${eP} sabores entre ${nP} disponíveis.`,
    minB:P.length?brl(minB):'',minP:P.length?brl(minP):'',persoPac:X.pacoteDe,persoMin:X.minimo,persoTaxa:brl(Number(X.taxa)||0),
    segB:`${pb.nome} · ${eB} de ${nB}`,segP:`${pp.nome} · ${eP} de ${nP}`,optB:`Rodízio · escolha ${eB} de ${nB} sabores`,optP:`Rodízio · escolha ${eP} de ${nP} sabores`,optX:`Mínimo de ${X.minimo} espetos`,
    regiao:D.geral.regiao,fone:fmtFone(D.contato.whatsapp),ig:'@'+String(D.contato.instagram).replace(/^@/,'')};
  $$('[data-k]').forEach(e=>{const v=K[e.dataset.k];if(v!=null)e.textContent=v});
  $('#st-desc').hidden=!(D.pagamento.desconto>0);
  $$('[data-wa]').forEach(a=>a.href='https://wa.me/'+waNum());
  $$('[data-ig]').forEach(a=>a.href=`https://www.instagram.com/${encodeURIComponent(String(D.contato.instagram).replace(/^@/,''))}/`);
  [['#pk-brasa','brasa',pb],['#pk-prem','premium',pp]].forEach(([id,k,pk])=>{
    $(id+' tbody').innerHTML=P.map(r=>`<tr><td>${r.convidados} pessoas</td><td>${brl(r[k])}</td><td>${brl(r[k]*r.convidados)}</td></tr>`).join('');
    $(id+' .incl').innerHTML=pk.inclusos.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
  });
  $('#perso').hidden=!X.ativo;$('#opt-x').hidden=!X.ativo;
  if(!X.ativo&&$('input[name=pac]:checked').value==='personalizado')$('input[name=pac][value=premium]').checked=true;
  $('#det').innerHTML=[
    ['tempo',`Atendimento por até ${h} horas`,'Convidados servidos durante todo o evento.'],
    ['grelha','Estrutura completa','Churrasqueira profissional, grelhas e todos os equipamentos.'],
    ['fogo','Assados na hora','Sabor, qualidade e uma experiência única para os convidados.'],
    ['equipe','Equipe treinada e uniformizada','Atendimento ágil e cordial, com conforto e praticidade.'],
    ['chave','Montagem e organização','Montagem, operação e organização ficam por nossa conta.'],
    ['limpa','Limpeza no final','Deixamos a área do churrasco limpa e organizada.']
  ].map(d=>`<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[d[0]]}"/></svg><div><b>${esc(d[1])}</b><small>${d[2]}</small></div></li>`).join('');
  /* sabores agrupados, numerados na ordem em que aparecem */
  const grupos=[];S.filter(s=>!s.premium).forEach(s=>{const g=s.grupo||'Outros';let G=grupos.find(x=>x[0]===g);if(!G)grupos.push(G=[g,[]]);G[1].push(s.nome)});
  const nob=S.filter(s=>s.premium);let n=0;
  const names=new Set(S.map(s=>s.nome));[...pick].forEach(x=>{if(!names.has(x))pick.delete(x)});
  const li=t=>`<li><button type="button" class="pick" data-n="${esc(t)}" aria-pressed="${pick.has(t)}"><i>${String(++n).padStart(2,'0')}</i>${esc(t)}</button></li>`;
  $('#groups').innerHTML=grupos.map(([g,a])=>`<div class="grp"><h4>${esc(g)}</h4><ul>${a.map(li).join('')}</ul></div>`).join('')+
    (nob.length?`<div class="grp nb"><h4>${esc(nob[0].grupo||'Carnes nobres')} · só no ${esc(pp.nome)}</h4><ul>${nob.map(s=>li(s.nome)).join('')}</ul></div>`:'');
  $('#regras').innerHTML=D.regras.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
  $('#opcoes').innerHTML=D.pagamento.opcoes.filter(Boolean).map((x,i)=>`<li><b>Opção ${i+1}:</b> ${esc(x)}</li>`).join('');
  $('#bandeiras').innerHTML=D.pagamento.bandeiras.filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');
  renderQ();rePill();upd();
}

/* quantos sabores o cliente escolhe em cada pacote */
function esc0(k){const v=Number(D.pacotes[k]?.escolher??PAD.pacotes[k].escolher);return v>0?v:PAD.pacotes[k].escolher}

/* seletor Brasa / Premium, ligado ao formato do orçamento */
const bB=$('#b-brasa'),bP=$('#b-prem'),pill=$('#pill');
let pick=new Set();
try{pick=new Set(JSON.parse(localStorage.getItem('b96-pick')||'[]'))}catch(e){}
const isPrem=()=>bP.getAttribute('aria-pressed')==='true';
const maxPick=()=>esc0(isPrem()?'premium':'brasa');
function setView(prem,fromForm){
  bB.setAttribute('aria-pressed',!prem);bP.setAttribute('aria-pressed',prem);
  const b=prem?bP:bB;pill.style.width=b.offsetWidth+'px';pill.style.transform=`translateX(${b.offsetLeft}px)`;
  const nb=$('.grp.nb');if(nb)nb.classList.toggle('off',!prem);
  if(!prem)D.sabores.filter(s=>s.premium).forEach(s=>pick.delete(s.nome));
  $$('.grp.nb .pick').forEach(b=>b.disabled=!prem);
  if(!fromForm){const r=$('input[name=pac]:checked');if(r&&r.value!=='personalizado')$(`input[name=pac][value=${prem?'premium':'brasa'}]`).checked=true}
  pickUI();
}
function rePill(){setView(isPrem(),true)}
bB.onclick=()=>setView(false);bP.onclick=()=>setView(true);
function pickUI(){
  const m=maxPick(),c=pick.size,el=$('#pickc');
  $$('.pick').forEach(b=>b.setAttribute('aria-pressed',pick.has(b.dataset.n)));
  el.classList.toggle('full',c>=m);
  el.innerHTML=c>m?`<b>${c} de ${m}</b> sabores escolhidos. Desmarque ${c-m} para caber no pacote ${esc(D.pacotes[isPrem()?'premium':'brasa'].nome)}.`
    :`<b>${c} de ${m}</b> sabores escolhidos${c>=m?'. Pacote completo!':`. Faltam ${m-c}.`}`;
  try{localStorage.setItem('b96-pick',JSON.stringify([...pick]))}catch(e){}
  if(typeof upd==='function'&&$('#dl'))upd();
}
$('#groups').addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b||b.disabled)return;const n=b.dataset.n;
  if(pick.has(n))pick.delete(n);else if(pick.size>=maxPick()){const el=$('#pickc');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');return}else pick.add(n);
  pickUI()});
const pro=new ResizeObserver(rePill);pro.observe(bP);
if(document.fonts)document.fonts.ready.then(rePill);

/* brasas subindo em arco no topo */
const em=$('#embers');let sd=11;const r=()=>(sd=sd*16807%2147483647)/2147483647;
em.innerHTML=Array.from({length:16},()=>`<span class="ember" style="left:${(45+r()*52).toFixed(1)}%;animation-delay:${(r()*5).toFixed(2)}s;animation-duration:${(4+r()*3).toFixed(2)}s;transform:scale(${(.6+r()).toFixed(2)})"></span>`).join('');

/* orçamento */
const F=['conv','data','nome','fone','tipo','local','obs'];
const val=id=>$('#'+id).value.trim();
const pac=()=>$('input[name=pac]:checked').value;
const fmtData=d=>{if(!d)return '';const p=d.split('-');return `${p[2]}/${p[1]}/${p[0]}`};
$('#fone').addEventListener('blur',e=>{const f=fmtFone(e.target.value);if(f)e.target.value=f});
try{const sv=JSON.parse(localStorage.getItem('b96')||'{}');F.forEach(k=>{if(sv[k])$('#'+k).value=sv[k]});if(sv.pac)$(`input[name=pac][value="${sv.pac}"]`).checked=true}catch(e){}
let last='';
function quote(n,p){
  const X=D.personalizado;
  if(p==='personalizado'){
    const tot=qTotal(),sug=Math.max(X.minimo,Math.ceil(n*X.porPessoa/X.pacoteDe)*X.pacoteDe),esp=qEsp(),tx=Number(X.taxa)||0,val=esp+tx,falta=Math.max(0,X.minimo-tot);
    return {v:tot?brl(val):'—',l:'Valor estimado do pedido',num:val,
      s:(falta?`Faltam ${falta} espetos para o mínimo de ${X.minimo}.`:`Mínimo de ${X.minimo} espetos atingido.`)+(n?` Sugestão para ${n} pessoas: ${sug} espetos.`:''),
      live:tot?`${tot} espetos: <b>${brl(esp)}</b>${tx?` + serviço <b>${brl(tx)}</b>`:''} = <b class="fire">${brl(val)}</b>`:`Toque em + nos sabores abaixo para ver o valor.${tx?` O serviço custa ${brl(tx)} fixo.`:''}`,
      msg:`Personalizado · ${tot} espetos · espetos ${brl(esp)}${tx?` + serviço ${brl(tx)}`:''} · total estimado ${brl(val)}`};
  }
  const P=precos(),nome=D.pacotes[p].nome;
  if(!P.length)return {v:'—',s:'Fale com a gente para saber o valor.',l:'Valor estimado do evento',msg:`Rodízio ${nome}`,live:''};
  /* faixa mais próxima (para cima ou para baixo), como no orçamento original */
  let t=P[0];P.forEach(x=>{if(Math.abs(n-x.convidados)<Math.abs(n-t.convidados))t=x});const pp=t[p];
  return {v:brl(pp*n),num:pp*n,l:'Valor estimado do evento',s:`${brl(pp)} por pessoa, pela faixa de ${t.convidados} convidados.`,
    live:`${n} convidados × <b>${brl(pp)}</b> = <b class="fire">${brl(pp*n)}</b>`,msg:`Rodízio ${nome} · ${brl(pp)} por pessoa · total estimado ${brl(pp*n)}`};
}
function upd(){
  const n=parseInt(val('conv'))||0,p=pac(),q=(n>0||p==='personalizado')?quote(n,p):{v:'—',s:'Informe o número de convidados.',l:'Valor estimado do evento',msg:'',live:'Informe o número de convidados para ver o valor.'};
  $('#live').innerHTML=q.live||'';$('#mq-l').textContent=q.l;$('#mq-v').textContent=q.v;lastQ=q;
  $('#e-l').textContent=q.l;$('#e-s').textContent=q.s;
  const ev=$('#e-v');if(q.v!==last){ev.textContent=q.v;ev.classList.remove('pop');void ev.offsetWidth;ev.classList.add('pop');last=q.v}
  const nomeF=p==='personalizado'?'Personalizado':'Rodízio '+D.pacotes[p].nome;
  const perso=p==='personalizado',maxS=perso?0:esc0(p),sab=[...pick];
  $('#qtd').hidden=!perso;
  const rows=[['Formato',nomeF],perso?['Pedido',qTotal()?`${qty.size} sabores · ${qTotal()} espetos`:'']:['Sabores',`${sab.length} de ${maxS} escolhidos`],['Convidados',n||''],['Data',fmtData(val('data'))],['Evento',val('tipo')],['Local',val('local')]];
  $('#dl').innerHTML=rows.map(x=>`<dt>${x[0]}</dt><dd>${x[1]?esc(x[1]):'—'}</dd>`).join('');
  const miss=[!n&&'convidados',!val('data')&&'data',!val('nome')&&'nome'].filter(Boolean);
  const over=maxS&&sab.length>maxS?sab.length-maxS:0;
  $('#err').textContent=(miss.length?`Falta: ${miss.join(', ')}. `:'')+(over?`Desmarque ${over} sabor${over>1?'es':''} na seção Sabores.`:'');
  if(over)miss.push('sabores');
  if(perso&&qTotal()<D.personalizado.minimo){miss.push('espetos');$('#err').textContent=($('#err').textContent+` Monte pelo menos ${D.personalizado.minimo} espetos.`).replace(/\s+/g,' ').trim()}
  const msg=['Olá, Brasero 96! Quero um orçamento 🔥',`Nome: ${val('nome')}`,val('fone')&&`WhatsApp: ${val('fone')}`,`Evento: ${val('tipo')}`,`Data: ${fmtData(val('data'))}`,`Convidados: ${n}`,val('local')&&`Local: ${val('local')}`,`Formato: ${q.msg||nomeF}`,perso?(qty.size?'Quantidades:\n'+[...qty].map(([k,q])=>`- ${k}: ${q}`).join('\n'):''):(sab.length?`Sabores (${sab.length} de ${maxS}): ${sab.join(', ')}`:`Sabores: vou escolher ${maxS}`),val('obs')&&`Obs.: ${val('obs')}`].filter(Boolean).join('\n');
  [$('#send'),$('#mq-send')].forEach(a=>{a.href=`https://wa.me/${waNum()}?text=${encodeURIComponent(msg)}`;a.setAttribute('aria-disabled',miss.length?'true':'false')});
  try{const o={pac:p};F.forEach(k=>o[k]=val(k));localStorage.setItem('b96',JSON.stringify(o))}catch(e){}
}
$('#f').addEventListener('input',upd);$('#f').addEventListener('change',e=>{if(e.target.name==='pac'&&e.target.value!=='personalizado')setView(e.target.value==='premium',true);upd()});$('#f').addEventListener('submit',e=>e.preventDefault());
$$('[data-pac]').forEach(b=>b.addEventListener('click',()=>{$(`input[name=pac][value="${b.dataset.pac}"]`).checked=true;if(b.dataset.pac!=='personalizado')setView(b.dataset.pac==='premium',true);upd();setTimeout(()=>$('#conv').focus({preventScroll:true}),450)}));

/* quantidades do Personalizado */
let qty=new Map();
try{qty=new Map(Object.entries(JSON.parse(localStorage.getItem('b96-qty')||'{}')).filter(([k,v])=>v>0))}catch(e){}
function qTotal(){let t=0;qty.forEach(v=>t+=v);return t}
const PS=()=>D.personalizado.sabores.filter(s=>s.nome&&s.nome.trim());
function qEsp(){let t=0;qty.forEach((q,k)=>{const s=PS().find(x=>x.nome===k);t+=q*(Number(s&&s.preco)||0)});return t}
const sub=(s,q)=>`${brl(s.preco)} o espeto${q?` · ${q} = ${brl(q*s.preco)}`:''}`;
function renderQ(){
  const S=PS(),names=new Set(S.map(s=>s.nome));[...qty.keys()].forEach(k=>{if(!names.has(k))qty.delete(k)});
  const G=[];S.forEach(s=>{const g=s.grupo||'Outros';let x=G.find(y=>y[0]===g);if(!x)G.push(x=[g,[]]);x[1].push(s)});
  $('#qlist').innerHTML=G.map(([g,a])=>`<div><h4>${esc(g)}</h4><div class="qgrid2">${a.map(s=>{const q=qty.get(s.nome)||0;return `<div class="qr${q?' on':''}"><span>${esc(s.nome)}${s.premium?' <em class="pb">Premium</em>':''}<small>${sub(s,q)}</small></span><div class="stp"><button type="button" data-q="-1" data-n="${esc(s.nome)}" aria-label="Menos ${esc(s.nome)}"${q?'':' disabled'}>−</button><output>${q}</output><button type="button" data-q="1" data-n="${esc(s.nome)}" aria-label="Mais ${esc(s.nome)}">+</button></div></div>`}).join('')}</div></div>`).join('');
  qInfo();
}
function qInfo(){
  const t=qTotal(),m=D.personalizado.minimo,ok=t>=m;
  $('#qfill').style.width=Math.min(100,m?t/m*100:100)+'%';$('.qbar').classList.toggle('ok',ok);
  $('#qinfo').innerHTML=`<b>${t}</b> espetos em ${qty.size} sabor${qty.size===1?'':'es'}${ok?' · mínimo atingido':` · faltam ${m-t} para o mínimo de ${m}`}`;
  try{localStorage.setItem('b96-qty',JSON.stringify(Object.fromEntries(qty)))}catch(e){}
}
$('#qlist').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const n=b.dataset.n,step=D.personalizado.pacoteDe||5,v=Math.max(0,(qty.get(n)||0)+Number(b.dataset.q)*step);
  if(v)qty.set(n,v);else qty.delete(n);
  const row=b.closest('.qr');row.classList.toggle('on',v>0);row.querySelector('output').textContent=v;row.querySelector('[data-q="-1"]').disabled=!v;const s=PS().find(x=>x.nome===n);if(s)row.querySelector('small').textContent=sub(s,v);
  qInfo();upd()});

/* no celular, a barra fixa mostra o valor enquanto o cliente monta o orçamento */
let lastQ=null;
/* photo reveal on scroll */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('rv');const fio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');fio.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});document.querySelectorAll('.frame').forEach(f=>fio.observe(f))}
const mio=new IntersectionObserver(es=>es.forEach(e=>$('.mbar').classList.toggle('q',e.isIntersecting)),{rootMargin:'-30% 0px -30% 0px'});mio.observe($('#orcamento'));

/* registra o orçamento na planilha do Google (mesmo formato do site antigo) */
const SID='brasero_'+Date.now()+'_'+Math.random().toString(36).slice(2,8);
function logLead(){
  if(!CFG.sheetsWebappUrl)return;
  const p=pac(),perso=p==='personalizado',X=D.personalizado;
  const par=new URLSearchParams({sessionId:SID,nome:val('nome'),telefone:val('fone'),tipoEvento:val('tipo'),data:val('data'),local:val('local'),convidados:val('conv'),
    modalidade:perso?'Personalizado':'Rodízio',pacote:perso?'':D.pacotes[p].nome,
    sabores:perso?[...qty].map(([k,q])=>{const s=PS().find(x=>x.nome===k);return `${q}x ${k}${s&&s.premium?' (Premium)':''}`}).join(' | '):[...pick].join(' | '),
    totalEspetos:perso?qTotal():'À vontade (rodízio)',valorEspetinhos:perso?qEsp().toFixed(2):'0.00',valorServico:perso?(Number(X.taxa)||0).toFixed(2):'Incluso no pacote',
    valorTotal:(lastQ&&lastQ.num||0).toFixed(2),observacoes:val('obs'),callback:'b96log'});
  window.b96log=()=>{};
  const sc=document.createElement('script');sc.src=CFG.sheetsWebappUrl+'?'+par.toString();sc.onerror=()=>sc.remove();document.body.append(sc);setTimeout(()=>sc.remove(),8000);
}
[$('#send'),$('#mq-send')].forEach(a=>a.addEventListener('click',e=>{if(a.getAttribute('aria-disabled')==='true'){e.preventDefault();$('#err').scrollIntoView({block:'center'});return}logLead()}));

if($('input[name=pac]:checked').value==='brasa'){bB.setAttribute('aria-pressed','true');bP.setAttribute('aria-pressed','false')}
render();

/* dados ao vivo do painel */
if(ON){
  fetch(`${CFG.supabaseUrl}/rest/v1/site_config?id=eq.site&select=data`,{headers:{apikey:CFG.supabaseAnonKey,Authorization:'Bearer '+CFG.supabaseAnonKey}})
    .then(r=>r.ok?r.json():null)
    .then(j=>{if(j&&j[0]&&j[0].data){D=merge(j[0].data);try{localStorage.setItem('b96-cache',JSON.stringify(D))}catch(e){}render()}})
    .catch(()=>{});
}
/* no modo demonstração, o painel aberto em outra aba atualiza esta na hora */
window.addEventListener('storage',e=>{if(!ON&&e.key==='b96-demo'){try{D=merge(JSON.parse(e.newValue)||PAD)}catch(x){D=PAD}render()}});
}
