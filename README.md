# Guoyang Nan 南郭扬

[打开个人主页](https://nanguoyang.github.io/) · [编辑个人简介](https://github.com/nanguoyang/nanguoyang.github.io/edit/main/_sections/biography.md) · [浏览全部栏目](./_sections)

## 逐栏替换示例

1. 登录 GitHub，点击主页上栏目标题右边的「示例 ✎」。每个按钮都打开对应的 Markdown 文件。
2. 保留文件开头两行 `---` 之间的配置，替换下方正文。改完后将 `example: true` 改为 `example: false`。如需调整显示顺序，修改 `order`。
3. 选择 **Commit changes**，将更改提交到 `main`。等 [GitHub Pages 构建完成](https://github.com/nanguoyang/nanguoyang.github.io/actions)后刷新主页。

每栏可单独修改。所有栏目的 `example` 都改为 `false` 后，页首提示会自动隐藏。要再次修改已替换的栏目，打开下面的文件，点右上角的铅笔。

| 栏目 | 文件 |
| --- | --- |
| 个人简介和合作说明 | [biography.md](_sections/biography.md) |
| 近期动态 | [recent-news.md](_sections/recent-news.md) |
| 教育和工作经历 | [experiences.md](_sections/experiences.md) |
| 论文 | [publications.md](_sections/publications.md) |
| 学术报告 | [talks.md](_sections/talks.md) |
| 获奖 | [awards.md](_sections/awards.md) |
| 学术服务 | [academic-services.md](_sections/academic-services.md) |
| 推荐文章链接 | [posts.md](_sections/posts.md) |
| 博客栏目标题和顺序 | [blogs.md](_sections/blogs.md) |

在 [`_posts`](./_posts) 中按 `YYYY-MM-DD-英文短标题.md` 新建文章，参考[头像这篇博客](_posts/2026-12-15-avatar.md)填写标题和可选的摘要。首页 [Blogs](https://nanguoyang.github.io/#blogs) 自动按日期从新到旧列出文章，点击标题进入独立正文页。Posts 保留推荐链接。

头像文件是 [`images/profile.png`](./images/profile.png)，侧栏链接在 [`_includes/sidebar.html`](./_includes/sidebar.html)。

## 示例来源

标有「示例」的个人经历、论文、报告及相关配图取自 [Ruijie Zhu 的学术主页](https://ruijiezhu94.github.io/ruijiezhu/)和[原项目](https://github.com/RuijieZhu94/ruijiezhu)，用于展示版式。页面采用 Academic Pages 和 Minimal Mistakes 主题，保留[原许可](./LICENSE)。

## 访客地球

首页的 [地球脚本](assets/js/globe.js) 使用 [Natural Earth](https://www.naturalearthdata.com/) 的陆地和城市数据，辅以首都及行政中心坐标。北京是固定终点。图中每条线代表一个来源国家或地区，不能据此推断个人位置或人数。中国境内访问只显示北京。没有其他来源时可手动切换示例，示例不会写入统计。

[统计接口](https://guoyang-visitor-globe.fast-moth-8070.chatgpt.site/countries) 由独立的 ChatGPT Sites 项目托管。仅正式首页发出统计请求。服务按边缘网络识别的国家或地区代码合并记录，数据库只保存代码和最近一次访问的 UTC 日期。公开列表涵盖最近 30 个 UTC 日，写入时清理过期记录。开启 DNT 或 GPC 时只读。网络代理可能影响来源判断。拖动或用方向键旋转，空格键暂停或继续。
