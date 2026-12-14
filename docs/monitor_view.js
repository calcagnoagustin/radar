/* monitor_view.js (13/12/2026, pedido de Agus: "monitor que sea otro boton como portfolio y laboratorio";
   el Portfolio queda simple). Tercera vista: suma el boton "Monitor" a la cabecera de vision_ui.js y muestra
   monitor_data.json (VM playbook/monitor.py): que se sigue, proximos balances, ultimos analizados, en la mira y que corre solo.
   Cargar DESPUES de vision_ui.js. No toca las otras vistas. */
(function(){
  var M=null, sig="";
  var $=function(i){return document.getElementById(i);};
  var fA=function(n){return "ARS "+Math.round(n).toLocaleString("es-AR");};
  var dm=function(f){return f?f.slice(8,10)+"/"+f.slice(5,7)+(f.length>10?" "+f.slice(11,16):""):"";};
  var st=document.createElement("style");
  st.textContent=[
    '#monitorSec{display:none}',
    'body[data-vista="monitor"] #monitorSec{display:block}',
    'body[data-vista="monitor"]>*:not(#pvHead):not(#monitorSec):not(#pvSplash):not([id^="rc"]):not(script):not(style){display:none!important}',
    '@media(max-width:560px){#pvTabs button{padding:9px 9px!important;font-size:12px!important;gap:0!important}#pvTabs .pvDot{display:none!important}#pvBrand{gap:9px!important}}',
    '@media(max-width:400px){#pvBrand .pvEye{display:none}#pvBrand .pvName{font-size:17px!important}#pvTabs button{padding:8px 8px!important;font-size:11.5px!important}}'
  ].join("");
  document.head.appendChild(st);
  function vistaActual(){ return document.body.getAttribute("data-vista"); }
  function boton(){
    var t=$("pvTabs"); if(!t) return false; if(t.querySelector('button[data-v="monitor"]')) return true;
    var b=document.createElement("button"); b.setAttribute("data-v","monitor"); b.setAttribute("role","tab"); b.innerHTML='<span class="pvDot"></span>Monitor';
    t.appendChild(b); marcar(); return true;
  }
  function marcar(){ var b=document.querySelector('#pvTabs button[data-v="monitor"]'); if(b){ var on=vistaActual()==="monitor"; b.classList.toggle("on",on); b.setAttribute("aria-selected",on); } }
  function ensure(){
    if($("monitorSec")) return true;
    var w=document.createElement("div"); w.id="monitorSec";
    var card=function(t,e,id){return '<div class="card" style="margin-bottom:18px"><div class="head"><span class="title">'+t+'</span><span class="eyebrow">'+e+'</span></div><div class="body" id="'+id+'"></div></div>';};
    w.innerHTML='<section class="hero" style="border-color:rgba(191,215,141,.45)"><div><div class="eyebrow">Monitor</div><div class="pnl-val" style="font-size:1.7em;line-height:1.15">Lo que se sigue todos los d&iacute;as</div><div class="pnl-sub" id="monSub"></div></div></section>'
      +card("Pr&oacute;ximos balances","lo que viene","monProx")
      +card("&Uacute;ltimos balances","ya analizados","monBal")
      +card("En la mira &middot; Retiro","con CEDEAR, por Inviu","monRet")
      +card("En la mira &middot; Fondo de riesgo","sin CEDEAR, por Interactive Brokers","monRie")
      +card("La cadena del c&oacute;mputo","energ&iacute;a, chips, datacenters, IA","monCad")
      +card("Qu&eacute; corre solo","tareas programadas","monTar");
    document.body.appendChild(w); return true;
  }
  function vacio(t){return '<div class="row"><span class="lbl">'+t+'</span></div>';}
  function render(){
    boton(); marcar();
    if(!M||!ensure()) return; var s=JSON.stringify(M); if(sig===s) return; sig=s;
    $("monSub").textContent="Actualizado "+dm(M.generado)+" · para preguntar por cualquiera, usá el chat (botón verde)";
    $("monProx").innerHTML=(M.proximos||[]).length?M.proximos.map(function(p){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+p.t+'</b> <span style="color:var(--faint)">&middot; '+(p.momento||"")+'</span></span><span class="mono">'+dm(p.fecha)+'</span></div>';}).join(""):vacio("Ninguno cargado.");
    $("monBal").innerHTML=(M.balances||[]).length?M.balances.map(function(b){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+(b.t||"")+'</b> <span style="color:var(--faint)">&middot; '+dm(b.fecha)+'</span><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+b.titulo+'</span></span></div>';}).join(""):vacio("Todav&iacute;a ninguno.");
    var mr=M.mira_retiro||{};
    $("monRet").innerHTML=((mr.items||[]).length?mr.items.map(function(i){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+i.t+'</b> <span style="color:var(--faint)">&middot; '+i.n+'</span><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+i.d+(i.caida_12m!=null?' Peor ca&iacute;da del &uacute;ltimo a&ntilde;o: '+i.caida_12m+'%.':'')+'</span></span><span class="mono" style="white-space:nowrap">'+(i.precio_ars?fA(i.precio_ars):'')+'</span></div>';}).join(""):vacio("Nada cargado."))
      +(mr.nota?'<div class="note" style="margin-top:10px">'+mr.nota+'</div>':'');
    var mg=M.mira_riesgo||{};
    $("monRie").innerHTML=((mg.items||[]).length?mg.items.map(function(x){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+x.a+'</b> <span style="color:var(--faint)">&middot; '+(x.nivel||"")+'</span><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+(x.por||"")+'</span></span></div>';}).join(""):vacio("Nada cargado."))
      +(mg.nota?'<div class="note" style="margin-top:10px">'+mg.nota+'</div>':'');
    $("monCad").innerHTML=(M.cadena||[]).map(function(e){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+e.eslabon+'</b><br><span style="color:var(--faint);font-size:12.5px;line-height:1.5">'+e.items.map(function(i){return i.n;}).join(" &middot; ")+'</span></span></div>';}).join("");
    $("monTar").innerHTML=(M.tareas||[]).map(function(t){return '<div class="row"><span class="lbl">'+t.n+'<br><span style="color:var(--faint);font-size:12.5px">'+t.cuando+'</span></span><span class="mono" style="font-size:12px;color:var(--faint);white-space:nowrap">'+(t.ultima?dm(t.ultima):"")+'</span></div>';}).join("");
  }
  function load(){return fetch("./monitor_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)M=j;}).catch(function(){});}
  if(location.hash==="#monitor"){ document.body.setAttribute("data-vista","monitor"); try{localStorage.setItem("pv_vista","monitor");}catch(e){} }
  window.addEventListener("hashchange",function(){ if(location.hash==="#monitor"){ var b=document.querySelector('#pvTabs button[data-v="monitor"]'); if(b) b.click(); } });
  document.addEventListener("click",function(e){ if(e.target.closest&&e.target.closest("#pvTabs")) setTimeout(marcar,0); });
  ensure(); boton();
  load().then(render); setInterval(function(){load().then(render);},300000); setInterval(render,2000);
})();
