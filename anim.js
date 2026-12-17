/* ANIMASI — BLOOMÉ BEAUTY */
(function(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var root=document.documentElement;root.classList.add("js-anim");

  var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target;el.classList.add("in");io.unobserve(el);
      setTimeout(function(){el.classList.add("done")},1400);
    });
  },{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;

  function mark(el,i){
    if(el.classList.contains("reveal"))return;
    el.classList.add("reveal");
    el.style.setProperty("--d",((i%4)*0.1)+"s");
    if(io)io.observe(el);else el.classList.add("in");
  }
  function scan(){
    document.querySelectorAll(".trust-strip>div,.section-heading,.category-card,.brand-card,.product-card,.promo-copy,.promo-visual,.why-intro,.why-points>div,.footer-top>div,.products-hero>*,.shop-toolbar").forEach(mark);
  }
  scan();

  // produk dirender lewat JS (filter/cari) -> pantau perubahan
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,30)}).observe(document.body,{childList:true,subtree:true});

  // bayangan header saat scroll
  var h=document.querySelector(".site-header");
  function sc(){if(h)h.classList.toggle("scrolled",window.scrollY>10)}
  window.addEventListener("scroll",sc,{passive:true});sc();

  // badge jumlah keranjang/favorit "pop" saat berubah
  document.querySelectorAll(".count").forEach(function(c){
    new MutationObserver(function(){c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}).observe(c,{childList:true,characterData:true,subtree:true});
  });
})();
