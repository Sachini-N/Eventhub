import { publicPages, SITE_ORIGIN } from '../src/seo/metadata.js';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

// Only emit HTML for fixed public routes. Dynamic routes still use the SPA.
export function seoPages() {
  return {
    name: 'public-page-metadata',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const template = bundle['index.html'].source;
      for (const [path, page] of publicPages) {
        if (path === '/') continue;
        if (!/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(path)) throw new Error('Invalid SEO path');
        const url = SITE_ORIGIN + path;
        const source = template
          .replace(/<title>.*?<\/title>/, () => '<title>' + escapeHtml(page.title) + '</title>')
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)?(title|description|url)" content=")[^"]*/g,
            (_, prefix, key) => prefix + escapeHtml(key === 'url' ? url : page[key]))
          .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix) => prefix + url);
        this.emitFile({ type: 'asset', fileName: 'seo' + path + '.html', source });
      }
    },
  };
}
