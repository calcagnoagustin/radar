/* resumen_real.js (25/12/2026, pedido de Agus: "dashboard data-first") - Resumen arriba de la vista Real:
   total en cartera, los cuatro bolsillos reales, composicion, metas e ideas del radar.
   Solo lee los JSON que ya publica cada bot (colchon, retiro, riesgo, binance, monitor). No inventa numeros. */
(function(){
  var D={}, sig="", F={col:"colchon_data.json",ret:"retiro_data.json",rie:"riesgo_data.json",bin:"binance_data.json",mon:"monitor_data.json"};
  var st=document.createElement("style");
  st.textContent=[
    '#pvResumen{display:none;max-width:1080px;margin:0 auto 22px}',
    'body[data-vista="portfolio"] #pvResumen{display:block}',
    '#pvResumen .rr{border:1px solid var(--hair);background:var(--surface);border-radius:20px;padding:18px}',
    '#pvResumen .rr.col{border-color:rgba(200,180,120,.6);background:linear-gradient(135deg,rgba(200,180,120,.16),rgba(200,180,120,.03));cursor:pointer}',
    '#pvResumen .eb{font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);font-weight:600}',
    '#pvResumen .tot{font-size:44px;font-weight:700;letter-spacing:-.02em;line-height:1.05;margin-top:6px}',
    '#pvResumen .gan{font-size:15px;font-weight:700;margin-top:6px}',
    '#pvResumen .kp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}',
    '#pvResumen .k{border:1px solid var(--hair);border-radius:16px;padding:12px;cursor:pointer;min-width:0}',
    '#pvResumen .k b{display:block;font-size:22px;font-weight:700;margin:5px 0 7px;letter-spacing:-.01em}',
    '#pvResumen .chip{display:inline-block;font-size:12px;font-weight:600;border:1px solid var(--hair);border-radius:99px;padding:4px 9px;color:var(--muted);white-space:nowrap}',
    '#pvResumen .chip.up{color:#bfd78d;border-color:rgba(191,215,141,.45)}#pvResumen .chip.dn{color:#e58f7c;border-color:rgba(229,143,124,.45)}',
    '#pvResumen .g2{display:grid;grid-template-columns:1fr;gap:14px;margin-top:14px}',
    '#pvResumen h3{font-size:17px;font-weight:700;margin:0;display:flex;justify-content:space-between;align-items:center;gap:10px}',
    '#pvResumen h3 a{font-size:13px;font-weight:700;color:#bfd78d;cursor:pointer;white-space:nowrap}',
    '#pvResumen .dn2{display:flex;align-items:center;gap:18px;margin-top:14px}',
    '#pvResumen .lg{flex:1;display:grid;gap:9px;font-size:15px}',
    '#pvResumen .lg div{display:flex;justify-content:space-between;gap:8px}#pvResumen .lg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:8px}',
    '#pvResumen .mt{margin-top:14px}#pvResumen .mt .l{display:flex;justify-content:space-between;font-size:14.5px;margin-bottom:7px;gap:8px}',
    '#pvResumen .bar{height:10px;border-radius:9px;background:rgba(160,175,160,.16);overflow:hidden}#pvResumen .bar i{display:block;height:100%;border-radius:9px;background:#bfd78d}',
    '#pvResumen .id{display:flex;align-items:center;gap:10px;padding:11px 0;border-top:1px solid var(--hair);font-size:14.5px;line-height:1.3}',
    '#pvResumen .id:first-of-type{border-top:0}#pvResumen .tk{flex:none;font-size:12px;font-weight:700;border:1px solid var(--hair);border-radius:8px;padding:5px 8px;min-width:48px;text-align:center}',
    '#pvResumen .id span{flex:1;min-width:0}#pvResumen .id em{font-style:normal;color:var(--muted);font-size:13px;white-space:nowrap}',
    '@media(min-width:860px){#pvResumen .top{display:grid;grid-template-columns:1.1fr 2fr;gap:18px;align-items:center}#pvResumen .kp{grid-template-columns:repeat(4,1fr);margin-top:0}#pvResumen .g2{grid-template-columns:1fr 1fr}#pvResumen .g3{grid-column:1/3}}'
  ].join("");
  document.head.appendChild(st);
  function f2(n){return "$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
  function f0(n){return "$"+Math.round(n).toLocaleString("en-US");}
  function dm(f){return f?String(f).slice(8,10)+"/"+String(f).slice(5,7):"";}
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function load(){return Promise.all(Object.keys(F).map(function(k){return fetch("./"+F[k]+"?ts="+Date.now()).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)D[k]=j;}).catch(function(){});}));}
  function host(){
    var h=document.getElementById("pvResumen"); if(h) return h;
    var head=document.getElementById("pvHead"); if(!head) return null;
    h=document.createElement("div"); h.id="pvResumen"; head.parentNode.insertBefore(h,head.nextSibling);
    h.addEventListener("click",function(e){
      var k=e.target.closest("[data-ir]"); if(!k) return; var v=k.getAttribute("data-ir"), b;
      if(v==="persp") b=document.querySelector('#pvTabs button[data-v="persp"]');
      else if(v==="monitor") b=document.querySelector('#pvSec button[data-s="monitor"]')||document.querySelector('#pvTabs button[data-v="monitor"]');
      else { b=document.querySelector('.bot-bar[data-g="'+v+'"]'); if(b){ b.scrollIntoView({behavior:"smooth",block:"start"}); } return; }
      if(b) b.click();
    });
    return h;
  }
  function render(){
    if(!D.col||!D.ret) return; var h=host(); if(!h) return;
    var s=JSON.stringify([D.col.saldo_usd,D.ret.total_usd,(D.rie||{}).saldo_usd,(D.bin||{}).saldo_usd,(D.mon||{}).generado]); if(s===sig) return; sig=s;
    var col=D.col.saldo_usd||0, ret=D.ret.total_usd||0, rie=(D.rie||{}).saldo_usd||0, otr=(D.bin||{}).saldo_usd||0, tot=col+ret+rie+otr;
    var gan=D.ret.gan_usd||0, costo=D.ret.costo_usd||0, pr=costo?100*gan/costo:0, meses=col/(D.col.gasto_mensual_usd||1);
    var P=[["Colchón",col,"#c8b478"],["Retiro",ret,"#bfd78d"],["Riesgo",rie,"#e9a45c"],["Otros",otr,"#8fa094"]];
    var C=2*Math.PI*42, off=0, arcs=P.map(function(p){var l=tot?C*p[1]/tot:0, a='<circle cx="60" cy="60" r="42" fill="none" stroke="'+p[2]+'" stroke-width="16" stroke-dasharray="'+l.toFixed(2)+' '+(C-l).toFixed(2)+'" stroke-dashoffset="'+(-off).toFixed(2)+'" transform="rotate(-90 60 60)"/>'; off+=l; return a;}).join("");
    var m6=D.col.meta_usd||0, m3=D.col.meta_1_usd||0;
    var meta=function(n,v,m){var p=m?Math.min(100,100*v/m):0; return '<div class="mt"><div class="l"><span><b>'+n+'</b> <span style="color:var(--muted)">· meta </span><span style="color:var(--muted)">'+f0(m)+'</span></span><b class="mono">'+p.toFixed(1)+'%</b></div><div class="bar"><i style="width:'+Math.max(1,p)+'%"></i></div></div>';};
    var M=D.mon||{}, ideas=(M.proximos||[]).map(function(x){return [x.t,x.momento||"próximo balance",x.fecha];}).concat((M.balances||[]).map(function(x){return [x.t,x.titulo,x.fecha];})).slice(0,3);
    var p6=m6?Math.min(100,100*col/m6):0, p3=m6?100*m3/m6:0;
    h.innerHTML='<div class="rr col" data-ir="colchon"><div class="top"><div><div class="eb" style="color:#e2cf98">Colchón · lo que realmente tengo</div><div class="tot mono" style="color:#f1e3b4">'+f2(col)+'</div>'
      +'<div class="gan"><span class="chip" style="color:#e2cf98;border-color:rgba(226,207,152,.5)">cubre '+meses.toFixed(1)+' meses</span> <span style="font-weight:500;color:var(--muted);font-size:13.5px;margin-left:4px">'+p6.toFixed(1)+'% de la meta</span></div>'
      +'<div style="position:relative;height:8px;border-radius:9px;background:rgba(160,175,160,.18);margin-top:14px"><div style="height:100%;width:'+Math.max(1,p6)+'%;border-radius:9px;background:#d8c690"></div><div style="position:absolute;top:-4px;bottom:-4px;left:'+p3+'%;width:2px;background:rgba(160,175,160,.6)"></div></div></div>'
      +'<div class="kp">'
      +'<div class="k" data-ir="total"><div class="eb">Total en cartera</div><b class="mono">'+f0(tot)+'</b><span class="chip '+(gan>=0?"up":"dn")+'"><span>'+(gan>=0?"+":"−")+f0(Math.abs(gan))+'</span> ganancia</span></div>'
      +'<div class="k" data-ir="retiro"><div class="eb">Retiro</div><b class="mono">'+f0(ret)+'</b><span class="chip '+(pr>=0?"up":"dn")+'">'+(pr>=0?"▲ +":"▼ ")+pr.toFixed(2)+'%</span></div>'
      +'<div class="k" data-ir="riesgo"><div class="eb">Riesgo</div><b class="mono">'+f0(rie)+'</b><span class="chip">Interactive Brokers</span></div>'
      +'<div class="k" data-ir="binance"><div class="eb">Otros</div><b class="mono">'+f0(otr)+'</b><span class="chip">Binance</span></div>'
      +'</div></div></div>'
      +'<div class="g2"><div class="rr"><h3>Composición</h3><div class="dn2"><svg viewBox="0 0 120 120" style="width:128px;flex:none">'+arcs+'<text x="60" y="57" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">'+f0(tot)+'</text><text x="60" y="72" text-anchor="middle" font-size="9" fill="currentColor" opacity=".6">Total</text></svg>'
      +'<div class="lg">'+P.map(function(p){return '<div><span><i style="background:'+p[2]+'"></i>'+p[0]+'</span><b class="mono">'+(tot?(100*p[1]/tot).toFixed(1):"0.0")+'%</b></div>';}).join("")+'</div></div></div>'
      +'<div class="rr"><h3>Metas del colchón <a data-ir="persp">Ver Perspectiva →</a></h3>'+meta("3 meses",col,m3)+meta("6 meses",col,m6)+'</div>'
      +(ideas.length?'<div class="rr g3"><h3>Ideas en el radar <a data-ir="monitor">Ver Monitor →</a></h3><div style="margin-top:6px">'+ideas.map(function(i){return '<div class="id"><span class="tk mono">'+esc(i[0])+'</span><span>'+esc(i[1])+'</span><em>'+dm(i[2])+'</em></div>';}).join("")+'</div></div>':'')
      +'</div>';
  }
  load().then(function(){setTimeout(render,700);}); setInterval(render,3000); setInterval(function(){load().then(render);},120000);
})();
