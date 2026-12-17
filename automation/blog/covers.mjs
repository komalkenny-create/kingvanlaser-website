import { readFile } from "node:fs/promises";

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

async function inspectImage(site, path, published = false) {
  // Actions has the website checked out. Local previews may have only the automation files.
  let bytes;
  if (!published && process.env.GITHUB_REPOSITORY === site.repository) {
    bytes = await readFile(path);
    if (bytes.toString("ascii", bytes.length - 8, bytes.length - 4) !== "IEND") {
      throw new Error("Incomplete PNG");
    }
  } else {
    const response = await fetch(new URL(path, site.url), {
      headers: { Range: "bytes=0-31" }, signal: AbortSignal.timeout(15_000), redirect: "error"
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    bytes = Buffer.from(await response.arrayBuffer());
  }
  if (bytes.length < 24 || !bytes.subarray(0, 8).equals(pngSignature) || bytes.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("Invalid PNG header");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (!width || !height) throw new Error("Missing image dimensions");
  return { width, height };
}

export async function verifyCover(site, article, card) {
  const url = article.match(/<img class="blog-cover" src="([^"]+)"/)?.[1];
  if (!url) return !card.includes('class="blog-cover"') && !card.includes("data-blog-keyword=");
  if (!card.includes('class="blog-cover" src="' + url + '"')) return false;
  const image = Object.values(site.covers).flat().find(item => new URL(item.path, site.url).href === url);
  if (!image) return false;
  await inspectImage(site, image.path, true);
  return true;
}

export async function selectCover(site, product, index, previousCard) {
  const candidates = [...(site.covers[product] ?? [])];
  const recent = [...index.matchAll(/<img class="blog-cover" src="([^"]+)"/g)].slice(0, 3).map(match => match[1]);
  function priority(image) {
    const url = new URL(image.path, site.url).href;
    if (previousCard?.includes('src="' + url + '"')) return -1;
    const position = recent.indexOf(url);
    return position < 0 ? 0 : recent.length - position;
  }
  candidates.sort((a, b) => priority(a) - priority(b));
  for (const image of [...candidates, site.covers.default]) {
    try {
      const dimensions = await inspectImage(site, image.path);
      return { ...image, ...dimensions, url: new URL(image.path, site.url).href };
    } catch (error) {
      console.warn("Unavailable blog image " + image.path + ": " + error.message);
    }
  }
  throw new Error("No valid blog cover is available for " + site.name);
}
