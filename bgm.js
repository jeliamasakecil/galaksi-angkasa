/* bgm.js : musik latar dari kode, tanpa file mp3.
   Pakai:  <script src="bgm.js"></script><script>BGM.start("adv")</script>   ("adv" | "learn" | "story")
   Otomatis: kecil saat ada suara narasi, berhenti saat tab disembunyikan, ikut gpa-mute ("1" = bisu).
   Kalau kamu punya mp3 sendiri, taruh di audio/bgm-adv.mp3, bgm-learn.mp3, bgm-story.mp3 : file itu dipakai lebih dulu. */
(function(){
var W=window,ac,mg,tm,st=0,mode="",mp=null,useFile=0,ducked=0,VOL=.2,DUCK=.06,armed=0;
var S={
 adv:{ms:170,lt:"triangle",bt:"sawtooth",ld:.2,lv:.13,bv:.045,
  l:[523,587,659,784,880,784,659,587,523,659,784,1047,880,784,659,587],b:[131,131,165,165,147,147,196,196]},
 learn:{ms:210,lt:"sine",bt:"triangle",ld:.12,lv:.15,bv:.07,
  l:[784,0,880,0,988,880,784,0,659,0,784,880,988,0,1175,988],b:[196,196,247,247,220,220,262,262]},
 story:{ms:430,lt:"sine",bt:"sine",ld:1,lv:.12,bv:.05,
  l:[659,988,784,988,659,880,698,880,587,880,698,880,523,784,659,784],b:[131,131,110,110,117,117,98,98]}};
function muted(){try{return localStorage.getItem("gpa-mute")=="1"}catch(e){return false}}
function init(){if(ac)return;var C=W.AudioContext||W.webkitAudioContext;if(!C)return;ac=new C();mg=ac.createGain();mg.gain.value=VOL;mg.connect(ac.destination)}
function tone(f,t,d,ty,v){var o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)}
function level(){var v=ducked?DUCK:VOL;if(mg&&ac)mg.gain.setTargetAtTime(v,ac.currentTime,.15);if(mp)mp.volume=Math.min(1,ducked?.12:.45)}
function tick(){if(useFile||!ac||ac.state!="running"||document.hidden||muted())return;var s=S[mode];if(!s)return;var t=ac.currentTime+.03,i=st%16;
  if(s.l[i])tone(s.l[i],t,s.ld,s.lt,s.lv);if(i%2==0)tone(s.b[i/2%8],t,s.ld*2.2,s.bt,s.bv);st++}
function loop(){clearInterval(tm);if(S[mode])tm=setInterval(tick,S[mode].ms)}
function go(){init();if(ac&&ac.state=="suspended")ac.resume();if(useFile&&mp&&!muted())mp.play().catch(function(){});loop()}
function arm(){if(armed)return;armed=1;["pointerdown","touchend","click","keydown"].forEach(function(e){W.addEventListener(e,go,{passive:true})})}
/* narasi dari Audio apa pun: musik mengecil otomatis */
var op=W.HTMLMediaElement&&HTMLMediaElement.prototype.play;
if(op)HTMLMediaElement.prototype.play=function(){var a=this;if(a!==mp){if(!a._bg){a._bg=1;["ended","pause","error","emptied"].forEach(function(e){a.addEventListener(e,function(){ducked=0;level()})})}ducked=1;level()}return op.apply(this,arguments)};
document.addEventListener("visibilitychange",function(){if(!ac)return;if(document.hidden){ac.suspend();if(mp)mp.pause()}else if(!muted()){ac.resume();if(useFile&&mp)mp.play().catch(function(){})}});
W.BGM={
 start:function(m){mode=m;st=0;useFile=0;
  try{mp=new Audio("audio/bgm-"+m+".mp3");mp.loop=true;mp.volume=.45;mp.addEventListener("canplaythrough",function(){useFile=1},{once:true})}catch(e){mp=null}
  arm();loop()},
 stop:function(){clearInterval(tm);if(mp)mp.pause()},
 mute:function(b){if(b){if(mp)mp.pause()}else go()}};
})();
