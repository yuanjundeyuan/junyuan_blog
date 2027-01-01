# 君愿的博客

基于 **Hexo 7 + Butterfly 5** 的个人博客，推送到 GitHub 后由 **GitHub Actions** 自动构建并部署到 **GitHub Pages**。

## 已包含的功能

- 首页自上而下依次为：游戏区、文章区、工具区
- 首页首屏使用「拾光」四季晨昏背景，按北京时间自动切换，并显示实时北京时间
- 首页、关于页、顶部搜索与 404 页面
- 游戏中心：可直接在线游玩《骗子酒馆》《飞行棋》与《女巫的毒药》，都支持单机或人机与联机
- 首页游戏区同步展示这三款游戏
- 工具区：提供 DevCraft IDE 下载
- 浅色 / 深色模式、响应式布局
- 原创头图、头像与站点图标
- 图标、字体和脚本全部本地托管，不依赖公共 CDN
- 开箱即用的 GitHub Pages 部署工作流

![首页预览](docs/preview-home.png)

![首页文章区与游戏区](docs/preview-home-sections.png)

![游戏中心预览](docs/preview-games.png)

## 本地运行

需要 Node.js 18 或更高版本。

```bash
npm install
npm run clean
npm run server
```

然后访问 <http://localhost:4000>。

重新生成静态文件：

```bash
npm run clean
npm run build
```

生成的页面位于 `public/`。

项目内的 `.npmrc` 已把依赖源设置为 `https://registry.npmmirror.com`，国内网络安装更稳定；如果在海外网络遇到问题，可以把它改回 `https://registry.npmjs.org/`。

## 部署到 GitHub Pages

1. 在 GitHub 新建公开仓库。想使用 `https://用户名.github.io` 就命名为 `用户名.github.io`；普通仓库名也可以。
2. 把项目推送到 `main` 分支。
3. 进入仓库的 **Settings → Pages**，把 **Build and deployment → Source** 选择为 **GitHub Actions**。
4. 等待 **Actions** 中的 `Deploy Hexo Blog to GitHub Pages` 完成。

部署时 `scripts/github-pages.js` 会根据仓库名自动设置 `url` 和 `root`：

- `用户名.github.io` → `https://用户名.github.io/`
- 其他仓库 → `https://用户名.github.io/仓库名/`

不需要手动修改 `_config.yml` 里的地址。

如果之后绑定了自己的域名，在仓库的 **Settings → Secrets and variables → Actions → Variables** 中新建 `BLOG_URL`，填入完整网址（如 `https://example.com`），然后重新运行部署工作流即可。

## 写文章

```bash
npm run new -- "文章标题"
```

文章会生成在 `source/_posts/`，编辑其中的 Markdown 正文即可。封面图放到 `source/img/`，在文章开头填写：

```yaml
---
title: 文章标题
date: 2026-12-26 10:00:00
categories:
  - 技术笔记
tags:
  - Hexo
description: 文章摘要，会显示在首页和搜索结果里。
cover: /img/cover-notes.png
---
```

更多 Front Matter 写法可以参考 [Hexo 文档](https://hexo.io/zh-cn/docs/front-matter)。

## 游戏

顶部「游戏」入口指向游戏中心，当前收录了《骗子酒馆》《飞行棋》和《女巫的毒药》。点击任意游戏卡片，会在新标签页进入对应游戏。

- 游戏中心页面：`source/games/index.md`
- 《骗子酒馆》本体：`source/games/liars-bar/index.html`
- 《飞行棋》本体：`source/games/flight-chess/index.html`
- 《女巫的毒药》本体：`source/games/witch-poison/index.html`
- 游戏封面：`source/img/game-liars-bar.jpg`、`source/img/game-flight-chess.jpg`、`source/img/game-witch-poison.jpg`
- 游戏源码：《骗子酒馆》位于 `F:\richang\liars-bar`；《飞行棋》最新版位于 `D:\qq\flight34.html`；《女巫的毒药》位于 `F:\richang\witch-poison\witch-poison.html`

三款游戏都是单文件静态网页，CSS、JS、PeerJS 等资源已内联。更新游戏时，把新的单文件版本复制覆盖到对应的 `index.html` 即可。《骗子酒馆》当前版本支持恶魔牌，以及经典、双技能、狂欢·单技能、狂欢·双技能四种模式。

## 工具

首页「工具区」收录了 **DevCraft IDE 1.1.0**，一款 Windows x64 的 C/C++ 集成开发环境，支持代码高亮、项目管理、GCC/G++ 编译、诊断跳转和交互式运行输出。**应用内置 GCC 14.2.0 / G++ 工具链，免安装便携版下载后即可直接编译，无需另外安装 MinGW/GCC。**

- 下载 Windows 版：<https://yuanjundeyuan.github.io/junyuan_blog/downloads/DevCraft-IDE-1.1.0-portable.exe>
- Release 备用地址：<https://github.com/yuanjundeyuan/junyuan_blog/releases/tag/devcraft-ide-v1.1.0>
- 工具源码：`G:\ide\DevCraft-IDE`
- 工具卡片封面：`source/img/tool-devcraft-ide.jpg`

安装包约 139 MB，先上传为 GitHub Release 附件；部署时由 GitHub Actions 取回并放进站点的 `downloads/` 目录，工具卡片直接下载站点内文件。下载文件不提交进 Git 仓库。

## 目录说明

```text
.
├─ .github/workflows/pages.yml   # GitHub Pages 自动部署
├─ scripts/github-pages.js       # 根据仓库名计算站点地址
├─ scripts/home-fallback.js      # 文章为空时保留首页
├─ source/
│  ├─ _posts/                    # 文章（当前为空，之后可添加）
│  ├─ about/                     # 关于页
│  ├─ games/                     # 游戏中心与三款可玩游戏
│  └─ img/                       # 站点图片
├─ themes/butterfly/             # Butterfly 主题源码
├─ _config.yml                   # Hexo 主配置
├─ _config.butterfly.yml         # 主题配置
├─ .npmrc                        # npm 依赖源
└─ package.json
```

## 自定义

- **站名、作者、描述**：编辑 `_config.yml`
- **菜单、头像、公告、配色**：编辑 `_config.butterfly.yml`
- **图片**：替换 `source/img/` 中同名文件即可
- **第三方资源**：由 `hexo-butterfly-extjs` 提供并在构建时输出到 `pluginsSrc/`，不需要额外操作
- **主题源码**：位于 `themes/butterfly/`，直接保存在项目中，提交时一并带上；不要在里面重新初始化 Git 仓库

> 提交前确认 `themes/butterfly/.git` 不存在，否则主题会被 Git 当作嵌套仓库，部署时缺少主题文件。
