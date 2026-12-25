/* sim_diario.js (25/12/2026, pedido de Agus) - Arriba de Simulaciones: un parte rapido de como viene cada prueba.
   Cada ficha: semaforo, veredicto en una linea y el dato que lo explica. Todo sale de los JSON de cada bot; si un bot
   no se actualizo o no opero, lo dice y no inventa nada. */
(function(){
  var D={}, sig="", F={fon:"fondo_data.json",cur:"curvas_data.json",gan:"ganesha_data.json",pes:"pescador_data.json",chi:"pescador_chico_data.json",tor:"torneo_data.json",ret:"lab_retiro_data.json",lea:"learning_data.json"};
  var V="#c5e86c", A="#e9c765", R="#e58f7c", N="rgba(160,175,160,.8)";
  var st=document.createElement("style");
  st.textContent=[
    '#pvSim{display:none;max-width:1080px;margin:0 auto 22px}body[data-vista="lab"] #pvSim{display:block}',
    '#pvSim .hd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 2px 12px}',
    '#pvSim .hd b{font-size:22px;font-weight:700}#pvSim .hd span{font-size:12.5px;color:var(--muted)}',
    '#pvSim .res{display:flex;gap:8px;margin-bottom:12px}#pvSim .res div{flex:1;border:1px solid var(--hair);border-radius:14px;padding:10px 6px;text-align:center}',
    '#pvSim .res b{display:block;font-size:26px;line-height:1}#pvSim .res span{font-size:11.5px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}',
    '#pvSim .gr{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:760px){#pvSim .gr{grid-template-columns:1fr 1fr}}',
    '#pvSim .f{border:1px solid var(--hair);background:var(--surface);border-radius:18px;padding:14px 15px;border-left-width:5px}',
    '#pvSim .f .t{display:flex;justify-content:space-between;align-items:center;gap:8px}',
    '#pvSim .f .t b{font-size:17px}#pvSim .f .t em{font-style:normal;font-size:12px;font-weight:700;border-radius:99px;padding:5px 10px;white-space:nowrap}',
    '#pvSim .f .n{font-size:26px;font-weight:700;margin:8px 0 2px;letter-spacing:-.01em}',
    '#pvSim .f p{font-size:14.5px;line-height:1.4;margin:6px 0 0}#pvSim .f p.m{color:var(--muted);font-size:13px}',
    '#pvSim .ap{border:1px dashed var(--hair);border-radius:18px;padding:14px 15px;margin-top:10px}',
    '#pvSim .ap small{display:block;font-size:10.5px;letter-spacing:.18em;font-weight:700;color:'+V+';margin-bottom:6px}#pvSim .ap p{font-size:14.5px;line-height:1.45;margin:6px 0 0}'
  ].join("");
  document.head.appendChild(st);
  function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function u(n,d){return (n<0?"\u2212":"")+"$"+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});}
  function sg(n,d){return (n>0?"+":n<0?"\u2212":"")+"$"+Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});}
  function pc(n){return (n>0?"+":n<0?"\u2212":"")+Math.abs(n).toFixed(1)+"%";}
  function dias(f){ if(!f) return null; var d=new Date(String(f).slice(0,10)+"T12:00:00"); return isNaN(d)?null:Math.floor((Date.now()-d.getTime())/864e5); }
  function fe(f){return f?String(f).slice(8,10)+"/"+String(f).slice(5,7):"";}
  function load(){return Promise.all(Object.keys(F).map(function(k){return fetch("./"+F[k]+"?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)D[k]=j;}).catch(function(){});}));}
  function fichas(){
    var o=[], x;
    if((x=D.fon)){ var c=((D.cur||{}).bots||{}).fondo||{}, mes=c.gan_usd, tot=x.pnl||0, col=tot>=0&&(mes==null||mes>=0)?V:(mes!=null&&mes>=0?A:R);
      o.push({n:"Fondo Abundancia",col:col,est:col===V?"Viene bien":col===A?"Recuperando":"Viene mal",val:u(x.equity),
        p:"Desde que arrancó: "+sg(tot)+" sobre "+u(x.aportado,0)+" aportados."+(mes!=null?" En el mes: "+sg(mes)+" ("+pc(c.gan_pct)+"), "+c.dias_arriba+" de "+c.dias+" días arriba.":""),
        m:(x.semaforos&&x.semaforos.acciones?"Clima de mercado: "+x.semaforos.acciones+". ":"")+(c.max_dd_pct!=null?"Peor caída del mes: "+pc(c.max_dd_pct)+". ":"")+(x.proxima_rotacion?"Próxima rotación: "+x.proxima_rotacion+".":"")}); }
    if((x=D.gan)){ var pf=x.profit_factor, t=x.pnl_vs_depositos||0, col2=t>=0&&pf>=1?V:(pf>=1?A:R);
      o.push({n:"Ganesha",col:col2,est:col2===V?"Viene bien":col2===A?"Recuperando":"Viene mal",val:u(x.equity_now),
        p:"Contra lo aportado: "+sg(t)+" ("+pc(x.pnl_vs_depositos_pct)+"). Gana "+x.win_rate+"% de las veces; por cada dólar que pierde, gana "+Number(pf).toFixed(2)+".",
        m:x.trades_today?("Hoy: "+x.trades_today+" operaciones, "+sg(x.pnl_today||0)+"."):"Hoy no operó. "+x.trades_total+" operaciones en total."}); }
    [["pes","Pescador"],["chi","Pescador Chico"]].forEach(function(k){ var x=D[k[0]]; if(!x) return; var d=dias(x.generated_at), viejo=d!=null&&d>7, r=x.realized_pnl||0;
      o.push({n:k[1],col:viejo?N:(r>=0?V:R),est:viejo?"Sin novedades":(r>=0?"Viene bien":"Viene mal"),val:u(x.equity_now),
        p:"Resultado cerrado: "+sg(r)+" en "+x.trades_total+" operaciones ("+x.win_rate+"% ganadas).",
        m:viejo?("No se actualiza desde el "+fe(x.generated_at)+" (hace "+d+" días)."):((x.open_positions||[]).length?(x.open_positions.length+" posiciones abiertas."):"Sin posiciones abiertas.")}); });
    if((x=D.tor)){ var prom=x.equity_promedio, pp=prom!=null?100*(prom-1000)/1000:null, col3=pp==null?N:(pp>=0?V:R);
      o.push({n:"Torneo de reglas",col:col3,est:pp==null?"Sin datos":(pp>=0?"Viene bien":"Viene mal"),val:prom!=null?u(prom):"—",
        p:x.bots+" bots en vivo hace "+x.vivo_dias+" días. Promedio por bot: "+(pp!=null?pc(pp):"—")+" (arrancan en $1,000). En positivo: "+x.vivo_en_positivo+".",
        m:"Último dato: "+fe(x.ult_dato_subyacente)+"."}); }
    if((x=D.ret)&&x.real&&x.modelo){ var dif=(x.real.pct||0)-(x.modelo.pct||0), col4=dif>=0?V:R;
      o.push({n:"Retiro real vs. modelo",col:col4,est:dif>=0?"Le ganás al modelo":"El modelo te gana",val:pc(x.real.pct),
        p:"Tu Retiro: "+pc(x.real.pct)+". El modelo, con los mismos aportes: "+pc(x.modelo.pct)+(x.spy?". Solo S&P 500: "+pc(x.spy.pct):"")+".",
        m:"Diferencia contra el modelo: "+sg(x.real.valor-x.modelo.valor)+"."}); }
    return o;
  }
  function render(){
    var head=document.getElementById("pvHead"); if(!head||!Object.keys(D).length) return;
    var fs=fichas(), ap=((D.lea||{}).propuestas||[]), s=JSON.stringify([fs,ap]); if(s===sig) return; sig=s;
    var h=document.getElementById("pvSim"); if(!h){ h=document.createElement("div"); h.id="pvSim"; h.setAttribute("data-pesos","1"); head.parentNode.insertBefore(h,head.nextSibling); }
    var nb=fs.filter(function(f){return f.col===V;}).length, nr=fs.filter(function(f){return f.col===A;}).length, nm=fs.filter(function(f){return f.col===R;}).length, hoy=new Date();
    h.innerHTML='<div class="hd"><b>Cómo vienen las pruebas</b><span>'+hoy.getDate()+"/"+(hoy.getMonth()+1)+' · plata de mentira</span></div>'
      +'<div class="res"><div><b style="color:'+V+'">'+nb+'</b><span>bien</span></div><div><b style="color:'+A+'">'+nr+'</b><span>recuperando</span></div><div><b style="color:'+R+'">'+nm+'</b><span>mal</span></div></div>'
      +'<div class="gr">'+fs.map(function(f){return '<div class="f" style="border-left-color:'+f.col+'"><div class="t"><b>'+e(f.n)+'</b><em style="color:'+f.col+';background:rgba(160,175,160,.1)">'+e(f.est)+'</em></div><div class="n mono">'+e(f.val)+'</div><p>'+e(f.p)+'</p><p class="m">'+e(f.m)+'</p></div>';}).join("")+'</div>'
      +(ap.length?'<div class="ap"><small>LO QUE VA APRENDIENDO EL BOT</small>'+ap.map(function(a){return '<p>'+e(a.texto)+'</p>';}).join("")+'</div>':'');
  }
  load().then(function(){setTimeout(render,800);}); setInterval(render,3000); setInterval(function(){load().then(render);},120000);
})();
