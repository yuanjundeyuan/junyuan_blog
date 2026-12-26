'use strict';

/*
 * hexo-generator-index 在文章数为 0 时不会生成首页。
 * 这里补一个空文章状态下的首页，让根地址仍能正常显示站点头图和信息。
 * 一旦有新文章，hexo-generator-index 会接管，这里不会重复生成。
 */
hexo.extend.generator.register('home-fallback', function (locals) {
  if (!locals.posts || locals.posts.length > 0) return;

  return {
    path: 'index.html',
    layout: ['index'],
    data: {
      __index: true,
      base: '',
      total: 1,
      current: 1,
      current_url: '',
      posts: locals.posts,
      prev: 0,
      prev_link: '',
      next: 0,
      next_link: '',
    },
  };
});
