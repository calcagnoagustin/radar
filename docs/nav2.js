/* nav2.js (25/12/2026, pedido de Agus) - Menu de arriba.
   Principal (grande): Real / Gastos / Perspectiva.  Por fuera (chico): Monitor / Playbook / Simulaciones (+ boton de moneda).
   No toca la logica de vision_ui.js ni monitor_view.js: reusa sus botones, que quedan ocultos. Cargar al final. */
(function(){
  var GASTOS="https://vm.semillaredes.com/finanzas/";
  var st=document.createElement("style");
  st.textContent=[
    '#pvHead .pvRow{flex-wrap:wrap!important;row-gap:10px}',
    '#pvTabs{order:3;flex:1 0 100%;display:grid!important;grid-template-columns:repeat(3,1fr);gap:4px!important;padding:5px!important;border-radius:18px!important;box-sizing:border-box;min-width:0}',
    '#pvTabs button{flex-direction:column!important;justify-content:center;align-items:center;gap:4px!important;padding:11px 2px 10px!important;font-size:15px!important;border-radius:13px!important;min-width:0;white-space:nowrap}',
    '#pvTabs button small{font-size:10.5px;font-weight:500;letter-spacing:.02em;opacity:.7}',
    '#pvTabs button.on{background:#c5e86c!important;color:#0d1512!important}',
    '#pvTabs .pvDot{display:none!important}',
    '#pvTabs button[data-v="monitor"],#pvTabs button[data-go],#pvTabs button[data-v="lab"]{display:none!important}',
    '#pvSec{order:1;flex:none;display:flex;gap:5px;flex-wrap:nowrap;margin-left:auto}',
    '#pvSec button{appearance:none;border:1px solid var(--hair);background:transparent;color:var(--muted);font:600 12.5px/1 "Space Grotesk",system-ui,sans-serif;padding:8px 11px;border-radius:999px;cursor:pointer;white-space:nowrap}',
    '#pvSec button.on{border-color:#c5e86c;color:var(--ink)}',
    '@media(max-width:400px){#pvTabs button{font-size:14px!important}#pvBrand .pvEye{display:block!important}#pvSec button{padding:7px 8px;font-size:11.5px}#pvBrand .pvEye{display:none!important}#pvBrand svg{width:32px!important;height:32px!important}#pvBrand{gap:8px!important}}',
    '#perspSec{display:none}',
    'body[data-vista="persp"] #perspSec{display:block}',
    'body[data-vista="persp"]>*:not(#pvHead):not(#perspSec):not(#pvSplash):not(#pvGate):not([id^="rc"]):not(script):not(style){display:none!important}'
  ].join("");
  document.head.appendChild(st);
  var $=function(i){return document.getElementById(i);};
  var TXT={portfolio:["Real","lo que tengo"],persp:["Perspectiva","lo que viene"]};
  function vista(){return document.body.getAttribute("data-vista");}
  function playbook(){
    var f=$("rcFab"), box=$("rcBox"); if(f&&!(box&&box.offsetHeight)) f.click();
    setTimeout(function(){ var b=document.querySelector('#rcHead button[data-t="pb"]'); if(b) b.click(); },250);
  }
  function arreglar(){
    var t=$("pvTabs"); if(!t) return;
    if(!$("perspSec")){var w=document.createElement("div"); w.id="perspSec"; document.body.appendChild(w);}
    var real=t.querySelector('button[data-v="portfolio"]');
    if(!t.querySelector('button[data-n="gastos"]')){
      var g=document.createElement("button"); g.setAttribute("data-n","gastos"); g.setAttribute("role","tab"); g.innerHTML="Gastos<small>lo que sale</small>";
      g.addEventListener("click",function(e){ e.preventDefault(); e.stopPropagation(); location.href=GASTOS; },true);
      t.insertBefore(g,real?real.nextSibling:null);
    }
    if(!t.querySelector('button[data-v="persp"]')){
      var b=document.createElement("button"); b.setAttribute("data-v","persp"); b.setAttribute("role","tab");
      t.insertBefore(b,t.querySelector('button[data-n="gastos"]').nextSibling);
    }
    Object.keys(TXT).forEach(function(k){var b=t.querySelector('button[data-v="'+k+'"]'); if(b&&!b.getAttribute("data-n2")){b.setAttribute("data-n2","1"); b.innerHTML=TXT[k][0]+"<small>"+TXT[k][1]+"</small>";}});
    var row=document.querySelector("#pvHead .pvRow");
    if(row&&!$("pvSec")){
      var s=document.createElement("div"); s.id="pvSec";
      s.innerHTML='<button data-s="monitor">Monitor</button><button data-s="pb" data-v="pb">Playbook</button><button data-s="lab">Simulaciones</button>';
      row.insertBefore(s,t);
      s.addEventListener("click",function(e){
        var b=e.target.closest("button[data-s]"); if(!b) return; var k=b.getAttribute("data-s");
        if(k==="pb"){ setTimeout(marcar,0); return; }
        e.preventDefault(); e.stopPropagation();
        var o=t.querySelector('button[data-v="'+k+'"]'); if(o) o.click();
        setTimeout(marcar,0);
      });
    }
    marcar();
  }
  function marcar(){
    var v=vista();
    ["monitor","lab","pb"].forEach(function(k){ var m=document.querySelector('#pvSec button[data-s="'+k+'"]'); if(m) m.classList.toggle("on",v===k); });
    var p=document.querySelector('#pvTabs button[data-v="persp"]'); if(p){p.classList.toggle("on",v==="persp"); p.setAttribute("aria-selected",v==="persp");}
  }
  if(location.hash==="#perspectiva"){document.body.setAttribute("data-vista","persp");}
  arreglar(); var n=0, iv=setInterval(function(){arreglar(); if(++n>40){clearInterval(iv); setInterval(arreglar,3000);}},300);
  document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#pvHead")) setTimeout(marcar,0);});
})();
