/* nav2.js (25/12/2026, pedido de Agus) - Botones de arriba mas claros:
   tres vistas grandes (Real / Simulaciones / Perspectiva) y dos accesos chicos (Monitor, Gastos).
   No toca la logica de vision_ui.js ni monitor_view.js: reusa sus botones. Cargar al final. */
(function(){
  var st=document.createElement("style");
  st.textContent=[
    '#pvHead .pvRow{flex-wrap:wrap!important;row-gap:12px}',
    '#pvSec{display:flex;gap:6px;flex:none}',
    '#pvSec button{appearance:none;border:1px solid var(--hair);background:transparent;color:var(--muted);font:600 12.5px/1 "Space Grotesk",system-ui,sans-serif;padding:9px 13px;border-radius:999px;cursor:pointer}',
    '#pvSec button.on{border-color:var(--jade);color:var(--ink)}',
    '#pvTabs{order:3;flex:1 0 100%;display:grid!important;grid-template-columns:repeat(3,1fr);gap:4px!important;padding:5px!important;border-radius:18px!important;box-sizing:border-box;min-width:0}',
    '#pvTabs button{flex-direction:column!important;justify-content:center;align-items:center;gap:4px!important;padding:11px 2px 10px!important;font-size:15px!important;border-radius:13px!important;min-width:0;white-space:nowrap}',
    '#pvTabs button small{font-size:10.5px;font-weight:500;letter-spacing:.02em;opacity:.7}',
    '#pvTabs button.on{background:#c5e86c!important;color:#0d1512!important}',
    '#pvTabs .pvDot{display:none!important}',
    '#pvTabs button[data-v="monitor"],#pvTabs button[data-go]{display:none!important}',
    '@media(max-width:400px){#pvTabs button{font-size:14px!important}#pvBrand .pvEye{display:block!important}}',
    '#perspSec{display:none}',
    'body[data-vista="persp"] #perspSec{display:block}',
    'body[data-vista="persp"]>*:not(#pvHead):not(#perspSec):not(#pvSplash):not(#pvGate):not([id^="rc"]):not(script):not(style){display:none!important}'
  ].join("");
  document.head.appendChild(st);
  var $=function(i){return document.getElementById(i);};
  var TXT={portfolio:["Real","lo que tengo"],lab:["Simulaciones","pruebas"],persp:["Perspectiva","lo que viene"]};
  function vista(){return document.body.getAttribute("data-vista");}
  function arreglar(){
    var t=$("pvTabs"); if(!t) return;
    if(!$("perspSec")){var w=document.createElement("div"); w.id="perspSec"; document.body.appendChild(w);}
    if(!t.querySelector('button[data-v="persp"]')){
      var b=document.createElement("button"); b.setAttribute("data-v","persp"); b.setAttribute("role","tab");
      var lab=t.querySelector('button[data-v="lab"]'); t.insertBefore(b,lab?lab.nextSibling:null);
    }
    Object.keys(TXT).forEach(function(k){var b=t.querySelector('button[data-v="'+k+'"]'); if(b&&!b.getAttribute("data-n2")){b.setAttribute("data-n2","1"); b.innerHTML=TXT[k][0]+"<small>"+TXT[k][1]+"</small>";}});
    var row=document.querySelector("#pvHead .pvRow");
    if(row&&!$("pvSec")){
      var s=document.createElement("div"); s.id="pvSec";
      s.innerHTML='<button data-s="monitor">Monitor</button><button data-s="gastos">Gastos</button>';
      row.insertBefore(s,t);
      s.addEventListener("click",function(e){
        var b=e.target.closest("button"); if(!b) return; e.preventDefault(); e.stopPropagation();
        var o=t.querySelector(b.getAttribute("data-s")==="monitor"?'button[data-v="monitor"]':'button[data-go]');
        if(o) o.click(); else if(b.getAttribute("data-s")==="gastos") location.href="https://vm.semillaredes.com/finanzas/";
        setTimeout(marcar,0);
      });
    }
    marcar();
  }
  function marcar(){
    var v=vista(), m=document.querySelector('#pvSec button[data-s="monitor"]'); if(m) m.classList.toggle("on",v==="monitor");
    var p=document.querySelector('#pvTabs button[data-v="persp"]'); if(p){p.classList.toggle("on",v==="persp"); p.setAttribute("aria-selected",v==="persp");}
  }
  if(location.hash==="#perspectiva"){document.body.setAttribute("data-vista","persp");}
  arreglar(); var n=0, iv=setInterval(function(){arreglar(); if(++n>40){clearInterval(iv); setInterval(arreglar,3000);}},300);
  document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#pvHead")) setTimeout(marcar,0);});
})();
