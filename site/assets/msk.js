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
function rol(){var l=null,m=.25;VI.forEach(function(r,v){if(r>=m&&(r>m||!l)){m=r;l=v}});if(l===tv)return;if(tv)tv.pause();tv=l;if(!l||M.tiho)return;if(!l.getAttribute('src')){/* Safari убирает постер раньше первого кадра: та же картинка лежит под роликом */if(l.poster)l.style.background='url("'+l.poster+'") center/cover no-repeat';/* в начале ролика полсекунды стыка повтора: первый показ идёт сразу после него */l.src=l.dataset.src+(l.closest('.rol')?'#t=0.5':'')}var p=l.play();if(p)p.catch(function(){})}
var io=new IntersectionObserver(function(X){X.forEach(function(x){VI.set(x.target,x.isIntersecting?x.intersectionRatio:0)});clearTimeout(vt);vt=setTimeout(rol,140)},{threshold:[0,.25,.5,.75,1]}),
 dal=new IntersectionObserver(function(X){X.forEach(function(x){var v=x.target;if(!x.isIntersecting&&v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}})},{rootMargin:'50% 0px'}),
/* картинка ролика грузится за полтора экрана, чтобы на её месте не было пустоты */
 post=new IntersectionObserver(function(X){X.forEach(function(x){var v=x.target;if(!x.isIntersecting)return;v.poster=v.dataset.poster;v.removeAttribute('data-poster');post.unobserve(v)})},{rootMargin:'150% 0px'});
$$('video[data-src]').forEach(function(v){io.observe(v);dal.observe(v);if(v.dataset.poster)post.observe(v)});
/* подпись «было → стало» идёт вместе с роликом */
$$('.rol').forEach(function(f){var v=$('video',f),s=+f.dataset.s;if(v&&!M.tiho)v.addEventListener('timeupdate',function(){f.classList.toggle('r-do',v.currentTime<s);f.classList.toggle('r-po',v.currentTime>=s)})});
var vp=$('#vsp');if(vp)vp.onclick=function(){if(M.tiho)M.tost('Включено «меньше движения»: вступление не показываем.');else window.__vst()};
return M})();

/* Сайт без мастеров: «Что случилось?» ведёт на разбор «Сделай сам» или к помощнику в приложении. Данные — в самой странице, наружу ничего не уходит. */
(function(){var D=document.getElementById('sldan');if(!D)return;var T=JSON.parse(D.textContent),E=MS.E,tiho=MS.tiho?'auto':'smooth';
var sam=function(L){return '<ol class="sam">'+L.map(function(p,n){return '<li><b>'+(n+1)+'</b><span>'+E(p)+'</span></li>'}).join('')+'</ol>'},
 kn=function(L){return '<div class="kns">'+L.map(function(x,i){return '<a class="kn'+(i?' b':'')+'" href="'+E(x[0])+'">'+E(x[1])+'</a>'}).join('')+'</div>'};
function panel(s,g){if(s.z){g.innerHTML='<h3>Проверьте сами</h3>'+sam(s.p)+'<h3>Что написать помощнику</h3>'+sam(s.z)+kn(s.k);return}
 g.innerHTML='<h3>Проверьте сами</h3>'+sam(s.p)+'<p class="vop">'+E(s.q)+'</p><div class="chs">'+s.a.map(function(a,n){return '<button type="button" class="ch" data-n="'+n+'" aria-pressed="false">'+E(a.n)+'</button>'}).join('')+'</div><div data-o aria-live="polite"></div>';
 g.querySelectorAll('.chs .ch').forEach(function(b){b.onclick=function(){var a=s.a[+b.dataset.n];g.querySelectorAll('.chs .ch').forEach(function(x){x.setAttribute('aria-pressed',x===b)});g.querySelector('[data-o]').innerHTML='<div class="otv"><p>'+E(a.t)+'</p>'+kn(a.k)+'</div>'}})}
var S=document.getElementById('slu'),B=S?[].slice.call(S.children):[],pan=document.createElement('div');pan.className='pan';
B.forEach(function(b,i){b.onclick=function(){var ot=b.getAttribute('aria-expanded')==='true';B.forEach(function(x){x.setAttribute('aria-expanded',false)});pan.remove();if(ot)return;
 b.setAttribute('aria-expanded',true);var l=b;B.forEach(function(x){if(x.offsetTop===b.offsetTop)l=x});l.after(pan);pan.style.animation='none';void pan.offsetWidth;pan.style.animation='';panel(T[i],pan);
 if(!MS.shir.matches)scrollBy({top:b.getBoundingClientRect().top-72,behavior:tiho})}});
var h=/^#slu-([a-z]+)$/.exec(location.hash);if(h)setTimeout(function(){var i=T.findIndex(function(s){return s.i===h[1]});if(B[i]){B[i].click();B[i].scrollIntoView({block:'center'})}},60);})();

/* «Сказания АвтоЭлектрик PRO»: плеер с avtoelektrik-pro.kz. Делает _t/muzyka_iz_etalona.py, руками не править. Без автозапуска: пока не нажали, музыка не грузится */
(function(){
var T=[["ne-uydet-gde-master-est", "Не уйдёт, где мастер есть"], ["upyr-nochnoy", "Упырь ночной"], ["storozh-oboroten", "Сторож-оборотень"], ["liho-odnoglazoe", "Лихо одноглазое"], ["stuzha", "Стужа"], ["spyashchiy-nasos", "Спящий насос"], ["leshiy-oborotov", "Леший оборотов"], ["volshebnoe-oko", "Волшебное око"], ["kniga-zaklinaniy", "Книга заклинаний"], ["skazy-staryh-masterov", "Сказы старых мастеров"], ["ognennye-znaki", "Огненные знаки"], ["uchenik", "Ученик"], ["putnik", "Путник"], ["car-zverey", "Царь зверей"], ["vedro-s-boltami", "Ведро с болтами"], ["rendzh-rover", "Рендж Ровер — английский лорд"], ["zhnec-so-svalki", "Жнец со свалки"], ["myshiny-car", "Мышиный царь"], ["zmey-gorynych", "Змей Горыныч"], ["solovey-razboynik", "Соловей-разбойник"], ["kikimora", "Кикимора"], ["bizon-f150", "Бизон F-150"], ["vrangler-i-dryoma", "Вранглер и Дрёма"], ["gelendvagen-i-suhovey", "Гелендваген и Суховей"], ["kamri-i-morok", "Камри и Морок"], ["chertov-spor-2", "Чёртов спор"], ["subaru-i-momus", "Субару и Момус"]],B='https://help.avtoelektrik-pro.kz/skazaniya/audio/',K='aepMu',d=document,a=null,i=0,mini=null,saveAt=0,st=null;
var PL='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',PA='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
if(st&&(!T[st.i]||Date.now()-(st.at||0)>2*864e5))st=null;
if(st)i=st.i;
function q(s){return d.querySelectorAll(s)}
function fmt(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function on(){return !!(a&&a.src&&!a.paused)}
function save(p){if(!a||!a.src)return;try{localStorage.setItem(K,JSON.stringify({i:i,t:Math.floor(a.currentTime||0),on:p==null?on():p,at:Date.now()}))}catch(e){}}
function meta(){var m=navigator.mediaSession;if(!m||!window.MediaMetadata)return;try{m.metadata=new MediaMetadata({title:T[i][1],artist:'АвтоЭлектрик PRO',album:'Сказания АвтоЭлектрик PRO',artwork:[{src:'/icon-512.png',sizes:'512x512',type:'image/png'},{src:'/icon-192.png',sizes:'192x192',type:'image/png'}]})}catch(e){}}
function audio(){if(a)return a;a=new Audio();a.preload='none';
 a.addEventListener('play',ui);a.addEventListener('pause',ui);a.addEventListener('loadedmetadata',ui);
 a.addEventListener('timeupdate',function(){tick();if(Date.now()-saveAt>4000){saveAt=Date.now();save()}});
 a.addEventListener('ended',function(){go(i+1)});
 a.addEventListener('error',function(){var x=q('.mu-tm');for(var k=0;k<x.length;k++)x[k].textContent='Не загрузилось — нажмите ещё раз'});
 var m=navigator.mediaSession;if(m){var h={play:function(){play()},pause:function(){a.pause()},nexttrack:function(){go(i+1)},previoustrack:function(){go(i-1)},seekto:function(e){if(e&&e.seekTime!=null)a.currentTime=e.seekTime}};for(var k in h){try{m.setActionHandler(k,h[k])}catch(e){}}}
 return a}
function load(n,at){audio();i=(n+T.length)%T.length;a.src=B+T[i][0]+'.mp3';
 if(at>0){var f=function(){a.removeEventListener('loadedmetadata',f);try{a.currentTime=at}catch(e){}};a.addEventListener('loadedmetadata',f)}
 meta();ui()}
function play(n,at){if(n!=null&&n!==i)load(n,0);else if(!a||!a.src)load(i,at!=null?at:(st&&st.i===i?st.t:0));
 showMini();var p=a.play();if(p&&p.catch)p.catch(function(){ui()});st=null;save(true)}
function go(n){load(n,0);play()}
function toggle(n){if(n!=null&&n!==i){play(n);return}if(on()){a.pause();save(false)}else play()}
function el(h){var x=d.createElement('div');x.innerHTML=h;return x.firstChild}
function hideMini(){if(mini&&mini.parentNode)mini.parentNode.removeChild(mini);mini=null;d.documentElement.classList.remove('mu-on')}
function showMini(){if(mini&&mini.className.indexOf('mu-res')>-1)hideMini();
 if(!mini){mini=el('<div class="mu-mini" role="region" aria-label="Плеер: Сказания АвтоЭлектрик PRO"><button type="button" class="mu-b" data-mu="toggle"></button><div class="mu-i"><b class="mu-n"></b><span class="mu-s mu-tm"></span></div><button type="button" class="mu-b s" data-mu="next" aria-label="Следующая баллада"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6v12l8.5-6zM16 6h2.2v12H16z" fill="currentColor"/></svg></button><button type="button" class="mu-x" data-mu="close" aria-label="Закрыть плеер">✕</button><span class="mu-bar" data-mu="seek"><i></i></span></div>');d.body.appendChild(mini)}
 d.documentElement.classList.add('mu-on');ui()}
function tick(){if(!a)return;var t=a.currentTime||0,du=isFinite(a.duration)?a.duration:0,s=fmt(t)+(du?' / '+fmt(du):'');
 var x=q('.mu-tm');for(var k=0;k<x.length;k++)x[k].textContent=s;
 if(mini){var b=mini.querySelector('.mu-bar i');if(b)b.style.width=(du?t/du*100:0)+'%'}}
function ui(){var p=on(),nm=T[i][1],k;
 var b=q('[data-mu="toggle"]');for(k=0;k<b.length;k++){b[k].innerHTML=p?PA:PL;b[k].setAttribute('aria-label',(p?'Пауза: ':'Слушать: ')+nm)}
 var n=q('.mu-n');for(k=0;k<n.length;k++)n[k].textContent=nm;
 var c=q('[data-mu-i]');for(k=0;k<c.length;k++){var cur=+c[k].getAttribute('data-mu-i')===i&&p;c[k].classList.toggle('is-on',cur);c[k].setAttribute('aria-pressed',cur?'true':'false');var ic=c[k].querySelector('.mu-pl');if(ic)ic.innerHTML=cur?PA:PL}
 if(a&&a.src)tick()}
function list(){var o=q('[data-mu-list]');for(var k=0;k<o.length;k++){if(o[k].firstChild)continue;var h='';for(var j=0;j<T.length;j++)h+='<li><button type="button" data-mu-i="'+j+'"><span class="mu-pl">'+PL+'</span><span></span></button></li>';o[k].innerHTML=h;var s=o[k].querySelectorAll('button>span+span');for(j=0;j<s.length;j++)s[j].textContent=T[j][1]}ui()}
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-mu],[data-mu-i]');if(!t)return;
 if(t.hasAttribute('data-mu-i')){e.preventDefault();toggle(+t.getAttribute('data-mu-i'));return}
 var v=t.getAttribute('data-mu');e.preventDefault();
 if(v==='open'){if(on())showMini();else play()}
 else if(v==='toggle')toggle();
 else if(v==='next')go(i+1);
 else if(v==='resume')play(i,st?st.t:0);
 else if(v==='seek'){if(a&&isFinite(a.duration)){var r=t.getBoundingClientRect();a.currentTime=a.duration*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))}}
 else if(v==='close'){if(a)a.pause();save(false);st=null;try{localStorage.removeItem(K)}catch(x){}hideMini()}});
var dm=q('.mu-more');for(var k=0;k<dm.length;k++)dm[k].addEventListener('toggle',list);
window.addEventListener('pagehide',function(){save()});
d.addEventListener('visibilitychange',function(){if(d.visibilityState==='hidden')save()});
ui();
if(st&&st.t>0){var tm=q('.mu-tm');for(k=0;k<tm.length;k++)tm[k].textContent='Продолжить с '+fmt(st.t)}
if(st&&st.on){mini=el('<div class="mu-mini mu-res" role="region" aria-label="Продолжить музыку"><button type="button" class="mu-go" data-mu="resume">▶ Продолжить: <b></b> <span></span></button><button type="button" class="mu-x" data-mu="close" aria-label="Закрыть плеер">✕</button></div>');
 mini.querySelector('b').textContent=T[i][1];mini.querySelector('span').textContent=fmt(st.t);d.body.appendChild(mini);d.documentElement.classList.add('mu-on')}
})();
/* приложение: на iPhone первой стоит App Store; телефон поворачивается и листает ответ, только пока он на экране */
(function(){var h=document.documentElement,u=navigator;if(/iPhone|iPad|iPod/.test(u.userAgent)||(/Mac/.test(u.platform)&&u.maxTouchPoints>1))h.classList.add('ios');
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(X){X.forEach(function(x){x.target.classList.toggle('zh',x.isIntersecting)})},{threshold:.35});document.querySelectorAll('.tlf').forEach(function(t){o.observe(t)})}})();

window.__PODEL={nabor:'ru',posle:'#muzyka'};

(function(){
  'use strict';
  var C=window.__PODEL||{};
  function go(){
    var f=document.querySelector('footer'); if(!f||document.getElementById('podelitsya'))return;
    if(document.querySelector('main .share a[href*="max.ru/:share"],.share a[href*="t.me/share"]'))return;   /* на странице уже есть своя строка «Поделитесь курсом» */
    var L=(document.documentElement.lang||'ru').toLowerCase().slice(0,2); if(L!=='kk'&&L!=='en')L='ru';
    var N=L==='en'?'en':(C.nabor||'kz');
    var T={ru:['Поделиться страницей','Отправьте эту страницу другу или себе на заметку.','Скопировать ссылку','Скопировано','Ещё…','Почта'],
           kk:['Бетпен бөлісу','Осы бетті досыңызға жіберіңіз немесе өзіңізге сақтап қойыңыз.','Сілтемені көшіру','Көшірілді','Тағы…','Пошта'],
           en:['Share this page','Send this page to a friend or save it for yourself.','Copy link','Copied','More…','E-mail']}[L];
    var c=document.querySelector('link[rel="canonical"]'), url=(c&&c.href)||location.href.split('#')[0], u=encodeURIComponent(url),
        t=encodeURIComponent((document.title||'').trim());
    var S='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    var I={ /* имя, цвет, адрес, рисунок */
      max:['MAX','#7A5CFF','https://max.ru/:share?text='+u,'<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" d="M12.2 4.2a7.8 7.8 0 1 1-3.9 14.5c-1.2.9-2.5 1.3-3.4 1.1-.5-.1-.6-.6-.4-1 .5-1 .6-2 .3-3.2A7.8 7.8 0 0 1 12.2 4.2z"/><circle cx="12.2" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2.2"/>'],
      vk:['ВКонтакте','#2B8CFF','https://vk.com/share.php?url='+u,'<path fill="currentColor" d="M12.9 17.6C6.8 17.6 3.3 13.4 3.2 6.4h3.1c.1 5.1 2.3 7.3 4.1 7.7V6.4h2.9v4.4c1.8-.2 3.7-2.2 4.3-4.4h2.9c-.5 2.7-2.5 4.7-3.9 5.5 1.4.7 3.7 2.4 4.5 5.7h-3.2c-.7-2.1-2.4-3.8-4.6-4v4z"/>'],
      tg:['Telegram','#2AABEE','https://t.me/share/url?url='+u,'<path fill="currentColor" d="M20.6 3.6L2.9 10.4c-.9.4-.9 1.6.1 1.9l4.4 1.4 1.7 5.3c.2.7 1.1.9 1.6.4l2.5-2.3 4.6 3.4c.6.4 1.4.1 1.6-.6l3-14.6c.2-.9-.7-1.6-1.6-1.3zM9.6 14.1l-.4 3.5-1.3-4.2 9.3-6.1-7.6 6.8z"/>'],
      ok:['Одно&shy;классники','#FF8A1E','https://connect.ok.ru/offer?url='+u,'<circle cx="12" cy="7.4" r="3.3" fill="none" stroke="currentColor" stroke-width="2.4"/><path '+S.replace('"2"','"2.4"')+' d="M7 13.2c3 2 7 2 10 0M12 15l-3.8 4.6M12 15l3.8 4.6"/>'],
      mail:[T[5],'','mailto:?subject='+t+'&body='+u,'<rect x="3.2" y="5.5" width="17.6" height="13" rx="2.2" '+S+'/><path '+S+' d="M4 7l8 6 8-6"/>'],
      copy:[T[2],'',url,'<path '+S+' d="M10 13.5a4 4 0 0 0 5.7.3l3-3a4 4 0 0 0-5.7-5.7l-1.4 1.4"/><path '+S+' d="M14 10.5a4 4 0 0 0-5.7-.3l-3 3a4 4 0 0 0 5.7 5.7l1.4-1.4"/>'],
      more:[T[4],'',url,'<circle cx="5.5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="18.5" cy="12" r="2" fill="currentColor"/>']};
    var P={ru:'max vk tg ok mail copy more',en:'max vk tg ok mail copy more'}[N].split(' '), h='';
    for(var i=0;i<P.length;i++){ var k=P[i], x=I[k]; if(k==='more'&&!navigator.share)continue;
      h+='<a data-ps="'+k+'" href="'+x[2].replace(/&/g,'&amp;')+'"'+(/^https?:/.test(x[2])&&k!=='copy'&&k!=='more'?' target="_blank"':'')+' rel="nofollow noopener"'+(k==='copy'||k==='more'?' role="button"':'')+(k==='copy'?' class="cp"':'')+(x[1]?' style="--pc:'+x[1]+'"':'')+'><i><svg viewBox="0 0 24 24" aria-hidden="true">'+x[3]+'</svg></i><span>'+x[0]+'</span></a>'; }
    var st=document.createElement('style');
    st.textContent='.pdl{margin:0 0 18px;max-width:640px;text-align:left}.pdl button{display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:9px 16px;border:1.5px solid;border-color:color-mix(in srgb,currentColor 38%,transparent);border-radius:999px;background:transparent;color:inherit;font-family:inherit;font-size:15px;font-weight:700;line-height:1.2;cursor:pointer}.pdl button:hover,.pdl.on button{background:rgba(128,140,155,.14)}.pdl button svg{width:18px;height:18px;flex:none}.pdl button em{font-style:normal;font-size:11px;opacity:.75;transition:transform .25s}.pdl.on button em{transform:rotate(180deg)}'
      +'.pdl-p{display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .3s ease,opacity .25s ease,visibility 0s linear .3s}.pdl.on .pdl-p{grid-template-rows:1fr;opacity:1;visibility:visible;transition:grid-template-rows .3s ease,opacity .25s ease,visibility 0s}.pdl-p>div{overflow:hidden;min-height:0}.pdl-c{margin-top:10px;padding:12px;border:1px solid;border-color:color-mix(in srgb,currentColor 20%,transparent);border-radius:16px}.pdl-c p{margin:0 4px 8px!important;font-size:14px;line-height:1.4;opacity:.85}'
      +'.pdl-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 6px}@media(min-width:620px){.pdl-g{grid-template-columns:repeat(3,minmax(0,1fr))}}footer .pdl-g a{display:flex;align-items:center;gap:9px;min-height:50px;margin:0;padding:4px 2px;border:0;border-radius:12px;color:inherit;font-size:15px;font-weight:500;line-height:1.2;text-decoration:none;white-space:normal}.pdl-g a:hover{background:rgba(128,140,155,.14)}.pdl-g a:focus-visible,.pdl button:focus-visible{outline:2px solid;outline-offset:2px}.pdl-g i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:var(--pc,currentColor);background:rgba(128,140,155,.16);background:color-mix(in srgb,var(--pc,currentColor) 16%,transparent)}.pdl-g svg{width:22px;height:22px;display:block}.pdl-g span{min-width:0}.pdl-g a.da i{color:#fff;background:#1F9D55}'
      +'@media(max-width:379px){footer .pdl-g a{gap:6px;padding:4px 0}}'
      +'@media(prefers-reduced-motion:reduce){.pdl-p,.pdl.on .pdl-p,.pdl button em{transition:none}}'+(C.css||'');
    document.head.appendChild(st);
    var d=document.createElement('div'); d.className='pdl'; d.id='podelitsya';
    d.innerHTML='<button type="button" aria-expanded="false" aria-controls="pdlP"><svg viewBox="0 0 24 24" aria-hidden="true" '+S+'><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/></svg><span>'+T[0]+'</span><em aria-hidden="true">▾</em></button><div class="pdl-p" id="pdlP" role="group" aria-label="'+T[0]+'"><div><div class="pdl-c"><p>'+T[1]+'</p><div class="pdl-g">'+h+'</div></div></div></div>';
    var po=C.posle&&f.querySelector(C.posle);
    if(po)po.parentNode.insertBefore(d,po.nextSibling);
    else{ var w=f.querySelector('.wrap'), o=document.createElement('div'); o.className=w?w.className:''; o.style.display='block'; o.appendChild(d); f.insertBefore(o,f.firstChild); }
    var b=d.querySelector('button'), p=d.querySelector('.pdl-p');
    function set(y){ d.classList.toggle('on',y); b.setAttribute('aria-expanded',y?'true':'false');
      if(y)setTimeout(function(){ var r=p.getBoundingClientRect(), z=r.bottom-(innerHeight-(innerWidth<900?120:16)); if(z>0)scrollBy({top:z,behavior:C.tiho?'auto':'smooth'}); },330); }
    b.addEventListener('click',function(){ set(!d.classList.contains('on')); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&d.classList.contains('on')){ set(false); b.focus(); } });
    document.addEventListener('click',function(e){ if(d.classList.contains('on')&&!d.contains(e.target))set(false); });
    function cp(a){ var s=a.querySelector('span'), z=T[2];
      function da(){ a.classList.add('da'); s.textContent=T[3]; setTimeout(function(){ a.classList.remove('da'); s.textContent=z; },2000); }
      function st(){ var x=document.createElement('textarea'); x.value=url; x.setAttribute('readonly',''); x.style.cssText='position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(x); x.select(); try{ if(document.execCommand('copy'))da(); }catch(e){} document.body.removeChild(x); }
      if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(url).then(da,st); else st(); }
    d.addEventListener('click',function(e){ var a=e.target.closest?e.target.closest('a[data-ps]'):null; if(!a)return; var m=a.getAttribute('data-ps');
      if(m==='copy'){ e.preventDefault(); cp(a); }
      else if(m==='more'){ e.preventDefault(); navigator.share({url:url}).catch(function(){}); }
      if(!C.svoj_uchet||/^(vk|fb|ok|mail|more)$/.test(m))try{ if(typeof window.gtag==='function')window.gtag('event','share',{method:m,content_type:'page',item_id:location.pathname}); }catch(x){}
    });
  }
  function start(){ if(window.requestIdleCallback)requestIdleCallback(go,{timeout:2500}); else setTimeout(go,300); }
  if(document.readyState==='complete')start(); else window.addEventListener('load',start);
})();
