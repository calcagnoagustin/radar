/* moneda.js (25/12/2026, pedido de Agus) - Boton para ver todo en dolares o en pesos al dolar blue del dia.
   El blue (venta) se lee de dolarapi.com cada vez que se abre la pagina. No toca los datos: solo cambia el texto en pantalla
   de los importes en dolares ("$1,234.56" y "US$ 1.234") y los vuelve a dejar igual al cambiar de nuevo. */
(function(){
  var KEY="pv_moneda", modo="usd", blue=0, fecha="";
  try{ modo=localStorage.getItem(KEY)==="ars"?"ars":"usd"; }catch(e){}
  var RE1=/^([+\-\u2212]?)\$(\d{1,3}(?:,\d{3})*(?:\.\d+)?)$/, RE2=/^([+\-\u2212]?)US\$\s?(\d{1,3}(?:\.\d{3})*(?:,\d+)?)$/;
  var css=document.createElement("style");
  css.textContent='body.pv-pesos .pv-ars.pv-ars.pv-ars.pv-ars{font-size:0!important}body.pv-pesos .pv-ars.pv-ars.pv-ars.pv-ars::after{content:attr(data-ars);font-size:min(var(--pvfs),9vw);white-space:nowrap}';
  document.head.appendChild(css);
  function ars(n){ var a=Math.abs(n); return "$\u00a0"+(a>=1e6?(a/1e6).toFixed(a>=1e7?1:2).replace(".",",")+" M":Math.round(a).toLocaleString("es-AR")); }
  function valor(t){
    var m=RE1.exec(t); if(m) return [m[1],parseFloat(m[2].replace(/,/g,""))];
    m=RE2.exec(t); if(m) return [m[1],parseFloat(m[2].replace(/\./g,"").replace(",","."))];
    return null;
  }
  function saltar(el){ while(el&&el!==document.body){ if(el.id==="pvHead"||el.id==="pvGate"||el.id==="monitorSec"||(el.hasAttribute&&el.hasAttribute("data-pesos"))||(el.id&&el.id.indexOf("rc")===0)) return true; el=el.parentNode; } return false; }
  /* No se cambia el texto (otros scripts lo leen para sumar): el importe en pesos se dibuja encima con CSS. */
  function pasada(){
    document.body.classList.toggle("pv-pesos",modo==="ars"&&blue>0);
    if(!blue) return;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null), n, lista=[];
    while((n=w.nextNode())) lista.push(n);
    lista.forEach(function(n){
      var p=n.parentNode; if(!p||p.childNodes.length!==1||p.namespaceURI!=="http://www.w3.org/1999/xhtml"||/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.tagName)) return;
      var t=n.nodeValue.trim(); if(t.indexOf("$")<0){ if(p.classList.contains("pv-ars")){p.classList.remove("pv-ars");} return; }
      var v=valor(t); if(!v||saltar(p)){ if(p.classList.contains("pv-ars")) p.classList.remove("pv-ars"); return; }
      var c=v[0]+ars(v[1]*blue);
      if(!p.classList.contains("pv-ars")){ var was=document.body.classList.contains("pv-pesos"); p.style.setProperty("--pvfs",getComputedStyle(p).fontSize); p.classList.add("pv-ars"); }
      if(p.getAttribute("data-ars")!==c) p.setAttribute("data-ars",c);
    });
  }
  function boton(){
    var h=document.getElementById("pvHead"); if(!h) return;
    var p=document.getElementById("pvBlue");
    if(!p){
      p=document.createElement("div"); p.id="pvBlue"; p.setAttribute("data-pesos","1");
      p.style.cssText="max-width:1080px;margin:-6px auto 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--muted)";
      p.innerHTML='<span id="pvBlueT"></span><span id="pvMon" style="flex:none;display:inline-flex;border:1px solid var(--hair);border-radius:999px;padding:3px;gap:2px"><button data-m="usd">US$</button><button data-m="ars">ARS</button></span>';
      h.parentNode.insertBefore(p,h.nextSibling);
      p.addEventListener("click",function(e){ var b=e.target.closest("button[data-m]"); if(!b) return; e.preventDefault(); modo=b.getAttribute("data-m"); try{localStorage.setItem(KEY,modo);}catch(x){} pintar(); pasada(); });
    }
    pintar();
  }
  function pintar(){
    var p=document.getElementById("pvBlue"); if(!p) return;
    var v=document.body.getAttribute("data-vista"); p.style.display=(v==="portfolio"||v==="persp")?"flex":"none";
    Array.prototype.forEach.call(p.querySelectorAll("button[data-m]"),function(b){ var on=b.getAttribute("data-m")===modo; b.style.cssText="appearance:none;border:0;cursor:pointer;font:700 12.5px/1 'Space Grotesk',system-ui,sans-serif;padding:8px 13px;border-radius:999px;background:"+(on?"#c5e86c":"transparent")+";color:"+(on?"#0d1512":"var(--muted)"); });
    var t=document.getElementById("pvBlueT"); if(t) t.textContent=blue?(modo==="ars"?"En pesos al d\u00f3lar blue de hoy: $ ":"D\u00f3lar blue de hoy: $ ")+Math.round(blue).toLocaleString("es-AR")+(fecha?" ("+fecha+")":""):"";
  }
  function cargar(){
    return fetch("https://dolarapi.com/v1/dolares/blue",{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(j){
      if(j&&j.venta>0){ blue=j.venta; fecha=j.fechaActualizacion?String(j.fechaActualizacion).slice(8,10)+"/"+String(j.fechaActualizacion).slice(5,7):""; pintar(); }
    }).catch(function(){});
  }
  cargar().then(pasada); setInterval(function(){boton(); pasada();},1200); setInterval(cargar,1800000);
})();
