/* Mesin menu bersama untuk learning.html dan storybook.html. Pengaturan ada di tiap halaman (CFG). */
(function(){
var C=window.CFG,S=document.getElementById("stage"),muted=false,vo=null,pend=null;
try{muted=localStorage.getItem("gpa-mute")=="1"}catch(e){}
var css='*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}html,body{height:100%;background:#0c0e2b;overflow:hidden;font-family:Fredoka,"Trebuchet MS",ui-rounded,system-ui,sans-serif;color:#fff}button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;touch-action:manipulation}button:focus-visible{outline:4px solid #FFD36B;outline-offset:3px}'+
'#stage{position:relative;width:min(100vw,520px);height:100dvh;margin:0 auto;overflow:hidden;display:flex;flex-direction:column;background:radial-gradient(120% 80% at 50% 0%,'+C.c1+','+C.c2+' 40%,#14163f)}'+
'.bg{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity .6s}.bg.on{opacity:1}'+
'.star{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;animation:tw 3s ease-in-out infinite}@keyframes tw{0%,100%{opacity:.15}50%{opacity:1}}'+
'.hd{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) 12px 8px}.hd h1{flex:1;font-size:clamp(20px,6vw,28px);font-weight:700;line-height:1.1;text-shadow:0 3px 10px #000a}.hd small{display:block;font-size:.55em;font-weight:500;opacity:.9}'+
'.rb{width:54px;height:54px;flex:none;border-radius:50%;font-size:24px;background:#ffffff33;border:2px solid #ffffff77;backdrop-filter:blur(4px)}.rb:active{transform:scale(.88)}'+
'.sc{position:relative;flex:1;overflow-y:auto;padding:6px 14px calc(26px + env(safe-area-inset-bottom))}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+
'.tc{position:relative;aspect-ratio:1/1.05;border-radius:24px;overflow:hidden;padding:8px;display:flex;flex-direction:column;justify-content:flex-end;background-size:cover;background-position:center;box-shadow:0 6px 16px #0006;border:3px solid #ffffff66;text-align:left}'+
'.tc .e{position:absolute;top:12%;left:0;right:0;text-align:center;font-size:clamp(44px,15vw,70px);filter:drop-shadow(0 4px 6px #0006)}.tc b{position:relative;font-size:clamp(13px,3.8vw,16px);font-weight:700;line-height:1.15;background:#0007;padding:6px 8px;border-radius:12px}'+
'.tc .n{position:absolute;top:8px;left:8px;min-width:30px;height:30px;padding:0 8px;border-radius:15px;background:#FFD36B;color:#3b2a00;font-weight:700;display:grid;place-items:center}.tc .k{position:absolute;top:8px;right:10px;font-size:22px}'+
'.tc.lock{filter:saturate(.45) brightness(.78)}.tc:active{transform:scale(.95)}'+
'#modal{position:absolute;inset:0;z-index:30;display:none;place-items:center;background:#0a0c2299;padding:20px}#modal.on{display:grid}'+
'.card{width:100%;max-width:400px;padding:24px 20px 20px;border-radius:30px;text-align:center;color:#303477;background:#fff;box-shadow:0 14px 40px #000a;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}.card .big{font-size:54px}.card p{font-size:clamp(16px,4.6vw,19px);line-height:1.5;font-weight:500;margin:8px 0 16px}'+
'.card button{min-height:60px;padding:0 36px;border-radius:32px;font-size:20px;font-weight:700;color:#fff;background:linear-gradient(180deg,#7951A8,#303477);box-shadow:0 6px 0 #1b1d52}.card button:active{transform:translateY(5px)}@keyframes pop{from{transform:scale(.6);opacity:0}}'+
'@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:css}));
S.innerHTML='<div class="bg" id="bg"></div><header class="hd"><button class="rb" id="bk" aria-label="Kembali">⬅️</button><h1>'+C.title+'<small>'+C.sub+'</small></h1><button class="rb" id="mu" aria-label="Suara">🔊</button></header><div class="sc"><div class="grid" id="grid"></div></div><div id="modal"><div class="card"><div class="big">🚧✨</div><p>'+C.soon+'</p><button id="ok">Oke!</button></div></div>';
for(var i=0;i<36;i++){var st=document.createElement("i");st.className="star";st.style.left=Math.random()*100+"%";st.style.top=Math.random()*100+"%";st.style.animationDelay=Math.random()*3+"s";S.insertBefore(st,S.children[1])}
function tryImgs(a,ok){(function n(j){if(j>=a.length)return;var m=new Image();m.onload=function(){ok(a[j])};m.onerror=function(){n(j+1)};m.src=a[j]})(0)}
tryImgs([C.bg,"assets/background.webp"],function(s){var b=document.getElementById("bg");b.style.backgroundImage="url("+s+")";b.classList.add("on")});
function voice(n){if(vo){try{vo.pause()}catch(e){}}if(muted||!n)return;try{vo=new Audio("audio/"+n+".mp3");var p=vo.play();if(p&&p.catch)p.catch(function(){pend=n})}catch(e){}}
document.addEventListener("pointerdown",function(){if(pend){var n=pend;pend=null;voice(n)}},true);
var mu=document.getElementById("mu");function paint(){mu.textContent=muted?"🔇":"🔊"}paint();
mu.onclick=function(){muted=!muted;try{localStorage.setItem("gpa-mute",muted?"1":"0")}catch(e){}if(muted&&vo){try{vo.pause()}catch(e){}}paint()};
document.getElementById("bk").onclick=function(){location.href=C.home};
document.getElementById("ok").onclick=function(){document.getElementById("modal").classList.remove("on")};
C.items.forEach(function(t,i){var b=document.createElement("button");b.className="tc lock";b.setAttribute("aria-label",t.name);
  b.style.backgroundImage="linear-gradient(160deg,"+t.a+","+t.b+")";
  b.innerHTML='<span class="e">'+t.e+'</span>'+(C.num?'<span class="n">'+(i+1)+'</span>':"")+'<span class="k">🔒</span><b>'+t.name+'</b>';
  tryImgs([t.img],function(s){b.style.backgroundImage="url("+s+"),linear-gradient(160deg,"+t.a+","+t.b+")";b.firstChild.style.display="none"});
  function open(){b.classList.remove("lock");b.querySelector(".k").remove();b.onclick=function(){location.href=C.reader+"?id="+t.id}}
  b.onclick=function(){document.getElementById("modal").classList.add("on");voice(C.vsoon)};
  if(C.reader){fetch(t.data,{method:"HEAD"}).then(function(r){if(r.ok)open()}).catch(function(){})}
  document.getElementById("grid").appendChild(b)});
voice(C.vmenu);
})();
