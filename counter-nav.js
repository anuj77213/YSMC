/* The Yuvi's Cafe – Counter: side menu / bottom menu (Vyapar jaisa). Purane buttons ko hataye bina unhe menu mein rakhta hai. */
(function(){
var SITE="https://anuj77213.github.io/YSMC/";
var $=function(i){return document.getElementById(i)};
var N=[["home","📥","Orders"],["bill","🧾","Naya Bill"],["items","📋","Items"],["rep","📊","Hisaab"],["hist","📁","History"],["web","🌐","Website"],["set","⚙️","Settings"]];
var css='header #nb,header #itb,header #rpb,header #hv,header a.gl{display:none!important}'
+'#nv{position:fixed;z-index:45;background:#2a1710;display:flex}'
+'#nv button{background:none;border:0;color:#f3dcc0;font:inherit;font-weight:700;cursor:pointer;border-radius:12px;display:flex;align-items:center;gap:10px;padding:12px 14px;text-align:left;position:relative;box-shadow:none}'
+'#nv button.on{background:rgba(255,255,255,.16);color:#fff;box-shadow:inset 3px 0 0 #ff8a1f}#nv button.pri{background:linear-gradient(135deg,#ff8a1f,#e8420b);color:#fff;margin-bottom:8px}'
+'#nv .bg{background:#fff;color:#e8420b;border-radius:99px;padding:0 8px;font-size:12px;margin-left:auto}#nv .bg:empty{display:none}'
+'#nv small{display:none}#nvs{display:none;position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);align-items:flex-end;justify-content:center}#nvs.on{display:flex}'
+'#nvp{background:#fffaf1;width:min(100%,420px);box-sizing:border-box;border-radius:18px 18px 0 0;padding:16px;display:grid;gap:10px}'
+'#nvp button{box-sizing:border-box}#nvset{display:grid;gap:10px}#nvset label{display:flex;gap:8px;align-items:center}#nvm button{width:100%;margin-bottom:8px;text-align:left}'
+'@media(min-width:900px){#nv{left:0;top:0;bottom:0;width:190px;flex-direction:column;padding:14px 10px;gap:4px}body{padding-left:190px}#nv .mo,#nvm{display:none}#nv small{display:block;color:#f3dcc0;font-weight:800;padding:4px 14px 12px;font-size:14px}#nvs{align-items:center}#nvp{border-radius:18px}}'
+'@media(max-width:899px){#nv{left:0;right:0;bottom:0;height:64px;justify-content:space-around;align-items:center;padding:0 4px}#nv button{flex-direction:column;gap:2px;font-size:11px;padding:6px 2px;flex:1;justify-content:center;text-align:center}#nv button span.i{font-size:20px}#nv .dk{display:none}#nv .bg{position:absolute;top:2px;right:14px;margin:0}body{padding-bottom:72px}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var nv=document.createElement("nav");nv.id="nv";
nv.innerHTML='<small>The Yuvi\'s Cafe</small>'+N.map(function(x,i){
  var c=(x[0]==="bill"?"pri ":"")+(x[0]==="hist"||x[0]==="web"||x[0]==="set"?"dk":"");
  return '<button type="button" class="'+c+'" data-n="'+x[0]+'"><span class="i">'+x[1]+'</span><span>'+x[2]+'</span><b class="bg" id="bg-'+x[0]+'"></b></button>';
}).join("")+'<button type="button" class="mo" data-n="more"><span class="i">⋯</span><span>Aur</span></button>';
document.body.appendChild(nv);
var sh=document.createElement("div");sh.id="nvs";
sh.innerHTML='<div id="nvp"><b>⚙️ Settings</b><div id="nvm"><button type="button" class="g" data-n="hist">📁 History</button><button type="button" class="g" data-n="web">🌐 Website</button></div><div id="nvset"></div><button type="button" class="g" id="nvx">Band karein</button></div>';
document.body.appendChild(sh);
[$("auto")&&$("auto").parentNode,$("rb")&&$("rb").parentNode,$("pr"),$("test")].forEach(function(e){if(e)$("nvset").appendChild(e)});
function closeAll(){["mb","im","ifm","rp","gh"].forEach(function(i){var e=$(i);if(e){e.classList.remove("on");if(i==="gh")e.style.display="none"}});sh.classList.remove("on")}
function click(id){var b=$(id);if(b)b.click()}
function mark(){
  try{var h=view==="hist";
    nv.querySelector('[data-n="home"]').classList.toggle("on",!h);nv.querySelector('[data-n="hist"]').classList.toggle("on",h);
    $("bg-home").textContent=orders.length||"";$("bg-hist").textContent=hist.length||"";
  }catch(e){}
}
function go(n){
  if(n==="home"){closeAll();if(view==="hist")click("hv")}
  else if(n==="bill"){closeAll();click("nb")}
  else if(n==="items"){closeAll();click("itb")}
  else if(n==="rep"){closeAll();click("rpb")}
  else if(n==="hist"){closeAll();if(view!=="hist")click("hv")}
  else if(n==="web"){window.open(SITE,"_blank","noopener")}
  else sh.classList.add("on");
  mark();
}
nv.onclick=function(e){var b=e.target.closest("[data-n]");if(b)go(b.getAttribute("data-n"))};
sh.onclick=function(e){if(e.target===sh||e.target.id==="nvx"){sh.classList.remove("on");return}var b=e.target.closest("[data-n]");if(b){sh.classList.remove("on");go(b.getAttribute("data-n"))}};
setInterval(mark,800);mark();
})();