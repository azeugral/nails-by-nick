(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
var topo=$('.topo');
function rolou(){topo.classList.toggle('rolou',scrollY>innerHeight*.6)}
addEventListener('scroll',rolou,{passive:true});rolou();

/* hero: cada quadro tem a sua fila; no celular em pé o do meio passa por todas */
var FILAS={
  e:[['e1','Jack e Sally'],['e2','Morango, mirtilo e flores'],['e3','Aquarela vinho com cromado']],
  c:[['c1','Relíquias góticas'],['c2','Sukuna, de Jujutsu Kaisen'],['c3','Ankh e estrelas douradas']],
  d:[['d1','Magnético cereja'],['d2','Ghostface e respingos'],['d3','Francesinha vermelha com filete dourado']]
};
var TODAS=[];[0,1,2].forEach(function(i){['c','e','d'].forEach(function(k){TODAS.push(FILAS[k][i])})});
var palco=$('#palco'),quadros=$$('.quadro'),estreito=matchMedia('(max-width:900px) and (orientation:portrait)'),passo=0,tm=0,visivel=true;
function troca(q,foto,atraso){
  var img=new Image();img.src='img/h/'+foto[0]+(innerWidth<=700?'m':'')+'.webp';
  img.decode().then(function(){
    setTimeout(function(){
      var vidro=q.querySelector('.vidro'),p=document.createElement('picture');p.className='entra';img.alt=foto[1];p.appendChild(img);vidro.appendChild(p);
      q.dataset.g='img/h/'+foto[0]+'.webp';q.dataset.t=foto[1];q.setAttribute('aria-label','Ampliar: '+foto[1]);
      q.classList.remove('troca');void q.offsetWidth;q.classList.add('troca');
      p.addEventListener('animationend',function(){while(p.parentNode&&vidro.firstElementChild!==p)vidro.firstElementChild.remove()});
    },atraso);
  }).catch(function(){});
}
function avanca(){
  passo++;
  if(estreito.matches)troca(quadros[1],TODAS[passo%TODAS.length],0);
  else quadros.forEach(function(q,i){troca(q,FILAS[q.dataset.k][passo%3],i*220)});
  agenda();
}
function agenda(){clearTimeout(tm);if(!calmo&&visivel&&!document.hidden&&!$('#luz').open)tm=setTimeout(avanca,estreito.matches?3600:4600)}
document.addEventListener('visibilitychange',agenda);
new IntersectionObserver(function(es){visivel=es[0].isIntersecting;agenda()}).observe(palco);
$('#luz').addEventListener('close',agenda);

/* filtros e "Ver mais" */
var obras=$$('.obra'),mais=$('#mais'),filtro='todos',limite=24;
function mostra(){
  var n=0;
  obras.forEach(function(o){var ok=filtro==='todos'||o.dataset.c===filtro;if(ok)n++;o.hidden=!ok||n>limite});
  mais.hidden=n<=limite;
}
$$('.filtros button').forEach(function(b){b.addEventListener('click',function(){
  $$('.filtros button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');filtro=b.dataset.f;limite=24;mostra();
})});
mais.addEventListener('click',function(){limite+=24;mostra()});
mostra();

/* foto ampliada */
var luz=$('#luz'),peca='';
$$('button.mold').forEach(function(b){b.addEventListener('click',function(){
  clearTimeout(tm);peca=b.dataset.t;$('#luzimg').src=b.dataset.g;$('#luzimg').alt=peca;$('#luzt').textContent=peca;luz.showModal();
})});
$('#fecha').addEventListener('click',function(){luz.close()});
luz.addEventListener('click',function(e){if(e.target===luz)luz.close()});
$('#quero').addEventListener('click',function(){
  luz.close();$('#ideia').value='Quero uma como "'+peca+'", que vi no site.';
  $('#marcar').scrollIntoView();
});

/* pedido pelo WhatsApp */
$('#form').addEventListener('submit',function(e){
  e.preventDefault();
  var f=new FormData(e.target),v=function(k){return String(f.get(k)||'').trim()},erro=$('#erro');
  if(!v('nome')){erro.hidden=false;$('#nome').focus();return}
  erro.hidden=true;
  var m=['Olá, Nick! Sou *'+v('nome')+'* e quero agendar um horário.','',
    '*Serviço:* '+v('servico'),'*Formato:* '+v('formato'),'*Arte:* '+v('arte'),'*Comprimento:* '+v('tamanho'),
    '*Disponibilidade:* '+v('quando'),'*Ideia:* '+(v('ideia')||'quero conversar'),'','(pedido enviado pelo site)'].join('\n');
  window.open('https://wa.me/5519993872088?text='+encodeURIComponent(m),'_blank','noopener');
});

if('IntersectionObserver' in window&&!calmo){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('visto');io.unobserve(x.target)}})},{rootMargin:'0px 0px -5% 0px'});
  $$('section h2,.sub,.servicos li,.falas li,.sobre,.passos li').forEach(function(el){el.classList.add('sobe');io.observe(el)});
}
})();
