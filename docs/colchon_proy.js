/* colchon_proy.js (25/12/2026) - Colchon con dos miradas: si no entra nada / con los gastos e ingresos reales.
   Los numeros salen del tablero de Gastos (servidor privado) y solo se ven con la clave. */
(function(){
  var API="https://vm.semillaredes.com/finanzas/api", P=null, st="", sig="";
  var MES=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"], MESL=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var R="#e58f7c", G="#c5d98f", O="#d8c690", F="rgba(160,175,160,.75)";
  var $=function(i){return document.getElementById(i);};
  function tok(){try{return localStorage.getItem("fin_tok")||"";}catch(e){return "";}}
  function M(n){return "$ "+(Math.abs(n)/1e6).toFixed(1).replace(".",",")+" M";}
  function U(n){return "US$ "+Math.round(n).toLocaleString("es-AR");}
  function N(x){return x==null?"+18":x.toFixed(1).replace(".",",");}
  function mi(ym){return parseInt(ym.slice(5,7),10)-1;}
  function ensure(){
    if($("colProy")) return true;
    var sec=$("perspSec"); if(!sec) return false;
    var w=document.createElement("div"); w.id="colProy"; w.style.cssText="margin:0 0 18px"; sec.appendChild(w); return true;
  }
  function load(){
    var h={}; if(tok()) h.Authorization="Bearer "+tok();
    return fetch(API+"/colchon",{headers:h,credentials:location.hostname==="vm.semillaredes.com"?"include":"omit",cache:"no-store"}).then(function(r){
      if(r.status===401||r.status===423){st="clave";P=null;return;}
      if(r.ok) return r.json().then(function(j){P=j;st="ok";});
    }).catch(function(){if(!st)st="err";});
  }
  function entrar(){
    var v=($("cpClave").value||"").trim(); if(!v) return;
    $("cpMsg").textContent="...";
    fetch(API+"/login",{method:"POST",headers:{"Content-Type":"application/json"},credentials:location.hostname==="vm.semillaredes.com"?"include":"omit",body:JSON.stringify({codigo:v,recordar:true,token:true})})
      .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});})
      .then(function(x){
        if(!x.ok){$("cpMsg").textContent=(x.j&&x.j.error)||"No se pudo.";return;}
        if(x.j.token){try{localStorage.setItem("fin_tok",x.j.token);}catch(e){}}
        sig=""; load().then(render);
      }).catch(function(){$("cpMsg").textContent="Sin conexión.";});
  }
  function tile(c,bg,lab,num,sub){
    return '<div style="flex:1;border:1px solid '+c+'55;background:'+bg+';border-radius:16px;padding:13px 13px 12px">'
      +'<div style="font-size:10px;letter-spacing:.18em;font-weight:700;text-transform:uppercase;color:'+c+'">'+lab+'</div>'
      +'<div style="font-size:46px;font-weight:700;line-height:1;margin-top:8px;color:'+c+'">'+num+'</div>'
      +'<div style="font-size:15px;font-weight:700">meses</div><div style="font-size:12.5px;margin-top:5px;color:'+F+'">'+sub+'</div></div>';
  }
  function serie(key,fin,n){
    var pts=[[0,P.saldo_usd]];
    for(var k=1;k<=n;k++){var q=P.meses[k-1][key]; if(fin!=null&&k>=fin){pts.push([fin,0]);break;} pts.push([k,q]);}
    return pts;
  }
  function grafico(){
    var mr=P.real.meses, mc=P.cero.meses, n=Math.max(6,Math.min(18,Math.ceil(Math.max(mr==null?18:mr,mc||0)+0.6)));
    var W=330,H=130,T=10, X=function(k){return (k/n*W).toFixed(1);}, Y=function(v){return (T+(1-v/P.saldo_usd)*H).toFixed(1);};
    var pl=function(a){return a.map(function(p){return X(p[0])+","+Y(p[1]);}).join(" ");};
    var a=serie("queda",mr,n), b=serie("queda_cero",mc,n), la=a[a.length-1], lb=b[b.length-1], paso=n>9?2:1, lab="";
    for(var k=0;k<n;k+=paso) lab+='<text x="'+X(k+0.5)+'" y="'+(T+H+22)+'">'+MES[mi(P.meses[k].mes)]+'</text>';
    return '<svg viewBox="-6 0 346 '+(T+H+30)+'" style="width:100%;display:block">'
      +'<line x1="0" y1="'+(T+H)+'" x2="'+W+'" y2="'+(T+H)+'" stroke="rgba(160,175,160,.35)" stroke-width="1.5"/>'
      +'<line x1="0" y1="'+(T+H/2)+'" x2="'+W+'" y2="'+(T+H/2)+'" stroke="rgba(160,175,160,.14)" stroke-dasharray="3 5"/>'
      +'<polygon points="'+pl(a)+" "+X(la[0])+","+(T+H)+" 0,"+(T+H)+'" fill="'+G+'" opacity=".10"/>'
      +'<polyline points="'+pl(b)+'" fill="none" stroke="'+R+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
      +'<polyline points="'+pl(a)+'" fill="none" stroke="'+G+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
      +'<circle cx="'+X(lb[0])+'" cy="'+Y(lb[1])+'" r="6" fill="'+R+'"/><circle cx="'+X(la[0])+'" cy="'+Y(la[1])+'" r="6" fill="'+G+'"/><circle cx="0" cy="'+T+'" r="6" fill="'+O+'"/>'
      +'<g font-size="12" fill="'+F+'" text-anchor="middle">'+lab+'</g></svg>'
      +'<div style="display:flex;gap:14px;font-size:12.5px;font-weight:700;padding:2px 4px 0"><span style="color:'+R+'">&#9679; sin ingresos</span><span style="color:'+G+'">&#9679; cubriendo solo lo que falta</span></div>';
  }
  function barra(lab,v,max,c){
    return '<div style="font-size:13px;color:'+F+';margin-top:8px">'+lab+'</div><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;height:12px;border-radius:9px;background:rgba(160,175,160,.16);overflow:hidden"><div style="height:100%;width:'+Math.max(2,100*v/max)+'%;background:'+c+';border-radius:9px"></div></div><b class="mono" style="font-size:16px;min-width:74px;text-align:right">'+M(v)+'</b></div>';
  }
  /* Vencimiento de cuotas entre todas las tarjetas (27/12/2026) */
  var TC=["#8fb8d9","#e9c765","#c5d98f","#e58f7c","#b79fe0","#7fd1c4"];
  function K(n){return n>=1e6?M(n):"$ "+Math.round(n/1000).toLocaleString("es-AR")+" mil";}
  function cuotasCard(card){
    var c=P.cuotas_tarjetas; if(!c||!c.meses||!c.meses.length) return "";
    var n=c.meses.length, tot=c.meses.map(function(_,i){return c.series.reduce(function(a,s){return a+s.montos[i];},0);}), mx=Math.max.apply(null,tot)||1;
    var W=340,H=150,T=22,bw=W/n,g="",lab="";
    for(var i=0;i<n;i++){
      var y=T+H;
      c.series.forEach(function(s,j){var h=H*s.montos[i]/mx; if(h>0){y-=h; g+='<rect x="'+(i*bw+3).toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(bw-6).toFixed(1)+'" height="'+Math.max(h,1).toFixed(1)+'" fill="'+TC[j%TC.length]+'"/>';}});
      g+='<text x="'+(i*bw+bw/2).toFixed(1)+'" y="'+(y-5).toFixed(1)+'" font-size="11.5" font-weight="700" fill="currentColor" text-anchor="middle">'+Math.round(tot[i]/1000)+'</text>';
      lab+='<text x="'+(i*bw+bw/2).toFixed(1)+'" y="'+(T+H+17)+'">'+MES[mi(c.meses[i])]+'</text>';
    }
    var ley=c.series.map(function(s,j){return '<span style="white-space:nowrap"><span style="color:'+TC[j%TC.length]+'">&#9632;</span> '+s.tarjeta+'</span>';}).join(" &nbsp; ");
    var baja="", i2=-1; for(var k=1;k<n;k++){ if(tot[k]<=tot[0]*0.5){i2=k;break;} }
    if(i2>0) baja=' En '+MESL[mi(c.meses[i2])]+' ya bajan a '+K(tot[i2])+'.';
    var its=c.items.map(function(x){ var j=0; c.series.forEach(function(s,q){if(s.tarjeta===x.tarjeta)j=q;});
      return '<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;padding:9px 0;border-top:1px solid rgba(160,175,160,.14)"><div style="min-width:0"><div style="font-size:14.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+x.detalle.replace(/^MERPAGO\*|^NSS\*|^MEP\*|^WWW\./,"")+'</div><div style="font-size:12px;color:'+F+'"><span style="color:'+TC[j%TC.length]+'">&#9632;</span> '+x.tarjeta+(/\d+\/\d+/.test(x.cuota)?' · cuota '+x.cuota:'')+'</div></div>'
        +'<div style="text-align:right;white-space:nowrap"><b class="mono" style="font-size:15px">'+K(x.monto)+'</b><div style="font-size:12px;color:'+F+'">hasta '+MES[mi(x.hasta)].toLowerCase()+' · faltan '+x.faltan+'</div></div></div>'; }).join("");
    var S=P.supuestos;
    return '<div style="'+card+'margin-top:12px;padding:14px 12px 12px"><div style="display:flex;justify-content:space-between;align-items:center;padding:0 4px"><b style="font-size:16px">Cuotas de las tarjetas</b><span style="font-size:9.5px;letter-spacing:.2em;color:'+F+';font-weight:600">VENCIMIENTOS</span></div>'
      +'<div style="padding:6px 4px 2px"><span class="mono" style="font-size:30px;font-weight:700;color:'+O+'">'+K(tot[0])+'</span> <span style="font-size:13px;color:'+F+'">en '+MESL[mi(c.meses[0])]+'</span><div style="font-size:14px;margin-top:2px">Terminan en <b>'+MESL[mi(c.meses[n-1])]+'</b> si no sumás cuotas nuevas.'+baja+'</div></div>'
      +'<svg viewBox="0 0 '+W+' '+(T+H+24)+'" style="width:100%;display:block;margin-top:6px">'+g+'<g font-size="12" fill="'+F+'" text-anchor="middle">'+lab+'</g></svg>'
      +'<div style="font-size:11.5px;color:'+F+';padding:0 4px">Arriba de cada barra: total del mes, en miles de pesos.</div>'
      +'<div style="font-size:12.5px;font-weight:600;line-height:1.9;padding:6px 4px 4px">'+ley+'</div>'
      +'<details style="margin-top:6px;padding:0 4px"><summary style="font-size:14px;font-weight:700;color:'+G+';cursor:pointer;padding:6px 0">Ver las '+c.items.length+' compras en cuotas</summary>'+its+'</details>'
      +'<div style="font-size:12px;line-height:1.5;color:'+F+';margin-top:8px;padding:0 4px">Sale del último resumen de cada tarjeta, sin lo del negocio.'+(S.compras_nuevas_tarjeta>0?' Todavía no están las compras nuevas con la tarjeta de Mercado Pago ('+M(S.compras_nuevas_tarjeta)+' en total): entran cuando cierre ese resumen.':'')+'</div></div>';
  }
  function render(){
    if(!ensure()) return;
    var s=st+(P?P.actualizado+P.saldo_usd:""); if(s===sig) return; sig=s;
    var el=$("colProy"), card='border:1px solid rgba(160,175,160,.2);background:rgba(160,175,160,.05);border-radius:20px;padding:15px;';
    if(st==="clave"){
      el.innerHTML='<div style="'+card+'"><b style="font-size:16px">Proyección con tus gastos reales</b><div style="font-size:13px;color:'+F+';margin:4px 0 10px">Poné tu clave una vez y queda abierto en este celular.</div>'
        +'<div style="display:flex;gap:8px"><input id="cpClave" type="password" inputmode="numeric" autocomplete="off" placeholder="Clave" style="flex:1;min-width:0;font-size:18px;padding:11px 13px;border-radius:12px;border:1px solid rgba(160,175,160,.35);background:transparent;color:inherit">'
        +'<button id="cpBtn" style="font-size:16px;font-weight:700;padding:11px 18px;border-radius:12px;border:0;background:'+G+';color:#0d1512">Ver</button></div><div id="cpMsg" style="font-size:13px;color:'+R+';margin-top:6px;min-height:16px"></div></div>';
      $("cpBtn").onclick=entrar; $("cpClave").onkeydown=function(e){if(e.key==="Enter")entrar();};
      return;
    }
    if(st!=="ok"||!P){el.innerHTML="";return;}
    var m=P.meses[0], S=P.supuestos, mx=Math.max(m.entra,m.sale), falta=m.falta>0;
    var ent=(P.entro||[]).slice().reverse().map(function(e){return MES[mi(e.mes)].toLowerCase()+" "+M(e.neto);}).join(" · ");
    el.innerHTML='<div style="margin:2px 2px 14px"><div style="font-size:11px;letter-spacing:.2em;font-weight:600;text-transform:uppercase;color:'+O+'">Colchón · lo que viene</div><div class="mono" style="font-size:40px;font-weight:700;color:'+O+';margin-top:2px">'+U(P.saldo_usd)+'</div><div style="font-size:13px;color:'+F+'">lo que hay hoy. Abajo, cuánto dura.</div></div><div style="display:flex;gap:10px">'
      +tile(R,"rgba(229,143,124,.07)","Si no entra nada",N(P.cero.meses),"hasta "+P.cero.hasta)
      +tile(G,"rgba(197,217,143,.07)","Con tus números",N(P.real.meses),P.real.meses==null?"no se termina en 18 meses":"hasta "+P.real.hasta)+'</div>'
      +'<div style="'+card+'margin-top:12px;padding:14px 12px 12px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;padding:0 4px"><b style="font-size:16px">Cómo se va gastando</b><span style="font-size:9.5px;letter-spacing:.2em;color:'+F+';font-weight:600">PROYECCIÓN</span></div>'+grafico()+'</div>'
      +cuotasCard(card)
      +'<div style="'+card+'margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px;text-transform:capitalize">'+MESL[mi(m.mes)]+'</b>'
      +'<span style="font-size:12.5px;font-weight:700;border-radius:99px;padding:5px 11px;background:'+(falta?"rgba(233,199,101,.16);color:#e9c765":"rgba(197,217,143,.16);color:"+G)+'">'+(falta?"te faltan ":"te sobran ")+M(m.falta)+'</span></div>'
      +barra("Entra",m.entra,mx,G)+barra("Sale",m.sale,mx,R)
      +'<div style="border-left:3px solid #e0b84d;background:rgba(160,175,160,.08);border-radius:12px;padding:11px 13px;margin-top:14px;font-size:15px"><div style="font-size:10.5px;letter-spacing:.18em;color:#e0b84d;font-weight:700;margin-bottom:3px">SALE DEL COLCHÓN</div>'+U(m.usd)+' este mes · quedan '+U(m.queda)+'</div>'
      +'<div style="font-size:12px;line-height:1.5;color:'+F+';margin-top:12px">Sale: lo que gastaste en '+MESL[mi(S.base_mes+"-01")]+' sin tarjeta ('+M(S.sin_tarjeta)+') + tarjetas ('+M(S.tarjetas_fijo+m.cuotas)+', con '+M(m.cuotas)+' de cuotas)'+(S.gasto_piku?' + lo que paga Piku ('+M(S.gasto_piku)+')':'')+'. Sin negocio.'
      +'<br>Entra: vos '+M(S.ingreso)+(S.ingreso_piku?' + Piku '+M(S.ingreso_piku):'')+' por mes, estimado.'+(ent?' A tu Mercado Pago entró, ya sin negocio: '+ent+'.':'')
      +(S.compras_nuevas_tarjeta>0?'<br>Falta sumar '+M(S.compras_nuevas_tarjeta)+' de compras nuevas con tarjeta, que todavía no tienen resumen.':'')
      +'<br>Dólar $ '+Math.round(P.dolar).toLocaleString("es-AR")+' · datos al '+S.datos_hasta.slice(8,10)+'/'+S.datos_hasta.slice(5,7)+'.</div></div>';
  }
  load().then(function(){setTimeout(render,900);}); setInterval(render,3000); setInterval(function(){load().then(render);},300000);
})();
