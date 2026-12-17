// Katalog YSL & Dior Beauty (contoh); elemen ke-7 = merek (default YSL). Harga & nama varian dapat diubah di sini.
const BRAND="Yves Saint Laurent";
const D=[
["Parfum","Libre Eau de Parfum","TERLARIS","4.9","Parfum wanita dengan karakter floral hangat. Pilih ukuran sesuai seleramu.",[["Libre EDP 30 ml",1650000],["Libre EDP 50 ml",2250000],["Libre EDP 90 ml",3100000]]],
["Parfum","Libre Intense Eau de Parfum","","4.8","Versi Libre yang lebih pekat dan hangat.",[["Libre Intense EDP 50 ml",2450000]]],
["Makeup","Rouge Pur Couture","FAVORIT","4.9","Lipstik ikonik dengan pilihan warna klasik. Pilih shade yang paling cocok dengan gayamu.",[["01 Le Rouge",720000],["09 Rose Stiletto",720000],["70 Le Nu",720000],["1966 Rouge Libre",720000]]],
["Parfum","Black Opium","TERLARIS","4.9","Parfum wanita beraroma manis dan hangat untuk malam hari.",[["Black Opium EDP 30 ml",1550000],["Black Opium EDP 50 ml",2150000],["Black Opium EDP 90 ml",2950000]]],
["Parfum","Black Opium Intense","","4.8","Versi Black Opium yang lebih pekat untuk malam hari.",[["Black Opium Intense 50 ml",2350000]]],
["Makeup","Touche Éclat Illuminating Pen","FAVORIT","4.8","Pen pencerah untuk memberi sentuhan cahaya pada area wajah pilihanmu.",[["1 Luminous Radiance",690000],["2 Luminous Ivory",690000],["2.5 Luminous Vanilla",690000]]],
["Parfum","Mon Paris","BARU","4.8","Parfum wanita beraroma floral-fruity yang feminin.",[["Mon Paris EDP 30 ml",1600000],["Mon Paris EDP 50 ml",2200000],["Mon Paris EDP 90 ml",3000000]]],
["Parfum","Mon Paris Intensément","","4.7","Versi Mon Paris yang lebih intens dan dalam.",[["Mon Paris Intensément 50 ml",2400000]]],
["Parfum","Y Eau de Parfum","","4.8","Parfum pria beraroma segar-aromatik dengan karakter modern.",[["Y EDP 40 ml",1500000],["Y EDP 60 ml",2000000],["Y EDP 100 ml",2700000]]],
["Parfum","Y Le Parfum","","4.8","Versi Y dengan konsentrasi parfum yang lebih pekat.",[["Y Le Parfum 60 ml",2300000]]],
["Parfum","MYSLF Eau de Parfum","BARU","4.7","Parfum pria dengan sentuhan floral-woody untuk keseharian.",[["MYSLF EDP 40 ml",1550000],["MYSLF EDP 60 ml",2050000],["MYSLF EDP 100 ml",2800000]]],
["Parfum","L'Homme Eau de Toilette","","4.7","Parfum pria klasik yang segar untuk keseharian.",[["L'Homme EDT 60 ml",1400000],["L'Homme EDT 100 ml",1900000]]],
["Parfum","La Nuit de L'Homme","","4.7","Parfum pria klasik beraroma hangat untuk malam hari.",[["La Nuit de L'Homme EDT 60 ml",1500000],["La Nuit de L'Homme EDT 100 ml",2000000]]],
["Parfum","Opium Eau de Parfum","","4.7","Parfum beraroma oriental yang dalam dan hangat.",[["Opium EDP 50 ml",2100000],["Opium EDP 90 ml",2900000]]],
["Makeup","Rouge Pur Couture The Slim","","4.8","Lipstik berbentuk ramping dengan pilihan warna berani.",[["1966 Rouge Libre",690000],["21 Rouge Paradoxe",690000],["Shade Nude",690000]]],
["Makeup","Loveshine Lip Oil Stick","BARU","4.7","Lip oil stick dengan hasil akhir mengilap. Ketersediaan shade dapat disesuaikan.",[["Shade Nude",650000],["Shade Rose",650000],["Shade Berry",650000]]],
["Makeup","Tatouage Couture Liquid Matte","","4.6","Pewarna bibir cair dengan hasil akhir matte. Ketersediaan shade dapat disesuaikan.",[["Shade Red",640000],["Shade Nude",640000],["Shade Berry",640000]]],
["Makeup","All Hours Foundation","","4.7","Foundation untuk pemakaian sehari-hari. Pilih shade yang paling mendekati warna kulitmu.",[["B10 Porcelain",980000],["B20 Ivory",980000],["B40 Sand",980000]]],
["Makeup","Lash Clash Mascara","","4.7","Maskara untuk memberi tampilan bulu mata lebih tebal.",[["Warna Hitam",620000]]],
["Makeup","Make Me Blush","BARU","4.6","Blush untuk memberi sentuhan warna pada pipi. Ketersediaan shade dapat disesuaikan.",[["Shade Pink",730000],["Shade Peach",730000],["Shade Rose",730000]]],
["Body Care","Black Opium Body Lotion","","4.7","Losion tubuh dengan aroma khas Black Opium.",[["Body Lotion 200 ml",780000]]],
["Body Care","Black Opium Shower Gel","","4.7","Sabun mandi cair dengan aroma khas Black Opium.",[["Shower Gel 200 ml",720000]]],
["Skincare","Pure Shots Night Reboot Serum","","4.7","Serum malam untuk melengkapi rutinitas perawatan kulit. Periksa komposisi pada kemasan sebelum dipakai.",[["Night Reboot Serum 30 ml",1450000],["Night Reboot Serum 50 ml",2050000]]],
["Parfum","Sauvage Eau de Toilette","TERLARIS","4.9","Parfum pria beraroma segar-aromatik. Pilih ukuran sesuai seleramu.",[["Sauvage EDT 60 ml",1750000],["Sauvage EDT 100 ml",2350000]],"Dior"],
["Parfum","Sauvage Eau de Parfum","","4.8","Parfum pria dengan karakter lebih hangat dan pekat.",[["Sauvage EDP 60 ml",2150000],["Sauvage EDP 100 ml",2850000]],"Dior"],
["Parfum","Sauvage Elixir","","4.8","Konsentrasi paling pekat dari seri Sauvage.",[["Sauvage Elixir 60 ml",2950000]],"Dior"],
["Parfum","J'adore Eau de Parfum","FAVORIT","4.9","Parfum wanita dengan karakter floral yang anggun.",[["J'adore EDP 30 ml",1700000],["J'adore EDP 50 ml",2300000],["J'adore EDP 100 ml",3100000]],"Dior"],
["Parfum","Miss Dior Eau de Parfum","BARU","4.8","Parfum wanita beraroma floral yang lembut dan feminin.",[["Miss Dior EDP 30 ml",1800000],["Miss Dior EDP 50 ml",2500000],["Miss Dior EDP 100 ml",3300000]],"Dior"],
["Parfum","Dior Homme Intense","","4.7","Parfum pria dengan karakter hangat dan elegan.",[["Dior Homme Intense EDP 50 ml",2200000],["Dior Homme Intense EDP 100 ml",3000000]],"Dior"],
["Parfum","Hypnotic Poison","","4.6","Parfum wanita beraroma manis dan dalam.",[["Hypnotic Poison EDT 50 ml",1700000],["Hypnotic Poison EDT 100 ml",2300000]],"Dior"],
["Makeup","Rouge Dior","FAVORIT","4.9","Lipstik dengan pilihan warna klasik. Pilih shade favoritmu.",[["999",780000],["100 Nude Look",780000],["720 Icone",780000]],"Dior"],
["Makeup","Dior Addict Lip Glow","TERLARIS","4.8","Pelembap bibir berwarna dengan hasil akhir natural.",[["001 Pink",650000],["004 Coral",650000],["012 Rosewood",650000]],"Dior"],
["Makeup","Dior Addict Lip Maximizer","","4.7","Lip gloss untuk tampilan bibir lebih berkilau.",[["001 Pink",640000],["004 Coral",640000]],"Dior"],
["Makeup","Forever Skin Glow Foundation","","4.7","Foundation untuk tampilan kulit segar bercahaya. Pilih shade yang paling mendekati warna kulitmu.",[["1N Neutral",1050000],["2N Neutral",1050000],["3N Neutral",1050000]],"Dior"],
["Makeup","Diorshow Mascara","","4.7","Maskara untuk memberi tampilan bulu mata lebih lentik dan tebal.",[["090 Hitam",690000]],"Dior"],
["Makeup","Backstage Rosy Glow Blush","BARU","4.7","Blush untuk memberi rona segar pada pipi.",[["001 Pink",650000],["004 Coral",650000]],"Dior"],
["Skincare","Capture Totale Serum","","4.7","Serum untuk melengkapi rutinitas perawatan kulit. Periksa komposisi pada kemasan sebelum dipakai.",[["Capture Totale Serum 30 ml",2400000],["Capture Totale Serum 50 ml",3300000]],"Dior"],
["Body Care","J'adore Body Care","","4.7","Perawatan tubuh dengan aroma khas J'adore.",[["Les Adorables Body Cream",900000]],"Dior"]
];
function art(t,c,i,b){b=(b||BRAND).toUpperCase();const P={Parfum:["#1a1117","#3f2736"],Makeup:["#251018","#5e2a3c"],Skincare:["#221a1c","#5a4636"],"Body Care":["#1d1318","#4a3040"]}[c]||["#1a1117","#3f2736"];
const I={Parfum:'<rect x="205" y="215" width="190" height="230" rx="14"/><rect x="265" y="165" width="70" height="50"/><rect x="250" y="120" width="100" height="46" rx="6"/>',
Makeup:'<rect x="255" y="290" width="90" height="170" rx="6"/><rect x="262" y="225" width="76" height="66"/><path d="M262 225 L338 225 L338 190 Q300 150 262 190Z"/>',
Skincare:'<rect x="250" y="210" width="100" height="240" rx="10"/><rect x="278" y="150" width="44" height="60"/><circle cx="300" cy="130" r="22"/>',
"Body Care":'<rect x="235" y="230" width="130" height="220" rx="16"/><rect x="275" y="170" width="50" height="60"/><rect x="262" y="135" width="76" height="36" rx="6"/>'}[c]||'';
const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dca4"/><stop offset=".5" stop-color="#b98f4e"/><stop offset="1" stop-color="#7a5a2a"/></linearGradient></defs><rect width="600" height="700" fill="url(#b)"/><rect x="24" y="24" width="552" height="652" fill="none" stroke="#b98f4e" stroke-width="1.5" opacity=".7"/><g fill="url(#g)" opacity=".92">${I}</g><text x="300" y="540" text-anchor="middle" font-family="Georgia,serif" font-size="${t.length>22?19:t.length>16?24:30}" fill="#f3dca4" letter-spacing="3">${t.toUpperCase().slice(0,26)}</text><text x="300" y="580" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#b98f4e" letter-spacing="7">${b}</text></svg>`;
return "data:image/svg+xml;utf8,"+encodeURIComponent(s)}
const OFFICIAL_PRODUCT_IMAGES = {
  "Rouge Pur Couture": "images/rouge-pur-couture.jpg",
  "Rouge Pur Couture The Slim": "images/rouge-pur-couture-the-slim.jpg",
  "Y Eau de Parfum": "images/y-eau-de-parfum.jpg",
  "L'Homme Eau de Toilette": "images/lhomme-edt.jpg",
  "La Nuit de L'Homme": "images/lhomme-la-nuit-de-lhomme.jpg",
  "Opium Eau de Parfum": "images/opium-eau-de-parfum.jpg",
  "Lash Clash Mascara": "images/lash-clash-mascara.jpg",
  "Make Me Blush": "images/make-me-blush.jpg",
  "Black Opium Body Lotion": "images/black-opium-body-care.jpg",
  "Black Opium Shower Gel": "images/black-opium-body-care.jpg",
  "Backstage Rosy Glow Blush": "images/backstage-rosy-glow-blush.jpg",
  "J'adore Body Care": "images/jadore-body-care.jpg",
  // YSL Beauty — official product packshots
  "Libre Eau de Parfum": "https://www.yslbeauty.co.id/dw/image/v2/BFZM_PRD/on/demandware.static/-/Sites-ysl-master-catalog/in_ID/dwd09d74c4/images/fragrance-free/WW-50424YSL/WW-50424YSL-3614272648425-90ml-IMAGE1.webp?q=85&sfrm=png&sw=600",
  "Black Opium": "images/black-opium.jpg",
  "Black Opium Intense": "images/black-opium.jpg",
  "Libre Intense Eau de Parfum": "https://www.yslbeauty.co.id/dw/image/v2/BFZM_PRD/on/demandware.static/-/Sites-ysl-master-catalog/in_ID/dwd09d74c4/images/fragrance-free/WW-50424YSL/WW-50424YSL-3614272648425-90ml-IMAGE1.webp?q=85&sfrm=png&sw=600",
  "Mon Paris Intensément": "https://cdn2.parfumdreams.de/image/product/59963-88841-8-36.webp",
  "Y Le Parfum": "images/y-eau-de-parfum.jpg",
  "Sauvage Eau de Parfum": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw9507a7bb/Y0685240/Y0685240_F068524009_E01_GHC.jpg?sw=800",
  "Sauvage Elixir": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw9507a7bb/Y0685240/Y0685240_F068524009_E01_GHC.jpg?sw=800",
  "Mon Paris": "https://cdn2.parfumdreams.de/image/product/59963-88841-8-36.webp",
  "MYSLF Eau de Parfum": "images/myslf-eau-de-parfum.jpg",
  "All Hours Foundation": "https://d3pllp7nz3wmw5.cloudfront.net/product_images/27931981722-1_XL.jpg",
  "Touche Éclat Illuminating Pen": "https://www.yslbeauty.co.id/dw/image/v2/BFZM_PRD/on/demandware.static/-/Sites-ysl-master-catalog/default/dw1d047aab/images/makeup/APAC-100089-YSL/APAC-100089-YSL-4935421768511-B10_PORCELAIN-IMAGE1.webp?q=85&sfrm=png&sw=600",
  "Loveshine Lip Oil Stick": "https://www.yslbeauty.co.id/dw/image/v2/BFZM_PRD/on/demandware.static/-/Sites-ysl-master-catalog/default/dw02333a71/images/makeup-lips/WW-51209YSL/3614274544732_YSL_loveshine_10_stardust_love_alt1.webp?q=85&sfrm=png&sw=600",
  "Tatouage Couture Liquid Matte": "https://www.yslbeauty.co.id/dw/image/v2/BFZM_PRD/on/demandware.static/-/Sites-ysl-master-catalog/default/dw1784409f/images/PACKSHOTS/MAKEUP/LIPS/LIPSTICK/WW-51289YSL_ysl_the_inks/3614274226638_ysl_the_inks_236_alt.webp?q=85&sfrm=jpg&sw=600",
  "Pure Shots Night Reboot Serum": "images/pure-shots-night-reboot-serum.jpg",
  // Dior — official Dior product packshots
  "Sauvage Eau de Toilette": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw9507a7bb/Y0685240/Y0685240_F068524009_E01_GHC.jpg?sw=800",
  "J'adore Eau de Parfum": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw553e8e33/Y0997096/Y0997096_C099700827_E01_GHC.jpg?sw=800",
  "Miss Dior Eau de Parfum": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dwcf891f41/Y0000393/Y0000393_E000001556_E01_GHC.jpg?sw=800",
  "Dior Homme Intense": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dwa6fb4b81/Y0479201/Y0479201_F047924709_E01_GHC.jpg?sw=800",
  "Rouge Dior": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dwb2e44bb1/Y0356009/Y0356009_C035600999_E01_GHC.jpg?sw=800",
  "Dior Addict Lip Glow": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw5c21ef26/Y0457000/Y0457000_C045700001_E01_GHC.jpg?sw=800",
  "Dior Addict Lip Maximizer": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw78720b99/Y0319000/Y0319000_C031900001_E01_GHC.jpg?sw=800",
  "Hypnotic Poison": "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw6de3982c/Y0998031/Y0998031_C099800246_E01_GHC.jpg?sw=800",
  "Forever Skin Glow Foundation": "https://images-na.ssl-images-amazon.com/images/I/61oYEIVM64L.jpg",
  "Diorshow Mascara": "https://www.adorebeauty.com.au/pim_media/000/418/759/3348901591898_24H_MASCARA_090_BLACK1.png",
  "Capture Totale Serum": "images/capture-totale-serum.jpg",
};
function productImage(name, brand, category, index) {
  if (OFFICIAL_PRODUCT_IMAGES[name]) return OFFICIAL_PRODUCT_IMAGES[name];
  // Do not show an unrelated product photo when an exact packshot is unavailable.
  return art(name, category, index, brand === "Dior" ? "DIOR" : "YSL");
}

const products=D.map((d,i)=>({id:i+1,name:d[1],brand:d[6]||BRAND,category:d[0],price:Math.min(...d[5].map(v=>v[1])),rating:d[3],tag:d[2],img:productImage(d[1],d[6]||BRAND,d[0],i),desc:d[4],variants:d[5].map(v=>({name:v[0],price:v[1]}))}));
document.addEventListener("DOMContentLoaded",()=>{const m={"Perawatan Kulit":"Skincare","Riasan":"Makeup","Perawatan Tubuh":"Body Care","Parfum":"Parfum"};
});

const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
let activeBrand="Semua",activeFilter="Semua",cart=JSON.parse(localStorage.getItem("bloomeCart2")||"[]"),wishlist=JSON.parse(localStorage.getItem("bloomeWishlist2")||"[]");
function save(){localStorage.setItem("bloomeCart2",JSON.stringify(cart));localStorage.setItem("bloomeWishlist2",JSON.stringify(wishlist));updateCounts()}
function toast(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2300)}
function updateCounts(){if($("#cartCount"))$("#cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);if($("#wishCount"))$("#wishCount").textContent=wishlist.length;if($("#drawerCartCount"))$("#drawerCartCount").textContent=`(${cart.reduce((a,x)=>a+x.qty,0)})`;if($("#drawerWishCount"))$("#drawerWishCount").textContent=`(${wishlist.length})`}
function card(p){return `<article class="product-card"><div class="product-image" data-detail="${p.id}"><img loading="lazy" class="${p.img.startsWith('data:')?'is-art':''}" src="${p.img}" alt="${p.name} ${p.brand}" onerror="this.onerror=null;this.classList.add('is-art');this.src=art('${p.name.replace(/'/g,"\\'")}','${p.category}',0,'${p.brand==='Dior'?'DIOR':'YSL'}')">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Simpan ke favorit">${wishlist.includes(p.id)?"♥":"♡"}</button><button class="quick-add" data-detail="${p.id}">PILIH VARIAN</button></div><div class="product-info"><div class="product-brand">${p.brand}</div><div class="product-name">${p.name}</div><div class="product-meta"><span class="product-price">Mulai ${rupiah(p.price)}</span><span class="product-rating">★ ${p.rating}</span></div><small class="variant-hint">${p.variants.length>1?p.variants.length+" pilihan varian":"Satu varian"}</small></div></article>`}
function renderProducts(){const grid=$("#productGrid");if(!grid)return;const q=$("#productSearch")?$("#productSearch").value.toLowerCase():"";let list=products.filter(p=>(activeFilter==="Semua"||p.category===activeFilter)&&(activeBrand==="Semua"||p.brand===activeBrand)&&(p.name+" "+p.brand+" "+p.category+" "+p.variants.map(v=>v.name).join(" ")).toLowerCase().includes(q));const sort=$("#sortSelect")?$("#sortSelect").value:"featured";if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));grid.innerHTML=list.map(card).join("");if($("#emptyState"))$("#emptyState").hidden=!!list.length;if($("#productTotal"))$("#productTotal").textContent=`Menampilkan ${list.length} jenis produk.`}
function setFilter(f){activeFilter=f;if($("#categorySelect"))$("#categorySelect").value=f;renderProducts()}
function addToCart(id,variantIndex=0){const p=products.find(x=>x.id===id),v=p.variants[variantIndex];const key=`${id}-${variantIndex}`,item=cart.find(x=>x.key===key);if(item)item.qty++;else cart.push({id,variantIndex,key,qty:1});save();renderCart();toast(`${p.name} ditambahkan ke keranjang ♡`)}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();renderWishlist();toast(wishlist.includes(id)?"Produk disimpan ke favorit ♡":"Produk dihapus dari favorit")}
function closePanels(){$$(".side-drawer,.modal").forEach(x=>x.classList.remove("open"));if($("#overlay"))$("#overlay").classList.remove("show")}
function openDrawer(which){closePanels();$("#overlay").classList.add("show");$(which).classList.add("open")}
function renderCart(){const box=$("#cartItems");if(!box)return;if(!cart.length)box.innerHTML='<div class="drawer-empty">Keranjangmu masih kosong ♡</div>';else box.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id),v=p.variants[item.variantIndex];return `<div class="drawer-product"><img src="${p.img}" alt="${p.name}"><div><b>${p.name}</b><small>${v.name}<br>${rupiah(v.price)}</small><div class="qty-controls"><button data-qty="${item.key}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${item.key}" data-change="1">+</button></div></div><button class="remove-item" data-remove="${item.key}">Hapus</button></div>`}).join("");const total=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).variants[x.variantIndex].price*x.qty,0);if($("#cartSubtotal"))$("#cartSubtotal").textContent=rupiah(total);if($("#checkoutTotal"))$("#checkoutTotal").textContent=rupiah(total);updateCounts()}
function renderWishlist(){const box=$("#wishlistItems");if(!box)return;const list=products.filter(p=>wishlist.includes(p.id));box.innerHTML=list.length?list.map(p=>`<div class="drawer-product"><img src="${p.img}" alt="${p.name}"><div><b>${p.name}</b><small>${p.brand} · mulai ${rupiah(p.price)}</small><button class="remove-item" data-wish="${p.id}">Hapus dari favorit</button></div><button class="remove-item" data-detail="${p.id}">Lihat</button></div>`).join(""):'<div class="drawer-empty">Belum ada produk favorit. Temukan yang kamu suka ♡</div>';updateCounts()}
function showProduct(id){const p=products.find(x=>x.id===id);const variants=p.variants.map((v,i)=>`<option value="${i}">${v.name} — ${rupiah(v.price)}</option>`).join("");$("#productModalContent").innerHTML=`<div class="product-detail"><img src="${p.img}" alt="${p.name}"><div class="detail-copy"><span class="detail-category">${p.category} · ${p.brand}</span><h2>${p.name}</h2><div class="product-rating">★ ${p.rating} / 5</div><div class="detail-price" id="detailPrice">${rupiah(p.price)}</div><p>${p.desc}</p><label class="variant-label" for="variantSelect">Pilih varian / ukuran</label><select class="variant-select" id="variantSelect">${variants}</select><p class="variant-note">Harga akan menyesuaikan varian yang kamu pilih.</p><div class="detail-actions"><button class="btn btn-dark" id="detailAdd" data-id="${p.id}">Tambah ke Keranjang ♡</button><button class="btn" style="border:1px solid #ead9dd" data-wish="${p.id}">♡ Favorit</button></div></div></div>`;$("#variantSelect").addEventListener("change",e=>$("#detailPrice").textContent=rupiah(p.variants[+e.target.value].price));$("#detailAdd").addEventListener("click",()=>{addToCart(p.id,+$("#variantSelect").value);closePanels()});$("#overlay").classList.add("show");$("#productModal").classList.add("open")}
document.addEventListener("click",e=>{const detail=e.target.closest("[data-detail]"),add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]"),qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");if(detail&&!wish){e.preventDefault();showProduct(+detail.dataset.detail);return}if(add){addToCart(+add.dataset.add);return}if(wish){toggleWish(+wish.dataset.wish);return}if(qty){const item=cart.find(x=>x.key===qty.dataset.qty);if(item){item.qty+=+qty.dataset.change;if(item.qty<=0)cart=cart.filter(x=>x.key!==item.key);save();renderCart()}return}if(remove){cart=cart.filter(x=>x.key!==remove.dataset.remove);save();renderCart();return}if(e.target.closest("[data-close]"))closePanels()});
if($("#categorySelect"))$("#categorySelect").addEventListener("change",e=>setFilter(e.target.value));
if($("#productSearch"))$("#productSearch").addEventListener("input",renderProducts);if($("#sortSelect"))$("#sortSelect").addEventListener("change",renderProducts);
if($("#cartOpen"))$("#cartOpen").addEventListener("click",()=>{renderCart();openDrawer("#cartDrawer")});if($("#wishlistOpen"))$("#wishlistOpen").addEventListener("click",()=>{renderWishlist();openDrawer("#wishlistDrawer")});if($("#overlay"))$("#overlay").addEventListener("click",closePanels);
if($("#checkoutBtn"))$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){toast("Keranjangmu masih kosong ♡");return}closePanels();$("#overlay").classList.add("show");$("#checkoutModal").classList.add("open")});
if($("#checkoutForm"))$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const total=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).variants[x.variantIndex].price*x.qty,0);const orders=JSON.parse(localStorage.getItem("bloomeOrders")||"[]");orders.push({...data,items:cart,total,createdAt:new Date().toISOString()});localStorage.setItem("bloomeOrders",JSON.stringify(orders));cart=[];save();renderCart();closePanels();e.target.reset();toast("Pesanan demo berhasil dibuat. Terima kasih! ♡")});
if($("#searchToggle"))$("#searchToggle").addEventListener("click",()=>{if($("#productSearch")){$("#productSearch").focus();$("#productSearch").scrollIntoView({behavior:"smooth",block:"center"})}});
if($("#menuToggle"))$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));if($("#mainNav"))$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("open")});
const categoryParam=new URLSearchParams(location.search).get("kategori");if(categoryParam){activeFilter=categoryParam;if($("#categorySelect"))$("#categorySelect").value=activeFilter}
if($("#featuredGrid"))$("#featuredGrid").innerHTML=products.filter(p=>[1,2,3,4].includes(p.id)).map(card).join("");
renderProducts();renderCart();renderWishlist();document.addEventListener("keydown",e=>{if(e.key==="Escape")closePanels()});
if($("#featuredDior"))$("#featuredDior").innerHTML=products.filter(p=>[17,18,22,23].includes(p.id)).map(card).join("");
(function(){const M={ysl:"Yves Saint Laurent",dior:"Dior"};const setB=b=>{activeBrand=b;$$(".brand-chip").forEach(x=>x.classList.toggle("active",x.dataset.brand===b));renderProducts()};
$$(".brand-chip").forEach(x=>x.addEventListener("click",()=>setB(x.dataset.brand)));
const m=new URLSearchParams(location.search).get("merek");if(m&&M[m.toLowerCase()])setB(M[m.toLowerCase()])})();
