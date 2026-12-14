/* riesgo_card.js (01/12/2026) - Fondo de riesgo: plata real en Interactive Brokers, apuestas chicas a largo plazo.
   Lee riesgo_data.json (lo carga Claude desde el conector de IB). Suma al Total. Pensado para celular. */
(function(){
  var R=null, sig="";
  var $=function(i){return document.getElementById(i);};
  var fU=function(n){return (n<0?"-":"")+"$"+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});};
  var row=function(a,b){return '<div class="row"><span class="lbl">'+a+'</span><span class="mono">'+b+'</span></div>';};
  var card=function(t,e,id){return '<div class="card" style="margin-bottom:18px"><div class="head"><span class="title">'+t+'</span><span class="eyebrow">'+e+'</span></div><div class="body" id="'+id+'"></div></div>';};
  function ensure(){
    if($("riesgoSec")) return true;
    var ret=$("retiroSec"); if(!ret||!ret.parentNode) return false;
    var w=document.createElement("div"); w.id="riesgoSec";
    w.innerHTML='<section class="hero" style="border-color:rgba(230,170,80,.45)"><div><div class="eyebrow">Balance (USD) &middot; Fondo de riesgo &middot; Interactive Brokers</div>'
      +'<div class="pnl-val mono" id="rieBal">&mdash;</div><div class="pnl-sub" id="rieSub"></div></div>'
      +'<div class="hero-stats"><div class="stat"><div class="k">Para comprar</div><div class="v mono" id="rieCash" style="font-size:1.3em">&mdash;</div></div>'
      +'<div class="stat"><div class="k">Aporte</div><div class="v mono" id="rieAp">&mdash;</div></div></div></section>'
      +card("Monitor","lo que se sigue todos los d&iacute;as","rieMon")+card("Posiciones del fondo","marcador contra el &iacute;ndice","riePos")+card("En la mira","sin comprar todav&iacute;a","rieMira")
      +card("Niveles de riesgo","c&oacute;mo se reparte el aporte","rieNiv")+card("Reglas","fijadas el 01/12/2026","rieReg")+card("Herencia","compras viejas &middot; no cuentan","rieHer");
    ret.parentNode.insertBefore(w,ret.nextSibling); return true;
  }
  // 13/12/2026: Monitor (monitor_data.json, VM playbook/monitor.py): que se sigue, proximos balances, ultimos analizados, tareas.
  var MO=null, msig="";
  function dm(f){return f?f.slice(8,10)+"/"+f.slice(5,7)+(f.length>10?" "+f.slice(11,16):""):"&mdash;";}
  function renderMon(){
    if(!MO||!$("rieMon")) return; var s=JSON.stringify(MO); if(msig===s) return; msig=s;
    var sub=function(t){return '<div style="padding:12px 0 4px;color:var(--muted);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase">'+t+'</div>';};
    var h=sub("La cadena del c&oacute;mputo");
    h+=(MO.cadena||[]).map(function(e){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+e.eslabon+'</b><br><span style="color:var(--faint);font-size:12.5px;line-height:1.5">'+e.items.map(function(i){return i.n;}).join(" &middot; ")+'</span></span></div>';}).join("");
    h+=sub("Pr&oacute;ximos balances");
    h+=(MO.proximos||[]).length?MO.proximos.map(function(p){return row('<b style="color:var(--ink)">'+p.t+'</b> <span style="color:var(--faint)">&middot; '+(p.momento||"")+'</span>',dm(p.fecha));}).join(""):'<div class="row"><span class="lbl">Ninguno cargado.</span></div>';
    h+=sub("&Uacute;ltimos balances analizados");
    h+=(MO.balances||[]).length?MO.balances.map(function(b){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+(b.t||"")+'</b> <span style="color:var(--faint)">&middot; '+dm(b.fecha)+'</span><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+b.titulo+'</span></span></div>';}).join(""):'<div class="row"><span class="lbl">Todav&iacute;a ninguno.</span></div>';
    h+=sub("Qu&eacute; corre solo");
    h+=(MO.tareas||[]).map(function(t){return '<div class="row"><span class="lbl">'+t.n+'<br><span style="color:var(--faint);font-size:12.5px">'+t.cuando+'</span></span><span class="mono" style="font-size:12px;color:var(--faint)">'+(t.ultima?"&uacute;ltima "+dm(t.ultima):"")+'</span></div>';}).join("");
    h+='<div class="row"><span class="lbl" style="color:var(--faint)">Para preguntar por cualquiera de estas empresas, us&aacute; el chat (bot&oacute;n verde, abajo a la derecha).</span></div>';
    $("rieMon").innerHTML=h;
  }
  function loadMon(){return fetch("./monitor_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)MO=j;}).catch(function(){});}
  loadMon().then(function(){setTimeout(renderMon,900);}); setInterval(function(){loadMon().then(renderMon);},300000); setInterval(renderMon,3000);
  function render(){
    if(!R||!ensure()) return; var s=JSON.stringify(R); if(sig===s) return; sig=s;
    $("rieBal").textContent=fU(R.saldo_usd);
    $("rieSub").textContent="Apuestas chicas a muchos años. Vos aprobás cada compra en la app de IB. Al "+R.actualizado.split("-").reverse().join("/")+".";
    $("rieCash").innerHTML=fU(R.efectivo_usd)+(R.en_camino_usd?' <span style="font-size:.6em;color:var(--faint)">+ '+fU(R.en_camino_usd)+' en camino</span>':'');
    $("rieAp").textContent=fU(R.aporte_mensual_usd)+"/mes";
    var P=R.posiciones||[], M=R.marcador||{};
    $("riePos").innerHTML=P.length?(P.map(function(p){var g=p.vale_usd-p.puesto_usd;return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+p.a+'</b> <span style="color:var(--faint)">&middot; '+p.nivel+' &middot; puesto '+fU(p.puesto_usd)+'</span><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+(p.tesis||"")+'</span></span><span class="mono">'+fU(p.vale_usd)+'<br><span style="font-size:.85em;color:'+(g>=0?"var(--jade)":"var(--clay)")+'">'+(g>=0?"+":"")+fU(g)+'</span></span></div>';}).join("")
        +row("Puesto en total",fU(M.puesto_usd||0))+row("Vale hoy",fU(M.vale_usd||0))+row("Si hubieras comprado el &iacute;ndice",fU(M.indice_usd||0)))
      :'<div class="row"><span class="lbl">Todav&iacute;a no hay compras del fondo. '+(R.proxima||"")+'</span></div>';
    var L=R.en_la_mira||[];
    $("rieMira").innerHTML=L.length?L.map(function(x){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+x.a+'</b> <span style="color:var(--faint)">&middot; '+(x.nivel||"")+'</span><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+(x.por||"")+'</span></span></div>';}).join(""):'<div class="row"><span class="lbl">Sin candidatas cargadas todav&iacute;a.</span></div>';
    if(R.en_la_mira_nota&&L.length) $("rieMira").innerHTML+='<div class="row"><span class="lbl" style="color:var(--faint)">'+R.en_la_mira_nota+'</span></div>';
    $("rieNiv").innerHTML=(R.niveles||[]).map(function(n){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+n.n+'</b><br><span style="color:var(--faint);font-size:12.5px;line-height:1.45">'+n.d+'</span></span><span class="mono">'+fU(n.usd_mes)+'/mes</span></div>';}).join("")
      +'<div class="row"><span class="lbl" style="color:var(--faint)">Las empresas ya instaladas van en la convicci&oacute;n del Retiro, no ac&aacute;. Env&iacute;o a IB: '+(R.fondeo||"")+'.</span></div>';
    $("rieReg").innerHTML=(R.reglas||[]).map(function(t,i){return '<div class="row"><span class="lbl"><b style="color:var(--ink)">'+(i+1)+'.</b> '+t+'</span></div>';}).join("");
    var H=R.herencia||[], th=0, tc=0;
    $("rieHer").innerHTML=H.map(function(h){th+=h.vale_usd;tc+=h.costo_usd;var g=h.vale_usd-h.costo_usd;return row('<b style="color:var(--ink)">'+h.a+'</b> <span style="color:var(--faint)">&middot; '+h.n+'</span>',fU(h.vale_usd)+' <span style="font-size:.85em;color:var(--clay)">'+fU(g)+'</span>');}).join("")
      +row("Total herencia",fU(th))+'<div class="row"><span class="lbl" style="color:var(--faint)">'+(R.herencia_nota||"")+'</span></div>';
  }
  function load(){ fetch("./riesgo_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j){R=j;render();}}).catch(function(){}); }
  load(); setInterval(render,1500); setInterval(load,120000);
})();
