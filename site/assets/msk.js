/* Общее для всех страниц: меню, нижняя кнопка, окна, ролики, вкладки. Ничего наружу не отправляет. */
var MS=(function(){'use strict';
var $=function(s,o){return (o||document).querySelector(s)},$$=function(s,o){return [].slice.call((o||document).querySelectorAll(s))},H=document.documentElement;
var M={b:H.dataset.b||'',chisto:H.dataset.chisto==='1',tiho:matchMedia('(prefers-reduced-motion:reduce)').matches,shir:matchMedia('(min-width:900px)'),pech:0,
 E:function(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})},
 ic:function(n){return '<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>'},
 /* адрес страницы: в черновике — файлом рядом, на сервере — чистый */
 u:function(p){var q=p.split('#'),a=q[1]?'#'+q[1]:'';p=q[0];return (M.chisto?p:M.b+(p==='/'?'':p.slice(1)+'/')+'index.html')+a},
 okn:function(h){dlg.firstElementChild.innerHTML=h;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')},
 tost:function(t){var e=$('#tost');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on')},3600)}};
var dlg=$('#okno2'),tt;dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('[data-x]'))dlg.close()});
/* звонок: на странице с картой решает карта, без неё — страница «Где работаем» */
document.addEventListener('click',function(e){var b=e.target.closest('[data-d="zvon"]');if(b)M.zvon?M.zvon():location.href=M.u('/gde-rabotaem');b=e.target.closest('[data-d="vybrat"]');if(b)M.vybrat?M.vybrat():location.hash='karta'});
/* меню */
function menu(o){if(o)H.style.setProperty('--mv',Math.max(0,Math.round($('header').getBoundingClientRect().bottom))+'px');document.body.classList.toggle('mo',!!o);$('#burg').setAttribute('aria-expanded',!!o)}
$('#burg').onclick=function(){menu(!document.body.classList.contains('mo'))};
document.addEventListener('pointerdown',function(e){if(document.body.classList.contains('mo')&&!e.target.closest('header'))menu(0)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('mo')){menu(0);$('#burg').focus()}});$('header').addEventListener('focusout',function(e){if(document.body.classList.contains('mo')&&e.relatedTarget&&!e.target.closest('header').contains(e.relatedTarget))menu(0)});$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu(0)})});
$$('.pod>button').forEach(function(b){b.onclick=function(){b.setAttribute('aria-expanded',b.parentNode.classList.toggle('ot'))}});
document.addEventListener('pointerdown',function(e){$$('.pod.ot').forEach(function(p){if(M.shir.matches&&!p.contains(e.target)){p.classList.remove('ot');$('button',p).setAttribute('aria-expanded',false)}})});
/* нижняя кнопка звонка: только когда на экране нет другой. Следит наблюдатель, на прокрутке ничего не меряем */
var bar=$('#bar'),VK=new Set(),bo=new IntersectionObserver(function(X){X.forEach(function(x){x.isIntersecting?VK.add(x.target):VK.delete(x.target)});vb()},{rootMargin:'-60px 0px -10px 0px'});
function vb(){if(bar)bar.classList.toggle('on',!VK.size&&!M.pech)}
function knop(){VK.forEach(function(b){if(!b.isConnected)VK.delete(b)});$$('main [data-d="zvon"],main [data-d="vybrat"],main [data-zv]').forEach(function(b){if(!b.nb){b.nb=1;bo.observe(b)}});vb()}
M.vb=vb;M.knop=knop;knop();
/* вкладки мест */
$$('.tab button').forEach(function(b){b.onclick=function(){$$('.tab button').forEach(function(x){x.setAttribute('aria-selected',x===b);$('#'+x.dataset.p).hidden=x!==b})}});
/* искра в цепи запуска: один маленький слой, три прохода и только на экране */
function iskra(c){var i=document.createElement('i'),n=4,a=null;i.className='isk';c.appendChild(i);var go=function(){if(a)a.cancel();a=null;if(M.tiho||!i.animate||!n||c.ownerDocument.querySelector('#okno.legko'))return;var w=c.clientWidth*.2*n;
  a=i.animate([{transform:'none',opacity:0},{opacity:1,offset:.06},{opacity:1,offset:.94},{transform:'translateX('+w+'px)',opacity:0}],{duration:520*n,iterations:3})};
  new IntersectionObserver(function(x){if(x[0].isIntersecting)go();else if(a)a.cancel()},{threshold:.6}).observe(c);return function(k){n=k;go()}}
/* цепь запуска */
$$('.cep').forEach(function(c){var T=JSON.parse(c.dataset.t),o=c.nextElementSibling;var isk=iskra(c);$$('button',c).forEach(function(b,i,A){b.onclick=function(){var z=b.classList.contains('ob');A.forEach(function(x,n){x.classList.toggle('ob',!z&&n===i);x.classList.toggle('pl',!z&&n>i);x.setAttribute('aria-pressed',!z&&n===i)});isk(z?4:i);o.innerHTML=z?'<p>'+M.E(T[5][1])+'</p>':'<h3>'+M.E(T[i][0])+'</h3><p>'+M.E(T[i][1])+'</p>'}})});
/* оглавление: на компьютере раскрыто, на телефоне по нажатию */
if(matchMedia('(min-width:900px)').matches)$$('.pdv details').forEach(function(d){d.open=true;$('summary',d).tabIndex=-1});
var og=$('.ogl');if(og&&matchMedia('(min-width:1000px)').matches)og.open=true;
/* ролики: играет один, самый видимый. Ушёл дальше чем на пол-экрана — отдаём память и возвращаем постер */
var VI=new Map(),tv=null,vt=0;
function rol(){var l=null,m=.25;VI.forEach(function(r,v){if(r>=m&&(r>m||!l)){m=r;l=v}});if(l===tv)return;if(tv)tv.pause();tv=l;if(!l||M.tiho)return;if(!l.getAttribute('src')){/* Safari убирает постер раньше первого кадра: та же картинка лежит под роликом */if(l.poster)l.style.background='url("'+l.poster+'") center/cover no-repeat';l.src=l.dataset.src}var p=l.play();if(p)p.catch(function(){})}
var io=new IntersectionObserver(function(X){X.forEach(function(x){VI.set(x.target,x.isIntersecting?x.intersectionRatio:0)});clearTimeout(vt);vt=setTimeout(rol,140)},{threshold:[0,.25,.5,.75,1]}),
 dal=new IntersectionObserver(function(X){X.forEach(function(x){var v=x.target;if(x.isIntersecting&&v.dataset.poster){v.poster=v.dataset.poster;v.removeAttribute('data-poster')}if(!x.isIntersecting&&v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}})},{rootMargin:'50% 0px'});
$$('video[data-src]').forEach(function(v){io.observe(v);dal.observe(v)});
/* подпись «было → стало» идёт вместе с роликом */
$$('.rol').forEach(function(f){var v=$('video',f),s=+f.dataset.s;if(v&&!M.tiho)v.addEventListener('timeupdate',function(){f.classList.toggle('r-do',v.currentTime<s);f.classList.toggle('r-po',v.currentTime>=s)})});
var vp=$('#vsp');if(vp)vp.onclick=function(){if(M.tiho)M.tost('Включено «меньше движения»: вступление не показываем.');else window.__vst()};
return M})();
