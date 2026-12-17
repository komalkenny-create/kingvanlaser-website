function escapeText(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function exactlyOne(text, pattern, label) {
  const matches = [...text.matchAll(pattern)];
  if (matches.length !== 1) throw new Error("Expected one " + label + " in the site template");
  return matches[0][0];
}

export function postPath(date) {
  return "blog-technical-" + date + ".html";
}

export function existingArticles(index, site) {
  const start = index.indexOf(site.indexMarker);
  if (start === -1) throw new Error("Blog listing layout has changed");
  const content = index.slice(start + site.indexMarker.length);
  const cards = [...content.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]).join("\n");
  return [...cards.matchAll(/<(h2|h3)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .map(match => match[2].replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim())
    .filter(Boolean).slice(0, 80);
}

function coverImage(cover, thumbnail) {
  const style = [
    "display:block", "width:100%", "box-sizing:border-box", "background:#f5f7fa",
    thumbnail ? "height:200px" : "height:auto;max-height:400px;border-radius:8px;margin:0 0 1.5rem",
    cover.landscape && thumbnail ? "object-fit:cover" : "object-fit:contain",
    cover.landscape ? "" : "padding:16px"
  ].filter(Boolean).join(";");
  return '<img class="blog-cover" src="' + escapeText(cover.url) + '" alt="' + escapeText(cover.alt)
    + '" width="' + cover.width + '" height="' + cover.height + '" style="' + style + '" '
    + (thumbnail ? 'loading="lazy"' : 'fetchpriority="high"') + '>';
}

function articleCard(site, path, title, summary, date, minutes, cover, keyword) {
  const tag = keyword ? ' data-blog-keyword="' + escapeText(keyword) + '"' : "";
  const image = '  <a href="' + path + '" aria-label="' + title + '">' + coverImage(cover, true) + '</a>';
  const label = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  if (site.name === "KINGVAN") {
    return [
      '<article class="blog-full-card"' + tag + '>',
      image,
      '  <div class="blog-full-content">',
      '    <div class="blog-meta"><span>' + label + '</span><span>' + minutes + ' min read</span><span>Technical</span></div>',
      '    <h2>' + title + '</h2>',
      '    <p>' + summary + '</p>',
      '    <a href="' + path + '" class="read-more">Read Full Article →</a>',
      '  </div>',
      '</article>'
    ].join("\n");
  }
  return [
    '<article class="blog-card" data-category="technical"' + tag + '>',
    image,
    '  <div class="card-header">',
    '    <span class="card-category technical">Technical</span>',
    '    <h3 class="card-title"><a href="' + path + '">' + title + '</a></h3>',
    '    <p class="card-excerpt">' + summary + '</p>',
    '  </div>',
    '  <div class="card-footer">',
    '    <div class="card-meta"><div class="author-avatar">K</div><span>CHINA KOMAL Team<br>' + label + '</span></div>',
    '    <a href="' + path + '" class="read-more">Read More →</a>',
    '  </div>',
    '</article>'
  ].join("\n");
}

function articlePage(site, template, url, date, title, summary, article, sources, minutes, product, cover) {
  const navigation = exactlyOne(template, /<nav\b[^>]*>[\s\S]*?<\/nav>/g, "primary navigation");
  const footer = exactlyOne(template, /<footer\b[^>]*>[\s\S]*?<\/footer>/g, "footer");
  const styles = template.match(/<link\b[^>]*(?:rel="stylesheet"|fonts\.googleapis\.com|rel="icon")[^>]*>|<style>[\s\S]*?<\/style>/g)?.join("\n") ?? "";
  if (!styles.includes(".article-content") || !styles.includes(".article-header")) throw new Error("The site article styles are missing");
  const scripts = template.match(/<script\s+src="(?:nav|main|script)\.js"[^>]*><\/script>/g)?.join("\n") ?? "";
  const used = [...new Set(article.sections.flatMap(section => section.paragraphs.flatMap(paragraph => paragraph.sources)))];
  const href = id => escapeText(sources[id].url);
  const body = article.sections.map((section, index) => {
    const checklist = index === article.sections.length - 1 && section.paragraphs.every(p => p.text.endsWith("?"));
    const tag = checklist ? "li" : "p";
    const lines = section.paragraphs.map(paragraph => {
      const references = [...new Set(paragraph.sources)].map(id => {
        const number = used.indexOf(id) + 1;
        return '<a href="' + href(id) + '" aria-label="Source ' + number + '">[' + number + ']</a>';
      }).join(" ");
      return "<" + tag + ">" + escapeText(paragraph.text) + " " + references + "</" + tag + ">";
    }).join("\n");
    const heading = "<h2>" + escapeText(section.heading) + "</h2>\n";
    return heading + (checklist ? "<ul>\n" + lines + "\n</ul>" : lines);
  }).join("\n");
  const references = used.map(id => '<li><a href="' + href(id) + '">' + escapeText(sources[id].title) + '</a></li>').join("\n");
  const kingvan = site.name === "KINGVAN";
  const label = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  const author = kingvan ? "" : "<span>✍️ By CHINA KOMAL Team</span>";
  const heading = '<h1>' + title + '</h1><div class="article-meta"><span>📅 <time datetime="' + date + '">' + label
    + '</time></span>' + author + '<span>⏱️ ' + minutes + ' min read</span></div>';
  const back = '<a href="blog.html" class="back-link">← Back to Blog</a>';
  const contact = '<div class="cta-box"><h3>Questions about this application?</h3><a href="'
    + (kingvan ? 'index.html#contact" class="btn btn-primary' : 'index-en.html#contact" class="cta-button')
    + '">Contact Us →</a></div>';
  const related = product ? '<p>Related equipment &middot; <a href="' + href(product) + '">'
    + escapeText(sources[product].title) + '</a></p>' : "";
  const contents = '<div class="article-content"><p>' + summary + '</p>\n' + coverImage(cover, false) + '\n' + body
    + '\n' + related + '\n<h2>Sources</h2><ol>' + references + '</ol>\n' + contact + '</div>';
  const organization = { "@type": "Organization", name: site.name, url: site.url };
  const structured = JSON.stringify({
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: article.title, description: article.summary, mainEntityOfPage: url, image: cover.url,
    datePublished: date, inLanguage: "en", author: organization, publisher: organization
  }).replaceAll("<", "\\u003c");
  const layout = kingvan
    ? '<main class="article-page"><div class="container">' + back + '<article class="article-container">'
      + '<header class="article-header">' + heading + '</header>' + contents + '</article></div></main>'
    : '<header class="article-header">' + heading + '</header><main class="container">' + contents + back + '</main>';
  return [
    '<!doctype html>', '<html lang="en">', '<head>', '<meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + title + ' | ' + site.name + '</title>',
    '<meta name="description" content="' + summary + '">',
    '<meta property="og:type" content="article">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + summary + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + escapeText(cover.url) + '">',
    '<meta property="og:image:alt" content="' + escapeText(cover.alt) + '">',
    '<meta property="og:image:width" content="' + cover.width + '">',
    '<meta property="og:image:height" content="' + cover.height + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:image" content="' + escapeText(cover.url) + '">',
    '<meta name="twitter:image:alt" content="' + escapeText(cover.alt) + '">',
    '<meta property="article:published_time" content="' + date + '">',
    '<link rel="canonical" href="' + url + '">',
    '<script type="application/ld+json">' + structured + '</script>', styles,
    '</head><body>', navigation, layout, footer, scripts, '</body></html>', ''
  ].join("\n");
}

export function buildPages(site, { index, sitemap, template }, date, article, sources, { revise, words, keyword, product, cover }) {
  if (index.split(site.indexMarker).length !== 2) throw new Error("Blog listing layout has changed");
  if (sitemap.split("</urlset>").length !== 2) throw new Error("Sitemap layout has changed");
  const path = postPath(date);
  const url = site.url + "/" + path;
  const listed = index.includes('href="' + path + '"');
  const mapped = sitemap.includes("<loc>" + url + "</loc>");
  if (listed !== revise || mapped !== revise) {
    throw new Error("Inconsistent article and listing state for " + date);
  }

  const title = escapeText(article.title);
  const summary = escapeText(article.summary);
  const newline = index.includes("\r\n") ? "\r\n" : "\n";
  const indent = site.name === "KINGVAN" ? "                " : "            ";
  const minutes = Math.ceil(words / 220);
  const card = articleCard(site, path, title, summary, date, minutes, cover, keyword)
    .split("\n").map(line => indent + line).join(newline);
  const sitemapNewline = sitemap.includes("\r\n") ? "\r\n" : "\n";
  const entry = "  <url><loc>" + url + "</loc><lastmod>" + date + "</lastmod></url>" + sitemapNewline;
  let updatedIndex = index.replace(site.indexMarker, () => site.indexMarker + newline + card);
  if (revise) {
    const matches = [...index.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)]
      .filter(match => match[0].includes('href="' + path + '"'));
    if (matches.length !== 1) throw new Error("Expected one blog listing entry for revision");
    updatedIndex = index.replace(matches[0][0], () => card.trimStart());
  }
  return {
    [path]: articlePage(site, template, url, date, title, summary, article, sources, minutes, product, cover),
    "blog.html": updatedIndex,
    "sitemap.xml": revise ? sitemap : sitemap.replace("</urlset>", () => entry + "</urlset>")
  };
}
