/* Список случаев: отбор по симптому и месту. Без скрипта видны все. */
(function(){'use strict';var o=document.querySelector('.sk-o');if(!o)return;var S=[].slice.call(o.querySelectorAll('select')),L=[].slice.call(document.querySelectorAll('.sks .sk')),n=document.querySelector('.sk-n'),pusto=document.querySelector('.sk-0');
function otbor(){var k=0;L.forEach(function(e){var da=S.every(function(s){return !s.value||e.dataset[s.name]===s.value});e.hidden=!da;k+=da});n.textContent=k===L.length?'Всего случаев: '+k:'Показано '+k+' из '+L.length;pusto.hidden=!!k}
o.hidden=false;o.addEventListener('change',otbor);addEventListener('pageshow',otbor);otbor()})();
