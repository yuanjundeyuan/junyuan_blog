'use strict';

/*
 * GitHub Actions 构建时，自动设置站点地址和根路径。
 *
 * - 如果仓库变量 BLOG_URL 已配置，使用该地址（适合绑定自定义域名）。
 * - 仓库名为 <owner>.github.io：部署在 https://<owner>.github.io/
 * - 其他仓库：部署在 https://<owner>.github.io/<repo>/
 *
 * 本地构建不受影响，仍然使用 _config.yml 里的 url 和 root。
 */
function configureGitHubPagesSite() {
  if (process.env.GITHUB_ACTIONS !== 'true') return;

  const customSiteUrl = (process.env.BLOG_URL || '').trim();

  if (customSiteUrl) {
    const parsed = new URL(customSiteUrl);
    const basePath = parsed.pathname.replace(/\/+$/, '');
    hexo.config.url = `${parsed.origin}${basePath}`;
    hexo.config.root = `${basePath}/`;
    return;
  }

  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository || !repository.includes('/')) return;

  const [owner, repo] = repository.split('/');
  const siteOwner = owner.toLowerCase();
  const isUserSite = repo.toLowerCase() === `${siteOwner}.github.io`;
  const basePath = isUserSite ? '' : `/${repo}`;

  hexo.config.url = `https://${siteOwner}.github.io${basePath}`;
  hexo.config.root = `${basePath}/`;
}

configureGitHubPagesSite();
