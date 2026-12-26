---
title: Hexo × Butterfly × GitHub Pages：把博客真正跑起来
date: 2026-12-25 23:35:00
updated: 2026-12-25 23:35:00
categories:
  - 技术笔记
tags:
  - Hexo
  - Butterfly
  - GitHub Pages
description: 从本地构建到 GitHub Pages 自动部署，记录本站实际使用的完整方案。
cover: /img/cover-hexo.png
top_img: /img/banner.png
---

这篇笔记记录本站真正采用的方案：**Hexo 7 + Butterfly 5 + GitHub Actions + GitHub Pages**。不需要在本地配置部署密钥，推送到 `main` 分支后会自动构建并上线。

## 最终效果

- 首页、归档、分类、标签、关于页与顶部搜索都能正常使用；
- 文章支持目录、代码高亮、字数统计、版权声明和相关推荐；
- 浅色 / 深色模式可切换，手机端也能正常阅读；
- 每次推送自动构建，构建失败会在 Actions 中留下日志。

## 目录结构

```text
.
├─ source/
│  ├─ _posts/            # 文章（Markdown）
│  ├─ about/             # 关于页
│  ├─ categories/        # 分类页
│  ├─ tags/              # 标签页
│  └─ img/               # 站点头图、封面和头像
├─ themes/butterfly/     # 主题源码（随仓库一起提交）
├─ .github/workflows/
│  └─ pages.yml          # GitHub Pages 自动部署
├─ _config.yml           # Hexo 主配置
└─ _config.butterfly.yml # Butterfly 主题配置
```

## 本地预览

需要 Node.js 18 或更高版本。在项目目录执行：

```bash
npm install
npm run clean
npm run server
```

浏览器打开 `http://localhost:4000` 即可预览。修改文章或配置后，本地服务会自动刷新。

想生成静态文件而不启动服务，可以执行：

```bash
npm run build
```

生成的页面会放在 `public/` 目录里。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库。想使用 `https://用户名.github.io`，仓库名就填 `用户名.github.io`；普通仓库也可以，网站会自动带上仓库子路径。
2. 把整个项目推送到仓库的 `main` 分支。
3. 打开仓库的 **Settings → Pages**，将 **Build and deployment → Source** 设为 **GitHub Actions**。
4. 在 **Actions** 里等待 `Deploy Hexo Blog to GitHub Pages` 跑完，就能在部署结果里看到网址。

部署脚本会根据仓库名自动计算 `url` 和 `root`，所以无论作为个人主页还是项目子站点，都不需要手动改这两项。

## 写一篇新文章

推荐用 Hexo 命令创建：

```bash
npm run new -- "文章标题"
```

新文件会生成在 `source/_posts/`。打开后补齐开头的信息：

```yaml
---
title: 文章标题
date: 2026-12-26 10:00:00
categories:
  - 技术笔记
tags:
  - Node.js
description: 用一两句话概括这篇文章。
cover: /img/cover-hexo.png
---
```

正文使用 Markdown 编写。保存并提交后，网站会自动更新。

## 我踩过的三个坑

### 1. YAML 冒号后面要有空格

配置里写成 `index_img:https://...` 会让 Hexo 直接报 YAML 解析错误。正确写法是：

```yaml
index_img: /img/banner.png
```

### 2. 主题目录里不能残留 `.git`

直接 `git clone` 主题后，`themes/butterfly/` 里会带有一个 `.git`。如果直接提交主项目，主题会被当成未注册的子模块，Actions 拉不到主题文件。提交前需要移除这个嵌套的 `.git` 目录。

### 3. GitHub Pages 项目站点要设置 `root`

如果是 `https://用户名.github.io/仓库名/` 这种地址，`root` 必须是 `/仓库名/`。本站的部署脚本已经自动处理，不用每次手动修改。

## 最后

博客最重要的不是主题有多花哨，而是能持续写下去。把工具链搭好之后，剩下的事情就只有一件：打开编辑器，开始写。
