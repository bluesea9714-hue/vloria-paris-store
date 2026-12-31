const products = [
 {id:1,name:"Éclat Veil Primer",category:"Face",price:899,tag:"BESTSELLER",desc:"A soft-focus glow-boosting base.",tone:"rose",image:"https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Matte-Caron Lip Colour",category:"Lips",price:699,tag:"NEW",desc:"Rich colour with a comfortable matte feel.",tone:"red",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Lumière Cushion",category:"Face",price:1299,tag:"",desc:"A fresh, natural-looking radiant finish.",tone:"cream",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Volume Sculpt Mascara",category:"Eyes",price:799,tag:"",desc:"Defined, lifted-looking lashes.",tone:"black",image:"https://images.unsplash.com/photo-1631214540242-6c4c2e9b7b5a?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Rouge Signature Lip Oil",category:"Lips",price:749,tag:"TRENDING",desc:"A sheer wash of glossy comfort.",tone:"pink",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Satin Finish Blush",category:"Face",price:849,tag:"",desc:"A soft veil of buildable colour.",tone:"peach",image:"https://images.unsplash.com/photo-1599733589046-10c005739efb?auto=format&fit=crop&w=900&q=85"}
];
let activeCategory="All", query="", bag=JSON.parse(localStorage.getItem("vloria-bag")||"[]"), wishes=JSON.parse(localStorage.getItem("vloria-wishes")||"[]");
const $=s=>document.querySelector(s);
const money=n=>"₹"+n.toLocaleString("en-IN");
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2100)}
function renderProducts(){const shown=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&[p.name,p.category,p.desc].join(" ").toLowerCase().includes(query.toLowerCase()));$("#resultCount").textContent=String(shown.length).padStart(2,"0")+" PRODUCTS";$("#productGrid").innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-visual"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">${p.tag?`<span class="product-badge">${p.tag}</span>`:""}<button class="wish-button" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishes.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category.toUpperCase()}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></div></div></article>`).join(""):`<p>No products match your search. Try another term.</p>`;}
function saveBag(){localStorage.setItem("vloria-bag",JSON.stringify(bag));renderBag()}
function renderBag(){const count=bag.reduce((n,i)=>n+i.qty,0),total=bag.reduce((n,i)=>n+i.price*i.qty,0);$("#bagCount").textContent=count;$("#drawerCount").textContent="("+count+")";$("#subtotal").textContent=money(total);$("#bagItems").innerHTML=bag.length?bag.map(i=>`<div class="bag-item"><div class="bag-thumb">V’P</div><div><h4>${i.name}</h4><p>${money(i.price)}</p><div class="qty-controls"><button data-qty="-1" data-id="${i.id}">−</button><span>${i.qty}</span><button data-qty="1" data-id="${i.id}">+</button></div></div><button class="remove-item" data-remove="${i.id}">REMOVE</button></div>`).join(""):`<p class="empty-bag">Your bag is waiting for something lovely.</p>`}
function openBag(){ $("#bagDrawer").classList.add("open");$("#drawerBackdrop").classList.add("open");$("#bagDrawer").setAttribute("aria-hidden","false")}
function closeBag(){ $("#bagDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("open");$("#bagDrawer").setAttribute("aria-hidden","true")}
$("#productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]");const wish=e.target.closest("[data-wish]");if(add){const p=products.find(x=>x.id===Number(add.dataset.add));const item=bag.find(x=>x.id===p.id);item?item.qty++:bag.push({...p,qty:1});saveBag();toast(p.name+" added to your bag");}if(wish){const id=Number(wish.dataset.wish);wishes=wishes.includes(id)?wishes.filter(x=>x!==id):[...wishes,id];localStorage.setItem("vloria-wishes",JSON.stringify(wishes));renderProducts();toast(wishes.includes(id)?"Saved to wishlist":"Removed from wishlist")}}); 
$("#bagItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=bag.find(x=>x.id===Number(q.dataset.id));item.qty+=Number(q.dataset.qty);if(item.qty<=0)bag=bag.filter(x=>x.id!==item.id);saveBag()}if(r){bag=bag.filter(x=>x.id!==Number(r.dataset.remove));saveBag()}});
$("#filterTabs").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll("#filterTabs button").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.querySelectorAll(".category-strip [data-category],.main-nav [data-category]").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;document.querySelectorAll("#filterTabs button").forEach(x=>x.classList.toggle("active",x.dataset.category===activeCategory));renderProducts();$("#mainNav").classList.remove("open")}));
$("#bagToggle").addEventListener("click",openBag);$("#bagClose").addEventListener("click",closeBag);$("#drawerBackdrop").addEventListener("click",closeBag);
$("#searchToggle").addEventListener("click",()=>{$("#searchPanel").hidden=false;$("#searchInput").focus()});$("#closeSearch").addEventListener("click",()=>{$("#searchPanel").hidden=true;$("#searchInput").value="";query="";renderProducts()});$("#searchInput").addEventListener("input",e=>{query=e.target.value;renderProducts();$("#shop").scrollIntoView({behavior:"smooth",block:"start"})});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#checkoutButton").addEventListener("click",()=>toast(bag.length?"Checkout integration is not set up yet.":"Your bag is empty."));
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMessage").textContent="Thank you — newsletter signup will be enabled when email service is connected.";$("#emailInput").value=""});
$("#year").textContent=new Date().getFullYear();renderProducts();renderBag();

// Enable the installable mobile-web-app experience (HTTPS hosting required).
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.warn("V’LŌRIÁ PARIS offline support could not be enabled:", error);
    });
  });
}
