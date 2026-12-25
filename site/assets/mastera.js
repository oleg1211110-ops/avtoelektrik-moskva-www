/* Список мастеров: отбор по работе и марке, порядок меняется каждый день: верхнюю строчку не продаём. Образец: подсказки по кнопке. */
(function(){'use strict';var $$=function(s){return [].slice.call(document.querySelectorAll(s))};
var p=document.querySelector('[data-pods]'),m=document.querySelector('main');
if(p)p.onclick=function(){var y=p.getBoundingClientRect().top,o=m.classList.toggle('s-pods');p.setAttribute('aria-pressed',o);p.textContent=o?'Скрыть подсказки':'Показать подсказки мастеру';scrollBy(0,p.getBoundingClientRect().top-y)};
var L=$$('.mk-s .mk-k'),F={u:'',m:''},d=Math.floor(Date.now()/864e5);if(L.length>1){L.map(function(e){var h=d,t=e.dataset.id;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%9973;return [h,e]}).sort(function(a,b){return a[0]-b[0]}).forEach(function(x){x[1].parentNode.appendChild(x[1])})}
$$('.mk-o button').forEach(function(b){b.onclick=function(){var t=b.dataset.t,k=b.dataset.k,n=0;F[t]=F[t]===k?'':k;$$('.mk-o button').forEach(function(x){x.setAttribute('aria-pressed',F[x.dataset.t]===x.dataset.k)});
  L.forEach(function(e){var da=(!F.u||(' '+e.dataset.u+' ').indexOf(' '+F.u+' ')>=0)&&(!F.m||(' '+e.dataset.m+' ').indexOf(' '+F.m+' ')>=0);e.hidden=!da;n+=da});var q=document.querySelector('.mk-net');if(q)q.hidden=!!n}})
})();
