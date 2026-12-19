const root = "https://github.com/zhuchaoyi86-netizen/";
const site = "https://zhuchaoyi86-netizen.github.io/";
const projects = [
 ["互动网络中的 AI 使用经验扩散","在 2,407 个节点上模拟经验扩散。传播概率为 0.04 时，优先选择高度数节点，100 次中有 3 次扩散消失，随机选择时为 27 次。","Python · NumPy · SIS","network-diffusion","实验报告","blob/main/SEEDING.md"],
 ["食品种草笔记的情感与点赞热度","从 9,999 条商品笔记筛出 2,899 条食品种草样本，分析正负评价同时出现时，点赞热度如何变化。结果反映统计关联。","Python · 文本清洗 · OLS","xiaohongshu-sentiment-study","研究摘要","blob/main/研究摘要.md"],
 ["一人食地图","课程小组项目。按预算、街道或菜品查找北京海淀的餐厅。在线版提供 24 家餐厅、50 道菜品与浏览器收藏，仓库保留 PHP 后台。","PHP · MariaDB · JavaScript","solo-dining"],
 ["乐小鲜 · 校园水果商城运营台","从课程小组的 Axure 原型扩展为可交互的管理端。用 122 笔模拟订单演示商家审核、自提与售后退款，追踪实收金额和操作日志的变化。","Axure RP · JavaScript · 数据可视化","lexiaoxian"],
 ["中国近代文学图鉴","沿 1840 至 1949 年的时间轴浏览作家与文学社团，按作品检索，完成互动测验并阅读解析。","数字人文 · HTML · JavaScript","modern-chinese-literature"],
 ["动漫追番资料站","按题材、年份和类型筛选作品，查阅系列观看顺序，保存自己的追番清单。","JavaScript · Node.js · GitHub Pages","acg-anime-guide"]
];
function render(filter){
 document.querySelector("#work").innerHTML=projects.map(([title,text,stack,repo,label,doc],i)=>{
  if(filter && filter!==(doc?1:2)) return "";
  return `<article><em>0${i+1}</em><div><h3>${title}</h3><p>${text}</p><small>${stack}</small></div>
  <div class="links"><a href="${doc?root+repo+'/'+doc:site+repo+'/'}">${label||'在线体验'} ↗</a><a href="${root+repo}">源码 ↗</a></div></article>`;
 }).join("");
}
document.querySelectorAll("nav button").forEach((b,i,all)=>b.onclick=()=>{
 all.forEach(item=>item.setAttribute("aria-pressed",item===b));
 render(i);
});
render(0);
const selector=document.querySelector("select"),chart=document.querySelector("#chart");
fetch("summary.csv").then(r=>r.text()).then(text=>{
 const rows=text.trim().split("\n").slice(1).map(line=>line.split(","));
 function draw(){
  chart.innerHTML=Object.entries({hub:"高度数",uniform:"随机",leaf:"低度数"}).map(([key,label])=>{
   const row=rows.find(r=>+r[0]===+selector.value && r[1]===key);
   const n=Math.round(+row[8]*100);
   return `<div class="series"><b>${label}</b><div class="dots" aria-hidden="true">${'<u class="off"></u>'.repeat(n)+'<u></u>'.repeat(100-n)}</div><strong>${n}%</strong></div>`;
  }).join("");
 }
 selector.onchange=draw;
 draw();
}).catch(()=>{chart.textContent="数据未能加载，请打开下方实验报告。";});
