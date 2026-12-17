/* IKLAN PEMBUKA MEREK — putar video YSL/Dior lalu langsung ke produknya */
(function(){
  var VIDEO={ysl:"videos/ysl.mp4",dior:"videos/dior.mp4"};
  var LABEL={ysl:"Yves Saint Laurent",dior:"Dior"};
  var box=null,vid=null,done=null,timer=null;

  function build(){
    box=document.createElement("div");box.className="intro-overlay";box.setAttribute("role","dialog");box.setAttribute("aria-label","Iklan");
    box.innerHTML='<video class="intro-video" playsinline preload="auto"></video><div class="intro-bar"><span class="intro-label"></span><div><button type="button" class="intro-btn" data-snd aria-label="Suara">🔊</button><button type="button" class="intro-btn intro-skip">Lewati ›</button></div></div><i class="intro-progress"></i>';
    document.body.appendChild(box);
    vid=box.querySelector("video");
    box.querySelector(".intro-skip").addEventListener("click",finish);
    box.querySelector("[data-snd]").addEventListener("click",function(e){vid.muted=!vid.muted;e.currentTarget.textContent=vid.muted?"🔇":"🔊"});
    vid.addEventListener("ended",finish);
    vid.addEventListener("error",finish);
    vid.addEventListener("timeupdate",function(){if(vid.duration)box.querySelector(".intro-progress").style.width=(vid.currentTime/vid.duration*100)+"%"});
    document.addEventListener("fullscreenchange",function(){if(!document.fullscreenElement&&done)finish()});
    document.addEventListener("keydown",function(e){if(done&&e.key==="Escape")finish()});
  }

  function finish(){
    if(!done)return;
    clearTimeout(timer);
    var cb=done;done=null;
    try{vid.pause()}catch(e){}
    box.classList.remove("show");document.documentElement.classList.remove("intro-open");
    try{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){})}catch(e){}
    cb();
  }

  function play(key,cb){
    if(!box)build();
    done=cb;
    box.querySelector(".intro-label").textContent=LABEL[key];
    vid.muted=false;box.querySelector("[data-snd]").textContent="🔊";
    vid.src=VIDEO[key];
    box.classList.add("show");document.documentElement.classList.add("intro-open");
    try{var rf=box.requestFullscreen||box.webkitRequestFullscreen;if(rf){var r=rf.call(box);if(r&&r.catch)r.catch(function(){})}}catch(e){}
    // jika video tidak ada / tidak mulai dalam 4 detik -> langsung ke produk
    timer=setTimeout(function(){if(vid.readyState<3||vid.currentTime===0)finish()},4000);
    var p=vid.play();
    if(p&&p.catch)p.catch(function(){
      vid.muted=true;box.querySelector("[data-snd]").textContent="🔇";
      var q=vid.play();if(q&&q.catch)q.catch(finish);
    });
  }

  function brandOf(s){s=(s||"").toLowerCase();return /merek=ysl|yves saint laurent|^ysl$/.test(s)?"ysl":/merek=dior|^dior$/.test(s)?"dior":null}

  document.addEventListener("click",function(e){
    if(e.defaultPrevented||e.__introPass)return;
    // 1) tautan ke produk suatu merek
    var a=e.target.closest&&e.target.closest("a[href*='merek=']");
    if(a&&!(e.ctrlKey||e.metaKey||e.shiftKey)){
      var k=brandOf(a.getAttribute("href"));
      if(k){e.preventDefault();e.stopPropagation();var href=a.href;play(k,function(){location.href=href});return}
    }
    // 2) tombol merek di halaman Produk
    var chip=e.target.closest&&e.target.closest(".brand-chip");
    if(chip){
      var k2=brandOf(chip.dataset.brand);
      if(k2){e.preventDefault();e.stopPropagation();play(k2,function(){var ev=new MouseEvent("click",{bubbles:true,cancelable:true});ev.__introPass=true;chip.dispatchEvent(ev);window.scrollTo({top:0,behavior:"smooth"})})}
    }
  },true);
})();
