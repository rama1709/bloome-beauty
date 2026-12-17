/* LATAR HERO HIDUP — debu emas yang melayang pelan (kanvas ringan) */
(function(){
  var c=document.getElementById("heroDust");if(!c)return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var ctx=c.getContext("2d"),W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2),P=[],run=true,N;
  function size(){var r=c.parentNode.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);N=Math.round(Math.min(90,Math.max(26,W/20)));while(P.length<N)P.push(mk(true));P.length=N}
  function mk(init){return{x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*2.6+.8,vy:Math.random()*.35+.12,vx:(Math.random()-.5)*.25,a:Math.random()*.7+.3,t:Math.random()*6.28,s:Math.random()*.02+.006,bok:Math.random()<.14}}
  function frame(){
    if(!run)return;
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){
      var p=P[i];p.y-=p.vy;p.x+=p.vx+Math.sin(p.t)*.18;p.t+=p.s;
      if(p.y<-12||p.x<-12||p.x>W+12){P[i]=mk(false);continue}
      var tw=.55+.45*Math.sin(p.t*3),rad=p.bok?p.r*5:p.r,al=p.a*tw*(p.bok?.28:1);
      var g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,rad*3);
      g.addColorStop(0,"rgba(243,220,164,"+al+")");g.addColorStop(.4,"rgba(201,162,92,"+al*.45+")");g.addColorStop(1,"rgba(201,162,92,0)");
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,rad*3,0,6.283);ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  size();window.addEventListener("resize",size);
  // berhenti saat hero tidak terlihat (hemat baterai)
  if("IntersectionObserver" in window)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(frame)}run=v;},{threshold:0}).observe(c.parentNode);
  requestAnimationFrame(frame);
})();

/* HERO — galeri foto berganti otomatis + keterangan + angka */
(function(){
  var wrap=document.querySelector(".hero-image-main");if(!wrap)return;
  var slides=[].slice.call(wrap.querySelectorAll("img.slide")),dots=[].slice.call(document.querySelectorAll(".hero-dots button")),
      cap=document.querySelector(".hero-cap"),num=document.querySelector(".hero-dots em"),
      DATA=[{b:"Yves Saint Laurent",n:"Libre Intense",h:"produk.html?merek=ysl"},{b:"Yves Saint Laurent",n:"Libre",h:"produk.html?merek=ysl"},{b:"Dior",n:"Dior Prestige",h:"produk.html?merek=dior"}],
      cur=0,DUR=6000,t;
  slides.forEach(function(s){s.style.objectPosition=s.dataset.pos||"50% 50%"});
  function show(i){
    cur=(i+slides.length)%slides.length;
    slides.forEach(function(s,k){s.classList.toggle("active",k===cur)});
    dots.forEach(function(d,k){d.classList.remove("on");void d.offsetWidth;d.classList.toggle("on",k===cur);d.style.setProperty("--dur",DUR+"ms")});
    if(num)num.textContent="0"+(cur+1)+" / 0"+slides.length;
    if(cap){cap.classList.add("swap");setTimeout(function(){var d=DATA[cur];cap.querySelector(".hero-cap-brand").textContent=d.b;cap.querySelector(".hero-cap-name").textContent=d.n;cap.querySelector(".hero-cap-link").setAttribute("href",d.h);cap.classList.remove("swap")},350)}
  }
  function loop(){clearTimeout(t);t=setTimeout(function(){show(cur+1);loop()},DUR)}
  dots.forEach(function(d,k){d.addEventListener("click",function(){show(k);loop()})});
  var art=document.querySelector(".hero-art");
  if(art){art.addEventListener("mouseenter",function(){clearTimeout(t)});art.addEventListener("mouseleave",loop)}
  show(0);
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)loop();

  // angka asli dari data produk
  try{
    if(typeof products!=="undefined"){
      var pc=document.querySelector("[data-count=products]"),vc=document.querySelector("[data-count=variants]");
      if(pc)pc.textContent=products.length;
      if(vc)vc.textContent=products.reduce(function(a,p){return a+p.variants.length},0);
    }
  }catch(e){}
})();
