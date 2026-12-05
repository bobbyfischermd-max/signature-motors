// Signature Motors: complete-engine selector (family -> variant), comparison highlight and inquiry preselect.
(function(){
var D={"m120": {"name": "M120 V12", "group": "M120 V12", "file": "engine-m120.html", "std": "NOT ASSIGNED", "bp": "NOT ASSIGNED", "ti": "NOT ASSIGNED", "v12": true}, "m113": {"name": "M113 V8", "group": "M113", "file": "engine-m113.html", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "NOT ASSIGNED", "v12": false}, "m113k": {"name": "M113K Supercharged V8", "group": "M113K", "file": "engine-m113k.html", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "FORTHCOMING", "v12": false}, "m156": {"name": "M156 6.2L AMG V8", "group": "M156 AMG", "file": "engine-m156.html", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "FORTHCOMING", "v12": false}, "m157": {"name": "M157 5.5L Twin-Turbo V8", "group": "M157 AMG", "file": "engine-m157.html", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "IN DEVELOPMENT", "v12": false}, "m272": {"name": "M272 V6", "group": "M272 V6", "file": "engine-m272.html", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "NOT ASSIGNED", "v12": false}, "m273-4-7": {"name": "M273 4.7L V8", "group": "M273 V8", "file": "engine-m273.html", "std": "IN DEVELOPMENT", "bp": "IN DEVELOPMENT", "ti": "NOT ASSIGNED", "v12": false}, "m273-5-5": {"name": "M273 5.5L V8", "group": "M273 V8", "file": "engine-m273.html", "std": "IN DEVELOPMENT", "bp": "IN DEVELOPMENT", "ti": "NOT ASSIGNED", "v12": false}, "m278": {"name": "M278 Twin-Turbo V8", "group": "M278", "file": "engine-m278.html", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "FORTHCOMING", "v12": false}, "m177": {"name": "M177 4.0L Twin-Turbo V8", "group": "M177", "file": "engine-programme.html#catalogue", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "FORTHCOMING", "v12": false}, "m178": {"name": "M178 4.0L Twin-Turbo V8 (AMG GT)", "group": "M178", "file": "engine-programme.html#catalogue", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "FORTHCOMING", "v12": false}, "m256": {"name": "M256 3.0L Turbo Inline-Six", "group": "M256", "file": "engine-programme.html#catalogue", "std": "FORTHCOMING", "bp": "FORTHCOMING", "ti": "FORTHCOMING", "v12": false}}, ORDER=["m120", "m113", "m113k", "m156", "m157", "m272", "m273-4-7", "m273-5-5", "m278", "m177", "m178", "m256"];
var fam=document.getElementById('sel-family'), v=document.getElementById('sel-variant'), sum=document.getElementById('sel-summary'), q=document.getElementById('q-engine');
if(!fam) return;
function cls(s){return s==='AVAILABLE'?'st-available':(s==='IN DEVELOPMENT'?'st-dev':(s==='NOT ASSIGNED'?'st-na':'st-forth'));}
function lab(s){return '<span class="st '+cls(s)+'">'+s+'</span>';}
function fill(){ v.innerHTML=''; ORDER.forEach(function(id){ if(D[id].group===fam.value){ var o=document.createElement('option'); o.value=id; o.textContent=D[id].name; v.appendChild(o);} }); upd(); }
function upd(){ var d=D[v.value]; if(!d) return;
  sum.innerHTML='<strong>'+d.name+'</strong> &middot; '+(d.v12?'Olexa V12 programme: OL6, OL7 and SR75':('M Series '+lab(d.std)+' &middot; S Series '+lab(d.bp)+' &middot; SR Series '+lab(d.ti)))+'<br><a href="'+d.file+'">Engine family page</a> &middot; <a href="#inquiry">Request pricing for this engine</a>';
  document.querySelectorAll('#cmp-table tbody tr').forEach(function(r){ r.classList.toggle('hl', r.getAttribute('data-fam')===v.value); });
  if(q) q.value=v.value; }
fam.addEventListener('change',fill); v.addEventListener('change',upd);
var p=new URLSearchParams(location.search).get('family');
if(p && D[p]){ fam.value=D[p].group; fill(); v.value=p; upd(); } else fill();
})();

(function(){
  function boot(){
    var roots=document.querySelectorAll('[data-subtabs]');
    if(!roots.length) return;
    roots.forEach(function(wrap){
      var parent=wrap.parentElement;
      var tabs=[].slice.call(wrap.querySelectorAll('[role=tab]'));
      var panels=['rescue','upgrade'].map(function(id){return document.getElementById(id)}).filter(Boolean);
      function show(id){
        tabs.forEach(function(t){
          var on=t.getAttribute('aria-controls')===id;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.classList.toggle('is-on', on);
        });
        panels.forEach(function(p){ p.hidden = p.id!==id; });
      }
      tabs.forEach(function(t){
        t.addEventListener('click', function(e){
          e.preventDefault();
          var id=t.getAttribute('aria-controls');
          show(id);
          if(history.replaceState) history.replaceState(null,'','#'+id);
        });
      });
      var hash=(location.hash||'#rescue').replace('#','');
      if(!document.getElementById(hash)) hash='rescue';
      show(hash);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
