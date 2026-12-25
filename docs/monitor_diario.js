/* monitor_diario.js (25/12/2026, pedido de Agus) - El Monitor como un diario: tapa, mas noticias, agenda, en la mira.
   Usa el mismo monitor_data.json; reemplaza visualmente las tarjetas de monitor_view.js (no las borra). Cargar despues. */
(function(){
  var M=null, sig="";
  var DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"], MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"], MC=["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"];
  var st=document.createElement("style");
  st.textContent=[
    '#monitorSec>*:not(#mdD){display:none!important}',
    '#mdD{max-width:760px;margin:0 auto 90px;--se:Georgia,"Times New Roman",serif}',
    '#mdD .mast{text-align:center;border-bottom:3px double var(--hair);padding:6px 0 14px;margin-bottom:16px}',
    '#mdD .mast h1{font-family:var(--se);font-size:40px;font-weight:700;letter-spacing:-.01em;margin:0;line-height:1}',
    '#mdD .mast p{font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:8px 0 12px}',
    '#mdD .bt2{display:flex;gap:8px;justify-content:center}',
    '#mdD .bt2 button{appearance:none;border:1px solid var(--hair);background:transparent;color:var(--ink);font:600 14px/1 "Space Grotesk",system-ui,sans-serif;padding:11px 16px;border-radius:999px;cursor:pointer}',
    '#mdD .bt2 button.p{background:#c5e86c;color:#0d1512;border-color:#c5e86c}',
    '#mdD .sec{font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:700;color:#c5e86c;border-top:1px solid var(--hair);padding-top:14px;margin:22px 0 12px}',
    '#mdD .tk{display:inline-block;font:700 12px/1 "Space Mono",ui-monospace,monospace;border:1px solid var(--hair);border-radius:7px;padding:5px 8px}',
    '#mdD .tapa .meta,#mdD .nota .meta{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--muted)}',
    '#mdD .tapa h2{font-family:var(--se);font-size:31px;line-height:1.12;font-weight:700;margin:10px 0 0;letter-spacing:-.01em}',
    '#mdD .nota{padding:13px 0;border-top:1px solid var(--hair)}#mdD .nota h3{font-family:var(--se);font-size:20px;line-height:1.2;font-weight:700;margin:7px 0 0}',
    '#mdD .ag{display:flex;align-items:center;gap:14px;padding:8px 0}',
    '#mdD .cal{flex:none;width:58px;border:1px solid var(--hair);border-radius:12px;text-align:center;overflow:hidden}',
    '#mdD .cal b{display:block;font-size:24px;line-height:1;padding:8px 0 5px}#mdD .cal i{display:block;font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.12em;background:rgba(197,232,108,.16);color:#c5e86c;padding:4px 0}',
    '#mdD .ag div.t b{font-size:18px}#mdD .ag div.t span{display:block;font-size:14px;color:var(--muted);margin-top:2px}',
    '#mdD .carr{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}',
    '#mdD .cd{flex:none;width:210px;scroll-snap-align:start;border:1px solid var(--hair);background:var(--surface);border-radius:16px;padding:13px}',
    '#mdD .cd h4{font-size:16px;margin:9px 0 5px;line-height:1.2}#mdD .cd p{font-size:13.5px;line-height:1.4;color:var(--muted);margin:0 0 9px}',
    '#mdD .ch{display:inline-block;font-size:12px;font-weight:600;border-radius:99px;padding:4px 9px;border:1px solid rgba(229,143,124,.45);color:#e58f7c;margin-right:5px}',
    '#mdD .ch.n{border-color:var(--hair);color:var(--muted)}',
    '#mdD .fl{display:flex;gap:11px;padding:11px 0;border-top:1px solid var(--hair);align-items:flex-start}#mdD .fl:first-child{border-top:0}',
    '#mdD .fl .x{min-width:0}#mdD .fl .x b{font-size:15px}#mdD .fl .x span{display:block;font-size:13.5px;line-height:1.4;color:var(--muted);margin-top:2px}',
    '#mdD .es{padding:9px 0;border-top:1px solid var(--hair)}#mdD .es:first-child{border-top:0}#mdD .es b{display:block;font-size:14.5px;margin-bottom:7px}#mdD .es .tk{margin:0 5px 5px 0;font-weight:500}',
    '#mdD .pie{font-size:12.5px;color:var(--muted);line-height:1.6;margin-top:6px}',
    '#mdD .nt{font-size:13.5px;line-height:1.45;color:var(--muted);margin:10px 0 0}',
    '@media(min-width:700px){#mdD .tapa h2{font-size:40px}#mdD .mast h1{font-size:54px}}'
  ].join("");
  document.head.appendChild(st);
  function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function dia(f){ if(!f) return ""; var d=new Date(String(f).slice(0,10)+"T12:00:00"); return isNaN(d)?"":d.getDate()+" de "+MES[d.getMonth()]; }
  function largo(f){ var d=new Date(String(f).slice(0,10)+"T12:00:00"); return isNaN(d)?"":DIAS[d.getDay()]+" "+d.getDate()+" de "+MES[d.getMonth()]; }
  function abrirChat(pb){ var f=document.getElementById("rcFab"); if(f&&!(document.getElementById("rcBox")&&document.getElementById("rcBox").offsetHeight)) f.click(); if(pb) setTimeout(function(){ var b=document.querySelector('#rcHead button[data-t="pb"]'); if(b) b.click(); },250); }
  function render(){
    var sec=document.getElementById("monitorSec"); if(!M||!sec) return;
    var s=JSON.stringify(M); var h=document.getElementById("mdD"); if(h&&s===sig) return; sig=s;
    if(!h){ h=document.createElement("div"); h.id="mdD"; sec.insertBefore(h,sec.firstChild);
      h.addEventListener("click",function(ev){ var b=ev.target.closest("button[data-a]"); if(!b) return; abrirChat(b.getAttribute("data-a")==="pb"); }); }
    var B=M.balances||[], P=M.proximos||[], R=(M.mira_retiro||{}), G=(M.mira_riesgo||{}), tapa=B[0], x='';
    x+='<div class="mast"><h1>El Monitor</h1><p>'+e(largo(M.generado))+' · cierre '+e(String(M.generado||"").slice(11,16))+'</p><div class="bt2"><button class="p" data-a="pb">Playbook</button><button data-a="chat">Preguntarle a Claude</button></div></div>';
    if(tapa) x+='<div class="tapa"><div class="meta"><span class="tk">'+e(tapa.t)+'</span><span>Balance · '+e(dia(tapa.fecha))+'</span></div><h2>'+e(tapa.titulo)+'</h2></div>';
    if(B.length>1) x+='<div style="margin-top:16px">'+B.slice(1).map(function(b){return '<div class="nota"><div class="meta"><span class="tk">'+e(b.t)+'</span><span>'+e(dia(b.fecha))+'</span></div><h3>'+e(b.titulo)+'</h3></div>';}).join("")+'</div>';
    x+='<div class="sec">Agenda · lo que viene</div>'+(P.length?P.map(function(p){var d=new Date(String(p.fecha).slice(0,10)+"T12:00:00");return '<div class="ag"><div class="cal"><b>'+d.getDate()+'</b><i>'+MC[d.getMonth()]+'</i></div><div class="t"><b>'+e(p.t)+'</b><span>Presenta balance'+(p.momento?", "+e(p.momento):"")+'</span></div></div>';}).join(""):'<p class="nt">No hay balances cargados para los próximos días.</p>');
    if((R.items||[]).length) x+='<div class="sec">En la mira · Retiro</div><div class="carr">'+R.items.map(function(i){return '<div class="cd"><span class="tk">'+e(i.t)+'</span><h4>'+e(i.n)+'</h4><p>'+e(i.d)+'</p>'+(i.caida_12m!=null?'<span class="ch">peor caída '+e(i.caida_12m)+'%</span>':'')+(i.grupo?'<span class="ch n">'+e(i.grupo)+'</span>':'')+'</div>';}).join("")+'</div>'+(R.nota?'<p class="nt">'+e(R.nota)+'</p>':'');
    if((G.items||[]).length) x+='<div class="sec">En la mira · Fondo de riesgo</div><div>'+G.items.map(function(i){return '<div class="fl"><span class="tk">'+e(i.a)+'</span><div class="x"><b>'+e(i.nivel||i.n)+'</b><span>'+e(i.por)+'</span></div></div>';}).join("")+'</div>'+(G.nota?'<p class="nt">'+e(G.nota)+'</p>':'');
    if((M.cadena||[]).length) x+='<div class="sec">La cadena del cómputo</div><div>'+M.cadena.map(function(c){return '<div class="es"><b>'+e(c.eslabon)+'</b>'+c.items.map(function(i){return '<span class="tk" title="'+e(i.n)+'">'+e(i.t||i.n)+'</span>';}).join("")+'</div>';}).join("")+'</div>';
    if((M.tareas||[]).length) x+='<div class="sec">Qué corre solo</div><div class="pie">'+M.tareas.map(function(t){return '• '+e(t.n)+' — '+e(t.cuando)+(t.ultima?' (última: '+e(String(t.ultima).slice(8,10)+"/"+String(t.ultima).slice(5,7)+" "+String(t.ultima).slice(11,16))+')':'');}).join("<br>")+'</div>';
    h.innerHTML=x;
  }
  function load(){return fetch("./monitor_data.json?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)M=j;}).catch(function(){});}
  load().then(render); setInterval(render,2000); setInterval(function(){load().then(render);},120000);
})();
