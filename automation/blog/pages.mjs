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
  return [...content.matchAll(/<(h2|h3)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .map(match => match[2].replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim())
    .filter(Boolean).slice(0, 80);
}

function articleCard(site, path, title, summary, date) {
  const label = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  if (site.name === "KINGVAN") {
    return [
      '<article class="blog-full-card">',
      '  <div class="blog-full-content">',
      '    <div class="blog-meta"><span>' + label + '</span><span>Technical</span></div>',
      '    <h2>' + title + '</h2>',
      '    <p>' + summary + '</p>',
      '    <a href="' + path + '" class="read-more">Read Full Article →</a>',
      '  </div>',
      '</article>'
    ].join("\n");
  }
  return [
    '<article class="blog-card" data-category="technical">',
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

function articlePage(site, index, url, date, title, summary, article, sources) {
  const navigation = exactlyOne(index, /<nav\b[^>]*class="navbar"[^>]*>[\s\S]*?<\/nav>/g, "primary navigation");
  const footer = exactlyOne(index, /<footer\b[^>]*>[\s\S]*?<\/footer>/g, "footer");
  const siteStyles = index.match(/<link\b[^>]*rel="stylesheet"[^>]*>/g)?.join("\n") ?? "";
  const sharedStyles = index.match(/<style>[\s\S]*?<\/style>/)?.[0] ?? "";
  const scripts = index.match(/<script\s+src="(?:nav|main|script)\.js"[^>]*><\/script>/g)?.join("\n") ?? "";
  const used = [...new Set(article.sections.flatMap(section => section.paragraphs.flatMap(paragraph => paragraph.sources)))];
  const href = id => escapeText(sources[id].url);
  const body = article.sections.map(section => [
    "<h2>" + escapeText(section.heading) + "</h2>",
    ...section.paragraphs.map(paragraph => {
      const references = [...new Set(paragraph.sources)].map(id => {
        const number = used.indexOf(id) + 1;
        return '<a href="' + href(id) + '" aria-label="Source ' + number + '">[' + number + ']</a>';
      }).join(" ");
      return "<p>" + escapeText(paragraph.text) + " " + references + "</p>";
    })
  ].join("\n")).join("\n");
  const references = used.map(id => '<li><a href="' + href(id) + '">' + escapeText(sources[id].title) + '</a></li>').join("\n");
  return [
    '<!doctype html>', '<html lang="en">', '<head>', '<meta charset="UTF-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + title + ' | ' + site.name + '</title>',
    '<meta name="description" content="' + summary + '">',
    '<meta property="og:type" content="article">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + summary + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="article:published_time" content="' + date + '">',
    '<link rel="canonical" href="' + url + '">', siteStyles, sharedStyles,
    '<style>',
    '.technical-article{max-width:49rem;margin:3rem auto;padding:1rem 1.5rem;font-size:1.05rem;line-height:1.7;color:#162c45}',
    '.technical-article h1{font-size:clamp(1.9rem,5vw,3rem);line-height:1.13;margin:1rem 0}',
    '.technical-article h2{font-size:1.45rem;margin:1.8rem 0 .6rem}',
    '.technical-article p{margin:0 0 1rem}.technical-article ol{padding-left:1.6rem}',
    '.technical-article a{color:#174d91;text-decoration:underline}',
    '</style></head><body>', navigation,
    '<main class="technical-article"><article>',
    '<a href="blog.html">Back to Blog</a>',
    '<h1>' + title + '</h1>',
    '<time datetime="' + date + '">' + date + '</time>',
    '<p>' + summary + '</p>', body,
    '<h2>Sources</h2><ol>' + references + '</ol>',
    '</article></main>', footer, scripts, '</body></html>', ''
  ].join("\n");
}

export function buildPages(site, { index, sitemap }, date, article, sources) {
  if (index.split(site.indexMarker).length !== 2) throw new Error("Blog listing layout has changed");
  if (sitemap.split("</urlset>").length !== 2) throw new Error("Sitemap layout has changed");
  const path = postPath(date);
  const url = site.url + "/" + path;
  if (index.includes('href="' + path + '"') || sitemap.includes("<loc>" + url + "</loc>")) {
    throw new Error("The article is already present for " + date);
  }

  const title = escapeText(article.title);
  const summary = escapeText(article.summary);
  const newline = index.includes("\r\n") ? "\r\n" : "\n";
  const indent = site.name === "KINGVAN" ? "                " : "            ";
  const card = articleCard(site, path, title, summary, date).split("\n").map(line => indent + line).join(newline);
  const sitemapNewline = sitemap.includes("\r\n") ? "\r\n" : "\n";
  const entry = "  <url><loc>" + url + "</loc><lastmod>" + date + "</lastmod></url>" + sitemapNewline;
  return {
    [path]: articlePage(site, index, url, date, title, summary, article, sources),
    "blog.html": index.replace(site.indexMarker, () => site.indexMarker + newline + card),
    "sitemap.xml": sitemap.replace("</urlset>", () => entry + "</urlset>")
  };
}
