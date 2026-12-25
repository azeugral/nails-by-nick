(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
var topo=$('.topo');
function rolou(){topo.classList.toggle('rolou',scrollY>innerHeight*.6)}
addEventListener('scroll',rolou,{passive:true});rolou();

/* hero: cada unha é repintada com o conjunto seguinte */
var CJ=['jack','gotico','vinho','sukuna'],palco=$('#unhas'),botoes=$$('#colecoes button'),atual=0,tm=0,visivel=true,pedido=0;
var unhas=[0,1,2,3].map(function(i){
  var d=document.createElement('div');d.className='unha';d.style.setProperty('--i',i);
  d.innerHTML='<i></i>';palco.appendChild(d);return d;
});
function src(c,i){return 'img/n/'+CJ[c]+(i+1)+'.webp'}
function carrega(c){return Promise.all([0,1,2,3].map(function(i){var m=new Image();m.src=src(c,i);return m.decode().catch(function(){})}))}
function pinta(c,atraso){
  var vez=++pedido;clearTimeout(tm);
  botoes.forEach(function(b,k){b.classList.toggle('on',k===c)});
  carrega(c).then(function(){
    if(vez!==pedido)return;atual=c;
    unhas.forEach(function(u,i){
      var s=src(c,i);
      u.style.setProperty('--d',atraso+'s');
      var img=document.createElement('img');img.alt='';img.src=s;img.className='nova';
      var br=document.createElement('b');br.style.setProperty('--m','url(../'+s+')');br.style.setProperty('--m','url("'+new URL(s,location.href).href+'")');
      var velho=u.querySelector('b');if(velho)velho.remove();
      u.appendChild(img);u.appendChild(br);
      u.querySelector('i').style.setProperty('--m','url("'+new URL(s,location.href).href+'")');
      img.addEventListener('animationend',function(){
        $$('#unhas .unha:nth-child('+(i+1)+') img').forEach(function(o){if(o!==img&&o.compareDocumentPosition(img)&4)o.remove()});
      });
    });
    agenda();
  });
}
function agenda(){clearTimeout(tm);if(!calmo&&visivel&&!document.hidden)tm=setTimeout(function(){pinta((atual+1)%CJ.length,0)},4600)}
botoes.forEach(function(b,k){b.addEventListener('click',function(){pinta(k,0)})});
document.addEventListener('visibilitychange',agenda);
new IntersectionObserver(function(es){visivel=es[0].isIntersecting;agenda()}).observe(palco);
pinta(0,.45);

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
  peca=b.dataset.t;$('#luzimg').src=b.dataset.g;$('#luzimg').alt=peca;$('#luzt').textContent=peca;luz.showModal();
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
