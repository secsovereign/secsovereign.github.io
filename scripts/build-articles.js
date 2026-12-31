'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const { marked } = require('marked');
const cheerio = require('cheerio');
const { writePdfs } = require('./render-pdf');
const { renderOpcodeAtlasBlocks } = require('./opcode-atlas-html');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://secsov.com';
const GITHUB_REPO = 'https://github.com/secsovereign/secsovereign.github.io';
const GITHUB_BIPS = `${GITHUB_REPO}/tree/main/bips`;
const MMDC = path.join(ROOT, 'node_modules', '.bin', 'mmdc');
const FAVICON_LINKS = `<link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">`;

marked.setOptions({ gfm: true, breaks: false });
// Keep ~ for "approximately"; GFM strikethrough pairs tildes into <del>.
marked.use({
  tokenizer: {
    del() {
      return undefined;
    },
  },
});

const MERMAID_THEME = [
  '%%{init: {',
  '  "theme": "dark",',
  '  "themeVariables": {',
  '    "fontSize": "11px",',
  '    "primaryColor": "#0099ff",',
  '    "primaryTextColor": "#f5f5f5",',
  '    "secondaryTextColor": "#f5f5f5",',
  '    "tertiaryTextColor": "#999999",',
  '    "lineColor": "#666666",',
  '    "secondaryColor": "#2a2a2a",',
  '    "tertiaryColor": "#1a1a1a",',
  '    "background": "#121212",',
  '    "mainBkg": "#2a2a2a",',
  '    "nodeBorder": "#0099ff",',
  '    "clusterBkg": "#1a1a1a",',
  '    "titleColor": "#f5f5f5",',
  '    "xyChart": { "titleColor": "#f5f5f5", "plotColorPalette": "#0099ff,#ff6b6b" }',
  '  },',
  '  "flowchart": { "nodeSpacing": 24, "rankSpacing": 28, "padding": 6, "htmlLabels": true },',
  '}}%%',
  '',
].join('\n');

function mermaidChrome() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH && fs.existsSync(process.env.PUPPETEER_EXECUTABLE_PATH)) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const cache = path.join(os.homedir(), '.cache/puppeteer/chrome-headless-shell');
  if (!fs.existsSync(cache)) return null;
  const found = [];
  for (const ver of fs.readdirSync(cache)) {
    const dir = path.join(cache, ver);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const name of fs.readdirSync(dir)) {
      const bin = path.join(dir, name, 'chrome-headless-shell');
      if (fs.existsSync(bin)) found.push(bin);
    }
  }
  found.sort();
  return found.at(-1) || null;
}

function mmdcArgsForDiagram(code) {
  if (/\bxychart/i.test(code)) {
    return ['-w', '780', '-H', '360'];
  }
  return ['-w', '520', '-H', '120'];
}

function chartClassForDiagram(code) {
  if (/\bxychart/i.test(code)) return 'chart-xychart';
  return 'chart-flowchart';
}

function renderMermaidDiagram(code) {
  const diagram = MERMAID_THEME + code.trim();
  const id = `mermaid-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const tmpIn = path.join(os.tmpdir(), `${id}.mmd`);
  const tmpOut = path.join(os.tmpdir(), `${id}.svg`);
  try {
    fs.writeFileSync(tmpIn, diagram);
    const chrome = mermaidChrome();
    execFileSync(MMDC, ['-i', tmpIn, '-o', tmpOut, '-b', 'transparent', ...mmdcArgsForDiagram(code)], {
      cwd: ROOT,
      stdio: 'pipe',
      timeout: 60000,
      env: chrome ? { ...process.env, PUPPETEER_EXECUTABLE_PATH: chrome } : process.env,
    });
    let svg = fs.readFileSync(tmpOut, 'utf8');
    svg = svg.replace(/id="my-svg"/g, `id="${id}"`);
    svg = svg.replace(/#my-svg/g, `#${id}`);
    svg = svg.replace(/<svg /, '<svg class="mermaid-svg" ');
    svg = svg.replace(/font-size:16px/g, 'font-size:10px');
    if (!/\bxychart/i.test(code)) {
      return svg;
    }
    svg = svg.replace(/\bwidth="[^"]*"/, 'width="100%"');
    svg = svg.replace(/style="max-width:[^"]*"/, 'style="max-width:100%"');
    return svg;
  } finally {
    for (const f of [tmpIn, tmpOut]) {
      try { fs.unlinkSync(f); } catch (_) { /* ignore */ }
    }
  }
}

function renderMermaidBlocks(md) {
  return md.replace(/```mermaid\n([\s\S]*?)```/g, (match, code) => {
    try {
      const svg = renderMermaidDiagram(code);
      const chartClass = chartClassForDiagram(code);
      return `<figure class="article-chart ${chartClass}">\n<div class="chart-svg">${svg}</div>\n</figure>\n\n`;
    } catch (err) {
      console.error('Mermaid render failed:', err.message || err);
      process.exit(1);
    }
  });
}

function fileToSlug(file) {
  const base = path.basename(file, '.md');
  if (base === 'index') {
    return path.basename(path.dirname(file));
  }
  return base.replace(/_/g, '-');
}

function mdPathForSlug(slug) {
  return path.join(ROOT, 'articles', slug, 'index.md');
}

function slugify(text) {
  const s = text.trim().toLowerCase()
    .replace(/[^\w\u00c0-\u024f\u4e00-\u9fff-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return s || 'section';
}

function addHeadingIds(html) {
  const $ = cheerio.load(html, null, false);
  const used = Object.create(null);
  $('h2, h3').each(function () {
    const el = $(this);
    const base = slugify(el.text());
    let id = base;
    let n = 2;
    while (used[id]) {
      id = base + '-' + n++;
    }
    used[id] = true;
    el.attr('id', id);
  });
  return $.html();
}

function extractDescription(md, title) {
  const lines = md.split('\n');
  const chunks = [];
  let inFence = false;
  let inContents = false;

  for (const line of lines) {
    if (line.startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    if (/^##\s*Contents/i.test(line)) {
      inContents = true;
      continue;
    }
    if (inContents) {
      if (line.trim() === '---') inContents = false;
      continue;
    }

    if (/^#+\s/.test(line)) continue;
    if (line.trim() === '---') continue;
    if (/^-\s+\[/.test(line)) continue;
    if (!line.trim()) {
      if (chunks.length) break;
      continue;
    }

    chunks.push(line.trim());
    if (chunks.join(' ').length > 120) break;
  }

  let text = chunks.join(' ')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
  if (!text) text = title;
  if (text.length > 160) text = text.slice(0, 157) + '...';
  return text;
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function articlePath(slug) {
  return `/articles/${slug}`;
}

/** Newest published first; missing dates last; slug tiebreak for stability. */
function sortArticlesByPublished(articles) {
  return [...articles].sort((a, b) => {
    const da = a.published || '';
    const db = b.published || '';
    if (!da && !db) return (a.slug || '').localeCompare(b.slug || '');
    if (!da) return 1;
    if (!db) return -1;
    if (da !== db) return db.localeCompare(da);
    return (a.slug || '').localeCompare(b.slug || '');
  });
}

function articleUrl(slug) {
  return `${SITE}${articlePath(slug)}`;
}

function bipPath(slug) {
  return `/bips/${slug}`;
}

function githubBipMarkdownUrl(slug) {
  return `${GITHUB_REPO}/blob/main/bips/${slug}/index.md`;
}

function bipSourceIndexHtml() {
  return `<section class="bip-source" aria-label="Propose a change">
            <h2>Propose a change</h2>
            <p>These pre-proposals are hosted in <a href="${GITHUB_REPO}">secsovereign/secsovereign.github.io</a>. The Markdown source is under <a href="${GITHUB_BIPS}"><code>bips/</code></a>. To propose a revision, open a pull request against that repository and edit <code>bips/{slug}/index.md</code>. A pull request written by an AI agent is welcome on the same terms as any other.</p>
        </section>`;
}

function bipSourceHtml(slug) {
  const mdUrl = githubBipMarkdownUrl(slug);
  const pathLabel = escapeHtml(`bips/${slug}/index.md`);
  return `<aside class="bip-source" aria-label="Propose a change">
        <h2>Propose a change</h2>
        <p>This pre-proposal is hosted in <a href="${GITHUB_REPO}">secsovereign/secsovereign.github.io</a>. The Markdown source is <a href="${mdUrl}"><code>${pathLabel}</code></a>. To propose a revision, open a pull request against that file. A pull request written by an AI agent is welcome on the same terms as any other.</p>
    </aside>`;
}

function bipUrl(slug) {
  return `${SITE}${bipPath(slug)}`;
}

function mdPathForBipSlug(slug) {
  return path.join(ROOT, 'bips', slug, 'index.md');
}

function proposalPath(slug) {
  return `/proposals/${slug}`;
}

function proposalUrl(slug) {
  return `${SITE}${proposalPath(slug)}`;
}

function mdPathForProposalSlug(slug) {
  return path.join(ROOT, 'proposals', slug, 'index.md');
}

function sortByDateDesc(items, field) {
  return [...items].sort((a, b) => {
    const da = a[field] || '';
    const db = b[field] || '';
    if (!da && !db) return (a.slug || '').localeCompare(b.slug || '');
    if (!da) return 1;
    if (!db) return -1;
    if (da !== db) return db.localeCompare(da);
    return (a.slug || '').localeCompare(b.slug || '');
  });
}

function collectProposalItems(bips, proposals) {
  const work = (proposals || []).map((p) => ({
    kind: 'work',
    slug: p.slug,
    title: p.title,
    href: proposalPath(p.slug),
    date: p.published,
    description: p.description,
    audience: p.audience,
  }));
  const bipItems = (bips || []).map((b) => ({
    kind: 'bip',
    slug: b.slug,
    title: b.title,
    href: bipPath(b.slug),
    date: b.created,
    description: b.description,
    status: b.status,
    dependsOn: b.dependsOn,
    relatedBips: b.relatedBips,
    relatedBipsLabel: b.relatedBipsLabel,
  }));
  return sortByDateDesc([...work, ...bipItems], 'date');
}

function proposalFilterNav(active) {
  const allClass = active === 'all' ? ' class="is-current"' : '';
  const bipClass = active === 'bip' ? ' class="is-current"' : '';
  return `<nav class="index-filter" aria-label="Proposal filters">
            <a href="/proposals"${allClass}>All</a>
            <a href="/bips"${bipClass}>BIPs</a>
        </nav>`;
}

function formatArticleDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function formatArticleDateShort(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

const FEATURED_SLUGS = [
  'bitcoin-decentralization-dependency-graph',
  'making-core-irrelevant',
  'the-rules-are-7-percent',
];

function featuredArticles(articles) {
  const bySlug = new Map(articles.map((article) => [article.slug, article]));
  return FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);
}

function renderHomepageFeaturedList(articles) {
  const featured = featuredArticles(articles);
  const items = featured.map((a) => {
    const href = articlePath(a.slug);
    const title = escapeHtml(a.title);
    const dateIso = a.published || '';
    const dateLabel = formatArticleDateShort(dateIso);
    const dateHtml = dateIso
      ? `<time class="writing-date" datetime="${escapeHtml(dateIso)}">${escapeHtml(dateLabel)}</time>`
      : '';
    const desc = a.description ? `<p class="featured-desc">${escapeHtml(a.description)}</p>` : '';
    return `<li class="featured-item"><div class="featured-head"><span class="featured-mark" aria-hidden="true">&gt;</span><a href="${href}" class="writing-link">${title}</a>${dateHtml}</div>${desc}</li>`;
  }).join('\n                ');
  return `<ul class="featured-list">\n                ${items}\n            </ul>`;
}

function renderCatalogTitleList(items) {
  if (!items.length) return '';
  const rows = items.map((item) => (
    `<li><span class="catalog-mark" aria-hidden="true">&gt;</span><a href="${escapeHtml(item.href)}" class="writing-link">${escapeHtml(item.title)}</a></li>`
  )).join('\n                        ');
  return `<ul class="catalog-item-list">\n                        ${rows}\n                    </ul>`;
}

function renderCatalogCard(kicker, items, moreHref, moreLabel) {
  return `<div class="catalog-card">
                    <p class="catalog-kicker">${escapeHtml(kicker)}</p>
                    <div class="catalog-body">
                        ${renderCatalogTitleList(items)}
                        <a class="catalog-more" href="${escapeHtml(moreHref)}">${escapeHtml(moreLabel)}</a>
                    </div>
                </div>`;
}

function renderHomepageCatalogCards(articles, bips, proposals) {
  const featured = new Set(FEATURED_SLUGS);
  const sorted = sortArticlesByPublished(articles).filter((article) => !featured.has(article.slug));
  const moreWriting = sorted.slice(0, 3).map((a) => ({
    href: articlePath(a.slug),
    title: a.title,
  }));
  const proposalEntries = collectProposalItems(bips, proposals).slice(0, 3).map((item) => ({
    href: item.href,
    title: item.title,
  }));
  return `<div class="catalog-grid">
                ${renderCatalogCard('Writing', moreWriting, '/articles', 'All writing')}
                ${renderCatalogCard('Proposals', proposalEntries, '/proposals', 'All proposals')}
            </div>`;
}

function patchHomepageMarkedSection(start, end, contentHtml, label) {
  const indexPath = path.join(ROOT, 'index.html');
  const html = fs.readFileSync(indexPath, 'utf8');
  const startIdx = html.indexOf(start);
  const endIdx = html.indexOf(end);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    console.error(`Missing ${label} markers in index.html`);
    process.exit(1);
  }
  const next = html.slice(0, startIdx + start.length)
    + '\n            '
    + contentHtml
    + '\n            '
    + html.slice(endIdx);
  fs.writeFileSync(indexPath, next);
  console.log(`Wrote index.html (${label})`);
}

function patchHomepageFeatured(articles) {
  patchHomepageMarkedSection(
    '<!-- featured-list:start -->',
    '<!-- featured-list:end -->',
    renderHomepageFeaturedList(articles),
    'Featured section',
  );
}

function patchHomepageCatalog(articles, bips, proposals) {
  patchHomepageMarkedSection(
    '<!-- catalog-cards:start -->',
    '<!-- catalog-cards:end -->',
    renderHomepageCatalogCards(articles, bips, proposals),
    'Catalog section',
  );
}

function articleDatesLabel(article) {
  if (!article.published) return '';
  const pub = formatArticleDate(article.published);
  const upd = article.updated && article.updated !== article.published
    ? formatArticleDate(article.updated)
    : '';
  if (upd) return `Published ${pub} · Updated ${upd}`;
  return `Published ${pub}`;
}

function articleMetaHtml(article) {
  const downloads = documentDownloadsHtml(article.slug);
  if (!article.published) {
    return downloads ? `<header class="article-meta">${downloads}</header>` : '';
  }
  const esc = escapeHtml;
  const pubLabel = formatArticleDate(article.published);
  const showUpdated = article.updated && article.updated !== article.published;
  const updLabel = showUpdated ? formatArticleDate(article.updated) : '';

  let datesHtml = `<time datetime="${esc(article.published)}">Published ${esc(pubLabel)}</time>`;
  if (showUpdated) {
    datesHtml += `<span class="article-meta-sep" aria-hidden="true">·</span><time datetime="${esc(article.updated)}">Updated ${esc(updLabel)}</time>`;
  }

  let originHtml = '';
  if (article.originalUrl) {
    originHtml = `<p class="article-origin"><a href="${esc(article.originalUrl)}" rel="noopener noreferrer">Originally on Bitcoin Commons Substack</a></p>`;
  }

  return `<header class="article-meta">
        <div class="article-meta-row">
            <p class="article-dates">${datesHtml}</p>
            ${downloads}
        </div>
        ${originHtml}
    </header>`;
}

function documentDownloadsHtml(slug) {
  if (!slug) return '';
  const pdfName = `${slug}.pdf`;
  const mdName = `${slug}.md`;
  return `<p class="article-downloads">
        <a class="article-file-link" href="index.pdf" download="${escapeHtml(pdfName)}">PDF</a>
        <a class="article-file-link" href="index.md" download="${escapeHtml(mdName)}">Markdown</a>
    </p>`;
}

function indexFileLinksHtml(href, slug) {
  return `<span class="article-index-files">
        <a class="article-file-link" href="${href}/index.pdf" download="${escapeHtml(slug)}.pdf">PDF</a>
        <a class="article-file-link" href="${href}/index.md" download="${escapeHtml(slug)}.md">Markdown</a>
    </span>`;
}

function shareWidgetHtml({ url, title, text, extraClass = '' }) {
  const esc = escapeHtml;
  return `<div class="share-widget ${extraClass}" data-share-url="${esc(url)}" data-share-title="${esc(title)}" data-share-text="${esc(text)}">
        <button type="button" class="share-trigger" aria-expanded="false" aria-haspopup="true" aria-label="Share">
            <i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Share
        </button>
        <div class="share-menu" role="menu"></div>
    </div>`;
}

function articleShareBarHtml({ url, title, text }) {
  const esc = escapeHtml;
  return `<div class="article-share-bar" data-share-url="${esc(url)}" data-share-title="${esc(title)}" data-share-text="${esc(text)}">
        <span class="share-label">Share</span>
        <div class="article-share-icons"></div>
    </div>`;
}

function wrapOpcodeCopyoutTables(html) {
  const $ = cheerio.load(html, null, false);
  const start = $('h3').filter((_, el) => $(el).text().indexOf('Named opcodes') === 0).first();
  if (!start.length) return html;
  const nodes = [start.get(0)];
  let cur = start.next();
  while (cur.length && !cur.is('h2')) {
    nodes.push(cur.get(0));
    cur = cur.next();
  }
  const details = $('<details class="opcode-normative-tables"></details>');
  details.append('<summary>Normative copy-out tables</summary>');
  start.before(details);
  nodes.forEach((node) => {
    details.append(node);
  });
  return $.html();
}

function wrapBipToc(bodyHtml) {
  const $ = cheerio.load(bodyHtml, null, false);
  const heading = $('#contents');
  if (!heading.length) return bodyHtml;
  const list = heading.next('ul');
  if (!list.length) return bodyHtml;
  const hr = list.next('hr');
  heading.add(list).wrapAll('<nav class="bip-toc" aria-label="Contents"></nav>');
  if (hr.length) hr.remove();
  return $.html();
}

function bipMetaHtml(bip) {
  const esc = escapeHtml;
  const status = esc(bip.status || 'Pre-Proposal');
  const type = bip.type ? esc(bip.type) : '';
  const created = bip.created ? formatArticleDate(bip.created) : '';
  const license = bip.license ? esc(bip.license) : '';
  const parts = [`<span class="bip-status">${status}</span>`];
  if (type) parts.push(`<span>${type}</span>`);
  if (created) {
    parts.push(`<time datetime="${esc(bip.created)}">Created ${esc(created)}</time>`);
  }
  if (license) parts.push(`<span>${license}</span>`);

  return `<header class="article-meta bip-meta">
        <div class="article-meta-row">
            <p class="article-dates">${parts.join('<span class="article-meta-sep" aria-hidden="true">·</span>')}</p>
            ${documentDownloadsHtml(bip.slug)}
        </div>
        <p class="article-origin">Bitcoin Improvement Pre-Proposal: not yet a numbered BIP. <a href="${esc(githubBipMarkdownUrl(bip.slug))}">Source on GitHub</a>.</p>
    </header>`;
}

function bipRelatedFooterHtml(bip, bips) {
  const esc = escapeHtml;
  const items = [];

  if (bip.companion) {
    const companion = bipBySlug(bips, bip.companion);
    if (companion) {
      items.push(
        `<li><span class="bip-related-label">Related BIP</span><a href="${esc(bipPath(companion.slug))}">${esc(companion.title)}</a></li>`,
      );
    }
  }
  if (bip.dependsOn) {
    const dep = bipBySlug(bips, bip.dependsOn);
    if (dep) {
      items.push(
        `<li><span class="bip-related-label">Depends on</span><a href="${esc(bipPath(dep.slug))}">${esc(dep.title)}</a></li>`,
      );
    }
  }
  if (bip.relatedBips && bip.relatedBips.length) {
    const links = bip.relatedBips
      .map((slug) => bipBySlug(bips, slug))
      .filter(Boolean)
      .map((related) => `<a href="${esc(bipPath(related.slug))}">${esc(related.title)}</a>`)
      .join('<span class="article-meta-sep" aria-hidden="true">·</span>');
    if (links) {
      items.push(
        `<li><span class="bip-related-label">${esc(bip.relatedBipsLabel || 'Related BIPs')}</span><span>${links}</span></li>`,
      );
    }
  }

  const relatedWriting = (bip.related || []).filter((rel) => rel && rel.href && rel.title);
  if (relatedWriting.length) {
    const links = relatedWriting
      .map((rel) => `<a href="${esc(rel.href)}">${esc(rel.title)}</a>`)
      .join('<span class="article-meta-sep" aria-hidden="true">·</span>');
    items.push(`<li><span class="bip-related-label">Related writing</span><span>${links}</span></li>`);
  }

  if (!items.length) return '';
  return `<aside class="bip-related" aria-label="Related">
        <h2>Related</h2>
        <ul class="bip-related-list">
            ${items.join('\n            ')}
        </ul>
    </aside>`;
}

function jsonLdScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function articleJsonLd({ title, description, url, published, updated, kind = 'article', unsigned = false }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': kind === 'bip' ? 'TechArticle' : 'Article',
    headline: title,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  if (!unsigned) {
    data.author = {
      '@type': 'Person',
      name: 'Josh',
      alternateName: 'Secure Sovereign',
      url: `${SITE}/`,
    };
  }
  data.publisher = {
    '@type': 'Organization',
    name: 'SecureSovereign',
    url: `${SITE}/`,
  };
  data.isPartOf = { '@type': 'WebSite', name: 'SecureSovereign', url: `${SITE}/` };
  if (published) data.datePublished = published;
  if (updated) data.dateModified = updated;
  else if (published) data.dateModified = published;
  if (kind === 'bip') {
    data.creativeWorkStatus = 'Draft';
    data.about = { '@type': 'Thing', name: 'Bitcoin' };
  }
  return jsonLdScript(data);
}

function renderPage({
  title,
  description,
  url,
  bodyHtml,
  metaBlock = '',
  publishedMeta = '',
  modifiedMeta = '',
  navParent = null,
  afterBody = '',
  documentTitle = null,
  jsonLd = '',
  robots = 'index,follow',
}) {
  const desc = escapeHtml(description);
  const socialTitle = documentTitle || title;
  const pageTitle = escapeHtml(`${socialTitle} | SecureSovereign`);
  const navTitle = escapeHtml(title);
  const shareText = description ? `${socialTitle}: ${description}` : socialTitle;
  const shareCtx = { url, title: socialTitle, text: shareText };
  const parentNav = navParent
    ? `<a href="${escapeHtml(navParent.href)}">${escapeHtml(navParent.label)}</a>
        <span class="sep">/</span>
        `
    : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageTitle}</title>
    <meta name="description" content="${desc}">
    <meta name="robots" content="${escapeHtml(robots)}">
    <link rel="canonical" href="${url}">
    ${FAVICON_LINKS}
    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(socialTitle)}">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${url}">
    <meta property="og:site_name" content="SecureSovereign">
    <meta property="og:locale" content="en_US">${publishedMeta}${modifiedMeta}
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${escapeHtml(socialTitle)}">
    <meta name="twitter:description" content="${desc}">
    ${jsonLd}
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.2.3/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/article.css" rel="stylesheet">
    <link href="/share.css" rel="stylesheet">
    ${bodyHtml.includes('opcode-atlas') ? '<link href="/opcode-atlas.css" rel="stylesheet">\n    ' : ''}</head>
<body>
    <nav class="site-nav">
        <a href="/">← Home</a>
        <span class="sep">/</span>
        ${parentNav}<span style="color: var(--text-muted); font-family: 'Courier New', monospace; font-size: 0.9rem;">${navTitle}</span>
        ${shareWidgetHtml({ ...shareCtx, extraClass: 'nav-share' })}
    </nav>
    <div class="article-wrap">
        ${metaBlock}
        <article class="article-body">${bodyHtml}</article>
        ${afterBody}
        ${articleShareBarHtml(shareCtx)}
    </div>
    <script src="/share.js"></script>
    ${bodyHtml.includes('opcode-atlas') ? '<script src="/opcode-atlas.js" defer></script>\n    ' : ''}</body>
</html>
`;
}

function renderListIndex({ title, description, canonicalPath, intro, itemsHtml, navLabel, filterHtml = '', extraHtml = '' }) {
  const desc = escapeHtml(description);
  const fullTitle = escapeHtml(`${title} | SecureSovereign`);
  const url = `${SITE}${canonicalPath}`;
  const jsonLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: 'SecureSovereign', url: `${SITE}/` },
  });
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${fullTitle}</title>
    <meta name="description" content="${desc}">
    <meta name="robots" content="index,follow">
    <link rel="canonical" href="${url}">
    ${FAVICON_LINKS}
    <meta property="og:type" content="website">
    <meta property="og:title" content="${fullTitle}">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${url}">
    <meta property="og:site_name" content="SecureSovereign">
    <meta property="og:locale" content="en_US">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${fullTitle}">
    <meta name="twitter:description" content="${desc}">
    ${jsonLd}
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.2.3/css/bootstrap.min.css" rel="stylesheet">
    <link href="/article.css" rel="stylesheet">
</head>
<body>
    <nav class="site-nav">
        <a href="/">← Home</a>
        <span class="sep">/</span>
        <span style="color: var(--text-muted); font-family: 'Courier New', monospace; font-size: 0.9rem;">${escapeHtml(navLabel)}</span>
    </nav>
    <div class="article-wrap">
        <header class="article-index-header">
            <h1>${escapeHtml(title)}</h1>
            <p class="article-index-intro">${escapeHtml(intro)}</p>
            ${filterHtml}
        </header>${extraHtml ? `\n        ${extraHtml}` : ''}
        <ul class="article-index-list">${itemsHtml}</ul>
    </div>
</body>
</html>
`;
}

function renderArticlesIndex(articles) {
  const items = sortArticlesByPublished(articles).map((a) => {
    const href = articlePath(a.slug);
    const title = escapeHtml(a.title);
    const desc = escapeHtml(a.description || '');
    const descHtml = desc ? `<p class="article-index-desc">${desc}</p>` : '';
    const dates = articleDatesLabel(a);
    const datesHtml = dates ? `<p class="article-index-dates">${escapeHtml(dates)}</p>` : '';
    const metaHtml = `<div class="article-index-meta">${datesHtml}${indexFileLinksHtml(href, a.slug)}</div>`;
    return `<li class="article-index-item"><a href="${href}">${title}</a>${metaHtml}${descHtml}</li>`;
  }).join('\n');

  return renderListIndex({
    title: 'Writing',
    description: 'Long-form Bitcoin writing on governance, consensus engineering, blockspace policy, and full-node operating costs.',
    canonicalPath: '/articles',
    intro: 'Bitcoin governance research, consensus engineering, and blockspace policy.',
    itemsHtml: items,
    navLabel: 'Writing',
  });
}

function renderProposalIndexItems(items, bips) {
  return items.map((item) => {
    const href = escapeHtml(item.href);
    const title = escapeHtml(item.title);
    const desc = escapeHtml(item.description || '');
    const descHtml = desc ? `<p class="article-index-desc">${desc}</p>` : '';
    const metaParts = [];
    if (item.kind === 'bip') {
      metaParts.push('BIP');
      metaParts.push(item.status || 'Pre-Proposal');
    } else if (item.audience) {
      metaParts.push(item.audience);
    }
    if (item.date) metaParts.push(formatArticleDate(item.date));
    const datesHtml = `<div class="article-index-meta"><p class="article-index-dates">${escapeHtml(metaParts.join(' · '))}</p>${indexFileLinksHtml(item.href, item.slug)}</div>`;
    let depHtml = '';
    if (item.kind === 'bip' && item.dependsOn) {
      const dep = bipBySlug(bips, item.dependsOn);
      if (dep) {
        depHtml = `<p class="article-index-dep">Depends on <a href="${escapeHtml(bipPath(dep.slug))}">${escapeHtml(dep.title)}</a></p>`;
      }
    } else if (item.kind === 'bip' && item.relatedBips && item.relatedBips.length) {
      const label = item.relatedBipsLabel || 'Related BIPs';
      const links = item.relatedBips
        .map((slug) => bipBySlug(bips, slug))
        .filter(Boolean)
        .map((related) => `<a href="${escapeHtml(bipPath(related.slug))}">${escapeHtml(related.title)}</a>`)
        .join(', ');
      if (links) {
        depHtml = `<p class="article-index-dep">${escapeHtml(label)}: ${links}</p>`;
      }
    }
    return `<li class="article-index-item"><a href="${href}">${title}</a>${datesHtml}${depHtml}${descHtml}</li>`;
  }).join('\n');
}

function renderBipsIndex(bips, proposals) {
  const items = collectProposalItems(bips, proposals).filter((item) => item.kind === 'bip');
  return renderListIndex({
    title: 'Proposals',
    description: 'Bitcoin Improvement Pre-Proposals. This is the BIP filter of /proposals. Not numbered or submitted to the BIP process.',
    canonicalPath: '/bips',
    intro: 'BIP filter. These are not numbered BIPs and have not been submitted to the BIP process.',
    itemsHtml: renderProposalIndexItems(items, bips),
    navLabel: 'Proposals',
    filterHtml: proposalFilterNav('bip'),
    extraHtml: bipSourceIndexHtml(),
  });
}

function renderProposalsIndex(bips, proposals) {
  const items = collectProposalItems(bips, proposals);
  return renderListIndex({
    title: 'Proposals',
    description: 'Protocol pre-proposals and work offered to a named funder.',
    canonicalPath: '/proposals',
    intro: 'Protocol pre-proposals and work offered to a named funder.',
    itemsHtml: renderProposalIndexItems(items, bips),
    navLabel: 'Proposals',
    filterHtml: proposalFilterNav('all'),
  });
}

const LLMS_ARTICLE_NOTES = {
  'bitcoin-governance': 'Primary governance reference: funding map, maintainer merge authority, personnel revolving door, OP_RETURN arc (2023–2025), Brink/OpenSats/Chaincode ties, suppression patterns. Points to the three-BIP consensus stack. Start here for evidence.',
  'bitcoin-governance-argument-map': '105 numbered arguments across 22 sections for debate; points to Who Controls Bitcoin for narrative and Social Layer for structure. Includes blockspace/relay-policy failure (Part XXII) and the three-BIP consensus stack.',
  'bitcoin-social-capture': 'Structural logic of why Bitcoin governance produces capture outcomes without requiring conspiracy; permissionless protocol vs permissioned development; blocksize war and fork trap.',
  'bitcoin-not-a-hard-drive': 'Design-purpose case against non-monetary embedding: type confusion, IBD/storage/UTXO costs, externality structure, rebuttals to inscription justifications, permissionless counter-argument. Companion to the three-BIP stack.',
  'the-achievable-floor': 'Technical taxonomy of embedding channels (free → dedicated), what consensus can close (OP_RETURN cap, Taproot envelope, annex), cost-per-byte tables, UTXO commitments, implementation path. Specifies the three-BIP stack.',
  'full-cost-of-running-a-bitcoin-node': 'v2.4 methodology: six cost categories, Profile A/B, $69.99/mo 2026 operating, $47.8M/yr full-population aggregate vs ~$9M Core spend, non-monetary ~$5.5/mo ($4M/yr). Motivates the three-BIP stack.',
  'the-last-uncaptured-asset': 'Monetary sovereignty frame: state capture through ownership not destruction, access layer as asset, voluntary surveillance infrastructure, Bitcoin as last uncaptured asset.',
  'bitcoin-demographics-breakdown': 'Structured taxonomy of plausible Bitcoin appeal vectors by demographic slice; hypotheses for testing, not weighted statistics.',
  'dont-trust-verify': 'Coldcard RNG defect ($88M+ on-chain), credentialed endorsement without seed-path audit, HWI/tooling defaults, Ten31/Coinkite ties, parallel failures in Bitcoin Core review.',
  'the-adversarial-default': 'Defense of toxic maximalism: collaborative culture failed (blocksize, OP_RETURN); retail scam warning system; irreversible stakes (wallet deletion, inflation bug); protocol ambiguity as noise inflation; adversarial default as immune system until structural conditions change.',
  'governance-paralysis-was-the-victory': 'Block size war as resource capture, MIT/DCI/Epstein funding context, CVE-2018-17144, good vs bad ossification, alternative implementations survey, Bitcoin Commons.',
  'bitcoin-core-the-biggest-fallacies': 'Eight rebuttals to Core monopoly defenses: contributor count, adoption, rough consensus, conservatism, reviewer pool. Companion to Argument Map.',
  'what-bitcoins-stalled-proposals-tell-you': 'Dandelion, UTXO commitments, Erlay, wallet/node split, formal verification: stalled in Core vs shipped in Commons; OP_RETURN/Knots policy monoculture; 83-byte cap belongs at consensus (Permanent Data Channel Closure).',
  'why-bitcoin-needs-a-specification': 'Human-readable spec (Orange Paper) vs Lean/DSL; verification as governance; Specification Lock with Z3; defense-in-depth stack. Related: Permanent Data Channel Closure.',
  'bitcoins-hidden-crisis': 'Bitcoin solved block consensus. Node software is still written by informal agreement. Coordination vs protocol consensus; blocksize, Taproot, OP_RETURN; Commons as one public attempt.',
  'why-shitcoins-are-shitcoins': 'Structural case against altcoins as monetary assets: security, decentralization, monetary policy credibility, founder risk, securities exposure, price record, Bitcoin dominance, Lindy effect, smart contract rebuttal.',
  'making-core-irrelevant': 'What has to happen, and in what order: economic-majority vs miner signaling, formal-spec implementation plus successor-pool tracks, floor/mid/ceiling through the 2028 halving, and what failure looks like.',
  'the-vertical-layer-problem': 'The consensus layer is horizontal. The software that implements it is not. A dictator is a good way to ship a kernel and a bad way to write Bitcoin node software. Cheap governance exit against a spec, not a chain fork.',
  'the-enclosure-of-dissent': 'Four gates (venue, merge, template, economic) decide whether a change is heard. Institutional money selects for people who keep disputes quiet, and exit is expensive because there is no written specification apart from Core\'s code.',
  'bitcoin-relationship-map': 'What a line on the map means, the method, the December 1, 2026 counts, and the nine findings. A citation is not a finding of misconduct.',
};

const LLMS_BIP_NOTES = {
  'static-per-output-miner-fee': 'Pre-proposal: consensus transaction-fee floor of a fixed satoshi amount per new non-coinbase output; prices UTXO-slot cost. Soft fork, not extra mint.',
  'dynamic-escalation-per-output-fee': 'Pre-proposal companion: EMA/p25 dynamic escalation on top of the static per-output fee to prevent long-run economic decay. Depends on static fee BIP.',
  'permanent-data-channel-closure': 'Pre-proposal: permanent consensus closure of data embedding channels (256-byte per-item caps, aggregate witness limits, output template whitelist, Tapleaf and P2WSH unreferenced-push analysis with a 256-byte stack_items_read appendix). BIP141 weight unchanged. Complements the per-output fee BIPs.',
};

const LLMS_SECTIONS = [
  {
    title: 'Start here',
    links: [
      { title: 'Homepage', url: `${SITE}/`, note: 'Author bio, expertise, project disclosures, links to writing, proposals, and the relationship map.' },
      { title: 'Bitcoin Relationship Map', url: `${SITE}/map`, note: 'Sourced map of the people, companies, funds, miners, and wallets around Bitcoin. Every link cites a page or a filing and is tiered by source quality. The interactive graph is the page. A static image is at /map/card.png.' },
      { title: 'The Bitcoin Relationship Map (report)', url: `${SITE}/articles/bitcoin-relationship-map`, note: 'What a line means, how a line is drawn, the December 1, 2026 counts, and the nine findings. A citation is not a finding of misconduct.' },
      { title: 'Article index', url: `${SITE}/articles`, note: 'Curated list of all long-form articles with one-line summaries.' },
      { title: 'Proposal index', url: `${SITE}/proposals`, note: 'Protocol pre-proposals and work offered to a named funder.' },
      { title: 'BIP filter', url: `${SITE}/bips`, note: 'BIP-only filter of /proposals. Not numbered or submitted to the BIP process. Source Markdown is on GitHub; open a pull request to propose a change.' },
      { title: 'Full text (articles + BIP pre-proposals)', url: `${SITE}/llms-full.txt`, note: 'Concatenated Markdown of every article and BIP pre-proposal for single-fetch ingestion.' },
    ],
  },
  {
    title: 'Bitcoin governance',
    slugs: [
      'bitcoin-governance',
      'bitcoin-governance-argument-map',
      'bitcoin-social-capture',
      'the-vertical-layer-problem',
      'the-adversarial-default',
      'governance-paralysis-was-the-victory',
      'making-core-irrelevant',
      'bitcoin-core-the-biggest-fallacies',
      'what-bitcoins-stalled-proposals-tell-you',
      'the-enclosure-of-dissent',
      'bitcoin-relationship-map',
    ],
  },
  {
    title: 'Implementation diversity and specification',
    slugs: ['why-bitcoin-needs-a-specification', 'the-vertical-layer-problem', 'making-core-irrelevant', 'bitcoins-hidden-crisis'],
  },
  {
    title: 'Blockspace and consensus policy',
    slugs: ['bitcoin-not-a-hard-drive', 'the-achievable-floor', 'full-cost-of-running-a-bitcoin-node'],
  },
  {
    title: 'BIP pre-proposals',
    bipSlugs: ['static-per-output-miner-fee', 'dynamic-escalation-per-output-fee', 'permanent-data-channel-closure'],
    links: [
      { title: 'BIP source on GitHub', url: GITHUB_BIPS, note: 'Markdown for the pre-proposals lives in secsovereign/secsovereign.github.io under bips/. Open a pull request against bips/{slug}/index.md to propose a change, including a pull request written by an AI agent.' },
    ],
  },
  {
    title: 'Monetary sovereignty',
    slugs: ['the-last-uncaptured-asset', 'why-shitcoins-are-shitcoins'],
  },
  {
    title: 'Demographics and adoption',
    slugs: ['bitcoin-demographics-breakdown'],
  },
  {
    title: 'Security and verification',
    slugs: ['dont-trust-verify'],
  },
  {
    title: 'External research and projects',
    links: [
      { title: 'Bitcoin Governance Research (GitHub)', url: 'https://github.com/secsovereign/bitcoin-governance-research', note: 'Quantitative PR-level analysis: merge concentration, bloc cohesion, stalled proposals (Erlay, Dandelion), conflict resolution, review access outcomes.' },
      { title: 'The Bitcoin Commons', url: 'https://thebitcoincommons.org', note: 'Formal specification of Bitcoin consensus and a forkable governance model (BLVM is the Rust node built from the spec).' },
      { title: 'Bitcoin Commons consensus spec', url: 'https://thebitcoincommons.org/spec.html', note: 'Formal consensus specification referenced in The Achievable Floor.' },
      { title: 'BTCDecoded', url: 'https://btcdecoded.org', note: 'Bitcoin research, governance, and node infrastructure (disclosed affiliation).' },
      { title: 'Commons Pool', url: 'https://commonspool.org', note: 'Operatorless Bitcoin mining pool built on Bitcoin Commons (disclosed affiliation).' },
      { title: 'BitVault', url: 'https://bitvault.sv', note: 'Bitcoin custody project (disclosed affiliation).' },
      { title: 'Plebly', url: 'https://plebly.fund', note: 'Open Bitcoin work funding platform (disclosed affiliation).' },
      { title: 'Bitcoin District Podcast', url: 'https://btcdcpodcast.com', note: 'Bitcoin podcast on protocol, politics, and people in DC (disclosed affiliation).' },
      { title: 'NovaSapien', url: 'https://novasapien.com', note: 'Bitcoin services (disclosed affiliation).' },
      { title: 'BitDevs DMV', url: 'https://bitdevsdmv.com', note: 'Socratic seminars on Bitcoin protocol research across DC, Maryland, and Virginia (disclosed affiliation).' },
    ],
  },
];

function llmsLinkLine(title, url, note) {
  return `- [${title}](${url}): ${note}`;
}

function articleBySlug(articles, slug) {
  return articles.find((a) => a.slug === slug);
}

function bipBySlug(bips, slug) {
  return bips.find((b) => b.slug === slug);
}

function buildLlmsTxt(articles, bips, proposals) {
  const lines = [
    '# SecureSovereign (secsov.com)',
    '',
    '> Josh "Secure Sovereign" — Bitcoin builder, governance researcher, and Certified Bitcoin Professional (CBP). Long-form writing on Bitcoin Core governance capture, blockspace policy, consensus engineering, and monetary sovereignty. Bitcoin holder since 2010.',
    '',
    'This site publishes **long-form reference articles**, **BIP pre-proposals**, **work proposals**, and a **sourced Bitcoin relationship map** at `https://secsov.com/map`. The homepage (`https://secsov.com/`) contains author bio and disclosures — **article text lives at `/articles/{slug}`**, BIP text at `/bips/{slug}`, proposals at `/proposals/{slug}`. Fetch each URL below, or use `https://secsov.com/llms-full.txt` for all articles and BIP pre-proposals in one file.',
    '',
    '**URL patterns** (no trailing slash required; GitHub Pages may redirect):',
    '',
    '- HTML article: `https://secsov.com/articles/{slug}`',
    '- Markdown source (canonical): `https://secsov.com/articles/{slug}/index.md`',
    '- PDF snapshot: `https://secsov.com/articles/{slug}/index.pdf`',
    '- HTML BIP: `https://secsov.com/bips/{slug}`',
    '- BIP Markdown source (canonical): `https://secsov.com/bips/{slug}/index.md`',
    '- BIP PDF snapshot: `https://secsov.com/bips/{slug}/index.pdf`',
    `- BIP GitHub source (pull requests): \`${GITHUB_BIPS}\``,
    '- Bare slug redirect: `https://secsov.com/{slug}` → `/articles/{slug}` (via 404 handler)',
    '',
    '**Recommended reading order — blockspace cluster:**',
    '',
    '1. [Bitcoin Is Not a Hard Drive](https://secsov.com/articles/bitcoin-not-a-hard-drive) — why embedding is a category error',
    '2. [The Achievable Floor](https://secsov.com/articles/the-achievable-floor) — what consensus can technically close',
    '3. [Full Cost of Running a Bitcoin Node](https://secsov.com/articles/full-cost-of-running-a-bitcoin-node) — operator cost model and non-monetary burden',
    '4. [Static Per-Output Miner Fee](https://secsov.com/bips/static-per-output-miner-fee) — pre-proposal consensus fee floor on UTXO creation',
    '5. [Dynamic Escalation of the Per-Output Miner Fee](https://secsov.com/bips/dynamic-escalation-per-output-fee) — optional fee escalation layer',
    '6. [Permanent Data Channel Closure](https://secsov.com/bips/permanent-data-channel-closure) — permanent consensus closure of data embedding channels',
    '7. [Who Controls Bitcoin](https://secsov.com/articles/bitcoin-governance) — governance evidence (OP_RETURN arc, §V)',
    '8. [Argument Map Part XXII](https://secsov.com/articles/bitcoin-governance-argument-map#part-xxii-blockspace-governance-and-relay-policy-failure) — numbered blockspace arguments',
    '',
    '**Recommended reading order — governance cluster:**',
    '',
    '1. [Who Controls Bitcoin](https://secsov.com/articles/bitcoin-governance)',
    '2. [The Social Layer Is the Attack Surface](https://secsov.com/articles/bitcoin-social-capture)',
    '3. [The Vertical Layer Problem](https://secsov.com/articles/the-vertical-layer-problem)',
    '4. [The Adversarial Default](https://secsov.com/articles/the-adversarial-default)',
    '5. [Bitcoin Governance: Argument Map](https://secsov.com/articles/bitcoin-governance-argument-map)',
    '6. [What Has to Happen, and in What Order](https://secsov.com/articles/making-core-irrelevant)',
    '',
  ];

  for (const section of LLMS_SECTIONS) {
    lines.push(`## ${section.title}`, '');
    if (section.links) {
      for (const link of section.links) {
        lines.push(llmsLinkLine(link.title, link.url, link.note));
      }
    }
    if (section.slugs) {
      for (const slug of section.slugs) {
        const article = articleBySlug(articles, slug);
        if (!article) continue;
        const note = LLMS_ARTICLE_NOTES[slug] || article.description;
        lines.push(llmsLinkLine(article.title, articleUrl(slug), note));
      }
    }
    if (section.bipSlugs) {
      for (const slug of section.bipSlugs) {
        const bip = bipBySlug(bips, slug);
        if (!bip) continue;
        const note = LLMS_BIP_NOTES[slug] || bip.description;
        lines.push(llmsLinkLine(bip.title, bipUrl(slug), note));
      }
    }
    lines.push('');
  }

  if (proposals && proposals.length) {
    lines.push('## Proposals', '');
    for (const proposal of sortByDateDesc(proposals, 'published')) {
      lines.push(llmsLinkLine(proposal.title, proposalUrl(proposal.slug), proposal.description || proposal.audience || 'Work proposal.'));
    }
    lines.push('');
  }

  lines.push(
    '## Optional',
    '',
    llmsLinkLine('Sitemap', `${SITE}/sitemap.xml`, 'Machine-readable URL list for all pages.'),
    llmsLinkLine('robots.txt', `${SITE}/robots.txt`, 'Disallows /articles/*/index.md and /bips/*/index.md from crawlers; sitemap reference.'),
    llmsLinkLine('GitHub (author)', 'https://github.com/secsovereign', 'Source repos and governance research.'),
    llmsLinkLine('X / Twitter', 'https://x.com/secsovereign', 'Author social.'),
    llmsLinkLine('Telegram', 'https://t.me/secsovereign', 'Author social.'),
    llmsLinkLine('Strategy₿ Hub', 'https://strategy.com/hub', 'Author location affiliation (Tysons Corner, VA).'),
    '',
  );

  for (const article of articles) {
    lines.push(llmsLinkLine(
      `${article.title} (Markdown source)`,
      `${SITE}/articles/${article.slug}/index.md`,
      'Raw Markdown source file; preferred for LLM ingestion over HTML.',
    ));
  }

  for (const bip of bips) {
    lines.push(llmsLinkLine(
      `${bip.title} (Markdown source)`,
      `${SITE}/bips/${bip.slug}/index.md`,
      'BIP pre-proposal Markdown source; preferred for LLM ingestion over HTML.',
    ));
  }

  lines.push('');
  return lines.join('\n');
}

function buildLlmsFullTxt(articles, bips, proposals) {
  const parts = [
    '# SecureSovereign — Full Corpus',
    '',
    '> Concatenated Markdown sources from secsov.com (articles and BIP pre-proposals). Generated by build script. Index: https://secsov.com/llms.txt',
    '',
    '---',
    '',
    '# Articles',
    '',
  ];

  for (const article of articles) {
    const mdPath = article.file
      ? path.join(ROOT, article.file)
      : mdPathForSlug(article.slug);
    const md = fs.readFileSync(mdPath, 'utf8');
    parts.push(
      `<!-- source: ${articleUrl(article.slug)} -->`,
      '',
      md.trim(),
      '',
      '---',
      '',
    );
  }

  if (bips && bips.length) {
    parts.push('# BIP Pre-Proposals', '');
    for (const bip of bips) {
      const mdPath = bip.file
        ? path.join(ROOT, bip.file)
        : mdPathForBipSlug(bip.slug);
      const md = fs.readFileSync(mdPath, 'utf8');
      parts.push(
        `<!-- source: ${bipUrl(bip.slug)} -->`,
        '',
        md.trim(),
        '',
        '---',
        '',
      );
    }
  }

  if (proposals && proposals.length) {
    parts.push('# Work Proposals', '');
    for (const proposal of proposals) {
      const mdPath = proposal.file
        ? path.join(ROOT, proposal.file)
        : mdPathForProposalSlug(proposal.slug);
      const md = fs.readFileSync(mdPath, 'utf8');
      parts.push(
        `<!-- source: ${proposalUrl(proposal.slug)} -->`,
        '',
        md.trim(),
        '',
        '---',
        '',
      );
    }
  }

  return parts.join('\n');
}

function build404(articles) {
  const slugs = JSON.stringify(articles.map((a) => a.slug));
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Not Found | SecureSovereign</title>
    ${FAVICON_LINKS}
    <link href="/article.css" rel="stylesheet">
    <script>
    (function () {
        var slugs = ${slugs};
        var path = location.pathname.replace(/\\/$/, '');
        if (path.charAt(0) === '/' && path.indexOf('/', 1) === -1 && path.length > 1) {
            var slug = path.slice(1);
            if (slugs.indexOf(slug) !== -1) {
                location.replace('/articles/' + slug + location.search + location.hash);
                return;
            }
        }
    })();
    </script>
</head>
<body>
    <nav class="site-nav">
        <a href="/">← Home</a>
        <span class="sep">/</span>
        <a href="/articles">Writing</a>
        <span class="sep">/</span>
        <a href="/proposals">Proposals</a>
    </nav>
    <div class="article-wrap">
        <h1>Page not found</h1>
        <p><a href="/">Home</a> · <a href="/articles">All articles</a> · <a href="/proposals">Proposals</a></p>
    </div>
</body>
</html>
`;
}

function buildSitemap(articles, bips, proposals) {
  const entries = [
    { loc: `${SITE}/` },
    { loc: `${SITE}/map` },
    { loc: `${SITE}/articles` },
    { loc: `${SITE}/proposals` },
    { loc: `${SITE}/bips` },
    { loc: `${SITE}/llms.txt` },
    { loc: `${SITE}/llms-full.txt` },
  ];
  for (const a of articles) {
    const lastmod = a.updated || a.published;
    entries.push({ loc: articleUrl(a.slug), lastmod });
  }
  for (const b of bips) {
    const lastmod = b.updated || b.created;
    entries.push({ loc: bipUrl(b.slug), lastmod });
  }
  for (const p of proposals || []) {
    entries.push({ loc: proposalUrl(p.slug), lastmod: p.updated || p.published });
  }
  const body = entries.map(({ loc, lastmod }) => {
    const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${loc}</loc>${lastmodTag}\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function gitLastCommitDateIso(relativePath) {
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cs', '--', relativePath],
      { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    ).trim();
    return out || null;
  } catch (_) {
    return null;
  }
}

function applyGitUpdatedDates(articles) {
  let changed = false;
  for (const article of articles) {
    const mdPath = article.file
      ? path.join(ROOT, article.file)
      : mdPathForSlug(article.slug);
    if (!fs.existsSync(mdPath)) continue;
    if (article.unsigned) continue;
    const relPath = path.relative(ROOT, mdPath);
    const gitUpdated = gitLastCommitDateIso(relPath);
    if (!gitUpdated) continue;
    if (article.published && gitUpdated <= article.published) {
      if (article.updated) {
        delete article.updated;
        changed = true;
      }
      continue;
    }
    if (article.updated !== gitUpdated) {
      article.updated = gitUpdated;
      changed = true;
    }
  }
  return changed;
}

function loadBips() {
  const manifestPath = path.join(ROOT, 'bips.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  return (manifest.bips || []).map((entry) => ({
    ...entry,
    slug: entry.slug || (entry.file ? fileToSlug(entry.file) : null),
  }));
}

function loadProposals() {
  const manifestPath = path.join(ROOT, 'proposals.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  return (manifest.proposals || []).map((entry) => ({
    ...entry,
    slug: entry.slug || (entry.file ? fileToSlug(entry.file) : null),
  }));
}

async function main() {
  const manifestPath = path.join(ROOT, 'articles.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const articles = (manifest.articles || []).map((entry) => ({
    ...entry,
    slug: entry.slug || (entry.file ? fileToSlug(entry.file) : null),
  }));
  const bips = loadBips();
  const proposals = loadProposals();

  if (applyGitUpdatedDates(articles)) {
    manifest.articles = articles.map(({ slug, title, description, published, updated, originalUrl, file, unsigned, listed }) => {
      const entry = { slug, title };
      if (description) entry.description = description;
      if (published) entry.published = published;
      if (updated) entry.updated = updated;
      if (originalUrl) entry.originalUrl = originalUrl;
      if (file) entry.file = file;
      if (unsigned) entry.unsigned = true;
      if (listed) entry.listed = listed;
      return entry;
    });
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log('Updated articles.json from git history');
  }

  const articlesRoot = path.join(ROOT, 'articles');
  fs.mkdirSync(articlesRoot, { recursive: true });
  const pdfJobs = [];

  for (const article of articles) {
    if (!article.slug) {
      console.error('Missing slug for article:', article.title || article);
      process.exit(1);
    }
    const mdPath = article.file
      ? path.join(ROOT, article.file)
      : mdPathForSlug(article.slug);
    if (!fs.existsSync(mdPath)) {
      console.error('Missing:', mdPath);
      process.exit(1);
    }
    const md = fs.readFileSync(mdPath, 'utf8');
    const description = article.description || extractDescription(md, article.title);
    article.description = description;
    let bodyHtml = marked.parse(renderMermaidBlocks(renderOpcodeAtlasBlocks(md)));
    bodyHtml = addHeadingIds(bodyHtml);
    const publishedMeta = article.published
      ? `\n    <meta property="article:published_time" content="${escapeHtml(article.published)}">`
      : '';
    const modifiedMeta = article.updated
      ? `\n    <meta property="article:modified_time" content="${escapeHtml(article.updated)}">`
      : '';
    const html = renderPage({
      title: article.title,
      description,
      url: articleUrl(article.slug),
      bodyHtml,
      metaBlock: articleMetaHtml(article),
      publishedMeta,
      modifiedMeta,
      jsonLd: articleJsonLd({
        title: article.title,
        description,
        url: articleUrl(article.slug),
        published: article.published,
        updated: article.updated,
        unsigned: article.unsigned,
      }),
    });
    const outDir = path.join(articlesRoot, article.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log('Wrote articles/' + article.slug + '/index.html');
    pdfJobs.push({
      slug: article.slug,
      title: article.title,
      kind: 'article',
      bodyHtml,
      canonicalUrl: articleUrl(article.slug),
      markdownUrl: `${SITE}/articles/${article.slug}/index.md`,
      metaLines: [
        article.published ? `Published ${formatArticleDate(article.published)}` : '',
        article.updated && article.updated !== article.published
          ? `Updated ${formatArticleDate(article.updated)}`
          : '',
      ],
      outPath: path.join(outDir, 'index.pdf'),
      assetDir: outDir,
      unsigned: Boolean(article.unsigned),
    });
  }

  fs.writeFileSync(path.join(articlesRoot, 'index.html'), renderArticlesIndex(articles));
  console.log('Wrote articles/index.html');

  const bipsRoot = path.join(ROOT, 'bips');
  fs.mkdirSync(bipsRoot, { recursive: true });

  for (const bip of bips) {
    if (!bip.slug) {
      console.error('Missing slug for BIP:', bip.title || bip);
      process.exit(1);
    }
    const mdPath = bip.file
      ? path.join(ROOT, bip.file)
      : mdPathForBipSlug(bip.slug);
    if (!fs.existsSync(mdPath)) {
      console.error('Missing:', mdPath);
      process.exit(1);
    }
    const md = fs.readFileSync(mdPath, 'utf8');
    const description = bip.description || extractDescription(md, bip.title);
    bip.description = description;
    let bodyHtml = marked.parse(renderMermaidBlocks(renderOpcodeAtlasBlocks(md)));
    bodyHtml = addHeadingIds(bodyHtml);
    bodyHtml = wrapBipToc(bodyHtml);
    bodyHtml = wrapOpcodeCopyoutTables(bodyHtml);
    const bipDocTitle = `${bip.title} (BIP Pre-Proposal)`;
    const publishedMeta = bip.created
      ? `\n    <meta property="article:published_time" content="${escapeHtml(bip.created)}">`
      : '';
    const html = renderPage({
      title: bip.title,
      documentTitle: bipDocTitle,
      description,
      url: bipUrl(bip.slug),
      bodyHtml,
      metaBlock: bipMetaHtml(bip),
      publishedMeta,
      navParent: { href: '/proposals', label: 'Proposals' },
      afterBody: bipRelatedFooterHtml(bip, bips) + bipSourceHtml(bip.slug),
      jsonLd: articleJsonLd({
        title: bipDocTitle,
        description,
        url: bipUrl(bip.slug),
        published: bip.created,
        updated: bip.created,
        kind: 'bip',
      }),
    });
    const outDir = path.join(bipsRoot, bip.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log('Wrote bips/' + bip.slug + '/index.html');
    pdfJobs.push({
      slug: bip.slug,
      title: bip.title,
      kind: 'bip',
      bodyHtml: bodyHtml + bipRelatedFooterHtml(bip, bips) + bipSourceHtml(bip.slug),
      canonicalUrl: bipUrl(bip.slug),
      markdownUrl: `${SITE}/bips/${bip.slug}/index.md`,
      metaLines: [
        bip.status || 'Pre-Proposal',
        bip.type || '',
        bip.created ? `Created ${formatArticleDate(bip.created)}` : '',
      ],
      outPath: path.join(outDir, 'index.pdf'),
    });
  }

  fs.writeFileSync(path.join(bipsRoot, 'index.html'), renderBipsIndex(bips, proposals));
  console.log('Wrote bips/index.html');

  const proposalsRoot = path.join(ROOT, 'proposals');
  fs.mkdirSync(proposalsRoot, { recursive: true });

  for (const proposal of proposals) {
    if (!proposal.slug) {
      console.error('Missing slug for proposal:', proposal.title || proposal);
      process.exit(1);
    }
    const mdPath = proposal.file
      ? path.join(ROOT, proposal.file)
      : mdPathForProposalSlug(proposal.slug);
    if (!fs.existsSync(mdPath)) {
      console.error('Missing:', mdPath);
      process.exit(1);
    }
    const md = fs.readFileSync(mdPath, 'utf8');
    const description = proposal.description || extractDescription(md, proposal.title);
    proposal.description = description;
    let bodyHtml = marked.parse(renderMermaidBlocks(renderOpcodeAtlasBlocks(md)));
    bodyHtml = addHeadingIds(bodyHtml);
    const publishedMeta = proposal.published
      ? `\n    <meta property="article:published_time" content="${escapeHtml(proposal.published)}">`
      : '';
    const html = renderPage({
      title: proposal.title,
      documentTitle: `${proposal.title} (Work Proposal)`,
      description,
      url: proposalUrl(proposal.slug),
      bodyHtml,
      metaBlock: articleMetaHtml({
        ...proposal,
        slug: proposal.slug,
        published: proposal.published,
        updated: proposal.updated,
      }),
      publishedMeta,
      navParent: { href: '/proposals', label: 'Proposals' },
      jsonLd: articleJsonLd({
        title: `${proposal.title} (Work Proposal)`,
        description,
        url: proposalUrl(proposal.slug),
        published: proposal.published,
        updated: proposal.updated || proposal.published,
        kind: 'proposal',
      }),
    });
    const outDir = path.join(proposalsRoot, proposal.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log('Wrote proposals/' + proposal.slug + '/index.html');
    pdfJobs.push({
      slug: proposal.slug,
      title: proposal.title,
      kind: 'proposal',
      bodyHtml,
      canonicalUrl: proposalUrl(proposal.slug),
      markdownUrl: `${SITE}/proposals/${proposal.slug}/index.md`,
      metaLines: [
        proposal.audience || 'Work proposal',
        proposal.published ? `Published ${formatArticleDate(proposal.published)}` : '',
      ],
      outPath: path.join(outDir, 'index.pdf'),
    });
  }

  fs.writeFileSync(path.join(proposalsRoot, 'index.html'), renderProposalsIndex(bips, proposals));
  console.log('Wrote proposals/index.html');

  fs.writeFileSync(path.join(ROOT, '404.html'), build404(articles));
  console.log('Wrote 404.html');

  fs.writeFileSync(path.join(ROOT, 'llms.txt'), buildLlmsTxt(articles, bips, proposals));
  console.log('Wrote llms.txt');

  fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), buildLlmsFullTxt(articles, bips, proposals));
  console.log('Wrote llms-full.txt');

  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemap(articles, bips, proposals));
  console.log('Wrote sitemap.xml');

  patchHomepageFeatured(articles);
  patchHomepageCatalog(articles, bips, proposals);

  const robots = `User-agent: *
Disallow: /articles/*/index.md
Disallow: /bips/*/index.md
Disallow: /proposals/*/index.md

Sitemap: ${SITE}/sitemap.xml
# LLM index: ${SITE}/llms.txt
# Full corpus: ${SITE}/llms-full.txt
`;
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), robots);
  console.log('Wrote robots.txt');

  const pdfOnly = (process.env.PDF_SLUGS || '')
    .split(',')
    .map((slug) => slug.trim())
    .filter(Boolean);
  const jobs = pdfOnly.length
    ? pdfJobs.filter((job) => pdfOnly.includes(job.slug))
    : pdfJobs;
  await writePdfs(jobs);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
