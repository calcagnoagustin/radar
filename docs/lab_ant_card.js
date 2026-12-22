(function(){
  if(document.getElementById("antlabCard")) return;
  function montar(){
    var grid=document.querySelector("#retlabRadar .lab-grid"); if(!grid){ setTimeout(montar,400); return; }
    var c=document.createElement("div"); c.className="card"; c.id="antlabCard";
    c.innerHTML='<div class="head"><span class="title">ANT: &iquest;y si compro m&aacute;s?</span><span class="eyebrow" id="antlabE">simulaci&oacute;n a 12 meses</span></div><div class="body" id="antlabB"></div>';
    grid.appendChild(c);
    var f=function(n,d){d=(d==null)?0:d;return (n<0?"-":"")+"$"+Math.abs(Number(n)||0).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d})};
    var col=function(v){return v>0?"#BFD78D":(v<0?"#D9967E":"")};
    fetch("./lab_ant_data.json?ts="+Date.now()).then(function(r){return r.json()}).then(function(d){
      var p0=d.cedear_ars/d.mep, sel=d.ritmos[1];
      function calc(r,obj){
        var q=d.q, costo=d.q*d.avg_usd, puesto=0, pf=obj/d.ratio;
        for(var m=1;m<=d.meses;m++){ var p=p0+(pf-p0)*m/d.meses; q+=r; costo+=r*p; puesto+=r*p; }
        var val=q*pf, resto=d.fondo_usd-d.q*p0+d.aporte_normal_usd*d.meses;
        return {q:q,puesto:puesto,val:val,gan:val-costo,peso:val/(resto+val)*100};
      }
      function pintar(){
        var h='<div style="font-size:12px;color:var(--faint);margin-bottom:6px">CEDEARs de ANT por mes</div><div style="display:flex;gap:8px;margin-bottom:12px">';
        d.ritmos.forEach(function(r){h+='<button data-r="'+r+'" style="flex:1;padding:10px 0;border-radius:10px;font-size:15px;cursor:pointer;border:1px solid '+(r===sel?'#BFD78D':'rgba(255,255,255,.18)')+';background:'+(r===sel?'rgba(191,215,141,.18)':'transparent')+';color:inherit">'+r+'</button>';});
        h+='</div>';
        var x0=calc(sel,d.escenarios[0].usd);
        h+='<div class="kv"><span class="lbl">Hoy ten&eacute;s</span><span class="mono">'+d.q+' CEDEARs &middot; '+f(d.q*p0)+'</span></div>';
        h+='<div class="kv"><span class="lbl">En 12 meses tendr&iacute;as</span><span class="mono">'+x0.q+' CEDEARs</span></div>';
        d.escenarios.forEach(function(e){var x=calc(sel,e.usd);
          h+='<div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.08)"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>'+e.n+'</b><span style="font-size:11px;color:var(--faint)">acci&oacute;n a US$'+e.usd+'</span></div>'+
            '<div class="kv"><span class="lbl">Pon&eacute;s en el a&ntilde;o</span><span class="mono">'+f(x.puesto)+'</span></div>'+
            '<div class="kv"><span class="lbl">Tu ANT valdr&iacute;a</span><span class="mono">'+f(x.val)+'</span></div>'+
            '<div class="kv"><span class="lbl">Gan&aacute;s o perd&eacute;s</span><span class="mono" style="color:'+col(x.gan)+'">'+(x.gan>0?"+":"")+f(x.gan)+'</span></div>'+
            '<div class="kv"><span class="lbl">Parte del fondo en ANT</span><span class="mono">'+x.peso.toFixed(1)+'%</span></div></div>';});
        h+='<div class="hint">En d&oacute;lares. Hoy la acci&oacute;n vale US$'+d.accion_usd+' y ANT es el '+(d.q*p0/d.fondo_usd*100).toFixed(1)+'% del fondo. '+d.regla+' '+d.fuente+'</div>';
        document.getElementById("antlabB").innerHTML=h;
        Array.prototype.forEach.call(document.querySelectorAll("#antlabB button"),function(b){b.onclick=function(){sel=Number(b.getAttribute("data-r"));pintar();};});
      }
      pintar();
    }).catch(function(){ document.getElementById("antlabB").innerHTML='<span class="err">lab_ant_data.json a&uacute;n no disponible</span>'; });
  }
  montar();
})();
