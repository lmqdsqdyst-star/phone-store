const cfg=window.STORE_CONFIG||{};
const ready=cfg.SUPABASE_URL?.startsWith("https://")&&!cfg.SUPABASE_URL.includes("PASTE")&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.includes("PASTE");
const db=ready?supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
let products=[],lang="ar",category="الكل";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("[data-ar]").forEach(e=>e.textContent=e.dataset[lang]);$("langBtn").textContent=lang==="ar"?"Français 🇫🇷":"العربية 🇲🇦";render();}
$("langBtn").onclick=()=>{lang=lang==="ar"?"fr":"ar";setLang()};
$("search").oninput=render;
document.querySelectorAll(".cat").forEach(b=>b.onclick=()=>{category=b.dataset.cat;document.querySelectorAll(".cat").forEach(x=>x.classList.toggle("active",x===b));render()});
function render(){let q=$("search").value.trim().toLowerCase();let list=products.filter(p=>(category==="الكل"||p.category===category)&&(`${p.name} ${p.description||""}`).toLowerCase().includes(q));$("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image">${p.image_url?`<img src="${esc(p.image_url)}" alt="${esc(p.name)}" loading="lazy">`:`<div class="placeholder">📱</div>`}${p.old_price?`<span class="sale">عرض</span>`:""}</div><div class="product-info"><small>${esc(p.category)}</small><h3>${esc(p.name)}</h3><p>${esc(p.description||"")}</p><div class="price">${Number(p.price).toLocaleString("fr-MA")} د.م ${p.old_price?`<del>${Number(p.old_price).toLocaleString("fr-MA")} د.م</del>`:""}</div><a class="order-btn" target="_blank" rel="noopener" href="${waLink(p)}">${lang==="ar"?"اطلب عبر واتساب":"Commander sur WhatsApp"} ↗</a></div></article>`).join(""):`<div class="empty">${lang==="ar"?"لا توجد منتجات حالياً":"Aucun produit pour le moment"}</div>`}
function waLink(p){let n=(cfg.WHATSAPP_NUMBER||"").replace(/\D/g,"");let msg=encodeURIComponent((lang==="ar"?"السلام عليكم، أريد طلب: ":"Bonjour, je souhaite commander : ")+p.name+" — "+p.price+" DH");return n?`https://wa.me/${n}?text=${msg}`:"#"}
$("waFloat").href=cfg.WHATSAPP_NUMBER?`https://wa.me/${cfg.WHATSAPP_NUMBER}`:"#";
async function load(){if(!db){$("productGrid").innerHTML='<div class="empty">خاص إعداد Supabase أولاً. راجع ملف README.</div>';return}let {data,error}=await db.from("products").select("*").eq("active",true).order("created_at",{ascending:false});if(error){$("productGrid").innerHTML='<div class="empty">تعذر تحميل المنتجات. تحقق من إعداد قاعدة البيانات.</div>';return}products=data||[];render()}
load();