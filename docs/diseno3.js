/* diseno3.js (25/12/2026, pedido de Agus) - Capa de diseño acordada con ChatGPT. Cargar AL FINAL.
   No toca datos ni la lógica de los otros scripts: solo estilos y acomodos de pantalla.
   - Tres niveles de lectura: 1) Colchón (de un golpe de ojo)  2) bolsillos y módulos (escaneo)  3) detalle (se abre al tocar).
   - Menú: Portfolio / Gastos / Perspectiva (principal) y por fuera US$, Monitor, Playbook, Simulaciones.
   - Gastos se abre ADENTRO de la app (misma página, sin salir). El link aparte sigue existiendo: /finanzas/
   - Noticias ampliables: en los diarios se ve el titular y se abre al tocar.
   Especificación completa: brand/DISENO_NOTICIAS.md */
(function(){
  var JADE="#BFD78D", ORO="#E8C36A", ARC="#D9967E";
  var P='body[data-vista="portfolio"] .bot-bar[data-g]';
  var st=document.createElement("style"); st.id="d3css";
  st.textContent=[
    /* ---------- general (celular) ---------- */
    '@media(max-width:859px){',
    'body{padding-left:16px!important;padding-right:16px!important;padding-bottom:calc(104px + env(safe-area-inset-bottom))!important}',
    '#pvHead{margin:0 -16px 16px!important;padding:8px 16px 8px!important}',
    '#pvHead .pvRow{row-gap:8px!important}',
    '#pvBrand{gap:9px!important}#pvBrand svg{width:28px!important;height:28px!important}',
    '#pvBrand .pvEye{font-size:9.5px!important}#pvBrand .pvName{font-size:18px!important;margin-top:2px!important}',
    '#pvTabs{padding:4px!important;border-radius:16px!important;background:var(--surface)!important}',
    '#pvTabs button{height:52px;padding:0 2px!important;font-size:16px!important;font-weight:700!important;gap:3px!important;border-radius:12px!important}',
    '#pvTabs button small{font-size:12px!important;font-weight:500!important;opacity:.78!important}',
    '#pvSec{justify-content:flex-start!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '#pvSec::-webkit-scrollbar{display:none}',
    '#pvSec button{flex:none;height:34px;padding:0 12px!important;font-size:13px!important;font-weight:600!important}',
    'body.pv-min #pvBrand,body.pv-min #pvSec{display:none!important}',
    'body.pv-min #rcTip{display:none!important}',
    '#rcFab{width:48px!important;height:48px!important;right:16px!important;bottom:calc(16px + env(safe-area-inset-bottom))!important}',
    '#rcFab svg{width:22px!important;height:22px!important}',
    '#rcTip{right:72px!important;bottom:calc(22px + env(safe-area-inset-bottom))!important;font-size:13px!important;padding:8px 12px!important}',
    '}',
    '#pvTabs button.on{background:'+JADE+'!important;color:#0F1A14!important}',
    '#pvSec button.on{border-color:'+JADE+'!important;color:'+JADE+'!important}',
    /* ---------- Gastos adentro de la app ---------- */
    '#gastosSec{display:none}',
    'body[data-vista="gastos"] #gastosSec{display:block;position:fixed;left:0;right:0;bottom:0;top:var(--d3top,170px);z-index:40;background:var(--soil)}',
    '#gastosSec iframe{width:100%;height:100%;border:0;display:block;background:var(--soil)}',
    'body[data-vista="gastos"]>*:not(#pvHead):not(#gastosSec):not(#pvSplash):not(#pvGate):not(script):not(style){display:none!important}',
    'body[data-vista="gastos"]{overflow:hidden}',
    /* ---------- Portfolio: Colchón protagonista ---------- */
    '#pvResumen .rr{border-radius:14px!important;padding:16px!important}',
    '#pvResumen .rr.col{position:relative;overflow:hidden;background:var(--surface)!important;border:1.5px solid '+ORO+'!important;border-radius:18px!important;padding:22px 20px 18px!important}',
    '#pvResumen .rr.col:before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:'+ORO+'}',
    '#pvResumen .d3t{font-size:22px;font-weight:700;line-height:1.1;color:var(--ink)}',
    '#pvResumen .rr.col .tot{font-size:42px!important;font-weight:700!important;color:#F1E3B4!important;margin-top:4px!important;letter-spacing:-.04em!important}',
    '#pvResumen .rr.col .gan{margin-top:10px!important}',
    '#pvResumen .rr.col .gan .chip{font-size:15px!important;font-weight:600!important;padding:6px 12px!important;color:#F1E3B4!important;border-color:rgba(232,195,106,.6)!important}',
    '#pvResumen .d3m{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}',
    '#pvResumen .d3m small{display:block;font-size:14px;font-weight:500;color:var(--muted);line-height:1.25}',
    '#pvResumen .d3m b{display:block;font-size:20px;font-weight:700;margin-top:2px}',
    '#pvResumen .d3m div:last-child{text-align:right}',
    '#pvResumen .d3l{display:inline-block;margin-top:14px;font-size:15px;font-weight:700;color:'+ORO+';cursor:pointer}',
    /* ---------- bolsillos ---------- */
    '#pvResumen .kp{margin-top:8px!important;gap:8px!important}',
    '#pvResumen .k{background:var(--surface);border-radius:12px!important;padding:12px!important}',
    '#pvResumen .k .eb{font-size:14px!important;font-weight:600!important;letter-spacing:0!important;text-transform:none!important;color:var(--muted)!important}',
    '#pvResumen .k b{font-size:23px!important;margin:4px 0 8px!important;letter-spacing:-.03em!important}',
    '#pvResumen .k .chip{font-size:13px!important;font-weight:600!important;padding:4px 9px!important}',
    '#pvResumen .chip.up{color:'+JADE+'!important}#pvResumen .chip.dn{color:'+ARC+'!important;border-color:rgba(217,150,126,.5)!important}',
    /* ---------- módulos ---------- */
    '#pvResumen .g2{gap:20px!important;margin-top:20px!important}',
    '#pvResumen h3{font-size:19px!important}',
    '#pvResumen h3 a{font-size:15px!important;color:'+JADE+'!important}',
    '#pvResumen .dn2 svg{width:120px!important}',
    '#pvResumen .lg{font-size:15px!important;font-weight:500}',
    '#pvResumen .id{gap:12px!important;padding:12px 0!important;border-top-color:var(--hair)!important}',
    '#pvResumen .id span.tk{flex:none!important;font-size:15px!important;font-weight:700!important;min-width:58px;padding:6px 8px!important}',
    '#pvResumen .id span:not(.tk){font-size:15px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '#pvResumen .id em{font-size:13px!important;font-weight:500}',
    '#pvResumen .d3det{font-size:20px!important;font-weight:700;margin:30px 0 2px!important;display:block!important}',
    /* ---------- detalle de fondos: acordeón compacto ---------- */
    P+'{padding:12px 2px!important;margin:0!important;border:0!important;border-bottom:1px solid var(--hair)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;min-height:60px;opacity:1!important}',
    P+' .bn{font-size:16px!important;font-weight:600!important;color:var(--ink)!important;gap:2px!important;letter-spacing:0!important}',
    P+' .bn small{font-size:13.5px!important;opacity:1!important;color:var(--muted);letter-spacing:0!important}',
    P+' .bn .desde,'+P+' .bk,'+P+' .bv{display:none!important}',
    P+' .bt{font-size:18px!important;font-weight:600!important;color:var(--ink)!important}',
    P+' .bg{font-size:13px!important;gap:6px!important}',
    P+' .bg .bp{font-size:12px!important;padding:2px 7px!important}',
    P+' .bd{gap:10px!important;opacity:1!important}',
    P+'.abierto{border-bottom-color:transparent!important;margin-bottom:10px!important}',
    'body[data-vista="portfolio"] .bot-bar[data-g="mas"]{min-height:48px;border-bottom:0!important;font-size:14px!important;opacity:.8!important;justify-content:center!important}',
    /* ---------- noticias ampliables (diarios) ---------- */
    '.dv .nota,.dv .lp{cursor:pointer}',
    '.dv .nota:not(.d3o)>p,.dv .nota:not(.d3o)>.num{display:none!important}',
    '.dv .lp:not(.d3o)>.paso,.dv .lp:not(.d3o)>.cam{display:none!important}',
    '.dv .nota>h3,.dv .lp>h3{position:relative;padding-right:30px}',
    '.dv .nota>h3:after,.dv .lp>h3:after{content:"+";position:absolute;right:2px;top:-2px;font:400 24px/1.1 "Space Grotesk",system-ui,sans-serif;color:var(--muted)}',
    '.dv .nota.d3o>h3:after,.dv .lp.d3o>h3:after{content:"\\2013"}'
  ].join("");
  document.head.appendChild(st);

  var $=function(i){return document.getElementById(i);};

  /* ---- cabecera: al bajar quedan solo las tres pestañas ---- */
  var min=false;
  window.addEventListener("scroll",function(){
    var y=window.scrollY||0;
    if(!min&&y>150){min=true;document.body.classList.add("pv-min");}
    else if(min&&y<30){min=false;document.body.classList.remove("pv-min");}
  },{passive:true});

  /* ---- nombres del menú: "Portfolio" en lugar de "Real" ---- */
  function nombres(){
    var b=document.querySelector('#pvTabs button[data-v="portfolio"]');
    if(b&&b.getAttribute("data-n2")&&!b.getAttribute("data-d3")){ b.setAttribute("data-d3","1"); b.innerHTML="Portfolio<small>lo que tengo</small>"; }
  }

  /* ---- Gastos adentro de la app ---- */
  var GURL="/finanzas/?emb=1";
  /* Solo se abre adentro si el servidor de Gastos permite mostrarse dentro de esta misma página (X-Frame-Options distinto de DENY).
     Si no lo permite, Gastos se abre aparte como siempre. Se revisa solo, sin tocar nada. */
  var embOK=false, embVisto=false;
  function puedeEmbeber(){ var h=location.hostname; return (h.indexOf("cripto.")===0||h==="vm.semillaredes.com")&&embOK; }
  (function(){ var h=location.hostname; if(!(h.indexOf("cripto.")===0||h==="vm.semillaredes.com")){ embVisto=true; return; }
    fetch(GURL,{method:"HEAD",credentials:"same-origin",cache:"no-store"}).then(function(r){ var x=(r.headers.get("x-frame-options")||"").toUpperCase(); embOK=r.ok&&x!=="DENY"; embVisto=true; }).catch(function(){ embVisto=true; });
  })();
  function topGastos(){ var h=$("pvHead"); if(h) document.documentElement.style.setProperty("--d3top",Math.round(h.getBoundingClientRect().bottom)+"px"); }
  function marcarGastos(){
    var on=document.body.getAttribute("data-vista")==="gastos", g=document.querySelector('#pvTabs button[data-n="gastos"]');
    if(g){ g.classList.toggle("on",on); g.setAttribute("aria-selected",on); }
    if(on&&!embOK){ if(embVisto){ var pf=document.querySelector('#pvTabs button[data-v="portfolio"]'); if(pf) pf.click(); } return; }
    if(on){
      Array.prototype.forEach.call(document.querySelectorAll('#pvTabs button[data-v],#pvSec button[data-s],#pvSec button[data-v]'),function(b){ b.classList.remove("on"); });
      var s=$("gastosSec"); if(!s){ s=document.createElement("div"); s.id="gastosSec"; document.body.appendChild(s); }
      if(!s.firstChild){ var f=document.createElement("iframe"); f.title="Gastos"; f.src=GURL; s.appendChild(f); }
      if(min){min=false;document.body.classList.remove("pv-min");}
      topGastos();
    }
  }
  function abrirGastos(){
    document.body.setAttribute("data-vista","gastos");
    try{ localStorage.setItem("pv_vista","gastos"); }catch(e){}
    window.scrollTo(0,0); marcarGastos(); setTimeout(topGastos,60);
  }
  document.addEventListener("click",function(e){
    var g=e.target.closest&&e.target.closest('#pvTabs button[data-n="gastos"],#pvTabs button[data-go]');
    if(g&&puedeEmbeber()){ e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); abrirGastos(); return; }
    if(e.target.closest&&e.target.closest("#pvHead")) setTimeout(marcarGastos,0);
  },true);
  window.addEventListener("resize",function(){ if(document.body.getAttribute("data-vista")==="gastos") topGastos(); });

  /* ---- Portfolio: Colchón solo arriba, bolsillos afuera, metas adentro del Colchón ---- */
  function real(){
    var r=$("pvResumen"); if(!r) return;
    var col=r.querySelector(".rr.col"); if(!col||col.getAttribute("data-d3")) return;
    col.setAttribute("data-d3","1");
    var kp=col.querySelector(".kp"); if(kp) r.insertBefore(kp,col.nextSibling);
    var eb=col.querySelector(".eb"); if(eb){ eb.className="d3t"; eb.removeAttribute("style"); eb.textContent="Colch\u00f3n"; }
    var tot=col.querySelector(".tot"); if(tot&&/\.\d\d$/.test(tot.textContent)) tot.textContent=tot.textContent.replace(/\.\d\d$/,"");
    var gan=col.querySelector(".gan");
    if(gan){ var sp=gan.querySelectorAll("span"); if(sp[1]) sp[1].parentNode.removeChild(sp[1]);
      if(sp[0]){ var m=/([\d.,]+)\s*meses/.exec(sp[0].textContent); if(m) sp[0].textContent=m[1]+" meses cubiertos"; } }
    var bar=col.querySelector('div[style*="position:relative"]'); if(bar){ bar.style.height="10px"; bar.style.marginTop="16px"; }
    var metas=null; Array.prototype.forEach.call(r.querySelectorAll(".g2 .rr"),function(c){ if(c.querySelector(".mt")) metas=c; });
    if(metas&&bar){
      var x='<div class="d3m">';
      Array.prototype.forEach.call(metas.querySelectorAll(".mt"),function(mt){
        var n=mt.querySelector(".l b"), sps=mt.querySelectorAll(".l span span"), pc=mt.querySelector(".l b.mono");
        x+='<div><small>Meta '+(n?n.textContent:"")+' \u00b7 <span>'+(sps.length?sps[sps.length-1].textContent:"")+'</span></small><b class="mono">'+(pc?pc.textContent:"")+'</b></div>';
      });
      x+='</div><a class="d3l" data-ir="persp">Ver Perspectiva \u2192</a>';
      var w=document.createElement("div"); w.innerHTML=x; bar.parentNode.appendChild(w);
      metas.style.display="none";
    }
    if(!r.querySelector(".d3det")){ var h=document.createElement("h3"); h.className="d3det"; h.textContent="Detalle de mis fondos"; r.appendChild(h); }
  }

  /* ---- noticias ampliables: una abierta por vez ---- */
  document.addEventListener("click",function(e){
    if(!e.target.closest) return; if(e.target.closest("button,a,summary")) return;
    var n=e.target.closest(".dv .nota,.dv .lp"); if(!n) return;
    var abierta=n.classList.contains("d3o");
    Array.prototype.forEach.call(n.parentNode.querySelectorAll(".d3o"),function(o){ o.classList.remove("d3o"); });
    if(!abierta) n.classList.add("d3o");
  });

  function tic(){ nombres(); real(); marcarGastos(); }
  tic(); setInterval(tic,400);
  new MutationObserver(function(){ real(); }).observe(document.body,{childList:true,subtree:true});
})();
