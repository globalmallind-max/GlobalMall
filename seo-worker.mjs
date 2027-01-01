// Public catalog SEO pages. Do not use a service-role key or forward user credentials.
const REST='https://mohpjqqmxucgnnvsvwdp.supabase.co/rest/v1/';
const PUBLIC_KEY='sb_publishable_LyPkh5UgQaMeAyy9t2zUwQ_66ZHga48';
const PREVIEW='https://globalmall.globalmallind.workers.dev';
const PRIMARY='https://globalmall.in';
const ID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FIELDS='id,category_id,name,description,brand,price,mrp,stock,image_url,categories(name)';
const PAGE=48;
export const esc=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const compact=(v,n)=>String(v??'').replace(/\s+/g,' ').trim().slice(0,n);
const image=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}};
const rupees=v=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(v));
const catName=p=>compact(p.categories?.name||'Products',90);
const productPath=p=>'/product/'+p.id;
const catPath=id=>'/category/'+id;
const originFor=u=>u.hostname==='globalmall.in'?PRIMARY:PREVIEW;
const indexable=u=>u.hostname==='globalmall.in';
function header(u,kind='text/html; charset=UTF-8',status=200){
 return new Headers({'content-type':kind,'cache-control':status===200?'public, max-age=30':'no-store','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin',...(!indexable(u)||status===404?{'x-robots-tag':'noindex, follow'}:{})});
}
async function products(params,fetcher=fetch){
 const u=new URL('products',REST);
 for(const [k,v] of Object.entries({select:FIELDS,published:'eq.true',review_status:'eq.approved',...params}))u.searchParams.set(k,String(v));
 const r=await fetcher(u,{headers:{apikey:PUBLIC_KEY,accept:'application/json'},signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('catalog_unavailable');
 const rows=await r.json();
 if(!Array.isArray(rows))throw Error('catalog_unavailable');
 return rows.filter(p=>ID.test(p.id)&&typeof p.name==='string'&&Number.isFinite(Number(p.price))&&Number(p.price)>0);
}
const style=':root{color-scheme:light;--b:#4a2fa3;--ink:#242035;--muted:#66617b;--line:#e5dff0;--bg:#f7f5fb}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,sans-serif}a{color:var(--b);font-weight:650;text-decoration:none}a:hover{text-decoration:underline}header{background:#fff;border-bottom:1px solid var(--line)}.bar,main,footer{max-width:1100px;margin:auto;padding:16px}.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.brand{font-size:25px;font-weight:850}.nav{display:flex;gap:14px;flex-wrap:wrap}.crumb{font-size:14px;color:var(--muted);margin:0 0 12px}h1{font-size:clamp(26px,4vw,40px);line-height:1.2;margin:10px 0}h2{margin:12px 0}.panel,.item{background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px}.detail{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}.photo{aspect-ratio:1;display:grid;place-items:center;background:#f0ecf7;border-radius:12px;overflow:hidden}.photo img{width:100%;height:100%;object-fit:contain}.price{font-size:28px;font-weight:800;margin:8px 0}.stock{font-weight:700;color:#14643b}.out{color:#777}.note{font-size:14px;color:var(--muted)}.buttons{display:flex;flex-wrap:wrap;gap:9px;margin:18px 0}.btn,button{font:inherit;font-weight:700;padding:11px 14px;border-radius:9px;border:0;background:#eee8fb;color:var(--b);cursor:pointer;display:inline-block}.primary{background:var(--b);color:white}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.item .price{font-size:20px}.item h2{font-size:16px;line-height:1.4}.item .photo{aspect-ratio:1}.item{padding:12px}.tags{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.tags a{background:#fff;border:1px solid var(--line);padding:8px 12px;border-radius:24px}.desc{white-space:pre-wrap;overflow-wrap:anywhere}.pager{display:flex;gap:12px;margin:18px 0}footer{color:var(--muted);font-size:14px}a:focus-visible,button:focus-visible{outline:3px solid #f1a524;outline-offset:3px}@media(max-width:680px){.detail{grid-template-columns:1fr}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.bar,main,footer{padding:12px}.panel{padding:14px}.item{padding:9px}.item h2{font-size:14px}}';
function shell(u,{title,description,path,photo='',schema=null,body,noindex=false}){
 const origin=originFor(u),canonical=origin+path,desc=compact(description,160),titleText=compact(title,125);
 return '<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(titleText)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+esc(canonical)+'"><meta name="robots" content="'+(!indexable(u)||noindex?'noindex, follow':'index, follow, max-image-preview:large')+'"><meta property="og:site_name" content="GlobalMall"><meta property="og:type" content="website"><meta property="og:title" content="'+esc(titleText)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+esc(canonical)+'">'+(photo?'<meta property="og:image" content="'+esc(photo)+'"><meta name="twitter:card" content="summary_large_image">':'<meta name="twitter:card" content="summary">')+(schema?'<script type="application/ld+json">'+json(schema)+'</script>':'')+'<style>'+style+'</style></head><body><header><div class="bar"><a class="brand" href="/">GlobalMall</a><nav class="nav" aria-label="Main navigation"><a href="/shop">All products</a><a href="/#shop">Shop home</a><a href="/account.html">Account</a><a href="/contact.html">Help &amp; Support</a></nav></div></header><main>'+body+'</main><footer>GlobalMall · Operated by Lokesh Ecommerce Services · <a href="/contact.html">Policies &amp; contact</a> · <a href="/account.html?mode=seller">Become a seller</a></footer></body></html>';
}
function photo(p,hero=false){const src=image(p.image_url);return '<div class="photo">'+(src?'<img '+(hero?'fetchpriority="high"':'loading="lazy"')+' decoding="async" referrerpolicy="no-referrer" src="'+esc(src)+'" alt="'+esc(p.name)+'">':'<span aria-label="No product image available">Image not available</span>')+'</div>';}
function money(p){return '<div class="price">'+esc(rupees(p.price))+(Number(p.mrp)>Number(p.price)?' <del class="note">'+esc(rupees(p.mrp))+'</del>':'')+'</div>';}
function productCard(p){return '<article class="item"><a href="'+productPath(p)+'">'+photo(p)+'<h2>'+esc(compact(p.name,180))+'</h2></a>'+money(p)+'<span class="'+(p.stock>0?'stock':'out')+'">'+(p.stock>0?'In stock':'Out of stock')+'</span></article>';}
function details(u,p){
 const origin=originFor(u),path=productPath(p),name=compact(p.name,180),description=compact(p.description,5000),brand=compact(p.brand,90),photoUrl=image(p.image_url),cat=catName(p),url=origin+path;
 const title=name+' | GlobalMall';const snippet=description?name+'. '+compact(description,110):name+' — view price, availability and product details on GlobalMall.';
 const schema=photoUrl?{'@context':'https://schema.org','@type':'Product',name,image:[photoUrl],...(description?{description}:{}),sku:p.id,category:cat,...(brand&&!/^unbranded$/i.test(brand)?{brand:{'@type':'Brand',name:brand}}:{}),offers:{'@type':'Offer',url,priceCurrency:'INR',price:Number(p.price).toFixed(2),availability:p.stock>0?'https://schema.org/InStock':'https://schema.org/OutOfStock'}}:null;
 const share='https://wa.me/?text='+encodeURIComponent(name+' on GlobalMall '+url);
 const body='<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/shop">All products</a>'+(ID.test(p.category_id)?' › <a href="'+catPath(p.category_id)+'">'+esc(cat)+'</a>':'')+'</nav><article class="panel detail">'+photo(p,true)+'<div><div class="note">'+esc(cat)+'</div><h1>'+esc(name)+'</h1>'+(brand&&!/^unbranded$/i.test(brand)?'<p>Brand: '+esc(brand)+'</p>':'')+money(p)+'<p class="'+(p.stock>0?'stock':'out')+'">'+(p.stock>0?'In stock':'Currently out of stock')+'</p><p class="note">Delivery charges and serviceability are confirmed at checkout. See <a href="/contact.html">shipping and return policies</a>.</p><div class="buttons">'+(p.stock>0?'<a class="btn primary" href="/?product='+p.id+'&amp;buy=1#shop">Buy Now</a>':'<a class="btn primary" href="/shop">Browse other products</a>')+'<a class="btn" href="'+esc(share)+'" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a><button type="button" id="copy-link">Copy product link</button></div><p class="note" id="copy-status" role="status"></p><h2>Product details</h2><div class="desc">'+esc(description||'Check the product image and availability above. Contact support with questions before ordering.')+'</div></div></article><script>document.getElementById("copy-link").onclick=async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname);document.getElementById("copy-status").textContent="Product link copied."}catch{document.getElementById("copy-status").textContent="Copy the address from your browser."}};</script>';
 return shell(u,{title,description:snippet,path,photo:photoUrl,schema,body});
}
async function listing(u,category,fetcher=fetch){
 const pageRaw=u.searchParams.get('page')||'1';if(!/^[1-9]\d{0,2}$/.test(pageRaw))return null;
 const page=Number(pageRaw),offset=(page-1)*PAGE;
 const rows=await products({order:'stock.desc,id.asc',limit:PAGE+1,offset,...(category?{category_id:'eq.'+category}:{})},fetcher);
 if(!rows.length&&(category||page>1))return null;
 const path=(category?catPath(category):'/shop')+(page>1?'?page='+page:'');
 const name=category?catName(rows[0]):'Shop all products';
 const desc=category?'Explore '+name+' products on GlobalMall. See current prices, availability and product details.':'Explore GlobalMall’s online collection of bags, home and kitchen products, footwear, electronics and more. See current prices and availability.';
 const cats=[...new Map(rows.filter(p=>ID.test(p.category_id)).map(p=>[p.category_id,catName(p)])).entries()];
 const body='<nav class="crumb"><a href="/">Home</a> › <a href="/shop">All products</a></nav><h1>'+esc(name)+(page>1?' · Page '+page:'')+'</h1><p>'+esc(desc)+'</p>'+(!category&&cats.length?'<nav class="tags" aria-label="Categories">'+cats.map(([id,n])=>'<a href="'+catPath(id)+'">'+esc(n)+'</a>').join('')+'</nav>':'')+'<div class="grid">'+rows.slice(0,PAGE).map(productCard).join('')+'</div>'+(!rows.length?'<p>No products available at the moment.</p>':'')+'<nav class="pager" aria-label="Pages">'+(page>1?'<a class="btn" href="'+(category?catPath(category):'/shop')+(page>2?'?page='+(page-1):'')+'">Previous</a>':'')+(rows.length>PAGE?'<a class="btn" href="'+(category?catPath(category):'/shop')+'?page='+(page+1)+'">Next</a>':'')+'</nav>';
 return shell(u,{title:name+' | GlobalMall'+(page>1?' · Page '+page:''),description:desc,path,body,noindex:rows.length===0});
}
async function sitemap(u,fetcher=fetch){
 // Keep individual URL lists small; catalog pages link onward to more products.
 const base=originFor(u),rows=await products({select:'id,category_id,name,price',order:'id.asc',limit:1000},fetcher);
 const urls=['/','/shop','/contact.html',...new Set(rows.filter(p=>ID.test(p.category_id)).map(p=>catPath(p.category_id))),...rows.map(productPath)];
 return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+esc(base+path)+'</loc></url>').join('')+'</urlset>';
}
const homeDescription='GlobalMall is an Indian online marketplace. Explore handbags, kitchen tools, footwear and other everyday products, check prices and shop from approved sellers.';
const homeTitle='GlobalMall India - Online Shopping for Bags, Kitchen & More';
const homeSchema=origin=>({'@context':'https://schema.org','@graph':[{'@type':'WebSite',name:'GlobalMall',url:origin+'/'},{'@type':'Organization',name:'GlobalMall',url:origin+'/',legalName:'Lokesh Ecommerce Services'}]});
export async function handle(request,env,fetcher=fetch){
 const u=new URL(request.url),path=u.pathname,origin=originFor(u);
 if(!['GET','HEAD'].includes(request.method))return env.ASSETS.fetch(request);
 const reply=(body,status=200,kind='text/html; charset=UTF-8')=>new Response(request.method==='HEAD'?null:body,{status,headers:header(u,kind,status)});
 try{
  if(path==='/robots.txt')return reply('User-agent: *\nAllow: /\n'+(indexable(u)?'Sitemap: '+PRIMARY+'/sitemap.xml\n':''),200,'text/plain; charset=UTF-8');
  if(path==='/sitemap.xml')return reply(await sitemap(u,fetcher),200,'application/xml; charset=UTF-8');
  if(path==='/shop'||path.startsWith('/category/')){
   const category=path==='/shop'?null:path.slice('/category/'.length);
   if(category&&!ID.test(category))return reply('Page not found',404,'text/plain; charset=UTF-8');
   const html=await listing(u,category,fetcher);return html?reply(html):reply('No matching products',404,'text/plain; charset=UTF-8');
  }
  if(path.startsWith('/product/')){
   const id=path.slice('/product/'.length);if(!ID.test(id))return reply('Product not found',404,'text/plain; charset=UTF-8');
   const rows=await products({id:'eq.'+id,limit:1},fetcher);return rows.length===1?reply(details(u,rows[0])):reply('Product not found',404,'text/plain; charset=UTF-8');
  }
  if(path==='/account.html'){
   const asset=await env.ASSETS.fetch(request);const h=new Headers(asset.headers);h.set('x-robots-tag','noindex, nofollow');return new Response(asset.body,{status:asset.status,headers:h});
  }
  if(path==='/'||path==='/index.html'||path==='/contact.html'){
   const assetPath=path==='/'?'/index.html':path;
   const asset=await env.ASSETS.fetch(new Request(new URL(assetPath,u.origin),{method:'GET'}));
   if(!asset.ok)return asset;
   const html=await asset.text(),h=new Headers(asset.headers);h.delete('content-length');h.delete('content-encoding');h.delete('etag');
   h.set('cache-control','public, max-age=60');const searchable=indexable(u)&&!(path==='/contact.html'&&u.searchParams.has('mode'));if(!searchable)h.set('x-robots-tag','noindex, follow');
   const isHome=path!=='/contact.html';
   const meta='<link rel="canonical" href="'+origin+(isHome?'/':'/contact.html')+'"><meta name="robots" content="'+(searchable?'index, follow, max-image-preview:large':'noindex, follow')+'">'+(isHome?'<meta name="description" content="'+esc(homeDescription)+'"><meta property="og:title" content="'+esc(homeTitle)+'"><meta property="og:description" content="'+esc(homeDescription)+'"><meta property="og:url" content="'+origin+'/"><meta property="og:site_name" content="GlobalMall"><script type="application/ld+json">'+json(homeSchema(origin))+'</script>' : '<meta name="description" content="GlobalMall customer support, shipping, returns, privacy and contact details.">');
   const out=(isHome?html.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(homeTitle)+'</title>'):html).replace('</head>',meta+'</head>');
   return new Response(request.method==='HEAD'?null:out,{status:200,headers:h});
  }
  return env.ASSETS.fetch(request);
 }catch(err){
  if(path==='/'||path==='/index.html'||path==='/contact.html')return env.ASSETS.fetch(request);
  return reply('Catalog temporarily unavailable. Please try again.',503,'text/plain; charset=UTF-8');
 }
}
export default {fetch(request,env){return handle(request,env)}};
