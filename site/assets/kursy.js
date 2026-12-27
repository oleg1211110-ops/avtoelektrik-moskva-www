/* Интерактивы страниц курсов: выбор курса, кусочек урока, вопросы. Без библиотек, ничего наружу не отправляет.
   Движение только transform и opacity, крутится, пока блок на экране, и не дольше 14 секунд после касания. */
(function(){'use strict';
var M=MS,$$=function(s,o){return [].slice.call(o.querySelectorAll(s))},E=M.E,zp=function(v){return String(v).replace('.',',')},V1=function(v){return zp(v.toFixed(1))+' В'};
/* рядом с экраном оживляем, до этого ничего не считаем */
var zh=new IntersectionObserver(function(X){X.forEach(function(x){if(x.isIntersecting){zh.unobserve(x.target);var k=x.target;k.classList.contains('sv')?srok(k):k.classList.contains('ur-d')?demo(k):k.dataset.t?({skan:skaner,tablo:tablo,cep:cep})[JSON.parse(k.dataset.t).vid](k):test(k)}})},{rootMargin:'400px 0px'});
$$('.ur,.te,.ur-d,.sv',document).forEach(function(k){zh.observe(k)});
function fok(e){e.tabIndex=-1;e.focus({preventScroll:true})}
function hod(k,i){$$('.in-p i',k).forEach(function(e,n){e.className=n<i?'da':n===i?'zd':''})}
function poyav(e){if(!M.tiho&&e.animate)e.animate([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.22,1,.3,1)'})}

/* ---------- вопросы и выбор курса: один каркас */
function test(k){
  var vy=k.classList.contains('vy'),V=$$('.te-v',k),n=V.length,i=0,verno=0,OT=[],d=k.querySelector('.te-d'),dk=d.querySelector('button'),it=k.querySelector('.te-i'),sh=k.querySelector('.in-t'),kto='';
  function idi(j){V.forEach(function(v,m){v.hidden=m!==j});i=j;k.querySelector('.te-n')&&(k.querySelector('.te-n').textContent=j+1);hod(k,j);if(vy){dk.hidden=!j}else d.hidden=true;poyav(V[j])}
  function zanovo(){verno=0;OT=[];sh.hidden=false;it.hidden=true;d.hidden=false;if(!vy)$$('.te-v',k).forEach(function(v){$$('button',v).forEach(function(b){b.disabled=false;b.className=''});v.querySelector('.te-r').hidden=true});idi(0)}
  function itog(h){V.forEach(function(v){v.hidden=true});hod(k,n);sh.hidden=true;d.hidden=true;it.innerHTML=h+'<button type="button" class="ssl" data-z>Пройти ещё раз</button>';it.hidden=false;it.querySelector('[data-z]').onclick=function(){zanovo();V[0].querySelector('button').focus({preventScroll:true})};poyav(it);fok(it)}
  hod(k,0);
  V.forEach(function(v,j){$$('.te-o button',v).forEach(function(b,m,A){b.onclick=function(){
    if(vy){OT[j]=JSON.parse(b.dataset.w);if(!j)kto=b.textContent;A.forEach(function(x){x.setAttribute('aria-pressed',x===b)});j<n-1?(idi(j+1),fok(V[j+1].querySelector('.te-q'))):itog(sovet());return}
    var da=!!b.dataset.da,r=v.querySelector('.te-r');if(da)verno++;A.forEach(function(x){x.disabled=true;x.className=x.dataset.da?'da':x===b?'net':'tih'});r.querySelector('b').textContent=da?'Верно.':'Не так.';r.className='te-r '+(da?'da':'net');r.hidden=false;fok(r);
    dk.textContent=j<n-1?'Дальше':'Итог';d.hidden=false}})});
  dk.onclick=function(){if(vy){if(i)idi(i-1);return}i<n-1?(idi(i+1),fok(V[i].querySelector('.te-q'))):itog('<p class="te-b">'+verno+' из '+n+'</p><p>'+(verno===n?'Всё верно. Основу вы уже поняли, дальше интереснее.':verno>n/2?'Хорошо. Там, где промахнулись, перечитайте разбор: на машине это сбережёт деталь.':'Так и начинают. Ради этих ответов и нужен курс: через неделю они покажутся простыми.')+'</p>')};
  function sovet(){var I=JSON.parse(k.dataset.i),B={},l='osnova',mx=-1;OT.forEach(function(w,q){Object.keys(w).forEach(function(c){B[c]=(B[c]||0)+w[c]+q*.01})});Object.keys(B).forEach(function(c){if(I[c]&&B[c]>mx){mx=B[c];l=c}});
    var x=I[l],o=I.osnova,sn=!/^(osnova|voditel|simul|besplat|gde)$/.test(l)&&!/чиню|сервис/i.test(kto)&&o,e=Object.keys(B).filter(function(c){return c!==l&&I[c]&&I[c][2]&&!(sn&&c==='osnova')}).sort(function(a,b){return B[b]-B[a]});
    return '<p class="in-t">Вам подойдёт</p><h3>'+E(x[0])+'</h3><p>'+E(x[1])+'</p>'+(sn?'<p class="te-s">Начните с основы: '+(o[2]?'<a href="'+o[2]+'">'+E(o[0])+'</a>':'<b>'+E(o[0])+'</b>')+'. Без неё дальше идти рано.</p>':'')+(x[2]?'<a class="kn" href="'+x[2]+'">'+E(x[3]||'Посмотреть программу')+'</a>':'')+(e.length?'<p class="te-e">Ещё загляните: '+e.map(function(c){return '<a href="'+I[c][2]+'">'+E(I[c][0])+'</a>'}).join(', ')+'</p>':'')}
}

/* ---------- срок курса: по своей неделе. Расчёт тот же, что в src/interaktiv.py */
function srok(k){
  var K=JSON.parse(k.dataset.k),G=$$('.sv-b',k),r=k.querySelector('.sv-r'),D=$$('.sv-d i',k),DN={2:[1,5],3:[0,2,5],4:[0,1,3,5],5:[0,1,2,3,5]},q=function(s){return k.querySelector(s)};
  function sl(v,a,b,c){var d=v%10,s=v%100;return d===1&&s!==11?a:d>1&&d<5&&(s<12||s>14)?b:c}
  function vyb(g){return $$('button',g).findIndex(function(b){return b.getAttribute('aria-pressed')==='true'})}
  function mes(w){var m=Math.round(w/4.345*2)/2;return w<4?'меньше месяца':m<=1?'примерно месяц':'примерно '+zp(m)+' '+(m%1?'месяца':sl(m,'месяц','месяца','месяцев'))}
  function schet(){var c=K[vyb(G[0])],d=vyb(G[1])+2,p=vyb(G[2])+1,h=r.getAttribute('aria-pressed')==='true'?1:0,e=d-h,V=Math.ceil(c[1]/p),W=Math.ceil(V/e),F=Math.ceil(Math.ceil(c[2]/p)/e),dn=DN[d];
    q('.sv-n b').textContent=W+' '+sl(W,'неделя','недели','недель');q('.sv-n span').textContent=mes(W)+': '+V+' '+sl(V,'вечер','вечера','вечеров')+' с уроками'+(h?' и '+W+' у машины':'');
    D.forEach(function(i,n){var m=dn.indexOf(n);i.className=m<0?'':h&&m===d-1?'svr':'svu'+(p>1?' sv2':'')});q('.sv-l .c').hidden=!h;
    q('.sv-p u').style.transform='scaleX('+Math.min(1,F/W).toFixed(3)+')';q('.sv-o').textContent=c[2]>=c[1]?'Этот раздел открыт целиком, все '+c[1]+' уроков.':'Открытых '+c[2]+' уроков хватит на '+F+' '+sl(F,'неделю','недели','недель')+'.';
    q('.sv-s').textContent=!h?'Без прибора в руках урок быстро забудется. Оставьте на машину хотя бы один вечер в две недели.':W>35?'Срок большой, первые темы успеют забыться. Добавьте вечер или второй урок.':e*p>=8?'Темп высокий. Заложите пару недель запаса на работу и болезни.':'Спокойный темп. Пропущенная неделя сдвинет срок ровно на неделю.'}
  G.forEach(function(g){$$('button',g).forEach(function(b,i,A){b.onclick=function(){A.forEach(function(x){x.setAttribute('aria-pressed',x===b)});schet()}})});
  r.onclick=function(){r.setAttribute('aria-pressed',r.getAttribute('aria-pressed')!=='true');schet()}
}

/* ---------- общее для уроков: режим и ответ */
function rezh(k,f){var A=$$('.ur-r button',k);A.forEach(function(b,i){b.onclick=function(){A.forEach(function(x){x.setAttribute('aria-pressed',x===b)});f(i)}});return function(i){A[i]?A[i].click():f(i)}}
function otvet(k,T,d,sm,f,z){var o=k.querySelector('.ur-o'),da=d===T.x;
  o.className='ur-o '+(da?'da':'net');o.innerHTML='<h4>'+(da?'Нашли':'Не здесь')+'</h4><p>'+E(da?T.da:T.net[d]||'Здесь всё в порядке.')+'</p>'+(sm?'<p class="mut">'+E(sm)+'</p>':'')+(da?'<div class="ur-f"><button type="button" class="kn" data-po>Починить и проверить</button></div>':'');
  if(!M.tiho&&o.animate)o.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.22,1,.3,1)'});
  var r=o.getBoundingClientRect();if(r.bottom>innerHeight-8)scrollBy({top:Math.min(r.bottom-innerHeight+16,Math.max(0,r.top-120)),behavior:M.tiho?'auto':'smooth'});
  if(da)o.querySelector('[data-po]').onclick=function(){f();o.innerHTML='<h4>Работает</h4><p>'+E(T.po)+'</p><button type="button" class="ssl" data-z>Начать заново</button>';o.querySelector('[data-z]').onclick=z}}

/* ---------- схема: прибор, пять точек, детали */
function cep(k){
  var T=JSON.parse(k.dataset.t),b=k.querySelector('.ur-b'),svg=k.querySelector('.ur-s'),S={r:0,p:-1,ok:0},ZM=[{},{}],n=0,lcd=svg.querySelector('.lcd'),lcp=svg.querySelector('.lcp'),PT=[[66,50],[141.5,50],[216.5,50],[318,82],[262,226]],ta=0,A=[],nag=k.querySelector('.ur-n'),vid=false,kz=k.querySelector('.ur-k')||{};
  var ryad=function(){return T.t[S.r?S.ok?2:1:0]},q=k.querySelector('.ur-q')||{textContent:''},im=q.textContent.split(':')[0];
  function met(){$$('.p',svg).forEach(function(g,i){var v=ZM[S.r][i];g.classList.toggle('iz',v!==undefined);g.classList.toggle('tek',S.p===i);g.querySelector('.z0').textContent=v===undefined?'':zp(v.toFixed(1))})}
  function pokaz(v,s){clearTimeout(ta);lcp.textContent=s;if(M.tiho){lcd.textContent=V1(v);return}var i=0,ot=parseFloat(lcd.textContent.replace(',','.'))||0;(function sh(){i++;lcd.textContent=V1(i>4?v:ot+(v-ot)*(1-Math.pow(.42,i))+(i%2?.07:-.05));if(i<5)ta=setTimeout(sh,60)})()}
  function mer(i){S.p=i;var v=ryad()[i];if(ZM[S.r][i]===undefined)n++;ZM[S.r][i]=v;var x=PT[i][0],y=PT[i][1];
    svg.querySelector('.shp').setAttribute('d',i===4?'M232 186C236 204 252 206 '+x+' '+(y-12):i===3?'M260 128C286 128 288 100 '+(x-11)+' '+(y+4):'M'+(150+i*28)+' 100C'+(150+i*28)+' 84 '+x+' 90 '+x+' '+(y+12));
    pokaz(v,'точка '+(i+1)+(S.r?', под нагрузкой':', без нагрузки'));kz.textContent='Замеров: '+n;met()}
  /* ток: три огонька по кольцу и потребитель. Сила тока видна по скорости */
  function hodi(){stoj();if(!S.r||M.tiho||!vid||!b.animate)return;var w=b.clientWidth/358,sil=S.ok?1:.3,dl=S.ok?2600:7000,P=[[40,112],[40,50],[318,50],[318,226],[40,226],[40,160]],L=[0],s=0;
    for(var i=1;i<P.length;i++){s+=Math.abs(P[i][0]-P[i-1][0])+Math.abs(P[i][1]-P[i-1][1]);L.push(s)}
    var K=P.map(function(p,i){return {transform:'translate('+p[0]*w+'px,'+p[1]*w+'px)',offset:L[i]/s}}),it=Math.max(2,Math.round(14000/dl));
    if(!ogni.length)for(i=0;i<3;i++){var o=document.createElement('i');o.className='ur-g';b.insertBefore(o,nag);ogni.push(o)}
    ogni.forEach(function(o,i){o.style.opacity=S.ok?1:.6;A.push(o.animate(K,{duration:dl,iterations:it,iterationStart:i/3}));A[A.length-1].onfinish=function(){o.style.opacity=0}});
    var v=nag.firstElementChild;if(nag.classList.contains('fara')){}else if(nag.classList.contains('blok')){A.push(v.animate(S.ok?[{opacity:1},{opacity:1}]:[{opacity:1},{opacity:1,offset:.4},{opacity:.25,offset:.46},{opacity:.25,offset:.8},{opacity:1,offset:.86},{opacity:1}],{duration:S.ok?600:2300,iterations:S.ok?1:6}))}
    else if(nag.classList.contains('start')&&!S.ok)A.push(v.animate([{transform:'none'},{transform:'rotate(14deg)',offset:.12},{transform:'none',offset:.3},{transform:'none'}],{duration:1500,iterations:8}));
    else A.push(v.animate([{transform:'none'},{transform:'rotate(360deg)'}],{duration:S.ok?520:4200,iterations:S.ok?26:4}))}
  var ogni=[];function stoj(){A.forEach(function(a){a.onfinish=null;a.cancel()});A=[];ogni.forEach(function(o){o.style.opacity=0})}
  var na1=rezh(k,function(i){S.r=i;b.classList.toggle('tok',!!i);q.textContent=im+': '+T.pust[i?S.ok?2:1:0];if(S.p>=0)mer(S.p);else met();hodi()});
  new IntersectionObserver(function(x){vid=x[0].isIntersecting;vid?hodi():stoj()},{threshold:.35}).observe(b);
  function sbros(){S.ok=0;S.p=-1;ZM=[{},{}];n=0;lcd.textContent='– – –';lcp.textContent=T.demo?'напряжение':'нажмите на точку';svg.querySelector('.shp').setAttribute('d','');kz.textContent='Замеров: 0';var o=k.querySelector('.ur-o');if(o){o.className='ur-o';o.innerHTML=''}$$('.d',svg).forEach(function(g){g.classList.remove('plo','hor','vyb')});b.classList.remove('poch');na1(0)}
  $$('.hp',b).forEach(function(e){e.onclick=function(){mer(+e.dataset.p)}});
  $$('.hd',b).forEach(function(e){e.onclick=function(){if(S.ok)return;var d=e.dataset.k,da=d===T.x,izm=T.nado.every(function(i){return ZM[1][i]!==undefined});
    $$('.d',svg).forEach(function(g){var t=g.dataset.k===d;g.classList.toggle('vyb',t&&!da);if(t&&da)g.classList.add('plo');if(!t)g.classList.remove('plo')});
    otvet(k,T,d,da&&!izm?'Только замера под нагрузкой в точках '+T.nado.map(function(i){return i+1}).join(' и ')+' у вас нет. На машине без него это была бы догадка.':!da&&!Object.keys(ZM[1]).length?'Включите нагрузку и измерьте ещё раз: без тока плохое место не видно.':'',pochin,sbros)}});
  function pochin(){S.ok=1;ZM[1]={};$$('.d.plo',svg).forEach(function(g){g.classList.remove('plo');g.classList.add('hor')});b.classList.add('poch');na1(1);mer(T.x==='m'?4:3)}
  return {rezh:na1,mer:mer,plo:function(){$$('.d',svg).forEach(function(g){if(g.dataset.k===T.x)g.classList.add('plo')})},pochin:pochin,sbros:sbros}
}

/* ---------- живая схема первого экрана: один проход, пока её видно; потом стоит починенной */
function demo(k){
  var T=JSON.parse(k.dataset.t),C=cep(k),w=k.querySelector('.ur-w span'),e=k.querySelector('.ur-w button'),tm=[],nach=0,kon=0,do_=T.x==='m'?4:+T.x.slice(1)+1;
  function sl(i){w.textContent=T.slova[i];if(!M.tiho&&w.animate)w.animate([{opacity:0},{opacity:1}],{duration:260})}
  function konec(){tm.forEach(clearTimeout);tm=[];if(!kon){C.rezh(1);C.mer(do_);C.plo();C.pochin();w.textContent=T.slova[3];kon=1}e.hidden=!!M.tiho}
  function idi(){nach=1;kon=0;e.hidden=true;C.sbros();var t=500,z=function(ms,f){t+=ms;tm.push(setTimeout(f,t))};sl(0);C.rezh(1);z(900,function(){sl(1)});for(var i=0;i<=do_;i++)(function(i){z(i?720:200,function(){C.mer(i)})})(i);z(800,function(){C.plo();sl(2)});z(1900,function(){C.pochin();sl(3);kon=1});z(2500,konec)}
  if(M.tiho)return konec();
  e.onclick=idi;new IntersectionObserver(function(x){if(x[0].isIntersecting){if(!nach)idi()}else if(nach&&!kon)konec()},{threshold:.4}).observe(k)
}

/* ---------- табло: замеры столбиками, ответ — вариант ниже */
function tablo(k){
  var T=JSON.parse(k.dataset.t),B=$$('.tp-g button',k),L=[].concat.apply([],T.g.map(function(g){return g[1]})),e=k.querySelector('.tp-e b'),s=k.querySelector('.tp-e span'),Z={},ok=0,ta=0,D=Math.max.apply(null,L.map(function(x){return x[1]===null?0:(String(x[1]).split('.')[1]||'').length})),zd=function(v){return zp(v.toFixed(D))};
  function cel(x){return ok&&x[3]!==undefined?[x[0],x[3],x[4]||'']:x}
  function chis(v){return v===null?'OL':zd(v)+' '+T.ed}
  function zam(i,b){var x=cel(L[i]),v=x[1],h=b.querySelector('u'),mx=+h.dataset.h/(L[i][1]||1);Z[i]=1;B.forEach(function(q){q.classList.toggle('tek',q===b)});b.classList.add('iz');b.querySelector('b').textContent=v===null?'OL':zd(v);h.style.transform='scaleY('+Math.min(1,v===null?0:v*mx).toFixed(3)+')';s.textContent=x[2]||x[0];
    clearTimeout(ta);if(M.tiho||v===null){e.textContent=chis(v);return}var n=0,d=D;(function sh(){n++;e.textContent=n>4?chis(v):zp((v*(1-Math.pow(.4,n))).toFixed(d))+' '+T.ed;if(n<5)ta=setTimeout(sh,60)})()}
  B.forEach(function(b){b.onclick=function(){zam(+b.dataset.i,b)}});
  var H=$$('.hd',k);function sbros(){ok=0;Z={};e.textContent='– – –';s.textContent='нажмите на замер';B.forEach(function(b){b.className='';b.querySelector('b').textContent='?';b.querySelector('u').style.transform='scaleY(0)'});H.forEach(function(b){b.className='hd'});var o=k.querySelector('.ur-o');o.className='ur-o';o.innerHTML=''}
  H.forEach(function(a){a.onclick=function(){if(ok)return;var d=a.dataset.k,da=d===T.x,ne=T.nado.filter(function(i){return !Z[i]});H.forEach(function(x){x.className='hd'+(x===a?da?' plo':' vyb':'')});if(da)T.nado.forEach(function(i){B[i].classList.add('plo')});
    otvet(k,T,d,ne.length?da?'Но замер «'+L[ne[0]][0]+'» вы пропустили. На машине без него это была бы догадка.':'Сначала сделайте все замеры: ответ виден по разнице между ними.':'',function(){ok=1;a.className='hd hor';B.forEach(function(b,i){b.classList.remove('plo');if(L[i][3]!==undefined)zam(i,b)})},sbros)}});
}

/* ---------- экран сканера: режим меняет числа, ответ — деталь на пути воздуха и топлива */
function skaner(k){
  var T=JSON.parse(k.dataset.t),R=$$('.sk-s',k),S={r:0,ok:0},vid={},kd=k.querySelector('.sk-k');
  var f=function(v,e){return (v>0&&e==='%'?'+':'')+(e==='%'?v:zp(v.toFixed(1)))+' '+e};
  function pokaz(){R.forEach(function(e,i){var s=T.s[i],v=s[2][S.ok?2:S.r];e.querySelector('b').textContent=f(v,s[1]);e.querySelector('u').style.transform='scaleX('+Math.min(1,Math.abs(v)/(s[1]==='%'?30:6)).toFixed(3)+')';e.classList.toggle('plo',s[1]==='%'&&Math.abs(v)>10)})}
  var na=rezh(k,function(i){S.r=i;vid[i]=1;pokaz()});vid[0]=1;pokaz();
  function sbros(){S.ok=0;vid={0:1};kd.className='sk-k';kd.lastElementChild.textContent='ошибка есть';var o=k.querySelector('.ur-o');o.className='ur-o';o.innerHTML='';$$('.hd',k).forEach(function(b){b.className='hd'});na(0)}
  $$('.hd',k).forEach(function(e,i,A){e.onclick=function(){if(S.ok)return;var d=e.dataset.k,da=d===T.x;A.forEach(function(x){x.className='hd'+(x===e?da?' plo':' vyb':'')});
    otvet(k,T,d,!vid[1]?'Вы не посмотрели второй режим: ответ виден по разнице.':'',function(){S.ok=1;e.className='hd hor';kd.className='sk-k ok';kd.lastElementChild.textContent='ошибки нет';pokaz()},sbros)}});
}
})();
/* дерево курсов: на телефоне ветка сложена до шести листьев; ветка показалась — ток дошёл, листья загорелись по одному */
(function(){var A=function(s){return [].slice.call(document.querySelectorAll(s))};
A('.dv-e').forEach(function(k){var l=k.previousElementSibling;l.classList.add('kor');k.hidden=false;k.onclick=function(){var n=l.children[6];l.classList.remove('kor');k.hidden=true;if(n)n.focus({preventScroll:true})}});
if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var o=new IntersectionObserver(function(X){X.forEach(function(x){if(x.isIntersecting){o.unobserve(x.target);x.target.classList.add('go')}})},{rootMargin:'0px 0px -12% 0px'});
A('.dv-l').forEach(function(e){if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('zh');o.observe(e)}})})();
