const PLACEHOLDERS = [["Golden Hour","Portrait",1.25,35],["Reel: In Motion","Video",.75,20],["Quiet Light","Portrait",1,45],["Window Seat","Portrait",1.3,30],["Short Film","Video",.6,200],["Natural Smile","Portrait",1.4,15],["Golden Hour Clip","Video",.8,330],["The Look","Portrait",.9,40]];
const items = PHOTOS.length ? PHOTOS : PLACEHOLDERS.map(p=>({title:p[0],cat:p[1],ratio:p[2],hue:p[3]}));
const $=s=>document.querySelector(s);
const grid=$("#grid");

items.forEach((p,i)=>{
 const d=document.createElement("div");d.className="item";d.dataset.cat=p.cat;d.dataset.i=i;d.style.setProperty("--d",i%3);
 d.innerHTML=(p.video?`<video src="${p.video}" poster="${p.poster||""}" muted loop playsinline preload="metadata" onmouseenter="this.play()" onmouseleave="this.pause()"></video><b class="play">&#9654;</b>`:p.src?`<img src="${p.src}" alt="${p.title}" loading="lazy">`:`<div class="ph" style="--h:${p.hue};aspect-ratio:1/${p.ratio}"></div>`)+`<span>${p.title}</span>`;
 d.onclick=()=>open(i);grid.appendChild(d);
});
if(!PHOTOS.length)$("#note").textContent="Placeholders shown — add your photos in js/photos.js.";

const cats=["All",...new Set(items.map(p=>p.cat))];
cats.forEach((c,i)=>{const b=document.createElement("button");b.textContent=c;if(!i)b.className="on";
 b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("on"));b.classList.add("on");
  let n=0;document.querySelectorAll(".item").forEach(it=>{const hide=c!=="All"&&it.dataset.cat!==c;it.classList.toggle("hide",hide);it.classList.remove("pop");if(!hide){it.classList.add("in");it.style.setProperty("--d",n++%4);void it.offsetWidth;it.classList.add("pop")}})};
 $("#filters").appendChild(b)});

if(HERO_IMAGE)$("#home").style.setProperty("--hero",`url(${HERO_IMAGE})`);
if(ABOUT_IMAGE)$("#aboutPic").innerHTML=`<img src="${ABOUT_IMAGE}" alt="Photographer">`;

/* lightbox */
let cur=0;
function visible(){return [...document.querySelectorAll(".item:not(.hide)")].map(e=>+e.dataset.i)}
function open(i){cur=i;const p=items[i];$("#lc").innerHTML=p.video?`<video src="${p.video}" controls autoplay playsinline style="max-width:100%;max-height:86vh"></video>`:p.src?`<img src="${p.src}" alt="${p.title}">`:`<div class="ph" style="--h:${p.hue};background:linear-gradient(135deg,hsl(${p.hue} 18% 20%),hsl(${p.hue+30} 22% 9%));width:90vw;max-width:420px;aspect-ratio:1/${p.ratio}"></div>`;$("#lb").classList.add("open")}
function step(d){const v=visible();open(v[(v.indexOf(cur)+d+v.length)%v.length])}
const closeLb=()=>{$("#lb").classList.remove("open");$("#lc").innerHTML=""};
$("#lx").onclick=closeLb;
$("#lp").onclick=()=>step(-1);$("#ln").onclick=()=>step(1);
$("#lb").onclick=e=>{if(e.target.id==="lb")closeLb()};
addEventListener("keydown",e=>{if(!$("#lb").classList.contains("open"))return;
 if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});

/* nav */
addEventListener("scroll",()=>$("#nav").classList.toggle("solid",scrollY>60));
const setMenu=o=>{$("#menu").classList.toggle("open",o);$("#burger").classList.toggle("open",o);$("#burger").setAttribute("aria-expanded",o)};
$("#burger").onclick=()=>setMenu(!$("#menu").classList.contains("open"));
document.querySelectorAll("#menu a").forEach(a=>a.onclick=()=>setMenu(false));
addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
document.addEventListener("click",e=>{if($("#menu").classList.contains("open")&&!e.target.closest("#menu,#burger"))setMenu(false)});
let lastY=scrollY;
addEventListener("scroll",()=>{if(Math.abs(scrollY-lastY)>30&&$("#menu").classList.contains("open"))setMenu(false);lastY=scrollY},{passive:true});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".fade,.item").forEach(e=>io.observe(e));

/* contact form -> opens email app */
$("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 location.href="mailto:mihbphotography@gmail.com?subject="+encodeURIComponent(f.get("type")+" enquiry from "+f.get("name"))+"&body="+encodeURIComponent(f.get("msg")+"\n\n"+f.get("name")+" ("+f.get("email")+")")};
$("#yr").textContent=new Date().getFullYear();
