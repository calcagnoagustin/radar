/* Portfolio Visión: pantalla de clave (24/12/2026, pedido de Agus). En el celular queda abierto; en otro lugar vuelve a pedirla. */
(function(){
  var h=location.hostname; if(!(h.indexOf('cripto.')===0||/github\.io$/.test(h)))return;
  var K='pv_ok_v1', OK='562e96b8e379aea0eaa325dbd649135ffc8207bff08ac295c5902d1b1cb7d72d', SAL='portfolio-vision-2026';
  function gastos(){var t=document.getElementById('pvTabs');if(!t){return setTimeout(gastos,300)}if(t.querySelector('[data-go]'))return;var b=document.createElement('button');b.setAttribute('data-go','gastos');b.innerHTML='<span class="pvDot"></span>Gastos';b.addEventListener('click',function(e){e.stopImmediatePropagation();e.preventDefault();location.href='https://vm.semillaredes.com/finanzas/'},true);t.appendChild(b)}
  try{ if(localStorage.getItem(K)===OK||sessionStorage.getItem(K)===OK){ gastos(); return; } }catch(e){}
  var st=document.createElement('style'); st.id='pvGateCss';
  st.textContent='body>*:not(#pvGate){display:none!important}#pvGate{position:fixed;inset:0;z-index:99999;background:#0e1512;color:#eef3ee;display:flex;align-items:center;justify-content:center;font-family:"Space Grotesk",system-ui,sans-serif;padding:24px}#pvGate form{width:100%;max-width:360px;text-align:center}#pvGate h1{font-size:30px;margin:0 0 6px}#pvGate p{color:#a3b1a7;margin:0 0 22px;font-size:17px}#pvGate input[type=password]{width:100%;font-size:30px;text-align:center;letter-spacing:.25em;padding:16px;border-radius:16px;border:1px solid #2e3a32;background:#1e2721;color:#eef3ee;box-sizing:border-box}#pvGate label{display:flex;gap:10px;align-items:center;justify-content:center;margin:18px 0;font-size:17px}#pvGate label input{width:24px;height:24px}#pvGate button{width:100%;font:700 20px/1 inherit;padding:18px;border:0;border-radius:16px;background:#7fd0a2;color:#10201a}#pvGate .e{min-height:26px;color:#f0a26b;margin-top:14px;font-size:17px}';
  document.documentElement.appendChild(st);
  function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
  function probar(c){var e=new TextEncoder();return crypto.subtle.importKey('raw',e.encode(c),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',salt:e.encode(SAL),iterations:300000,hash:'SHA-256'},k,256)}).then(hex)}
  function ui(){
    var d=document.createElement('div'); d.id='pvGate';
    d.innerHTML='<form><h1>Portfolio Visión</h1><p>Ingresá tu clave</p><input type="password" inputmode="numeric" autocomplete="off" placeholder="••••••"><label><input type="checkbox"> Es mi celular: dejar abierto</label><button>Entrar</button><div class="e"></div></form>';
    document.body.appendChild(d);
    var f=d.querySelector('form'), i=d.querySelector('input[type=password]'), c=d.querySelector('input[type=checkbox]'), er=d.querySelector('.e'), fallos=0;
    c.checked=/iPhone|Android.+Mobile/.test(navigator.userAgent); i.focus();
    f.addEventListener('submit',function(ev){ev.preventDefault();er.textContent='';var v=(i.value||'').replace(/\D/g,'');i.value='';
      setTimeout(function(){probar(v).then(function(r){ if(r===OK){ try{(c.checked?localStorage:sessionStorage).setItem(K,OK)}catch(e){} d.remove(); st.remove(); gastos(); } else { fallos++; er.textContent='Clave incorrecta.'; } })}, Math.min(8000, fallos*1500)); });
  }
  if(document.body) ui(); else document.addEventListener('DOMContentLoaded',ui);
})();
