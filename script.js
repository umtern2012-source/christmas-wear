const translations={
tr:{filterAll:"TÜMÜ",filterSweaters:"KAZAKLAR",filterAccessories:"AKSESUARLAR",filterSets:"KOMBİNLER"},
en:{filterAll:"ALL",filterSweaters:"SWEATERS",filterAccessories:"ACCESSORIES",filterSets:"SETS"}
};
function setLanguage(lang){
 if(!translations[lang])return;document.documentElement.lang=lang;
 document.querySelectorAll("[data-tr][data-en]").forEach(el=>{el.innerHTML=el.dataset[lang]});
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
 document.querySelectorAll(".filter").forEach(b=>{const k={all:"filterAll",kazak:"filterSweaters",aksesuar:"filterAccessories",kombin:"filterSets"}[b.dataset.filter];if(k)b.textContent=translations[lang][k]});
 localStorage.setItem("christmas-language",lang);
}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
function setTheme(theme){const light=theme==="light";document.body.classList.toggle("light",light);document.getElementById("themeIcon").textContent=light?"☀":"☾";document.getElementById("themeText").textContent=light?"LIGHT":"DARK";localStorage.setItem("christmas-theme",theme)}
document.getElementById("themeToggle").addEventListener("click",()=>setTheme(document.body.classList.contains("light")?"dark":"light"));
setLanguage(localStorage.getItem("christmas-language")||"tr");setTheme(localStorage.getItem("christmas-theme")||"dark");
const snow=document.getElementById("snowLayer");for(let i=0;i<65;i++){const f=document.createElement("span");f.className="snowflake";f.textContent=Math.random()>.5?"❄":"·";f.style.left=Math.random()*100+"%";f.style.animationDuration=7+Math.random()*13+"s";f.style.animationDelay=-Math.random()*15+"s";f.style.fontSize=5+Math.random()*12+"px";snow.appendChild(f)}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".product-card").forEach(card=>card.hidden=btn.dataset.filter!=="all"&&card.dataset.category!==btn.dataset.filter)}));
const modal=document.getElementById("productModal"),modalImg=document.getElementById("modalImage");
function openProduct(card){const img=card.querySelector("img");modalImg.src=img.currentSrc||img.src;modalImg.alt=img.alt;document.getElementById("modalName").textContent=card.dataset.name;document.getElementById("modalDesc").textContent=card.dataset.desc;document.getElementById("modalPrice").textContent=card.dataset.price;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeProduct(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll(".product-card").forEach(card=>card.querySelector(".card-open").addEventListener("click",()=>openProduct(card)));
document.getElementById("modalClose").addEventListener("click",closeProduct);modal.addEventListener("click",e=>{if(e.target===modal)closeProduct()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeProduct()});
document.querySelectorAll(".sizes button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".sizes button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}));
const featureItems=[...document.querySelectorAll(".product-card")];let featureIndex=0,featureTimer;
const featureCard=document.getElementById("heroProductCard"),featureImage=document.getElementById("heroCardImage"),featureName=document.getElementById("heroCardName"),featurePrice=document.getElementById("heroCardPrice"),featureProgress=document.getElementById("heroCardProgress");
function showFeature(i){featureIndex=(i+featureItems.length)%featureItems.length;const c=featureItems[featureIndex],im=c.querySelector("img");featureCard.classList.add("changing");setTimeout(()=>{featureImage.src=im.currentSrc||im.src;featureImage.alt=im.alt;featureName.textContent=c.dataset.name;featurePrice.textContent=c.dataset.price;document.getElementById("heroCardKicker").textContent=(document.documentElement.lang==="en"?"WINTER PICK":"KIŞIN SEÇİMİ")+" · "+String(featureIndex+1).padStart(2,"0")+" / "+String(featureItems.length).padStart(2,"0");featureCard.classList.remove("changing");featureProgress.classList.remove("run");void featureProgress.offsetWidth;featureProgress.classList.add("run")},200)}
function startFeature(){clearInterval(featureTimer);featureTimer=setInterval(()=>showFeature(featureIndex+1),4500)}
featureCard.addEventListener("click",()=>openProduct(featureItems[featureIndex]));showFeature(0);startFeature();document.addEventListener("visibilitychange",()=>document.hidden?clearInterval(featureTimer):startFeature());
// Ensure the transparent sweater video stays at the production finale and loops silently.
const sweaterVideo=document.querySelector(".sweater-video");if(sweaterVideo){sweaterVideo.muted=true;sweaterVideo.loop=true;sweaterVideo.playsInline=true;sweaterVideo.play().catch(()=>{});}

const storyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      storyObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll("[data-reveal]").forEach(section => {
  storyObserver.observe(section);
});
