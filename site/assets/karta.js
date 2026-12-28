/* Живая карта мастеров: один компонент на все страницы. Что показать сразу, говорит сама страница:
   <div class="mk" data-u="immo" data-m="bmw" data-z="podolsk" data-v="O">. Данные — karta-dannye.js, собирает sbor.py. */
(function(){'use strict';
function pusk(){
var D=MSK.D,T=MSK.T,mk=document.querySelector('.mk');if(!mk)return;
var $=function(s,o){return (o||document).querySelector(s)},$$=function(s,o){return [].slice.call((o||document).querySelectorAll(s))};
var E=MS.E,ic=MS.ic,Z=function(t){return '<span class="z">'+t+'</span>'},okn=MS.okn,tost=MS.tost,tiho=MS.tiho,shir=MS.shir,MYAG=tiho?'auto':'smooth',B0=MS.b,U=function(p){return MS.u(p)};
/* рисуем с севера на юг: южная зона закрывает бок северной */
var ID=Object.keys(D.z).sort(function(a,b){return D.z[b].y-D.z[a].y}),P0=mk.dataset;
var S={u:P0.u||'any',m:P0.m||'any',z:null,r:null,pl:null,v:P0.v||(P0.z&&D.z[P0.z].g?'O':'M'),t:'u',sim:null,ans:null,ot:null,on:{},pogas:null};

/* ---------- что горит: у кого есть эта работа и марка (условно) ---------- */
/* одобренные мастера (папка mastera): в их зонах решают их собственные работы и марки. Остальные зоны в черновике горят условно (T.us) */
var MA=T.ma||[],DN=Math.floor(Date.now()/864e5);
/* набор мастеров (28.12.2026): мастера в зоне нет — карточка говорит об этом и ведёт к помощнику, в «Сделай сам» и к анкете. NV: на карте ещё ни одного мастера, тогда светится выбранная зона */
var NB=T.nb||null,NV=!!NB&&!MA.length;if(NV)S.t='g';
function yar(z){return est(z)||NV}
function vzone(z){return MA.filter(function(m){return m.z.indexOf(z)>=0})}
function mast(z){return vzone(z).filter(function(m){return (S.u==='any'||S.u in m.u)&&(S.m==='any'||m.m.indexOf(S.m)>=0)})}
function est(z){return vzone(z).length?!!mast(z).length:!!T.us&&T.u[S.u].z.indexOf(z)>=0&&T.m[S.m].z.indexOf(z)>=0}
function goryat(){return ID.filter(est)}
function dal(a,b){a=D.z[a].c;b=D.z[b].c;return Math.hypot(a[0]-b[0],a[1]-b[1])}
function blizh(z){return goryat().sort(function(a,b){return dal(z,a)-dal(z,b)})[0]||null}

function I(f){return B0+'assets/i/'+f}
/* ---------- карта: одна на все экраны ----------
   Тяжёлое рисуем один раз в холсты размером с окно карты, плотность не выше 2. Дальше готовые холсты только двигаются и проявляются:
   это лёгкая работа для видеокарты. Масок, фильтров и слоёв больше экрана здесь нет и быть не должно: от них тормозил телефон (23.12). */
var K=$('#karta'),okno=$('#okno'),st=$('#st'),ml=$('#ml'),sv=$('#sv'),mt=$('#mt'),kart=$('#kart'),NS='http://www.w3.org/2000/svg';
var O=D.O,OW=O[2]-O[0],OH=O[3]-O[1],L={},ZA={},SKR={},cam={s:1,x:0,y:0},gruz0=null,list=null,F=null,FN='#121A24',VID={M:[40,70,1190,1118],O:[-265,-60,1935,1690]};
/* лёгкий режим: слабый телефон или встроенное окно, зона появляется без полёта */
var LG=(navigator.deviceMemory||8)<=2;try{LG=LG||sessionStorage.msk_legko==='1'}catch(e){}
function legko(){LG=true;okno.classList.add('legko');try{sessionStorage.msk_legko='1'}catch(e){}}
if(LG)legko();
function pl(){return Math.min(devicePixelRatio||1,2)}
function holst(k,w,h){var c=document.createElement('canvas');c.className=k;c.width=Math.max(1,Math.round(w*pl()));c.height=Math.max(1,Math.round(h*pl()));return c}
/* картинка: распаковываем в стороне от прокрутки, в холст уходит уже готовая */
var KR={},KO=[];function pic(f){var q=KR[f];if(q)return q;q=KR[f]={src:f,im:null,ok:false};
  var obr=function(){return new Promise(function(r){var i=new Image();i.decoding='async';i.onload=function(){(i.decode?i.decode():Promise.resolve()).catch(function(){}).then(function(){r(i)})};i.onerror=function(){r(null)};i.src=I(f)})};
  var bm=window.createImageBitmap&&window.fetch&&/^http/.test(location.protocol),osn=/^(karta|oblast)/.test(f);      // основа уже едет предзагрузкой: ждём её и берём из кэша, второй раз не качаем
  q.g=(bm?(osn?obr():Promise.resolve()).then(function(){return fetch(I(f),osn?{cache:'force-cache'}:{})}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return createImageBitmap(b)}).catch(obr):obr()).then(function(i){q.im=i;q.ok=!!i;return q});return q}
var T0=shir.matches?'':'-900',SPR=shir.matches?'zony':'zony-tel',SP=D.sp[SPR];
/* крупная зона: в памяти не больше двух */
function krup(z){var f=(shir.matches?'K-':'kt-')+z+'.webp',i=KO.indexOf(f);if(i>=0)KO.splice(i,1);KO.push(f);while(KO.length>2){var v=KO.shift(),q=KR[v];delete KR[v];if(q)q.g.then(function(q){if(q.im&&q.im.close)q.im.close();q.ok=false})}return pic(f)}
function metka(t,c){var l=document.createElement('i');l.className='m '+c;l.style.fontStyle='normal';l.innerHTML='<span></span>';l.firstChild.textContent=t;ml.appendChild(l);return l}
ID.forEach(function(z){
  var q=D.z[z],p=document.createElementNS(NS,'path');p.setAttribute('d',q.p);p.setAttribute('class','h');p.setAttribute('tabindex','0');p.setAttribute('role','button');p.setAttribute('aria-label',q.n);sv.appendChild(p);
  p.addEventListener('click',function(){vybor(z)});
  p.addEventListener('focus',function(){if(S.v==='M'&&!S.z&&q.g&&p.matches(':focus-visible')){var x=q.c[0]*cam.s+cam.x,y=q.c[1]*cam.s+cam.y;if(x<8||y<8||x>okno.clientWidth-8||y>okno.clientHeight-8){S.v='O';karta()}}});
  p.addEventListener('pointerdown',function(){krup(z)});      // крупная картинка начинает грузиться ещё до отпускания пальца
  p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();vybor(z)}});
  p.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!S.z&&yar(z)){ZA[z].h=1;ziv(z,1,-.035,0)}});
  p.addEventListener('pointerleave',function(){if(ZA[z].h){ZA[z].h=0;ziv(z,est(z)?1:0,est(z)?0:.07,0)}});
  ZA[z]={a:0,y:.07,o:[0,.07],k:[0,.07],t:0,h:0};L[z]={p:p,l:metka(q.g?q.n:q.k,q.g?'s':''),b:q.b}});
var mos=metka('Москва','bol');

/* горящие зоны на холсте: рисуем, только пока что-то загорается или гаснет */
function zony(){if(!list||!gruz0.s.ok)return;var c=list.z.getContext('2d'),p=pl(),d=list.d,s=gruz0.s;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,list.z.width,list.z.height);c.setTransform(d.s*p,0,0,d.s*p,d.x*p,d.y*p);
  ID.forEach(function(z){var a=ZA[z],b=D.z[z].b,r=SP[z];if(a.a<.01||SKR[z])return;c.globalAlpha=a.a;var h=b[3]-b[1];c.drawImage(s.im,r[0],r[1],r[2],r[3],b[0],b[1]+a.y*h,b[2]-b[0],h);
    if(a.h){c.globalCompositeOperation='lighter';c.globalAlpha=.1;c.drawImage(s.im,r[0],r[1],r[2],r[3],b[0],b[1]+a.y*h,b[2]-b[0],h);c.globalCompositeOperation='source-over'}});c.globalAlpha=1}
var bz=0;function beg(){if(!bz)bz=requestAnimationFrame(shag)}
function ziv(z,a,y,zad){var q=ZA[z];if(q.k[0]===a&&q.k[1]===y){beg();return}q.k=[a,y];q.o=[q.a,q.y];if(tiho||LG||S.z){q.a=a;q.y=y;q.t=0}else q.t=performance.now()+zad;beg()}
function shag(t){bz=0;var zh=0;ID.forEach(function(z){var q=ZA[z];if(!q.t)return;var p=Math.min(1,(t-q.t)/700);if(p<0){zh=1;return}var a=Math.min(1,p*1.75),y=1-Math.pow(1-p,4);
    q.a=q.o[0]+(q.k[0]-q.o[0])*a;q.y=q.o[1]+(q.k[1]-q.o[1])*y;if(p<1)zh=1;else q.t=0});if(!S.z||!zh)zony();if(zh)beg()}

/* лист: вид карты целиком, основа и зоны двумя холстами */
function vidkam(v){var w=okno.clientWidth,h=okno.clientHeight;v=VID[v];var s=Math.min(w/(v[2]-v[0]),h/(v[3]-v[1]));return {s:s,x:w/2-(v[0]+v[2])/2*s,y:h/2-(v[1]+v[3])/2*s}}
function otn(d,c){var k=c.s/d.s;return 'translate('+(c.x-d.x*k)+'px,'+(c.y-d.y*k)+'px) scale('+k+')'}
function novyj(v){var w=okno.clientWidth,h=okno.clientHeight,e=document.createElement('div');e.className='lst';var q={v:v,e:e,d:vidkam(v),w:w,h:h,p:pl(),f:holst('osn',w,h),z:holst('zon',w,h)};e.appendChild(q.f);e.appendChild(q.z);return q}
function osnova(q){var c=q.f.getContext('2d',{alpha:false}),d=q.d,p=q.p,o=gruz0.O,m=gruz0.M,k=function(g){g.setTransform(d.s*p,0,0,d.s*p,d.x*p,d.y*p);g.imageSmoothingQuality='high'};
  c.setTransform(1,0,0,1,0,0);c.fillStyle=FN;c.fillRect(0,0,q.f.width,q.f.height);k(c);if(q.v==='O'&&o.ok&&(d.s*p<.5||!m.ok)){c.drawImage(o.im,O[0],O[1],OW,OH);return}      // на телефоне картинке области хватает чёткости
  if(!shir.matches||!o.ok||!m.ok){if(o.ok){c.save();c.beginPath();c.rect(-9e3,-9e3,2e4,2e4);if(m.ok)c.rect(0,0,1200,1200);c.clip('evenodd');c.drawImage(o.im,O[0],O[1],OW,OH);c.restore()}if(m.ok)c.drawImage(m.im,0,0,1200,1200);return}
  c.drawImage(o.im,O[0],O[1],OW,OH);
  var t=document.createElement('canvas');t.width=q.f.width;t.height=q.f.height;var g=t.getContext('2d');k(g);g.drawImage(m.im,0,0,1200,1200);g.globalCompositeOperation='destination-in';
  [[1200,0],[0,1200]].forEach(function(e){var r=g.createLinearGradient(0,0,e[0],e[1]);r.addColorStop(0,'#0000');r.addColorStop(.05,'#000');r.addColorStop(.95,'#000');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(-9e3,-9e3,2e4,2e4)});
  c.setTransform(1,0,0,1,0,0);c.drawImage(t,0,0);t.width=0}

var ZP={};function pokoj(f){(window.requestIdleCallback||function(g){setTimeout(g,300)})(f,{timeout:2500})}
function zapas(v){pokoj(function(){if(!gruz0[v].ok||(list&&list.v===v)||!okno.clientWidth||(ZP[v]&&ZP[v].w===okno.clientWidth&&ZP[v].h===okno.clientHeight))return;var q=novyj(v);osnova(q);ZP[v]=q})}
function beri(v){var q=ZP[v];ZP[v]=null;if(q&&q.w===okno.clientWidth&&q.h===okno.clientHeight&&q.p===pl())return q;q=novyj(v);osnova(q);return q}

/* камера: куда смотрим. Двигается готовый лист, при смене вида старый лист уходит в новый */
var ps=0;function podpisi(c){var w=okno.clientWidth,h=okno.clientHeight;
  ID.forEach(function(z){var e=L[z],q=D.z[z],x=q.c[0]*c.s+c.x,y=q.c[1]*c.s+c.y,hw=(e.hw||(e.hw=e.l.firstChild.offsetWidth/2))+5,vn=x>-26&&x<w+26;if(vn)x=Math.min(Math.max(x,hw),w-hw);e.x=x;e.y=y;
    e.l.style.transform='translate('+x+'px,'+y+'px)';e.v=q.g?!(!vn||y<(x>w-215?92:34)||y>h-34):c.s>=.26});
  /* город не спорит с округом: подпись, которая налезла бы на другую, прячем */
  ID.forEach(function(z){var a=L[z];if(!D.z[z].g||!a.v)return;ID.forEach(function(q){var b=L[q];if(!D.z[q].g&&b.v&&Math.abs(a.x-b.x)<a.hw+b.hw+4&&Math.abs(a.y-b.y)<17)a.v=false})});
  ID.forEach(function(z){L[z].l.style.visibility=L[z].v?'':'hidden'});mos.style.transform='translate('+(590*c.s+c.x)+'px,'+(485*c.s+c.y)+'px)';mos.style.visibility=S.v==='O'&&c.s<.26?'':'hidden'}
function kam(){
  var w=okno.clientWidth,h=okno.clientHeight;if(!w)return;var r=vidkam(S.v),c=r,ot=cam,sm=false;
  if(S.z){var q=D.z[S.z],a=q.c,b=q.b,n=1.22,px=a[0]*r.s+r.x,py=a[1]*r.s+r.y,kr=function(p,d){return Math.min(0,Math.max(d-d*n,p*.8+d*.1-p*n))};c={s:r.s*n,x:kr(px,w)+r.x*n,y:kr(py,h)+r.y*n};   // камера чуть подаётся к зоне, край листа не показываем
    var bw=b[2]-b[0],bh=b[3]-b[1],m=Math.min(w*.955/bw,(h-92)/bh,7*c.s);L[S.z].m={x:w/2-bw*m/2,y:60+(h-92)/2-bh*m/2,s:m}}
  if(gruz0&&gruz0[S.v].ok){
    if(!list||list.w!==w||list.h!==h||list.p!==pl()){if(list)list.e.remove();list=beri(S.v);zony();st.appendChild(list.e);ot=c}
    else if(list.v!==S.v){sm=true;var s=list,hod=!tiho&&!LG;list=beri(S.v);zony();
      if(hod){list.e.style.transition='none';list.e.style.transform=otn(list.d,ot);if(S.v==='M')list.e.style.opacity=0}
      if(S.v==='O')st.insertBefore(list.e,s.e);else st.appendChild(list.e);
      if(hod){s.f.getContext('2d').setTransform(1,0,0,1,0,0);s.f.getContext('2d').drawImage(s.z,0,0);s.z.remove();void list.e.offsetWidth;list.e.style.transition='';list.e.style.opacity='';s.e.classList.add('uh');s.e.style.transform=otn(s.d,c);setTimeout(function(){s.e.remove();s.f.width=s.z.width=0;zapas(s.v)},1050)}
      else{s.e.remove();zapas(s.v)}}
    list.e.style.transform=otn(list.d,c)}
  cam=c;sv.setAttribute('viewBox',[-c.x/c.s,-c.y/c.s,w/c.s,h/c.s].join(' '));
  ID.forEach(function(z){L[z].l.classList.toggle('t',!yar(z));L[z].l.classList.toggle('sv',!!S.on[z])});
  clearTimeout(ps);if(sm&&!S.z){ml.classList.add('tih');ps=setTimeout(function(){podpisi(c);ml.classList.remove('tih')},430)}else podpisi(c);
  polet(c,ot);return sm}

/* вылет: одна зона, один холст. Крупную картинку распаковываем до взлёта, в полёте ничего не рисуем */
function kraska(f){var c=f.e.getContext('2d'),w=f.e.width,h=f.e.height,b=krup(f.z),r=SP[f.z],s=gruz0.s,ris=function(){if(b.ok)c.drawImage(b.im,0,0,w,h);else if(s.ok)c.drawImage(s.im,r[0],r[1],r[2],r[3],0,0,w,h)};
  f.k=b.ok;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);ris();f.on=yar(f.z);
  if(!f.on){c.globalCompositeOperation='saturation';c.fillStyle='#777';c.globalAlpha=.92;c.fillRect(0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle='#0A0F13';c.globalAlpha=.3;c.fillRect(0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='destination-in';ris();c.globalCompositeOperation='source-over'}}
function mesto0(z,c,s){var b=D.z[z].b;return 'translate('+(b[0]*c.s+c.x)+'px,'+(b[1]*c.s+c.y)+'px) scale('+c.s/s+')'}
function zamer(){var n=0,a=0;requestAnimationFrame(function f(t){if(!n)a=t;if(n++<20)requestAnimationFrame(f);else if((t-a)/20>28&&!document.hidden&&!window.__polet)legko()})}
function polet(c,ot){
  if(F&&F.z!==S.z){var u=F,on=est(u.z)&&!S.z;F=null;u.g=1;u.e.classList.add('dom');u.e.style.transition='';u.e.style.transform=mesto0(u.z,c,u.s);if(!on)u.e.style.opacity=0;u.x=setTimeout(function(){delete SKR[u.z];zony();u.e.remove();u.e.width=0;if(L[u.z].u===u)L[u.z].u=null},tiho||LG?0:on?720:430);L[u.z].u=u}
  if(!S.z||!gruz0)return;var z=S.z,b=D.z[z].b,m=L[z].m,W=(b[2]-b[0])*m.s,H=(b[3]-b[1])*m.s,kon='translate('+m.x+'px,'+m.y+'px)';
  if(F){if(F.w!==W||F.h!==H){F.e.width=Math.round(W*pl());F.e.height=Math.round(H*pl());F.w=W;F.h=H;F.s=m.s;F.e.style.width=W+'px';F.e.style.height=H+'px';F.e.style.transition='none';F.e.style.transform=kon;F.g=1;kraska(F)}else if(F.on!==yar(z))kraska(F);return}
  var u0=L[z].u;if(u0){clearTimeout(u0.x);u0.e.remove();L[z].u=null}
  var f=F={z:z,e:holst('lz',W,H),w:W,h:H,s:m.s,g:0},k=krup(z);f.e.style.width=W+'px';f.e.style.height=H+'px';f.e.style.transition='none';SKR[z]=1;
  if(LG||tiho){f.e.style.transform=kon;f.g=1;kraska(f);st.after(f.e);zony();if(!k.ok)k.g.then(function(){if(F===f)kraska(f)});return}
  f.e.style.transform=mesto0(z,ot,m.s);if(!yar(z))f.e.style.opacity=0;kraska(f);st.after(f.e);zony();
  var go=function(){if(F!==f||f.g)return;f.g=1;if(k.ok&&!f.k)kraska(f);void f.e.offsetWidth;f.e.style.transition='';f.e.style.opacity='';f.e.style.transform=kon;f.t=performance.now();zamer()};
  if(k.ok)go();else setTimeout(go,170);
  k.g.then(function(){if(!f.g)go();else if(F===f&&!f.k)setTimeout(function(){if(F===f&&!f.k)kraska(f)},Math.max(0,1020-(performance.now()-f.t)))})}

/* порядок загрузки: сначала вид, который на экране, потом зоны, второй вид — когда страница уже спокойна */
function gruz(){if(gruz0)return gruz0.g;var a=S.v,b=a==='O'?'M':'O',im={M:'karta'+T0+'.webp',O:'oblast'+T0+'.webp'},pust={g:Promise.resolve()};gruz0={s:pust,M:pust,O:pust};gruz0[a]=pic(im[a]);
  gruz0.g=gruz0[a].g.then(function(){gruz0.s=pic(SPR+'.webp');var ost=function(){gruz0[b]=pic(im[b]);return gruz0[b].g.then(function(){if(list&&list.v==='M')osnova(list);else if(!list||list.v!==S.v)kam();if(S.v!==b)zapas(b)})};
    gruz0.s.g.then(function(){setTimeout(ost,shir.matches?60:900)});gruz0.d=ost;return gruz0.s.g});return gruz0.g}
function karta(vsp){
  gruz();if(!gruz0[S.v].src&&gruz0.d)gruz0.d();okno.classList.toggle('op',!!S.z);$('#naz').hidden=!S.z;$('.vid').hidden=!!S.z;
  $$('.vid button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===S.v)});
  var g=goryat().reverse();ID.forEach(function(z){var on=est(z);L[z].p.classList.toggle('tem',!yar(z));ziv(z,on?1:0,on?0:.07,vsp&&on?g.indexOf(z)*75:0)});
  var sm=kam();dugi(sm?.55:0);metki()}

/* дуги «откуда приедет»: для узких работ от мастера к остальным зонам. Свечение — широкая полупрозрачная линия */
var du=null,bd=0;
function dugi(zad){
  cancelAnimationFrame(bd);if(du){du.width=0;du.hidden=true}if(S.z)return;var P=[],c=cam;
  if(S.ot)P=[[S.ot[0],S.ot[1],1]];
  else if(T.u[S.u].uz&&goryat().length)ID.forEach(function(z){if(!est(z)&&(S.v==='O'||!D.z[z].g))P.push([blizh(z),z,0])});
  if(!P.length)return;if(!du){du=holst('du',1,1);st.after(du)}var p=pl(),w=okno.clientWidth,h=okno.clientHeight,g=du.getContext('2d');du.hidden=false;du.width=Math.round(w*p);du.height=Math.round(h*p);
  P=P.map(function(q,i){var a=D.z[q[0]].c,b=D.z[q[1]].c,x=function(t){return t[0]*c.s+c.x},y=function(t){return t[1]*c.s+c.y+15};return {a:[x(a),y(a)],b:[x(b),y(b)],k:[(x(a)+x(b))/2,(y(a)+y(b))/2-Math.hypot(a[0]-b[0],a[1]-b[1])*c.s*.42],g:q[2],t:(.45+zad+i*.07)*1000,p:0,o:0}});
  var ST=[[15,'#F5B52616'],[9,'#F5B52630'],[4.5,'#F5B52680'],[0,'#fff']],M=function(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
  function kus(q,u,v,n){var A=M(q.a,q.k,u),B=M(q.k,q.b,u),s=M(A,B,u),C=M(q.a,q.k,v),E=M(q.k,q.b,v),e=M(C,E,v),k=M(A,B,v);g.beginPath();g.moveTo(s[0],s[1]);g.quadraticCurveTo(k[0],k[1],e[0],e[1]);g.lineWidth=(q.g?3.6:2.1)+ST[n][0];g.strokeStyle=ST[n][1];g.stroke()}
  function toch(q,a){g.globalAlpha=a;g.beginPath();g.arc(q.b[0],q.b[1],q.g?5:3.6,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2;g.strokeStyle='#F5B526';g.stroke();g.globalAlpha=1}
  function vse(){g.setTransform(p,0,0,p,0,0);g.clearRect(0,0,w,h);g.lineCap='round';[0,1,2,3].forEach(function(n){P.forEach(function(q){kus(q,0,1,n)})});P.forEach(function(q){toch(q,1)})}
  if(tiho||LG){vse();return}
  var t0=0;g.setTransform(p,0,0,p,0,0);bd=requestAnimationFrame(function f(t){if(!t0)t0=t;var zh=0;P.forEach(function(q){var x=Math.min(1,(t-t0-q.t)/900);if(x<=0){zh=1;return}if(x<1||q.o<1)zh=1;var e=1-Math.pow(1-x,4);if(e-q.p>.004||x===1&&q.p<1){for(var n=0;n<4;n++)kus(q,q.p,e,n);q.p=x===1?1:e}if(x>.7&&q.o<1){q.o+=.2;toch(q,.35)}});
    if(zh)bd=requestAnimationFrame(f);else vse()})}
/* названия районов поверх вылетевшей зоны, без наездов друг на друга */
/* сначала взлёт, остальное — следующим кадром: нажатие не должно ждать */
function potom(f){requestAnimationFrame(function(){setTimeout(f)})}
var mk0=0,mkz=null;
function metki(){
  clearTimeout(mk0);$$('button',mt).forEach(function(b){b.remove()});if(S.z&&S.z!==mkz&&!tiho&&!LG){mk0=setTimeout(function(){mkz=S.z;metki()},330);return}
  mkz=S.z;if(!S.z||!L[S.z].m)return;
  var e=L[S.z],w=okno.clientWidth,h=okno.clientHeight,A=D.r.filter(function(r){return r.z===S.z&&r.x&&(r.g||r.n===S.r)}).sort(function(a,b){return (b.n===S.r)-(a.n===S.r)}).slice(0,shir.matches?8:6);
  var B=A.map(function(r,i){var b=document.createElement('button');b.type='button';b.textContent=r.n;b.setAttribute('aria-pressed',S.r===r.n);b.style.animationDelay=.15+i*.06+'s';
    b.onclick=function(){S.r=S.r===r.n?null:r.n;S.pl=null;$$('button',mt).forEach(function(x){x.setAttribute('aria-pressed',x.textContent===S.r)});kartochka();vkladki();pole()};mt.appendChild(b);
    return {b:b,x:e.m.x+(r.x-e.b[0])*e.m.s,y:e.m.y+(r.y-e.b[1])*e.m.s}});
  B.forEach(function(a){a.w=a.b.offsetWidth+8;a.h=a.b.offsetHeight+7});      // размеры читаем разом, иначе страница пересчитывается на каждой метке
  for(var n=0;n<300;n++)B.forEach(function(a){
    B.forEach(function(c){if(a===c)return;var dx=(a.w+c.w)/2-Math.abs(a.x-c.x),dy=(a.h+c.h)/2-Math.abs(a.y-c.y);if(dx>0&&dy>0){var q,s;if(dx<dy){q=dx/2+.2;s=a.x<c.x?-1:1;a.x+=s*q;c.x-=s*q}else{q=dy/2+.2;s=a.y<c.y||(a.y===c.y&&a.x<c.x)?-1:1;a.y+=s*q;c.y-=s*q}}});
    a.x=Math.min(Math.max(a.x,a.w/2+4),w-a.w/2-4);a.y=Math.min(Math.max(a.y,84),h-62)});
  /* не поместились без наезда: лишнюю метку убираем, выбранная остаётся */
  B=B.filter(function(a,i){for(var j=0;j<i;j++){var c=B[j];if(!c.net&&(a.w+c.w)/2-Math.abs(a.x-c.x)>7&&(a.h+c.h)/2-Math.abs(a.y-c.y)>6){a.net=1;a.b.remove();return false}}return true});
  B.forEach(function(a){a.b.style.left=a.x+'px';a.b.style.top=a.y+'px'})}

/* ---------- выбор зоны ---------- */
function vybor(z){if(S.z===z)return zakr();if(S.v==='O'&&!D.z[z].g&&cam.s<.26&&!S.z){S.v='M';S.ot=null;karta();kartochka();return}otkr(z)}
function otkr(z,r,pl){S.z=z;S.r=r||null;S.pl=pl||null;S.ot=null;if(D.z[z].g&&S.v==='M'&&!shir.matches)S.v='O';karta();potom(function(){kartochka();potom(function(){vkladki();pole();vid()})})}
function zakr(){S.zk=1;S.z=S.r=S.pl=null;karta();potom(function(){kartochka();potom(function(){vkladki();pole()})})}
function vid(){if(shir.matches)return;var y=okno.getBoundingClientRect().top;if(y<58||y>92)scrollBy({top:y-66,behavior:MYAG})}
function pole(){$('#gde').value=S.pl||S.r||(S.z?D.z[S.z].n:'')}
function vse(){karta();kartochka();vkladki();pole()}
$('#naz').onclick=zakr;
$$('.vid button').forEach(function(b){b.onclick=function(){S.v=b.dataset.v;S.ot=null;karta();potom(kartochka)}});
addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(S.z&&!$('dialog[open]')&&!document.body.classList.contains('mo'))zakr()});

/* ---------- работа / марка / место ---------- */
function vkladki(){
  $$('.per3 button').forEach(function(b){var t=b.dataset.t,v=t!=='g'&&S[t]==='any'?'Любая':t==='u'?T.u[S.u].v||T.u[S.u].n:t==='m'?T.m[S.m].n:(S.pl||S.r||(S.z?(D.z[S.z].k||D.z[S.z].n):'Вся карта'));
    b.setAttribute('aria-selected',S.t===t);b.lastElementChild.textContent=v;b.classList.toggle('izm',t==='u'?S.u!=='any':t==='m'?S.m!=='any':!!S.z)});
  var c=$('#lent'),X=S.t==='g'?T.gd.map(function(k){return [k,D.z[k].k||D.z[k].n,S.z===k]}):Object.keys(T[S.t]).map(function(k){return [k,T[S.t][k].n,S[S.t]===k]});
  if(c.dataset.k!==S.t){c.dataset.k=S.t;c.innerHTML=X.map(function(x){return '<button type="button" class="ch" data-k="'+x[0]+'">'+E(x[1])+'</button>'}).join('');c.scrollLeft=0}
  $$('.ch',c).forEach(function(b,i){var on=X[i][2];if(on&&b.getAttribute('aria-pressed')!=='true'&&!shir.matches)c.scrollTo({left:b.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:MYAG});b.setAttribute('aria-pressed',on)})}
$$('.per3 button').forEach(function(b){b.onclick=function(){S.t=b.dataset.t;vkladki()}});
$('#lent').addEventListener('click',function(e){var b=e.target.closest('.ch');if(!b)return;var k=b.dataset.k;
  if(S.t==='g'){if(S.z===k)zakr();else otkr(k)}else{S[S.t]=S[S.t]===k?'any':k;S.ot=null;S.pogas=null;vse()}});
function kKarte(){K.scrollIntoView({behavior:MYAG,block:'start'})}
function filtr(u,m,t){if(u)S.u=u;if(m)S.m=m;S.t=t||(m?'m':'u');S.zk=1;S.z=S.r=S.pl=S.ot=null;S.v='M';vse();t==='g'?MS.vybrat():kKarte()}

/* ---------- карточка мастера ---------- */
var MIN=45,SEK=18;   // статус живёт 45 минут; в пробе это 18 секунд
function cena(m){var c=S.u!=='any'?m.u[S.u]:m.c;return c?'от '+String(c).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+' ₽':'скажет мастер'}
function zhivoj(m,gde){return '<div class="mas"><div class="fo zh">'+(m.f?'<img src="'+B0+m.f+'" alt="'+E(m.n)+', автоэлектрик" decoding="async">':ic('key'))+'</div><div><h3>'+E(m.n)+'</h3><p>'+E(gde)+'</p>'+(m.k?'<p class="mut">'+E(m.k)+'</p>':'')+'</div></div><div class="par"><span>'+E(S.u!=='any'?T.u[S.u].n:m.cn||'Вызов')+'</span><b>'+cena(m)+'</b></div><div class="kns"><a class="kn" data-zv href="tel:'+m.t+'">'+ic('tel')+'Позвонить</a>'+(m.s?'<a class="kn b" href="sms:'+m.t+'?&body='+encodeURIComponent(tekst())+'">'+ic('sms')+'Написать SMS</a>':'')+'</div><a class="ssl" href="'+U(m.h)+'">Вся карточка мастера</a>'}
function delo(u){return u.d||u.n}
function chto(){var a=[];if(S.u!=='any')a.push(delo(T.u[S.u]));if(S.m!=='any')a.push(T.m[S.m].n);return a.join(', ')}
function status(z){var t=S.on[z];
  if(t){var d=Math.min(1,(Date.now()-t)/1000/SEK),o=Math.max(1,Math.ceil(MIN*(1-d)));return '<div class="stt on"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9"/><circle class="dg" cx="18" cy="18" r="15.9" style="stroke-dashoffset:'+(100*d).toFixed(1)+'"/></svg><div><b>Свободен</b><small>погаснет через '+o+' мин, если мастер не подтвердит</small></div></div>'}
  var p=S.pogas===z;return '<div class="stt"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9"/></svg><div><b>'+(p?'Статус погас сам':'Отметки нет')+'</b><small>'+(p?'мастер не подтвердил, что свободен':'позвоните: мастер скажет, когда сможет')+'</small></div></div>'}
function kartochka(){var z=S.z,h='',c=chto(),kn=function(d,t,k,dz){return '<button type="button" class="kn'+(k||'')+'" data-d="'+d+'"'+(dz?' data-z="'+dz+'"':'')+'>'+t+'</button>'};
  if(!z&&NV)h='<h3>'+E(NB.h)+'</h3><p class="mut">'+E(NB.t)+'</p>'+kn('iskat','Вписать район или метро',' b')+'<a class="ssl" href="'+U(NB.an[1])+'">'+E(NB.an[0])+'</a>';
  else if(!z){
    if(S.ot)h='<h3>Сюда приедет мастер из '+E(D.z[S.ot[0]].iz)+'</h3><p class="mut">'+E(D.z[S.ot[1]].n)+'. Мастер приедет или примет машину у себя: договоритесь по телефону.</p>'+kn('zona','Открыть этого мастера','',S.ot[0]);
    else if(!goryat().length)h='<h3>Такого мастера пока нет</h3><p class="mut">'+E(c)+'. Уберите марку или выберите другую работу.</p>'+kn('sbros','Показать всех',' b');
    else h='<h3>'+(c?E(c)+': где есть мастер':'Нажмите на свою зону')+'</h3><p class="mut">'+(T.u[S.u].uz?'Таких мастеров мало в любом городе. Линии показывают, кто к кому приедет. Можно привезти машину и к нему.':'Горит жёлтым: там есть такой мастер. В тёмной зоне такого мастера нет: позвоните соседнему, он скажет, приедет ли.')+'</p>'+kn('iskat','Вписать район или метро',' b')}
  else{var q=D.z[z],gde=S.pl||(S.r?S.r+', '+(q.g?q.n:q.k):q.n);
    var zhv=mast(z).sort(function(a,b){return ((a.o+DN)%97)-((b.o+DN)%97)});
    if(zhv.length)h=zhv.map(function(m){return zhivoj(m,gde)}).join('<hr class="mrz">')+(S.pl?'<p class="mut">Своей зоны здесь нет. Ближайшая: '+E(q.n)+'. Поедет ли мастер и за сколько, скажет он сам.</p>':'')+(T.ph[z]&&P0.z!==z?'<a class="ssl" href="'+U(T.ph[z])+'">Страница: '+E(q.n)+'</a>':'')+(T.u[S.u].h&&S.u!==P0.u?'<a class="ssl" href="'+U(T.u[S.u].h)+'">Подробно: '+E(delo(T.u[S.u]))+'</a>':'');
    else if(est(z))h='<div class="mas"><div class="fo">фото</div><div><h3>'+Z('имя мастера')+'</h3><p>'+E(gde)+'</p>'+(S.pl?'<p class="mut">Своей зоны здесь нет. Ближайшая: '+E(q.n)+'. Поедет ли мастер и за сколько, скажет он сам.</p>':'')+(c?'<p class="mut">'+E(c)+'</p>':'')+'</div></div><div data-stt>'+status(z)+'</div><div class="par"><span>Вызов сюда</span>'+Z('цена от мастера')+'</div><div class="kns">'+kn('zvon',ic('tel')+'Позвонить мастеру')+kn('sms',ic('sms')+'Написать SMS',' b')+'</div>'+
      (T.ph[z]&&P0.z!==z?'<a class="ssl" href="'+U(T.ph[z])+'">Страница: '+E(q.n)+'</a>':'')+(T.u[S.u].h&&S.u!==P0.u?'<a class="ssl" href="'+U(T.u[S.u].h)+'">Подробно: '+E(delo(T.u[S.u]))+'</a>':'')+
      '<div class="dem"><span><b>Проба глазами мастера.</b> Он сам отмечается, что свободен. 45 минут здесь идут за 18 секунд.</span>'+kn('svob',S.on[z]?'Я ещё свободен':'Я свободен')+'</div>';
    else if(NB)h='<h3>'+E(gde)+': '+E(c?NB.zr:NB.z)+'</h3><p class="mut">'+(c?E(c)+'. ':'')+E(NB.zt)+'</p><div class="kns"><a class="kn" data-zv href="'+U(NB.sam[1])+'">'+E(NB.sam[0])+'</a><a class="kn b" data-zv href="#prilozhenie">'+ic('sms')+E(NB.pom)+'</a></div>'+(T.ph[z]&&P0.z!==z?'<a class="ssl" href="'+U(T.ph[z])+'">Страница: '+E(q.n)+'</a>':'')+'<a class="ssl" href="'+U(NB.an[1])+'">'+E(NB.an[0])+'</a>';
    else{var n=blizh(z);h='<h3>'+E(gde)+': '+(c?'такого мастера здесь нет':'своего мастера пока нет')+'</h3>'+(n?'<p class="mut">'+(c?E(c)+'. ':'')+'Ближайший: '+E(D.z[n].n)+'. Приедет сюда или примет у себя.</p><div class="kns">'+kn('zona','Открыть ближайшего','',n)+kn('otkuda','Показать, откуда поедет',' b',n)+'</div>':'<p class="mut">Уберите марку или выберите другую работу.</p>'+kn('sbros','Показать всех',' b'))}}
  kart.innerHTML=h;if(!$('#barm')){MS.knop&&MS.knop();return}      // внизу кнопка помощника, она от карты не зависит
  $('#barm').textContent=z&&est(z)?': '+(D.z[z].k||D.z[z].n):'';$('#bar .kn').classList.toggle('dl',$('#barm').textContent.length>9);
  if($('main .per [data-d="vybrat"]')){var da=!!(z&&est(z)),nk=$('#bar .kn');nk.dataset.d=da?'zvon':'vybrat';$('#bart').textContent=da?'Позвонить мастеру':'Выбрать мастера';$('use',nk).setAttribute('href',da?'#i-tel':'#i-mesto')}
  MS.knop&&MS.knop()}
var chs=0;function chasy(){if(!chs)chs=setInterval(tik,400)}      // счётчик идёт, только пока кто-то свободен
function tik(){var ch=0;Object.keys(S.on).forEach(function(z){if(Date.now()-S.on[z]>SEK*1000){delete S.on[z];S.pogas=z;ch=1}});if(!Object.keys(S.on).length){clearInterval(chs);chs=0}if(ch){kam();if(S.z)kartochka();return}
  var e=$('[data-stt]',kart);if(e&&S.z&&S.on[S.z])e.innerHTML=status(S.z)}

/* ---------- рассказ мастеру: собирается в телефоне клиента и никуда не уходит ---------- */
function tekst(){var a=[];if(S.sim!==null){var s=T.s[S.sim];a.push((s.m||s.n)+(S.ans!==null?', '+s.a[S.ans].k:'')+'.')}else if(S.u!=='any')a.push('Нужно: '+delo(T.u[S.u])+'.');
  if(S.pl||S.r||S.z)a.push('Стою: '+(S.pl||S.r||D.z[S.z].n)+'.');a.push(S.m!=='any'?'Машина: '+T.m[S.m].n+', год: ':'Марка и год: ');return 'Здравствуйте! '+a.join(' ')}

/* ---------- звонок и нажатия ---------- */
function zvon(){if(!S.z&&!S.ot&&!S.zk&&P0.z){S.z=P0.z;vse()}
  if(!S.z||!est(S.z)){kKarte();var p=$('.po');p.classList.remove('mig');void p.offsetWidth;p.classList.add('mig');tost(S.z?'Здесь такого мастера нет. Откройте ближайшего.':'Сначала место: у каждой зоны свой мастер и свой номер.');return}
  var g=mast(S.z);if(g.length===1){location.href='tel:'+g[0].t;return}if(g.length){kart.scrollIntoView({behavior:MYAG,block:'center'});return}
  okn('<h2>Здесь начнётся звонок</h2><p>На сайте телефон сразу наберёт номер мастера. Зона: '+E(D.z[S.z].n)+'. Без заявки и диспетчера.</p><p>'+Z('имя мастера')+' '+Z('номер мастера')+'</p><p class="mut">Это черновик, звонок выключен.</p><button type="button" class="kn" data-x>Понятно</button>')}
function sms(){okn('<h2>Рассказ для мастера</h2><p class="mut">Текст собрался из того, что вы нажали. На сайте он откроется в сообщениях телефона: допишите год и отправьте сами.</p><p class="sms">'+E(tekst())+'</p><p class="mut">Это черновик: ничего не отправляется и нигде не хранится.</p><button type="button" class="kn" data-x>Понятно</button>')}
MS.zvon=zvon;
/* главная (Олег 23.12): кнопка ведёт к карте; зону выбрали — нижняя кнопка становится звонком */
MS.vybrat=function(){kKarte();var p=$('.po');p.classList.remove('mig');void p.offsetWidth;p.classList.add('mig');tost(NV?NB.h:'Нажмите на свою зону или напишите район: покажем мастера.')};
document.addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;var d=b.dataset.d,z=b.dataset.z;
  if(d==='sms')sms();else if(d==='zona')otkr(z);
  else if(d==='sbros'){S.u=S.m='any';vse()}
  else if(d==='iskat'){inp.value='';inp.focus()}
  else if(d==='otkuda'){var k=S.z;S.z=S.r=S.pl=null;S.ot=[z,k];S.v=D.z[z].g||D.z[k].g?'O':'M';karta();kartochka();vkladki();pole();vid()}
  else if(d==='svob'){S.on[S.z]=Date.now();chasy();S.pogas=null;kam();kartochka()}
  else if(d==='filtr')filtr(b.dataset.u,b.dataset.m,b.dataset.t);
  else if(d==='mesto'){mesto(b.dataset.n);kKarte()}});

/* ---------- поиск: район, город, округ, метро ---------- */
var nr=function(t){return t.toLowerCase().replace(/ё/g,'е').replace(/[«»"().,-]/g,' ').replace(/\s+/g,' ').trim()},IX=[];
ID.forEach(function(z){var q=D.z[z];IX.push({t:q.n,k:[q.n,q.k||'',q.x||''].map(nr),s:q.g?'город':'округ, '+q.k,z:z,v:0});(q.me||'').split(';').forEach(function(m){if(m)IX.push({t:m,k:[nr(m),nr('метро '+m)],s:'метро, '+q.n,z:z,v:2})})});
D.r.forEach(function(r){if(r.t)return;IX.push({t:r.n,k:[nr(r.n)],s:'район, '+(D.z[r.z].k||D.z[r.z].n),z:r.z,r:r.n,v:1});
  (r.m||'').split(';').forEach(function(m){if(m)IX.push({t:m,k:[nr(m),nr('метро '+m)],s:'метро, район '+r.n+', '+D.z[r.z].k,z:r.z,r:r.n,v:2})})});
D.g.forEach(function(g){IX.push({t:g[0],k:[nr(g[0])],s:'ближайшая зона: '+D.z[g[1]].n,z:g[1],pl:g[0],v:1});
  (g[2]||'').split(';').forEach(function(m){if(m)IX.push({t:m,k:[nr(m),nr('метро '+m)],s:'метро, '+g[0]+', ближайшая зона: '+D.z[g[1]].n,z:g[1],pl:g[0],v:2})})});
var inp=$('#gde'),sp=$('#spis'),najd=[],akt=0;
/* сначала точный поиск. Пусто — ищем с опечаткой: о/а, и/ы/е/я, двойные, пропущенная буква */
var gl=function(t){return t.replace(/\u043e/g,'\u0430').replace(/[ыеэяй]/g,'и').replace(/[ьъ]/g,'').replace(/(.)\1+/g,'$1')};
function ras(a,b){var p=[],i,j,q,t;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){q=p[0];p[0]=i;for(j=1;j<=b.length;j++){t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,q+(a[i-1]===b[j-1]?0:1));q=t}}return p[b.length]}
function isk(q){q=nr(q);if(!q)return [];
  var por=function(A){return A.filter(function(a){return a[0]<9}).sort(function(a,b){return a[0]-b[0]||a[1].v-b[1].v||a[1].t.length-b[1].t.length}).slice(0,6).map(function(a){return a[1]})},
   R=por(IX.map(function(x){var b=9;x.k.forEach(function(k){if(k)b=Math.min(b,k===q?0:k.indexOf(q)===0?1:(' '+k).indexOf(' '+q)>=0?2:q.length>3&&k.indexOf(q)>=0?3:9)});return [b,x]}));
  if(R.length||q.length<4||zhal(q))return R;var g=gl(q),m=g.length>6?2:1;
  return por(IX.map(function(x){var b=9;x.k.forEach(function(k){if(!k)return;var W=[k];k.replace(/ /g,function(_,i){W.push(k.slice(i+1))});W.forEach(function(k){k=gl(k);var d=Math.min(ras(g,k),ras(g,k.slice(0,g.length)));if(d<=m)b=Math.min(b,4+d)})});return [b,x]}))}
/* жалоба вместо адреса: ведём к кнопке «Что случилось?». Число — номер кнопки (T.s), слово — страница работы, gar — запах гари */
var ZH=[[/камаз|фур[аыу]|тягач|грузов/,'gruz'],[/ключ|имм?об/,'key'],[/печк|дует/,'pech'],[/сигнал|брел|сирен/,'sig'],[/заряд|зарежа|генер|батарейк/,'zar'],[/оборот|дрос+ел/,'u:drossel'],[/чек|check|троит|дерг/,'chek'],[/ак+[ау]м|сдох|разряд|прикур/,'akb'],[/завод|завел|завес|крут|щ[её]лк|стартер/,'start'],[/гар[иь](?![а-я])|дым|горел/,'gar'],[/вебаст|эбершп|планар|автоном/,'u:avto'],[/поворотн|стекл|фар[аы]|свет|провод|дворник|замкн|замык/,'u:provodka'],[/не едет|не работает|сломал|машин|ремонт|мастер|электрик/,'drugoe']];
function zhal(q){q=nr(q);for(var i=0;i<ZH.length;i++)if(ZH[i][0].test(q))return ZH[i][1];return ''}
function zhn(k){return k==='gar'?['Запах гари или дым','заглушите мотор, отойдите от машины и звоните 112']:k.slice(0,2)==='u:'?[delo(T.u[k.slice(2)]),'открыть страницу работы']:k==='drugoe'?['Поломки нет в списке?',NB?'что проверить самому':'что проверить и что сказать мастеру']:[T.s.filter(function(s){return s.i===k})[0].n,NB?'что проверить самому':'что проверить самому и кто поможет']}
function spis(){najd=isk(inp.value);akt=0;var z=najd.length?'':zhal(inp.value),q=nr(inp.value),n=z&&zhn(z);sp.innerHTML=najd.map(function(x,i){return '<li role="option" id="o'+i+'" data-i="'+i+'" aria-selected="'+(i===0)+'"><span>'+E(x.t)+'</span><small>'+E(x.s)+'</small></li>'}).join('')||(z?'<li role="option" data-zh="'+z+'" aria-selected="true"><span>'+E(n[0])+'</span><small>'+n[1]+'</small></li>':q.length>1?'<li role="option" aria-selected="false"><span>Не нашлось</span><small>'+(/\d+ ?км|мкад|ттк/.test(q)?'напишите ближайший район или метро':'попробуйте район, город или станцию метро')+'</small></li>':'');sp.hidden=!sp.innerHTML;inp.setAttribute('aria-expanded',!sp.hidden)}
function kzh(k){if(k==='gar')return;if(k.slice(0,2)==='u:'){var h=T.u[k.slice(2)].h;if(h)location.href=U(h);else{zakrSp();inp.blur();inp.value='';filtr(k.slice(2))}return}zakrSp();inp.blur();inp.value='';sluch(k)||(location.href=U('/')+'#slu-'+k)}
function zakrSp(){sp.hidden=true;inp.setAttribute('aria-expanded',false)}
function vzyat(x){if(!x)return;zakrSp();inp.blur();otkr(x.z,x.r,x.pl);inp.value=x.t}
function mesto(n){vzyat(isk(n)[0])}
inp.addEventListener('input',spis);inp.addEventListener('focus',function(){inp.select()});inp.addEventListener('blur',function(){setTimeout(zakrSp,160)});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var zh=$('[data-zh]',sp);if(!najd.length&&zh)return kzh(zh.dataset.zh);vzyat(najd[akt])}else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&najd.length){e.preventDefault();akt=(akt+(e.key==='ArrowDown'?1:najd.length-1))%najd.length;$$('li',sp).forEach(function(l,i){l.setAttribute('aria-selected',i===akt)});inp.setAttribute('aria-activedescendant','o'+akt)}});
sp.addEventListener('pointerdown',function(e){e.preventDefault()});sp.addEventListener('click',function(e){var zh=e.target.closest('[data-zh]');if(zh)return kzh(zh.dataset.zh);var l=e.target.closest('[data-i]');if(l)vzyat(najd[+l.dataset.i])});

/* ---------- «Что случилось?» ---------- */
function panel(i,gde){var s=T.s[i],sam=function(L){return '<ol class="sam">'+L.map(function(p,n){return '<li><b>'+(n+1)+'</b><span>'+E(p)+'</span></li>'}).join('')+'</ol>'};
  if(s.z){gde.innerHTML='<h3>Проверьте сами</h3>'+sam(s.p)+'<h3>Что сказать по телефону</h3>'+sam(s.z)+'<div class="kns"><button type="button" class="kn" data-d="filtr" data-u="any" data-t="g">'+ic('mesto')+'Выбрать место и мастера</button>'+(T.u.provodka.h?'<a class="kn b" href="'+U(T.u.provodka.h)+'">Подробно о проводке</a>':'')+'</div>';return}
  gde.innerHTML='<h3>Проверьте сами</h3>'+sam(s.p)+'<p class="vop">'+E(s.q)+'</p><div class="chs">'+s.a.map(function(a,n){return '<button type="button" class="ch" data-n="'+n+'" aria-pressed="false">'+E(a.n)+'</button>'}).join('')+'</div><div data-o aria-live="polite"></div>';
  $$('.chs .ch',gde).forEach(function(b){b.onclick=function(){var n=+b.dataset.n,a=s.a[n],u=T.u[a.u];S.sim=i;S.ans=n;
    $$('.chs .ch',gde).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $('[data-o]',gde).innerHTML='<div class="otv"><p>'+E(a.t)+'</p>'+(a.r?'<div class="kns"><a class="kn" href="'+U(a.r)+'">Что с этим делать</a><button type="button" class="kn b" data-d="filtr" data-u="'+a.u+'">Показать мастера на карте</button>':'<p class="mut">Нужная работа: <b style="color:var(--ink)">'+E(delo(u))+'</b></p><div class="kns"><button type="button" class="kn" data-d="filtr" data-u="'+a.u+'">Показать мастера на карте</button>')+(u.h&&!a.r&&a.u!==P0.u?'<a class="kn b" href="'+U(u.h)+'">Подробно об этой работе</a>':'')+'</div></div>'}})}
var slu=$('#slu')||document.createElement('div'),pan=document.createElement('div');pan.className='pan';
var SB=$$('button',slu);
/* открыть жалобу по имени: из поиска на карте и по ссылке /#slu-pech */
function sluch(k){var i=T.s.findIndex(function(s){return s.i===k}),b=SB[i];if(!b)return false;if(b.getAttribute('aria-expanded')!=='true')b.click();if(shir.matches)b.scrollIntoView({behavior:MYAG,block:'center'});return true}
if(!NB)SB.forEach(function(b,i){b.onclick=function(){var ot=b.getAttribute('aria-expanded')==='true';SB.forEach(function(x){x.setAttribute('aria-expanded',false)});pan.remove();S.sim=S.ans=null;if(ot)return;
  b.setAttribute('aria-expanded',true);S.sim=i;var l=b;SB.forEach(function(x){if(x.offsetTop===b.offsetTop)l=x});l.after(pan);pan.style.animation='none';void pan.offsetWidth;pan.style.animation='';panel(i,pan);
  if(!shir.matches)scrollBy({top:b.getBoundingClientRect().top-72,behavior:MYAG})}});

/* мастеров ещё нет: зоны по очереди загораются и гаснут, видно, что на них можно нажать */
function volna(){if(tiho||LG||S.z)return;var g=ID.slice().reverse();g.forEach(function(z,i){ziv(z,1,0,i*70)});setTimeout(function(){if(!S.z)g.forEach(function(z,i){ziv(z,0,.07,i*45)})},1900+g.length*30)}

/* ---------- запуск ---------- */
$('#karta').classList.toggle('nv',NV);
var hs=/^#slu-([a-z]+)$/.exec(location.hash);if(hs)setTimeout(function(){sluch(hs[1])},60);
var key=$('#key');if(key){S.sim=T.s.findIndex(function(s){return s.i===key.dataset.sim});panel(S.sim,key)}
vkladki();kartochka();kam();$('#naz').hidden=true;
$$('.vid button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===S.v)});
var vidno=false,sm=new IntersectionObserver(function(x){if(!x[x.length-1].isIntersecting||vidno)return;vidno=true;sm.disconnect();var v=S.v;gruz();gruz0[v].g.then(function(){kam();setTimeout(function(){okno.classList.add('got')},400)});
  gruz0.g.then(function(){karta(1);if(NV)volna();if(P0.z&&!S.z)setTimeout(function(){if(!S.z&&!S.ot){S.z=P0.z;vse()}},tiho?0:1500)})},{threshold:.18});sm.observe(okno);
new IntersectionObserver(function(x){document.body.classList.toggle('kv',x[x.length-1].isIntersecting)},{threshold:.25}).observe(okno);
/* картинки карты грузим заранее, когда до неё остаётся полэкрана */
new IntersectionObserver(function(x,o){if(x.some(function(q){return q.isIntersecting})){o.disconnect();gruz()}},{rootMargin:'420px 0px'}).observe(okno);
var po='';new ResizeObserver(function(){var w=okno.clientWidth+'x'+okno.clientHeight;if(w!==po){po=w;kam();if(gruz0&&vidno){dugi(0);metki()}}}).observe(okno);
inp.addEventListener('focus',function(){MS.pech=1;MS.vb()});inp.addEventListener('blur',function(){MS.pech=0;MS.vb()});
window.__msk={S:S,otkr:otkr,mesto:mesto,isk:isk,ID:ID};
}
/* идёт вступление — карта начнёт работать, когда откроется страница: первый кадр не ждёт */
if(document.documentElement.classList.contains('vk'))addEventListener('msk-otkryt',pusk,{once:true});else pusk()})();
