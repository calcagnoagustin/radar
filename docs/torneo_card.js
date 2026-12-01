/* Radar - Torneo de acciones de Binance (01/12/2026). Lee docs/torneo_data.json. PAPER. Solo lectura.
   Cada bot = una regla x una accion, con USD 1.000 simulados. Pensado para celular. */
(function(){
  if (document.getElementById("torneoRadar")) return;
  var st=document.createElement("style");
  st.textContent=[
    '#torneoRadar .lab-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;align-items:start}',
    '#torneoRadar .tr{padding:11px 0;border-bottom:1px solid rgba(255,255,255,.06)}',
    '#torneoRadar .tr:last-child{border-bottom:0}',
    '#torneoRadar .tn{font-size:14px;line-height:1.35}',
    '#torneoRadar .tn b{font-weight:600}',
    '#torneoRadar .tn small{opacity:.55;font-size:11px;letter-spacing:.06em;text-transform:uppercase;margin-right:6px}',
    '#torneoRadar .tm{display:flex;gap:6px;margin-top:7px}',
    '#torneoRadar .tm span{flex:1;font-size:11px;opacity:.6;line-height:1.35}',
    '#torneoRadar .tm b{display:block;font-size:14.5px;opacity:1;font-weight:500;font-family:"IBM Plex Mono",ui-monospace,monospace}',
    '#torneoRadar .up{color:#BFD78D}#torneoRadar .dn{color:#D9967E}',
    '#torneoRadar .mas{margin-top:10px;font-size:12.5px;opacity:.7;cursor:pointer;text-decoration:underline}'
  ].join("");
  document.head.appendChild(st);
  var h=document.createElement("div"); h.id="torneoRadar"; h.className="labsec";
  var card=function(id,t,e){return '<div class="card"><div class="head"><span class="title">'+t+'</span><span class="eyebrow">'+e+'</span></div><div class="body" id="'+id+'"></div></div>'};
  h.innerHTML='<hr class="gan-sep"><div class="gan-head"><div class="brand"><h1>Radar - Torneo</h1><div class="sub">Acciones de Binance &middot; muchas reglas a la vez &middot; se queda lo que funciona</div></div>'+
    '<div style="display:flex;align-items:center;gap:14px"><span class="badge dry">PAPER</span><div class="pulse"><span class="dot"></span><span id="torFresh">&mdash;</span></div></div></div>'+
    '<span id="torneoBal" style="display:none"></span><span id="torneoPnl" style="display:none"></span>'+
    '<div class="lab-grid">'+card("torResumen","C&oacute;mo va","desde el 01/12/2026")+card("torReglas","Reglas, de mejor a peor","mediana de todas las acciones")+card("torTop","Mejores bots","clasificaci&oacute;n &middot; sin confirmar")+card("torAp","Apalancados e inversos","grupo aparte &middot; solo paper")+'</div>';
  var foot=document.querySelector("footer");
  if(foot&&foot.parentNode) foot.parentNode.insertBefore(h,foot); else document.body.appendChild(h);
  var $=function(i){return document.getElementById(i)};
  var pc=function(v,d){ if(v==null) return '<b>&mdash;</b>'; return '<b class="'+(v>0?"up":(v<0?"dn":""))+'">'+(v>0?"+":"")+v.toFixed(d==null?1:d)+'%</b>'; };
  var kv=function(k,v){return '<div class="kv"><span class="lbl">'+k+'</span><span>'+v+'</span></div>'};
  var FAM={noche:"Noche",ruptura:"Ruptura",salto:"Salto",intradia:"Intrad&iacute;a",encendido:"Encendido",baja:"Baja",rebote:"Rebote","dos caras":"Dos caras"};
  function fila(x){
    return '<div class="tr"><div class="tn"><small>'+(FAM[x.f]||x.f)+'</small><b>'+x.v+'</b></div><div class="tm">'+
      '<span>En vivo'+pc(x.vivo_ret,2)+'</span>'+
      '<span>Jun-nov en Binance'+pc(x.bn_ret)+(x.bn_pos!=null?x.bn_pos+'% en verde':'')+'</span>'+
      '<span>2021-26 por a&ntilde;o'+pc(x.hist_anual)+(x.hist_pos!=null?x.hist_pos+'% en verde':'sin historia')+'</span></div></div>';
  }
  function filaBot(x){
    return '<div class="tr"><div class="tn"><small>'+x.a+'</small><b>'+(FAM[x.f]||x.f)+'</b> &middot; '+x.v+'</div><div class="tm">'+
      '<span>En vivo'+pc(x.vivo_ret,2)+'</span>'+
      '<span>Jun-nov en Binance'+pc(x.bn_ret)+x.bn_n+' operaciones</span>'+
      '<span>2021-26 por a&ntilde;o'+pc(x.hist_anual)+'</span></div></div>';
  }
  fetch("./torneo_data.json?ts="+Date.now()).then(function(r){return r.json()}).then(function(d){
    $("torFresh").textContent="torneo: "+(d.generated_at||"").replace("T"," ").replace("Z"," UTC");
    var eq=d.equity_promedio||1000, pn=eq-1000;
    $("torneoBal").textContent="$"+eq.toFixed(2);
    $("torneoPnl").textContent=(pn<0?"-":"")+"$"+Math.abs(pn).toFixed(2)+" ("+(pn>=0?"+":"")+(pn/10).toFixed(2)+"%)";
    var vivo=d.vivo_dias>0;
    var r=kv("Bots corriendo",d.bots+" &middot; "+d.reglas+" reglas, "+d.activos+" acciones")+
      kv("Ruedas en vivo",vivo?d.vivo_dias:"empieza con la rueda del 01/12")+
      kv("Resultado promedio por bot",vivo?("$"+eq.toFixed(2)+" de $1.000"):"&mdash;")+
      kv("Bots en positivo",vivo&&d.vivo_en_positivo!=null?d.vivo_en_positivo+"%":"&mdash;")+
      kv("&Uacute;ltima rueda cargada",(d.ult_rueda_binance||"").split("-").reverse().join("/"));
    var c=(d.control||[]).filter(function(x){return x.v.indexOf("mantener")>=0})[0];
    if(c) r+=kv("Vara: comprar y no tocar",'jun-nov '+(c.bn_ret>0?"+":"")+c.bn_ret+'% &middot; 2021-26 '+(c.hist_anual>0?"+":"")+c.hist_anual+'%/a&ntilde;o');
    r+='<div class="hint">Cada bot es una regla aplicada a una acci&oacute;n, con $1.000 de mentira y el costo real de operar. Dos etapas: primero se clasifica con la historia; despu&eacute;s cuenta solo lo que pase <b>en vivo</b> desde el 01/12, que es un per&iacute;odo que no se us&oacute; para elegir nada. Con tantos bots, algunos van a verse bien por pura suerte: por eso se mira que la regla funcione en muchas acciones, no en una.</div>';
    if(d.errores&&d.errores.length) r+='<div class="hint" style="color:#D9967E">errores: '+d.errores.join(" | ")+'</div>';
    $("torResumen").innerHTML=r;
    var t=(d.tabla||[]), n0=8;
    $("torReglas").innerHTML=t.slice(0,n0).map(fila).join("")+(t.length>n0?'<div id="torMasR" style="display:none">'+t.slice(n0).map(fila).join("")+'</div><div class="mas" id="torBtnR">ver las '+t.length+' reglas</div>':'')+
      '<div class="hint">Noche: compra al cierre de Nueva York y vende en la apertura. Ruptura: entra cuando rompe m&aacute;ximos y sale con un stop que va subiendo. Salto: entra despu&eacute;s de una suba fuerte con volumen. Intrad&iacute;a: rompe el rango del arranque de la rueda. Encendido: adentro solo con la tendencia prendida. Rebote: compra despu&eacute;s de una ca&iacute;da fuerte. Los ETFs 2x/3x y los inversos van en un grupo aparte, abajo.</div>';
    var b=$("torBtnR"); if(b) b.onclick=function(){$("torMasR").style.display="block";b.style.display="none";};
    var top=(vivo&&d.top_vivo&&d.top_vivo.length)?d.top_vivo:(d.top||[]);
    $("torTop").innerHTML=top.slice(0,10).map(filaBot).join("")+'<div class="hint">'+(vivo?"Ordenados por resultado en vivo.":"Todav&iacute;a no hay ruedas en vivo: esta lista sale de la historia y sirve solo para saber a qui&eacute;n mirar.")+' Ninguno pasa a plata real sin confirmarse en vivo.</div>';
    var ap=d.apalancados;
    if(ap&&ap.tabla){
      var a=ap.tabla, m0=5, vv=d.vivo_dias>0, ta=(vv&&ap.top_vivo&&ap.top_vivo.length)?ap.top_vivo:(ap.top||[]);
      $("torAp").innerHTML=kv("Bots",ap.bots+" &middot; "+(ap.activos||[]).join(", "))+kv("Resultado promedio por bot",vv?("$"+ap.equity_promedio.toFixed(2)+" de $1.000"):"&mdash;")+
        '<div class="hint" style="margin-bottom:6px">Tu regla es no apalancarse con plata real. Estos bots usan ETFs 2x/3x e inversos (apuestan a la baja) y corren <b>solo en paper</b>, para tener el dato. No entran en el promedio ni en el ranking de arriba.</div>'+
        a.slice(0,m0).map(fila).join("")+(a.length>m0?'<div id="torMasA" style="display:none">'+a.slice(m0).map(fila).join("")+'</div><div class="mas" id="torBtnA">ver las '+a.length+' reglas</div>':'')+
        (ta.length?'<div class="hint" style="margin-top:14px">Mejores bots del grupo:</div>'+ta.slice(0,5).map(filaBot).join(""):'')+
        '<div class="hint">Baja: compra un inverso cuando el mercado se debilita. Dos caras: la acci&oacute;n con tendencia prendida, su inverso con tendencia apagada.</div>';
      var ba=$("torBtnA"); if(ba) ba.onclick=function(){$("torMasA").style.display="block";ba.style.display="none";};
    }
  }).catch(function(){ $("torFresh").innerHTML='<span class="err">torneo_data.json a&uacute;n no disponible</span>'; });
})();
