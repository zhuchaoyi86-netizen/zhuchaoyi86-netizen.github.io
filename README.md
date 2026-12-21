# 朱超逸 · Chaoyi Zhu

[个人主页](https://zhuchaoyi86-netizen.github.io/) 汇集我的摄影、诗作、学习经历和项目。

[关于](https://zhuchaoyi86-netizen.github.io/#/about) · [行旅](https://zhuchaoyi86-netizen.github.io/#/photos) · [拾色](https://zhuchaoyi86-netizen.github.io/#/colors) · [诗笺](https://zhuchaoyi86-netizen.github.io/#/poetry) · [作品](https://zhuchaoyi86-netizen.github.io/#/work) · [简历](https://zhuchaoyi86-netizen.github.io/#/resume)

## 浏览

- 首页可切换四幅封面。点开大图后，用左右方向键或横向轻扫翻页，按 Esc 关闭。
- 同一组照片可以按旅行地点或色彩浏览。诗作支持横排、竖排和全屏阅读。
- 作品分为数据研究、创新实践和网页应用。网络建模项目可切换传播概率，查看模拟结果。
- 简历里的城市与学校可联动选择。打印版按 A4 排版。

## 本地预览与维护

这是一个静态网站。无需构建，在仓库目录执行以下命令，再访问 [本地首页](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

- `index.html` 包含页面结构、个人介绍和简历。
- `app.js` 管理相册、诗作、项目与页面切换。项目资料、长文和链接标识分别保存在 `projects`、`essays` 和 `projectKeys` 中，顺序一致。
- `lab.js` 提供首页交互图。网络球是示意图，活跃比例来自 summary.csv 的 active_t10 和 final。周销售图取乐小鲜演示的初始订单，不同步访客的本机操作。
- `studio.css` 定义首页、导航与交互动效。
- `style.css` 包含页面样式、移动端适配、减少动态效果和打印布局。
- `summary.csv` 保留[网络扩散实验](https://github.com/zhuchaoyi86-netizen/network-diffusion/blob/main/SEEDING.md)的汇总数据。页面用 `outcomes` 展示每组 100 次仿真中的消失次数。
- `assets/` 包含静态图片和字体。中文字体使用字符子集，新增文字后需检查缺字。
- GitHub Pages 从 `main` 分支根目录发布。页面使用哈希路由，旧链接 `#projects` 会打开作品页。

## 素材

求学地图采用 [Natural Earth 1:50m Land](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) 海岸线，连线仅示意求学城市。字体许可见 [Bodoni Moda](assets/fonts/bodonimoda.txt) 与 [Noto Serif SC](assets/fonts/notoserifsc.txt)。个人照片、诗作和简历仅供展示。
