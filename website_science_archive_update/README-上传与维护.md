# Scientific Narratives 科学叙事｜上传与维护

基于 GitHub 仓库 `mAn9o111cz/man9o111cz.github.io` 的 main 分支，源 index.html 文件 SHA：`2955f4d946540e9dbc5616ba5994d7c670b64d5e`。主页只新增两处：head 引用共享样式和 JS，以及 Academic / Broader interests 下方的入口模块。

## 上传

1. 解压 ZIP。
2. 将解压后的 `index.html`（替换旧版）与完整的 `academic/` 文件夹放到现有 GitHub 仓库**根目录**。不要把 ZIP 本身或本说明上传，也不要把它们装进第二层同名目录。
3. 保留仓库原来的所有其他文件夹和资源，包括 images、audio、PDF 等，不需要重新上传。
4. 提交到 GitHub Pages 所用分支（当前为 main）。等待 Pages 部署成功。
5. 在网站 Academic → Broader interests 下找到 Scientific Narratives，逐个点击学科入口检查。若你在下载此 ZIP 之后又修改了主页，请不要直接覆盖，而是把本 ZIP 的两处新增内容合并到你的最新版主页。

使用 GitHub 网页时，若无法拖入文件夹，建议用 GitHub Desktop 或本地 VS Code/Git，把完整 academic 文件夹复制到本地仓库再提交。注意文件夹层级和大小写。

## 文件结构

- `index.html`：原主页 + 六个入口。
- `academic/archive.css`：共用主题、卡片、阅读排版、手机端样式。
- `academic/archive.js`：点击收缩及跳转、自动章节目录与锚点。
- `academic/computer-science/index.html`：计算机科学文章列表。
- `academic/mathematics/index.html`：数学文章列表。
- `academic/cognitive-science/index.html`：认知科学文章列表。
- `academic/physics-engineering/index.html`：物理与工程文章列表。
- `academic/astronomy-geography/index.html`：天文与自然地理文章列表。
- `academic/culture-arts/index.html`：文化研究与艺术文章列表。
- `academic/computer-science/cs-adventure/index.html`：长文章模板与正文。

## 以后如何更新 CS Adventure

文章固定 URL：

https://man9o111cz.github.io/academic/computer-science/cs-adventure/

每次只编辑 `academic/computer-science/cs-adventure/index.html` 即可。修改 `data-science-content` 容器里的正文。首次正式发表时设置 Published；每次修改更新 Last updated 的日期和 datetime 属性。当前页面尚未发布正式正文，因此 Published 是 Not yet published，Last updated 是模板建立日期。

### 添加章节

在 `data-science-content` 内，按顺序插入以下代码。可以修改章节标题或移动整个 section 来重新排序。目录自动按当前顺序读取所有带 id 的 h2 与 h3。id 应独一无二，已公开的章节 id 尽量不要改。

```html
<section aria-labelledby="new-chapter">
  <h2 id="new-chapter">New Chapter</h2>
  <p>在这里写你自己的正文。</p>
  <h3 id="new-chapter-detail">Subsection</h3>
  <p>在这里写小节正文。</p>
</section>
```

### 插入图片 / Yuu / 示意图

把新图放在仓库 images/ 中，替换相应文件名。若是这篇文章专属图片，也可以放在 cs-adventure/ 下的 figures/ 中，使用 src="figures/filename.png"。

```html
<figure>
  <img src="../../../images/Tsuyuki.jpg" alt="Yuu illustration"
       loading="lazy" decoding="async">
  <figcaption>在此填写插图说明。</figcaption>
</figure>
```

正文中也可以直接用 Yuu 作为例子或用第三人称进行去自我化表达。文章模板不会自动插入人设或虚构个人经历。

### 引用、公式、代码与参考文献

```html
<blockquote><p>引用文本</p></blockquote>
<p>行内公式：\(a^2+b^2=c^2\)</p>
<p>块公式：\[\sum_{i=1}^n i=\frac{n(n+1)}{2}\]</p>
<pre><code>print("Hello, world!")</code></pre>
<p>参考文献：<a href="#ref-1">[1]</a></p>
<section aria-labelledby="references">
  <h2 id="references">References</h2>
  <ol class="science-references">
    <li id="ref-1">填写作者、题目、出处、年份及链接。</li>
  </ol>
</section>
```

MathJax 仅在独立文章页加载，无需安装或构建。它依赖 jsDelivr CDN 正常访问；公式服务中断时原文仍可阅读。图表支持图片、作者自己的内联 SVG 或普通 HTML。

## 如何增加其它学科文章

1. 在对应学科下新建目录，例如 `academic/mathematics/graph-theory-notes/`。
2. 将 CS Adventure 的文章 index.html 复制到新目录，替换标题、日期、正文、面包屑和 body 的 color class（数学为 science-tone-math）。两者目录深度相同，因此 CSS、JS 和根路径不用改。
3. 打开该学科的 index.html，把空列表提示 `<p class="science-empty">No articles yet.</p>` 删除，添加如下卡片：

```html
<a class="science-entry science-press" href="graph-theory-notes/">
  <div class="science-entry-text">
    <h3>Article Title<span lang="zh-Hans">文章标题</span></h3>
    <span class="science-entry-type">
      Academic Blog · <span lang="zh-Hans">学术博客</span>
    </span>
    <p>一句内容概括。</p>
  </div>
  <span class="science-arrow" aria-hidden="true">↗</span>
</a>
```

三种文章类型：Academic Blog · 学术博客；Personal Journal · 个人日志；Thinking Debate · 思维辩论。各学科列表可以有多篇文章，而 CS Adventure 始终是同一篇长文。

主题类依次是 science-tone-cs、science-tone-math、science-tone-cog、science-tone-physics、science-tone-astro、science-tone-culture。调整学科颜色只需修改 archive.css 开头对应的 --science-tone（RGB 值）和 --science-accent。
