// Extinction counts per 100 runs, from summary.csv. Embedded for offline viewing.
const outcomes = {"0.03": [60, 79, 82], "0.04": [3, 27, 35], "0.06": [0, 4, 10], "0.1": [0, 0, 0], "0.2": [0, 0, 0]};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
// Update the address of the current view without adding a history entry for each frame.
function setDetail(hash){
 if(location.hash!==hash) history.replaceState(history.state,"",hash);
}
const pad = n => String(n).padStart(2,"0");
const trips=[
 {name:"东京",en:"Tokyo",month:"2025.07",title:"铁塔的背面",
  note:"隔得远，东京塔在天际线上细得像一枚红针。走到塔底，仰起头，满眼都是红。横的、斜的，一层压着一层，倒是天空只剩下零零碎碎的三角形。",
  shots:[
   ["camera","取景器","观景台上举着相机的人，身后是城市天际线","50% 42%"],
   ["tower","把天空剪成三角形","从塔底仰望，红色钢梁交织成网","50% 48%"],
   ["station","东京站的灯","夜幕下的东京站与写字楼","50% 52%"],
   ["cityblue", "蓝调时刻", "从高处望下去，蓝色楼群间亮起一线车灯", "50% 55%"],
   ["alley", "灯牌下的街", "新宿街头，红色拱门框住远处的人群", "50% 36%"]]},
 {name:"湘南",en:"Shōnan",month:"2025.07",title:"等一班电车的工夫",
  note:"隔着道口望过去，公路旁边就是海。车从眼前一辆辆开过，再望过去，那艘白帆还在原处。海上的钟，走得比岸上慢。",
  shots:[
   ["sail","一点白","隔着海边的栏杆看远处的白帆","50% 22%"],
   ["crossing","道口，海在后面","黄黑相间的铁路道口与沿海公路","45% 57%"],
   ["underpass","桥的两侧","桥上行人与水边的人影","50% 68%"],
   ["surf", "浪退去的时候", "斜阳照亮一小段卷起的浪边", "50% 58%"],
   ["train", "和电车并肩", "电车沿海岸驶过，行人走在铁轨旁", "50% 52%"]]},
 {name:"伊豆",en:"Izu",month:"2025.07",title:"山有两种绿",
  note:"隔着一层云看大室山，山是墨绿的。走上去，草叶一齐向坡下倒，绿得发亮。小径在山腰分了岔，两条路都叫人想走一遍。",
  shots:[
   ["hill","云隙","阳光穿过云层照在山脊上","50% 48%"],
   ["grass","岔路口","大室山草坡上的小屋与山径","50% 60%"],
   ["coast","山走到海里","黑色岩岸边涌起白浪","50% 56%"],
   ["torii", "山坳里的一笔红", "草坡间的石阶穿过朱红色鸟居", "32% 60%"],
   ["cove", "两崖之间", "晴空下两侧暗礁间的蓝色海水", "50% 60%"]]},
 {name:"北京",en:"Beijing",month:"2024.10 – 12",title:"冬天把影子拉长",
  note:"冬日的北京，天黑得早。红墙已经暗了一半，屋脊上还有一线金。沿着墙根往前走，走几步，回头看一眼。最后一眼，金色也收尽了。",
  shots:[
   ["palace","一角红墙","晴空下的故宫屋顶和朱红墙角","50% 66%"],
   ["eaves","檐下斜阳","阳光照到屋檐下的彩绘和门窗","50% 45%"],
   ["dragons","琉璃上的浪","蓝绿色琉璃墙上的龙纹","50% 54%"],
   ["gilt", "日头还在屋顶上", "夕照下的金色琉璃瓦和石栏阴影", "50% 60%"],
   ["theatre", "开场以前", "月牙下亮起灯的国家大剧院入口", "50% 69%"]]},
 {name:"新加坡",en:"Singapore",month:"2026.12",title:"十二月，树还很绿",
  note:"一棵椰树先是横着长，到了水面上才想起来抬头。回看这趟的照片，鱼尾狮前的白水、商场里的灯都很热闹，我却总翻回这棵树。",
  shots:[
   ["palm","探出岸边","一棵椰树斜伸向水面","50% 48%"],
   ["merlion","白水弯成一道弧","滨海湾的鱼尾狮和红帆船","50% 57%"],
   ["lights","悬在半空的花","从扶梯望向空中垂落的灯饰","50% 48%"],
   ["rings", "灯火一圈又一圈", "暖色灯光沿着楼层画出弧线", "50% 50%"],
   ["taxi", "一辆黄车驶过", "隔着绿树俯瞰街道上的一辆黄车", "50% 95%"]]}
];
const photos=trips.flatMap(t=>t.shots.map(s=>[s[0],t.name+' · '+s[1],s[2],s[3]]));
const localTime = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function tick(){ $('time').textContent=localTime.format(new Date()); }
let clockTimer;
function syncClock(){
 clearInterval(clockTimer);
 if(document.hidden)return;
 tick();
 clockTimer=setInterval(tick,1000);
}
document.addEventListener("visibilitychange",syncClock);
syncClock();

const coverOrder=["camera","cove","surf","hill"].map(key=>photos.findIndex(row=>row[0]===key));
let heroIndex=coverOrder[0],viewIndex=0;
// Only the opening portrait uses monochrome in the cover sequence.
const coverButtons=coverOrder.map((id,i)=>{
 const b=document.createElement("button");
 b.setAttribute("aria-label",pad(i+1)+" · "+photos[id][1]);
 b.title=photos[id][1];
 b.onclick=()=>change(id,false);
 $(".cover-index").append(b);
 return b;
});
function setCoverInk(id){
 document.body.dataset.cover=photos[id][0];
 coverButtons.forEach((b,i)=>b.setAttribute("aria-pressed",coverOrder[i]===id));
 if(document.body.dataset.page==="home")
  $('meta[name="theme-color"]').content=getComputedStyle(document.body).getPropertyValue("--ground").trim();
}
setCoverInk(heroIndex);
const viewer=$("#lightbox"), scene=$(".scene");
const caption=(i,total=photos.length)=>pad(i+1)+" / "+pad(total);
const path=i=>"assets/"+photos[i][0]+".webp";
// Warm only the adjacent covers, after the first frame has loaded.
function preloadCovers(){
 if(navigator.connection?.saveData || document.body.dataset.page!=="home")return;
 for(const id of [coverOrder[1],coverOrder.at(-1)]){
  const image=new Image();
  image.fetchPriority="low";
  image.src=path(id);
 }
}
window.addEventListener("load",preloadCovers,{once:true});
function change(i,full){
 const n=(i+photos.length)%photos.length;
 const img=full?$(".viewer img"):$(".scene img");
 if(!full && n===heroIndex)return;
 img.src=path(n);
 img.alt=photos[n][2];
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  img.getAnimations().filter(a=>a.id==="photo-fade").forEach(a=>a.cancel());
  img.animate([{opacity:.62},{opacity:1}],{id:"photo-fade",duration:320,easing:"ease-out"});
 }
 if(full){
  viewer.classList.toggle("monochrome",viewOrder===coverOrder && photos[n][0]==="camera");
  viewIndex=n;
  $(".read-trip").href=photoURL(n);
  $(".viewer-bar div").textContent=caption(viewOrder.indexOf(n),viewOrder.length)+"　"+photos[n][1];
 }else{
  heroIndex=n;
  scene.setAttribute("aria-label","放大封面照片 · "+photos[n][1]);
  setCoverInk(n);
  img.style.objectPosition=photos[n][0]==="cove"?"39% 60%":photos[n][3];
  $("#caption").href=photoURL(n);
  $("#caption").textContent=photos[n][1];
  $("#counter").textContent=caption(coverOrder.indexOf(n),coverOrder.length);
 }
}
let viewOrder=photos.map((_,i)=>i);
const byCity=trips.map((t,i)=>{
 const start=trips.slice(0,i).reduce((n,x)=>n+x.shots.length,0);
 const ids=t.shots.map((_,j)=>start+j);
 if(i===0)[ids[0],ids[1]]=[ids[1],ids[0]];
 return ids;
});
const readingOrder=byCity.flat();
const cityOf=id=>byCity.findIndex(ids=>ids.includes(id));
function enlarge(i,order=photos.map((_,j)=>j)){
 viewOrder=order;
 change(i,true);
 viewer.showModal();
}

scene.onclick=()=>enlarge(heroIndex,coverOrder);
$("#close").onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target.classList.contains('viewer'))viewer.close();};
const slugs=["tokyo","shonan","izu","beijing","singapore"];
const cityURL=i=>"#/photos/"+slugs[i];
const photoURL=id=>cityURL(cityOf(id))+"/"+photos[id][0];
const tabList=$(".destinations"),sheet=$("#contact-sheet"),album=$(".album");
tabList.innerHTML=trips.map((t,i)=>`<a href="${cityURL(i)}">${t.name}</a>`).join("");
let currentCity=0;
function trip(index,photoKey){
 const all=index===-1;
 sheet.hidden=!all;
 album.hidden=all;
 $$(".destinations a").forEach((link,i)=>setActive(link,index===i));
 $("#overview").textContent=all?"返回游记":`总览 ${photos.length} 张`;
 $("#overview").href=all?cityURL(currentCity):"#/photos/all";
 if(all)return contactSheet();
 currentCity=index;
 const t=trips[index],ids=byCity[index],next=(index+1)%trips.length;
 album.innerHTML=`<div class="journal">
  <div class="place"><span>${t.en}</span> <small>${t.month}</small></div>
  <h3>${t.title}</h3><p>${t.note}</p>
  <a class="next-trip" href="${cityURL(next)}">下一辑 · ${trips[next].name} <svg><use href="#arrow"/></svg></a>
 </div><div class="film">
  <button class="frame" aria-label="放大当前照片"><img alt=""></button>
  <div class="film-caption"><span aria-live="polite"></span><div><button aria-label="上一幅" class="previous"><svg class="back"><use href="#arrow"/></svg></button><button aria-label="下一幅" class="following"><svg><use href="#arrow"/></svg></button></div></div>
  <div class="negatives">${ids.map(k=>`<button aria-label="${photos[k][1]}"><img src="${path(k)}" alt="" style="object-position:${photos[k][3]}"></button>`).join("")}</div></div>`;
 let slot=0;
 const thumbs=$$(".negatives button");
 function show(n,updateURL=true){
  slot=(n+ids.length)%ids.length;
  const id=ids[slot],img=$(".frame img");
  if(updateURL)setDetail(photoURL(id));
  img.src=path(id);
  img.alt=photos[id][2];
  img.style.objectPosition=photos[id][3];
  $(".film-caption span").textContent=caption(slot,ids.length)+"　"+photos[id][1].split(" · ")[1];
  thumbs.forEach((b,j)=>b.setAttribute("aria-pressed",slot===j));
 }
 thumbs.forEach((b,j)=>b.onclick=()=>show(j));
 $(".frame").onclick=()=>enlarge(ids[slot],readingOrder);
 $(".previous").onclick=()=>show(slot-1);
 $(".following").onclick=()=>show(slot+1);
 $(".film").onkeydown=e=>{
  if(["ArrowLeft","ArrowRight"].includes(e.key)){
   e.preventDefault();
   show(slot+(e.key==="ArrowRight"?1:-1));
   if(thumbs.includes(e.target))thumbs[slot].focus();
  }
 };
 show(Math.max(0,ids.findIndex(id=>photos[id][0]===photoKey)),false);
}
const inks=[
 ["群青","Ultramarine","#1d43bf","入夜的车流也有潮汐。再翻一张，海上只剩一面白帆。",["cityblue","sail","cove","coast","crossing"]],
 ["朱红","Vermilion","#c53519","东京的红悬在街口，北京的红沿着宫墙，一直走到天黑。",["alley","tower","palace","eaves","theatre"]],
 ["草绿","Viridian","#22603a","山坡上的草倒向一边，南洋的树也弯下腰来。",["grass","palm","torii","dragons","taxi"]],
 ["琥珀","Amber","#92500d","屋顶上最后一点日光落下去，城里的灯一盏一盏接住它。",["surf","gilt","station","rings","lights"]],
 ["银灰","Silver","#49586b","隔着云，隔着玻璃，隔着电车驶过以后的一小阵风。",["hill","camera","underpass","train","merlion"]]
];
const swatches=$(".swatches");
swatches.innerHTML=inks.map(([name,,color],i)=>`<button style="--chip:${color}" aria-pressed="false" data-ink="${i}">${name}</button>`).join("");
function pickInk(index){
 const [,name,color,copy,keys]=inks[index];
 const ids=keys.map(key=>photos.findIndex(p=>p[0]===key));
 $("#colors").style.setProperty("--pigment",color);
 $$(".swatches button").forEach((b,i)=>b.setAttribute("aria-pressed",i===index));
 $(".studies").innerHTML=`<div class="ribbon">${ids.map(id=>`
  <button data-paint="${id}" aria-label="放大 · ${photos[id][1]}"><img alt="${photos[id][2]}" src="${path(id)}" style="object-position:${photos[id][3]}"><span>${photos[id][1].split(" · ")[0]}</span></button>`).join("")}</div>
  <div class="ink-note"><em>${name}</em><p>${copy}</p></div>`;
 $$(".ribbon button").forEach(b=>b.onclick=()=>enlarge(+b.dataset.paint,ids));
}
$$(".swatches button").forEach((b,i)=>b.onclick=()=>{pickInk(i);setDetail("#/colors/"+studyKeys[i])});
function contactSheet(){
 if(sheet.childElementCount)return;
 sheet.innerHTML=trips.map((t,index)=>`
   <section class="roll">
    <a class="roll-link" href="${cityURL(index)}"><small>${pad(index+1)}</small><b>${t.name}</b><em>${t.en}</em><svg class="out"><use href="#arrow"/></svg></a>
    ${byCity[index].map((k)=>`
     <button class="print" data-photo="${k}" aria-label="放大 · ${photos[k][1]}">
      <img src="${path(k)}" alt="${photos[k][2]}" style="object-position:${photos[k][3]}" loading="lazy">
      <span>${photos[k][1].split(" · ")[1]}</span>
     </button>`).join("")}
   </section>`).join("");
}
sheet.onclick=e=>{
 const b=e.target.closest("[data-photo]");
 if(b)enlarge(+b.dataset.photo,readingOrder);
};
$(".read-trip").onclick=()=>{
 viewer.close();
 if($(".read-trip").hash===location.hash)window.scrollTo(0,0);
};
const poems=[{"title":"四月二十八日夜风大作","form":"五律","date":"","lines":["青空迟暮已，道木两端喧。","寂寂叶间过，娑娑丛里眠。","有言闻不得，无计目难全。","相顾迷蒙里，意驱前路艰。"]},{"title":"感旧杂诗","form":"七律","date":"","lines":["携樽一举野花边，道是秋英夏未眠。","秋暮朱枫杂铺地，夏初碧柳细筛天。","孤楼曾矗兵车里，深巷正持觥盏间。","但怨徘徊无所适，今痴几度是华年。"]},{"title":"西风残照楼台间观线缆相交有感","form":"七绝","date":"2025.2.20","lines":["天堑原来二阙楼，偏容乌绞两般流。","鹊桥烟霭今何在？相错谁知复作舟。"]},{"title":"校书斋治学半日有感","form":"古绝","date":"2025.4.22","lines":["扬诩万卷意，案头白云毕。","昭昭日有昏，离离学无已。"]}];
let currentPoem=0;
$(".poem-list").innerHTML=poems.map((p,i)=>`<button aria-pressed="false"><small>${pad(i+1)}</small><span>${p.title}</span><em>${p.form}</em></button>`).join("");
function readPoem(id,updateURL=true){
 currentPoem=(id+poems.length)%poems.length;
 if(updateURL)setDetail("#/poetry/"+(currentPoem+1));
 const p=poems[currentPoem];
 reader.style.setProperty("--backdrop","url(assets/"+backdrops[currentPoem]+".webp)");
 $$(".poem-list button").forEach((b,i)=>b.setAttribute("aria-pressed",i===currentPoem));
 $("#type").textContent=p.form+(p.date?"　/　"+p.date:"");
 $("#page").textContent=pad(currentPoem+1)+"　/　"+pad(poems.length);
 $("#verse").innerHTML=`<h3>${p.title}</h3><div class="stanza">${p.lines.map(line=>`<p>${line}</p>`).join('')}</div><div class="byline">朱超逸<span aria-hidden="true">逸</span></div>`;
}
$$(".poem-list button").forEach((b,i)=>b.onclick=()=>readPoem(i));
$("#prev").onclick=()=>readPoem(currentPoem-1);
$("#next").onclick=()=>readPoem(currentPoem+1);
$("#direction").onclick=e=>{
 const h=$("#verse").classList.toggle("horizontal");
 e.currentTarget.textContent=h?"切换竖排":"切换横排";
};

const reader=$("#reader");
const leaf=$(".leaf");
const expand=$("#expand");
const slot=document.createElement("div");
slot.className="reading-space";
const backdrops=["hill","grass","tower","sail"];
readPoem(0,false);
expand.onclick=()=>{
 if(reader.open) return reader.close();
 slot.style.height=leaf.getBoundingClientRect().height+"px";
 leaf.replaceWith(slot);
 reader.append(leaf);
 expand.textContent="收卷";
 reader.showModal();
 expand.focus({preventScroll:true});
};
reader.onclose=()=>{
 slot.replaceWith(leaf);
 expand.textContent="展卷";
 expand.focus({preventScroll:true});
};
reader.onclick=e=>{if(e.target===reader) reader.close()};
document.addEventListener("keydown",e=>{
 if(!reader.open&&!e.target.closest(".poems"))return;
 if (e.key!=="ArrowRight" && e.key!=="ArrowLeft") return;
 e.preventDefault();
 readPoem(currentPoem+(e.key==="ArrowRight"?1:-1));
 if(e.target.closest(".poem-list")) $$(".poem-list button")[currentPoem].focus();
});
let origin;
$(".leaf").addEventListener("touchstart",e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
$(".leaf").addEventListener("touchend",e=>{
 if(!origin)return;
 const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
 if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.6)readPoem(currentPoem+(dx<0?1:-1));
 origin=null;
});
function slide(dir){
 if(!viewer.open) return change(coverOrder[(coverOrder.indexOf(heroIndex)+dir+coverOrder.length)%coverOrder.length],false);
 const pos=(viewOrder.indexOf(viewIndex)+dir+viewOrder.length)%viewOrder.length;
 change(viewOrder[pos],true);
}
$$("[data-slide]").forEach(b=>b.onclick=()=>slide(+b.dataset.slide));
document.addEventListener("keydown",e=>{
 if(reader.open || (!viewer.open && !e.target.closest(".hero")))return;
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
  e.preventDefault();
  slide(e.key==="ArrowLeft"?-1:1);
  if(!viewer.open&&e.target.closest(".cover-index"))coverButtons[coverOrder.indexOf(heroIndex)].focus({preventScroll:true});
 }
});
for(const node of [scene, $(".viewer img")]){
 let start;
 node.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 node.addEventListener('touchcancel',()=>{start=null},{passive:true});
 node.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].pageX-start.pageX,dy=e.changedTouches[0].pageY-start.pageY;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5){if(e.cancelable)e.preventDefault();slide(dx<0?1:-1);}
  start=null;
 });
}

const github="https://github.com/zhuchaoyi86-netizen/";
const pages="https://zhuchaoyi86-netizen.github.io/";
const projectKeys=["diffusion","sentiment","dining","literature","anime","market","ice","studio","lexiaoxian","cineatlas"];
const projects=[
 {title:"互动网络中的 AI 使用经验扩散",stack:"PYTHON　/　SIS",repo:"network-diffusion",report:"SEEDING.md",
  question:"同一句经验，先讲给谁听？",
  body:"假如有 40 个人先学会一种 AI 工具的用法，过一段时间，还有人在聊它吗？我把 Stack Overflow 上 2,407 位用户的互动连成一张网，在这张网上模拟了三种开局。"},
 {title:"小红书食品笔记与点赞热度",stack:"TEXT MINING　/　OLS",repo:"xiaohongshu-sentiment-study",report:"研究摘要.md",
  question:"“好吃，就是有点贵。”这样的笔记，你会点赞吗？",
  body:"我从 9,999 条商品笔记里筛出 2,899 条谈食品的种草笔记，其中有 359 条既夸也挑剔。把字数、配图数量和发布时间等因素考虑进去，这些有褒有贬的笔记依然往往收到更少的赞。至于读者为什么这样选，单凭点赞数还很难说。"},
 {title:"一人食地图",stack:"PHP　/　MARIADB",repo:"solo-dining",img:"solo",
  question:"今晚一个人，想吃两样菜。",
  body:"一个人点一桌菜吃不完，点一道又总惦记另一样。我和同学把北京的 24 家餐厅、50 道菜放到一张地图上。按预算看看能选几家，搜搜“小份菜”，也可以把今晚吃什么交给“随机选一家”。"},
 {title:"中国近代文学图鉴",stack:"DIGITAL HUMANITIES",repo:"modern-chinese-literature",img:"literature",
  question:"翻开一本书，看看同一年还有谁在写。",
  body:"读文学史，常常记住了一部作品，却忘了和它同时问世的还有哪些文章。我把晚清到四十年代的作家、作品和文学社团排在一条时间轴上。可以从鲁迅读起，也可以从一本熟悉的书往回找。"},
 {title:"动漫追番资料站",stack:"JAVASCRIPT　/　NODE.JS",repo:"acg-anime-guide",img:"anime",
  question:"从哪一集开始，才不会错过前情？",
  body:"追一部长篇，正篇、番外和剧场版常常让人犯难。我把系列的观看顺序放在作品旁边，顺手做了年代和题材筛选。遇见感兴趣的，先收进清单，留给下一个周末。"},
 {title:"文娱类 App 用户付费调研",stack:"SURVEY　/　CLUSTERING",question:"第一次愿意付费，和第二次愿意续费，理由一样吗？",
  body:"一条抱怨自动扣费的留言，未必意味着用户不愿为内容花钱。我们把问卷和平台反馈放在一起读，试着分清内容吸引力和付费体验各自扮演的角色。",
  facts:[["937","份有效问卷"],["3,870","条平台反馈"],["5","类用户"]]},
 {title:"冰层定向取芯钻具促动器设计及实验研究",stack:"ENGINEERING　/　CAD",question:"钻具深入冰层以后，如何靠一条支撑臂调整方向？",
  body:"定向取芯需要在地下改变钻具的姿态。我们研究动力推靠式钻具里的促动器，重点看电机耐压舱能否承受外压，以及支撑臂张开时，载荷会集中在哪里。",
  facts:[["0° 至 90°","支撑臂展开角度"],["300 N","支撑臂仿真外载荷"],["0.14 mm","耐压舱模拟最大位移"]]},
 {title:"“盐光”音乐工作室建设与自媒体运营",stack:"MUSIC　/　MEDIA",question:"一首歌完成之前，哪些过程也值得被听见？",
  body:"录音、编曲和混音的差别，成品往往一带而过。工作室尝试把音乐制作的过程做成教程，把完成的作品剪成展示视频，分别给想学音乐和想委托制作的人看。",
  facts:[["近 20 万","次累计播放"],["十余项","音乐制作委托"],["超 1 万元","工作室累计收入"]]},
 {title:"乐小鲜 · 校园水果商城运营台",stack:"AXURE RP　/　JAVASCRIPT",repo:"lexiaoxian",img:"lexiaoxian",
  question:"一盒水果退了款，当天的账对得上吗？",
  body:"校园自提点收到一条坏果投诉。运营人员要找出原订单，核对商品和金额，处理退款，再回到概览看实收有没有变化。这个作品集版本沿用管理信息系统课程小组的 Axure 布局，用 7 天、122 笔模拟订单演示这条流程。",
  facts:[["7 天","演示周期"],["122 笔","模拟订单"],["9.90 元","示例退款金额"]]},
 {title:"CineAtlas 世界电影地图",stack:"SQLITE　/　PYTHON　/　JS",repo:"cineatlas",img:"cineatlas",url:"https://cineatlas-world.pages.dev/",
  question:"看完《重庆森林》，下一站去哪儿？",
  body:"从香港出发，可以沿着王家卫的作品年表往前走，也可以换一条路，看看同一年代的其他城市拍出了怎样的夜晚。我把 60 位导演、283 部电影和逐片短评放进了一张可以按年代、流派和主题筛选的地图。"}
];
const essays=[
 [["从问答到网络","完整互动图有 6,939 个节点。仿真选取其中最大的连通分量，保留 2,407 个节点、2,549 条无向边。SIS 模型允许一个人退出讨论后再次活跃，身边活跃的邻居越多，下一步加入讨论的概率越大。"],
  ["让三种开局可比","固定退出概率为 0.20，每次观察 200 步。分别选联系最多、随机抽取和联系最少的 40 人作为起点。每档传播概率配对重复 100 次，三组共用同一套状态更新随机数。五档共运行 1,500 次。"],
  ["开局与终局","传播概率为 0.20 时，第 10 步，联系最多的一组活跃比例为 31.54%，随机组为 23.15%。到了最后 50 步，均值只差约 0.006 个百分点。开局的领先未必能持续。这里的活跃是模型状态，不能据此估计真实用户的 AI 采用率。"]],
 [["从文本到变量","独立完成清洗、食品类别识别和种草文本筛选。把情绪词在正文中的集中程度记作情绪密度，再单独标记正负评价并存的笔记，让语气强烈和态度矛盾能够分别比较。"],
  ["估计与复核","对点赞量做对数变换和缩尾处理，用普通最小二乘回归控制文本长度、配图、标签、营销措辞和发布时间等因素。采用 HC3 稳健标准误后，混合评价系数为 −0.3389，p 值为 0.0069。"],
  ["哪些结论站得住","情绪密度的系数为正，但 p 值为 0.1264，证据不足。混合评价的负向关联在替换指标和剔除极端样本后仍然存在。账号影响力和平台曝光可能同时影响点赞，因此我把发现限定在样本相关性上。"]],
 [["从一顿晚饭出发","先给出预算，搜店名或菜品，再查看位置和分量。没想好吃什么时，可以随机选店。找到合适的餐厅后，可以先收藏，吃完再从私密性、服务、分量、氛围和性价比五方面记录体验。"],
  ["收藏算一次评价吗？","课程小组项目在 XAMPP 中用 PHP 和 PDO 访问 MariaDB。同一条记录可以保存收藏、打卡和评价。作品集版本把三者分开计数，只有审核通过的评分才计入门店的五项均分。"],
  ["两个版本","公开版沿用课程首页和场景标签，可在当前浏览器模拟打卡、评价和审核。注册登录与管理员分权在本地 PHP 版演示。餐厅数据用于课程演示，菜单和评分不代表实时营业情况。"]],
 [["把作家放回时代","围绕 1840 至 1949 年，将晚清、五四、三十年代和四十年代作为四个入口。作家档案通过作品关联到年表、文学社团和书架。作者按主要创作阶段归类，作品可以跨越分期。切到“生卒年对照”，还能看看哪些作家生活在同一时期。"],
  ["从一篇走到另一篇","搜索鲁迅，先读《呐喊》自序，再对照《彷徨》中的篇目。书架有 15 个阅读条目，单篇和合集存在重叠。阅读器保留原文来源，可切换转写版本，并在本机保存段落书签。"],
  ["复习与校读","综合测验每轮 8 题，专项每轮 5 题，错题可重练。按活动地绘制的路线只帮助理解空间关系。遇到异体字、校注和版本差异，仍需回到所引底本核对。"]],
 [["先找到，再排顺序","既能按题材、年代、类型和评分缩小范围，也能直接检索一部作品。打开系列页，可以顺着观看顺序区分正篇、番外和剧场版，再到对应平台检索。"],
  ["两套资料如何合并","手工维护精选条目与系列导读，另用 Node.js 脚本整理 Jikan 公开接口的 3,000 条外部记录。合并时优先按作品编号识别重复项，没有编号再比较标题，同时保留中文简介和题材标签。"],
  ["使用范围","收藏保存在浏览器里，换设备不会同步。站内提供资料索引和检索入口，外部平台的片源与地区可用性可能变化。资料更新后还要复查同名作品和系列顺序。"]],
 [["调查怎么做","我参与问卷设计，团队取得 937 份有效问卷。我按年龄、职业和收入复核样本结构，再整理来自 7 个平台的 3,870 条反馈，把用户反复提及的付费动机和不便归类。"],
  ["怎样理解五类人","结合聚类结果划分五类用户，再用反馈里的具体说法解释各类需求。问卷有助于观察人群差异，留言则能指出不满发生在付费、续订还是取消订阅。两类材料不能合并计作受访人数。"],
  ["从发现到建议","针对反复出现的自动扣费和取消困难，提出扣费前主动提醒、缩短退订路径等建议。项目获全国大学生市场调研与分析大赛省级一等奖。"]],
 [["分工与建模","校级大学生创新创业训练计划项目。我负责文献整理及工程图制作。团队使用 SolidWorks 完成耐压舱、外壳、滚轮滑刀和支撑臂等零件的建模与装配，再用 COMSOL 分析受力。"],
  ["在模型中观察","耐压舱仿真得到约 400 MPa 的最大应力，最大位移约 0.14 mm。支撑臂则在 300 N 外载荷下从 0° 到 90° 分角度比较，较大应力集中在下方长连杆中段、靠近右侧铰接座的位置。"],
  ["实验边界","耐压舱、轴承和电机都有简化，冰层条件也由模型近似。结题时尚未做实体样机验证。下一步需要用样机核对伸缩轨迹和受力变化，仿真数值不能直接说明实物的可靠性。"]],
 [["内容分工","北京市级大学生创新创业训练计划项目。我负责音乐制作教程和作品展示视频的拍摄、剪辑，团队同时承接音乐制作委托，探索线上内容与线下服务如何配合。"],
  ["让过程听得见","教程要让观众跟得上操作，展示片需要尽早让人听到作品。拍摄与剪辑面对同一份音乐素材，却要处理不同的节奏、信息密度和声音重点。"],
  ["截至中期","截至 2025 年 12 月中期检查，团队相关账号累计播放近 20 万次，工作室完成十余项委托，累计收入超过 1 万元。数字统计的是团队阶段成果，不能由此推算单条视频带来的订单量。"]],
 [["从原型到可操作的页面","沿用绿色侧栏和商品列表。输入 FR1003 查看商品图片、规格、单价及库存，返回后保留筛选。管理员可批量审核，驳回时需要写明原因。经营概览可以按商家、日期追查订单。"],
  ["一笔可以核对的退款","在售后申请里打开 LX51114。批准退款后，待处理申请从 3 条减到 2 条，5 月 20 日实收从 327.40 元降到 317.50 元。订单总数不变，操作日志里可以核对状态变化。"],
  ["如何计算实收","按下单日汇总已支付金额，只扣除已经同意的全额退款。金额按分计算。演示数据为虚构样本，状态保存在当前浏览器中，可以随时重置，不涉及真实支付。"]],
 [["沿着地图选片","从导演标记进入作品年表，或直接搜索中英文片名。地点关联导演的出生、成长或创作经历，未必是影片取景地。"],
  ["沿着关系读影史","42 条关系记录区分创作影响、交流合作和评论对读。遇到风格相近的两部电影，可以回到资料出处，辨别是导演亲述，还是后人的比较。"],
  ["一次维护，多处浏览","用 SQLite 分表维护影片、主题、短评与导演关系，Python 导出前检查引用和图片。地图、片库与排行榜共用筛选条件，访客也能在本机收藏影片。"]]
];
function evidence(p){
 return '<dl class="facts">'+p.facts.map(([value,label])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")+'</dl>';
}
const graphic=[
 `<div class="chart"><div class="chart-title"><b>扩散消失率</b><label>β <select aria-label="传播概率">${Object.keys(outcomes).map(b=>`<option value="${b}" ${b==='0.04'?'selected':''}>${Number(b).toFixed(2)}</option>`).join("")}</select></label></div><div id="result" aria-live="polite"></div><p>每个点是一次模拟。赭红色表示到第 199 步时，已无人活跃。退出概率固定为 0.20。</p></div>`,
 `<div class="chart"><b>从商品笔记到分析样本</b>${[["商品笔记",9999],["清洗后",9692],["食品类",3320],["种草笔记",2899]].map(([label,n])=>`<div class="bar" style="--w:${n/9999*100}%">${label}<b>${n.toLocaleString("en-US")}</b></div>`).join("")}</div>`
];
const arrow='<svg class="out" aria-hidden="true"><use href="#arrow"/></svg>';
$("#projects").innerHTML=projects.map((p,i)=>`
 <details ${i===0?'open':''}>
 <summary><span class="idx">/ ${pad(i+1)}</span><h3>${p.title}</h3><span class="stack">${p.stack}</span><span class="toggle" aria-hidden="true"></span></summary>
 <div class="case">
 ${p.facts&&!p.img?evidence(p):graphic[i]||`<a href="${p.url || pages+p.repo+'/'}"><img loading="lazy" src="assets/${p.img}.jpg?v=34" alt="${p.title}页面预览"></a>`}
 <div><h4>${p.question}</h4><p>${p.body}</p>${i===0?'<p id="finding" aria-live="polite"></p>':""}
 ${p.repo?`<div class="links"><a href="${p.url || (p.report?github+p.repo+'/blob/main/'+p.report:pages+p.repo+'/')}">${p.report?'阅读研究':'在线体验'} ${arrow}</a><a href="${github+p.repo}">项目源码 ${arrow}</a>${['solo-dining','lexiaoxian'].includes(p.repo)?`<a href="${github+p.repo}/blob/main/DESIGN.md">设计与测试 ${arrow}</a>`:""}</div>`:""}</div>
 </div><div class="essay">${essays[i].map(([title,text])=>`<article><h4>${title}</h4><p>${text}</p></article>`).join("")}</div></details>`).join("");
function draw(){
 const nums=outcomes[$('select').value];
 const beta=Number($("select").value).toFixed(2);
 $("#finding").textContent=`传播概率为 ${beta} 时，`+(nums.every(v=>v===0)?
  "三组各跑了 100 次，没有一次在观察期内完全沉寂。再把概率调低一点，看看最初选谁会有什么影响。":
  `随机选人的 100 次模拟里，有 ${nums[1]} 次讨论归于沉寂。先选联系最多的人，${nums[0]?"有 "+nums[0]+" 次":"一次也没有"}。先选联系最少的人，则有 ${nums[2]} 次。`);
 $("#result").innerHTML=["联系多","随机","联系少"].map((label,i)=>`<div class="series"><b>${label}</b><div class="dots" aria-hidden="true">${'<i class="off"></i>'.repeat(nums[i])+'<i></i>'.repeat(100-nums[i])}</div><strong>${nums[i]}%</strong></div>`).join("");
}
$("select").onchange=draw;
draw();
const projectPanels=$$("#projects details");
const categories=projects.map(p=>p.report?1:p.repo?3:2);
function filterWork(index,active=-1){
 $$(".filters button").forEach((b,i)=>b.setAttribute("aria-pressed",index===i));
 const first=active>=0?active:index?categories.indexOf(index):0;
 projectPanels.forEach((panel,i)=>{
  panel.hidden=index!==0 && index!==categories[i];
  panel.open=i===first;
 });
}
$$(".filters button").forEach((b,i)=>{
 b.querySelector("sup").textContent=pad(i?categories.filter(c=>c===i).length:projects.length);
 b.onclick=()=>{filterWork(i);setDetail("#/work"+["","/research","/practice","/web"][i])};
});
projectPanels.forEach((panel,i)=>{
 panel.querySelector("summary").addEventListener("click",()=>{
  setDetail(panel.open?"#/work":"#/work/"+projectKeys[i]);
 });
});

// Each chapter has a local URL and participates in browser history.
const chapters=$$("header nav a").slice(1);
const studyKeys=["blue","red","green","amber","silver"];
function markTown(n){
 $$("[data-city-index]").forEach((b,i)=>b.setAttribute("aria-pressed",i===n));
 $$(".pins circle").forEach((point,i)=>point.classList.toggle("marked",i===n));
 $$("[data-town]").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.town)===n));
}
$$("[data-city-index]").forEach((b,i)=>b.onclick=()=>markTown(i));
$$("[data-town]").forEach(b=>b.onclick=()=>markTown(Number(b.dataset.town)));
markTown(2);
$$("[data-part]").forEach(b=>b.onclick=()=>$("#"+b.dataset.part).scrollIntoView({block:"start"}));
$(".printcv").onclick=()=>window.print();

$(".features").innerHTML=[0,projectKeys.indexOf("cineatlas"),2].map((id,i)=>`<a href="#/work/${projectKeys[id]}">
 <small>${["网络建模","数字人文","网页应用"][i]}</small>
 <h3>${projects[id].title} ${arrow}</h3>
 <p>${projects[id].question}</p>
</a>`).join("");
const pagesByName=new Map($$("main > section").map(s=>[s.id,s]));
function setActive(link,active){
 if(active)link.setAttribute("aria-current","page");
 else link.removeAttribute("aria-current");
}
history.scrollRestoration="manual";
function render(){
 if(location.hash==="#projects" || location.hash==="#work")setDetail("#/work");
 const [,name,detail,photoKey]=location.hash.split("/");
 const key=pagesByName.has(name)?name:"home";
 const section=pagesByName.get(key);
 const chapter=chapters.findIndex(a=>a.hash===(key==="home"?"#/":"#/"+key));
 const previous=document.body.dataset.page;
 if(reader.open)reader.close();
 if(viewer.open)viewer.close();
 document.body.dataset.page=key;
 document.querySelector('meta[name="theme-color"]').content=getComputedStyle(document.body).getPropertyValue("--ground").trim();
 for(const node of pagesByName.values())node.hidden=node!==section;
 $$("header nav a").forEach(a=>setActive(a,a.hash===(key==="home"?"#/":"#/"+key)));
 document.title=(chapter<0?"":chapters[chapter].textContent+"　/　")+"朱超逸　Chaoyi Zhu";
 if(chapter>=0){
  const following=chapters[(chapter+1)%chapters.length];
  $("#onward").href=following.hash;
  $("#onward").innerHTML=following.textContent+' <svg><use href="#arrow"/></svg>';
 }
 if(key==="photos")trip(detail==="all"?-1:Math.max(0,slugs.indexOf(detail)),photoKey);
 if(key==="colors")pickInk(Math.max(0,studyKeys.indexOf(detail)));
 if(key==="poetry")readPoem(/^[1-4]$/.test(detail)?Number(detail)-1:0,false);
 const activeWork=projectKeys.indexOf(detail);
 if(key==="work"){
  filterWork(Math.max(0,["","research","practice","web"].indexOf(detail)),activeWork);
 }
 if(previous!==key && !matchMedia("(prefers-reduced-motion: reduce)").matches)
  section.animate([{opacity:.3},{opacity:1}],{duration:320,easing:"ease-out"});
 window.scrollTo(0,0);
 if(previous!==key || !document.activeElement.closest("header,.travel-nav"))$("main").focus({preventScroll:true});
 if(key==="work"&&activeWork>=0){
  const target=projectPanels[activeWork].querySelector("summary");
  target.scrollIntoView({block:"start"});
  target.focus({preventScroll:true});
 }
}
window.addEventListener("hashchange",render);
$(".skip").onclick=e=>{e.preventDefault();$("main").focus({preventScroll:true});window.scrollTo(0,0)};
$(".to-top").onclick=e=>{e.preventDefault();window.scrollTo(0,0);$(".logo").focus({preventScroll:true})};
document.addEventListener("click",e=>{
 const a=e.target.closest('a[href^="#/"]');
 if(a && a.hash===location.hash && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey){
  e.preventDefault();
  if(viewer.open && a.matches(".read-trip")){
   viewer.close();
   $(".frame").focus({preventScroll:true});
   return;
  }
  window.scrollTo(0,0);
 }
});
render();
