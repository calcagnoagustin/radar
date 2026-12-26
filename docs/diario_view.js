/* diario_view.js (25/12/2026, pedido de Agus) - El diario de las pruebas y el Playbook como loops de aprendizaje.
   Lee diario_data.json (lo escribe playbook/diario.py una vez por dia; si no hubo cambios dice "sin novedades") y playbook.md.
   - Vista Simulaciones: tapa + una nota por prueba (que pasa, por que, si hay esperanza).
   - Vista Playbook (data-vista="pb"): para que sirve, loops (idea -> prueba -> resultado -> cambio propuesto) y las reglas. */
(function(){
  var D=null, MD="", LAB=null, LAB2=null, LAB3=null, sig="";
  var V="#c5e86c", A="#e9c765", R="#e58f7c", N="rgba(160,175,160,.85)", SE='Georgia,"Times New Roman",serif';
  var COL={bien:V,recuperando:A,regular:A,mal:R,parado:N,probando:A,confirmado:V,descartado:R};
  var NOM={bien:"Viene bien",recuperando:"Recuperando",mal:"Viene mal",parado:"Parado",probando:"Probando",confirmado:"Confirmado",descartado:"Descartado"};
  var MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"], DIA=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  var st=document.createElement("style");
  st.textContent=[
    '#pvDia{display:none;max-width:760px;margin:0 auto 26px}body[data-vista="lab"] #pvDia{display:block}',
    'body.pv-diario #pvSim{display:none!important}',
    '#pbSec{display:none;max-width:760px;margin:0 auto 90px}body[data-vista="pb"] #pbSec{display:block}',
    'body[data-vista="pb"]>*:not(#pvHead):not(#pbSec):not(#pvSplash):not(#pvGate):not([id^="rc"]):not(script):not(style){display:none!important}',
    '.dv .mast{text-align:center;border-bottom:3px double var(--hair);padding:4px 0 14px;margin-bottom:16px}',
    '.dv .mast h1{font-family:'+SE+';font-size:38px;font-weight:700;margin:0;line-height:1}',
    '.dv .mast p{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:8px 0 0}',
    '.dv .sn{border:1px dashed var(--hair);border-radius:14px;padding:11px 14px;font-size:14.5px;color:var(--muted);margin-bottom:16px;text-align:center}',
    '.dv .tapa h2{font-family:'+SE+';font-size:31px;line-height:1.12;font-weight:700;margin:0 0 10px;letter-spacing:-.01em}',
    '.dv .tapa p{font-size:17px;line-height:1.45;margin:0}',
    '.dv .sec{font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:'+V+';border-top:1px solid var(--hair);padding-top:14px;margin:22px 0 4px}',
    '.dv .nota{padding:15px 0;border-top:1px solid var(--hair)}.dv .nota:first-of-type{border-top:0}',
    '.dv .ln{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}',
    '.dv .bot{font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}',
    '.dv .chip{font-size:12px;font-weight:700;border-radius:99px;padding:5px 10px;white-space:nowrap;background:rgba(160,175,160,.1)}',
    '.dv .nota h3{font-family:'+SE+';font-size:22px;line-height:1.18;font-weight:700;margin:9px 0 7px}',
    '.dv .nota p{font-size:15.5px;line-height:1.45;margin:6px 0 0}.dv .nota p.e{color:var(--muted)}.dv .nota p.e b{color:'+V+';font-weight:700}',
    '.dv .num{display:inline-block;font:700 14px/1.2 "Space Mono",ui-monospace,monospace;border:1px solid var(--hair);border-radius:9px;padding:6px 9px;margin-top:10px}',
    '.dv ul{margin:8px 0 0;padding:0;list-style:none}.dv ul li{font-size:15.5px;line-height:1.45;padding:9px 0 9px 22px;position:relative;border-top:1px solid var(--hair)}.dv ul li:first-child{border-top:0}.dv ul li:before{content:"";position:absolute;left:4px;top:17px;width:8px;height:8px;border-radius:50%;background:'+V+'}',
    '.dv .pq{border:1px solid rgba(197,232,108,.4);background:rgba(197,232,108,.07);border-radius:18px;padding:16px}',
    '.dv .pq small,.dv .lp small{display:block;font-size:10.5px;letter-spacing:.18em;font-weight:700;text-transform:uppercase;margin-bottom:5px}',
    '.dv .pq p{font-size:16px;line-height:1.45;margin:0}',
    '.dv .cnt{display:flex;gap:8px;margin:14px 0 4px}.dv .cnt div{flex:1;border:1px solid var(--hair);border-radius:14px;padding:10px 4px;text-align:center}.dv .cnt b{display:block;font-size:26px;line-height:1}.dv .cnt span{font-size:11px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}',
    '.dv .lp{border:1px solid var(--hair);background:var(--surface);border-radius:18px;padding:15px;margin-top:12px;border-left-width:5px}',
    '.dv .lp h3{font-family:'+SE+';font-size:21px;line-height:1.2;margin:9px 0 2px}',
    '.dv .lp .paso{display:flex;gap:11px;margin-top:12px}.dv .lp .paso i{flex:none;width:24px;height:24px;border-radius:50%;border:1px solid var(--hair);font-style:normal;font-size:12px;font-weight:700;display:grid;place-items:center;color:var(--muted)}',
    '.dv .lp .paso div{min-width:0}.dv .lp .paso small{color:var(--muted)}.dv .lp .paso p{font-size:15px;line-height:1.42;margin:0}',
    '.dv .lp .cam{border-left:3px solid #e0b84d;background:rgba(160,175,160,.08);border-radius:12px;padding:11px 13px;margin-top:13px}.dv .lp .cam small{color:#e0b84d}.dv .lp .cam p{font-size:15px;line-height:1.42;margin:0}',
    '.dv .btn{appearance:none;border:0;background:'+V+';color:#0d1512;font:700 15px/1 "Space Grotesk",system-ui,sans-serif;padding:13px 18px;border-radius:999px;cursor:pointer;margin-top:14px}',
    '.dv details{border-top:1px solid var(--hair);padding:12px 0}.dv summary{font-size:16.5px;font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:10px}.dv summary:after{content:"+";color:var(--muted)}.dv details[open] summary:after{content:"–"}',
    '.dv details h4{font-family:'+SE+';font-size:17px;margin:14px 0 4px}.dv details p{font-size:15px;line-height:1.5;margin:8px 0 0;color:var(--muted)}',
    '@media(min-width:700px){.dv .tapa h2{font-size:40px}.dv .mast h1{font-size:50px}}'
  ].join("");
  document.head.appendChild(st);
  function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function largo(f){ var d=new Date(String(f).slice(0,10)+"T12:00:00"); return isNaN(d)?"":DIA[d.getDay()]+" "+d.getDate()+" de "+MES[d.getMonth()]; }
  function corto(f){ return f?String(f).slice(8,10)+"/"+String(f).slice(5,7):""; }
  function chat(){ var f=document.getElementById("rcFab"), b=document.getElementById("rcBox"); if(f&&!(b&&b.offsetHeight)) f.click(); }
  function chip(k){ return '<span class="chip" style="color:'+(COL[k]||N)+'">'+e(NOM[k]||k)+'</span>'; }
  function aviso(){ return D.sin_novedades?'<div class="sn">Hoy no hubo novedades en las pruebas. Esta es la edición del '+e(corto(D.fecha))+'.</div>':''; }
  function sim(){
    var head=document.getElementById("pvHead"); if(!head) return;
    var h=document.getElementById("pvDia"); if(!h){ h=document.createElement("div"); h.id="pvDia"; h.className="dv"; h.setAttribute("data-pesos","1"); head.parentNode.insertBefore(h,head.nextSibling); }
    var x='<div class="mast"><h1>Diario de pruebas</h1><p>'+e(largo(D.fecha))+' · edición '+e(D.edicion)+' · plata de mentira</p></div>'+aviso();
    if(D.tapa) x+='<div class="tapa"><h2>'+e(D.tapa.titulo)+'</h2><p>'+e(D.tapa.bajada)+'</p></div>';
    x+='<div class="sec">Prueba por prueba</div>'+(D.pruebas||[]).map(function(p){
      return '<div class="nota"><div class="ln"><span class="bot">'+e(p.bot)+'</span>'+chip(p.estado)+'</div><h3>'+e(p.titular)+'</h3><p>'+e(p.por_que)+'</p>'+(p.esperanza?'<p class="e"><b>Qué tiene que pasar:</b> '+e(p.esperanza)+'</p>':'')+(p.numero?'<span class="num">'+e(p.numero)+'</span>':'')+'</div>';}).join("");
    if((D.aprendio_hoy||[]).length) x+='<div class="sec">Lo que deja el día</div><ul>'+D.aprendio_hoy.map(function(a){return '<li>'+e(a)+'</li>';}).join("")+'</ul>';
    x+='<button class="btn" data-ir="pb">Ver los loops de aprendizaje →</button>';
    h.innerHTML=x; document.body.classList.add("pv-diario");
  }
  function reglas(){
    if(!MD) return ""; var out="", abierto=false;
    MD.split(/\n/).forEach(function(l){
      if(/^# /.test(l)) return;
      if(/^## /.test(l)){ if(abierto) out+="</details>"; out+='<details><summary>'+e(l.slice(3))+'</summary>'; abierto=true; }
      else if(/^### /.test(l)){ out+='<h4>'+e(l.slice(4))+'</h4>'; }
      else if(l.trim()){ out+='<p>'+e(l.replace(/^[-*]\s+/,"• ")).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")+'</p>'; }
    });
    return out+(abierto?"</details>":"");
  }
  function pc(n){ return (n>0?"+":n<0?"\u2212":"")+Math.abs(n).toLocaleString("es-AR",{maximumFractionDigits:1})+"%"; }
  function lab(){ return uno(LAB,"Laboratorio de acciones · prueba solo, todos los días")+uno(LAB3,"Laboratorio de acciones chicas · lo diminuto")+uno(LAB2,"Laboratorio de monedas chicas · lo diminuto"); }
  function uno(LAB,tit){
    if(!LAB) return "";
    var fila=function(v){ var viv=v.vivo&&v.vivo.dias>0, c=v.estado==="descubrimiento"?V:(v.estado==="cortada"?R:A), h=v.hist||{};
      return '<div class="lp" style="border-left-color:'+c+'"><div class="ln"><span class="chip" style="color:'+c+'">'+(v.estado==="descubrimiento"?"Descubrimiento":v.estado==="cortada"?"Cortada":"Corriendo")+'</span><span style="font-size:12.5px;color:var(--muted)">lanzada el '+e(corto(v.lanzada))+'</span></div>'
        +'<p style="font-size:16px;line-height:1.4;margin:10px 0 0;font-weight:600">'+e(v.nombre)+'</p>'+(v.idea?'<p style="font-size:14.5px;line-height:1.4;margin:6px 0 0;color:var(--muted)">'+e(v.idea)+'</p>':'')
        +'<span class="num">'+(viv?"Desde que se lanzó: "+pc(v.vivo.ret)+" · tener todo: "+pc(v.control_vivo.ret)+" · "+v.vivo.dias+" días":"Recién lanzada: todavía sin días propios")+'</span>'
        +(v.motivo?'<p style="font-size:14.5px;margin:8px 0 0">'+e(v.motivo)+'</p>':'')
        +(h.busqueda?'<p style="font-size:12.5px;line-height:1.45;margin:8px 0 0;color:var(--muted)">En la historia (no cuenta como resultado): '+pc(h.busqueda.anual)+' por año con peor caída de '+pc(h.busqueda.caida)+', y después '+pc(h.control.anual)+' por año con peor caída de '+pc(h.control.caida)+'.</p>':'')+'</div>'; };
    var todas=(LAB.descubrimientos||[]).concat(LAB.vivas||[]);
    return '<div class="sec">'+e(tit)+'</div>'
      +'<div class="cnt"><div><b>'+e(LAB.probadas_total)+'</b><span>reglas probadas</span></div><div><b style="color:'+A+'">'+(LAB.vivas||[]).length+'</b><span>corriendo</span></div><div><b style="color:'+V+'">'+(LAB.descubrimientos||[]).length+'</b><span>descubrimientos</span></div><div><b style="color:'+R+'">'+(LAB.cortadas||[]).length+'</b><span>cortadas</span></div></div>'
      +'<p style="font-size:13.5px;line-height:1.45;color:var(--muted);margin:10px 0 0">'+e(LAB.aviso)+'</p>'
      +(todas.length?"":'<p style="font-size:15.5px;line-height:1.45;margin:12px 0 0">Lleva '+e(LAB.probadas_total)+' reglas probadas y ninguna pasó el filtro, así que no lanzó nada. Sigue buscando todos los días.</p>')
      +todas.map(fila).join("")+(LAB.cortadas||[]).slice(-3).map(fila).join("");
  }
  function pb(){
    var h=document.getElementById("pbSec"); if(!h){ h=document.createElement("div"); h.id="pbSec"; h.className="dv"; h.setAttribute("data-pesos","1"); document.body.appendChild(h); }
    var L=(D&&D.loops)||[], C=(D&&D.cambios_propuestos)||[], n=function(k){return L.filter(function(l){return l.estado===k;}).length;};
    var x='<div class="mast"><h1>Playbook</h1><p>lo que vamos aprendiendo'+(D?' · al '+e(corto(D.fecha)):'')+'</p></div>'
      +'<div class="pq"><small style="color:'+V+'">Por qué te importa</small><p>Acá no se arriesga plata real. El loop prueba ideas con plata de mentira, mide, decide solo y cambia la regla, vuelta tras vuelta, hasta dar con una que gane de verdad. Pasar algo a plata real lo decidís vos.</p></div>'
      +(D?aviso():'')
      +'<div class="cnt"><div><b style="color:'+A+'">'+n("probando")+'</b><span>probando</span></div><div><b style="color:'+V+'">'+n("confirmado")+'</b><span>confirmados</span></div><div><b style="color:'+R+'">'+n("descartado")+'</b><span>descartados</span></div></div>'
      +lab()
      +'<div class="sec">Loops de aprendizaje</div>'
      +(L.length?L.map(function(l){ var paso=function(i,t,v){return v?'<div class="paso"><i>'+i+'</i><div><small>'+t+'</small><p>'+e(v)+'</p></div></div>':'';};
          return '<div class="lp" style="border-left-color:'+(COL[l.estado]||N)+'"><div class="ln">'+chip(l.estado)+'<span style="font-size:12.5px;color:var(--muted)">desde el '+e(corto(l.abierto))+'</span></div><h3>'+e(l.titulo)+'</h3>'
            +paso(1,"La idea",l.hipotesis)+paso(2,"Cómo se prueba",l.prueba)+paso(3,"Qué pasó hasta hoy",l.resultado)+paso(4,"Por qué te importa",l.te_importa)
            +(l.cambio_propuesto?'<div class="cam"><small>Lo que decidió el loop</small><p>'+e(l.cambio_propuesto)+'</p></div>':'')+'</div>';}).join(""):'<p style="color:var(--muted);font-size:15px">Todavía no hay loops abiertos.</p>')
      +((D&&D.decisiones||[]).length?'<div class="sec">Decisiones del loop · las toma solo</div><ul>'+D.decisiones.map(function(c){return '<li><b>'+e(corto(c.fecha))+' · '+e(c.donde)+':</b> '+e(c.cambio)+' <span style="color:var(--muted)">'+e(c.motivo)+(c.como_se_mide?' Se mide así: '+e(c.como_se_mide):'')+'</span>'+(c.resultado?'<br><span style="font-size:14px">'+e(c.resultado)+'</span>':'')+'<br><span style="font-size:12.5px;color:'+(c.estado==="aplicada"?V:A)+'">'+e(c.estado)+'</span></li>';}).join("")+'</ul>':'')
      +(MD?'<div class="sec">Reglas, decisiones y notas</div>'+reglas():'');
    h.innerHTML=x;
  }
  function render(){
    var s=JSON.stringify([D&&D.edicion,D&&D.sin_novedades,D&&D.chequeado,MD.length,LAB&&LAB.fecha,LAB&&LAB.probadas_total,LAB2&&LAB2.probadas_total,LAB3&&LAB3.probadas_total,(D&&D.decisiones||[]).length]); if(s===sig&&document.getElementById("pbSec")) return; sig=s;
    if(D&&D.tapa) sim(); pb();
  }
  document.addEventListener("click",function(ev){
    var b=ev.target.closest&&ev.target.closest(".dv [data-ir]"); if(!b) return;
    if(b.getAttribute("data-ir")==="chat") return chat();
    var c=document.querySelector('#pvSec button[data-v="pb"]'); if(c) c.click();
  });
  function load(){
    return Promise.all([
      fetch("./diario_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)D=j;}).catch(function(){}),
      fetch("./lab_acc_chicas_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)LAB3=j;}).catch(function(){}),
      fetch("./lab_chicas_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)LAB2=j;}).catch(function(){}),
      fetch("./lab_loop_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)LAB=j;}).catch(function(){}),
      fetch("./playbook.md?ts="+Date.now()).then(function(r){return r.ok?r.text():"";}).then(function(t){if(t)MD=t;}).catch(function(){})
    ]);
  }
  /* lo apagado no se muestra (pedido de Agus, 26/12/2026): Ganesha, Pescador y RS-BTC */
  function apagados(){
    ["ganesha","pescador","rs"].forEach(function(g){
      var b=document.querySelector('.bot-bar[data-g="'+g+'"]'); if(!b) return;
      b.style.setProperty("display","none","important");
      var x=b.nextElementSibling;
      while(x&&!(x.classList&&x.classList.contains("bot-bar"))&&!/^(FOOTER|SCRIPT)$/.test(x.tagName)&&!x.id){ x.style.setProperty("display","none","important"); x=x.nextElementSibling; }
    });
  }
  setInterval(apagados,1500);
  load().then(render); setInterval(render,2500); setInterval(function(){load().then(render);},300000);
})();
