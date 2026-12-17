const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function contains(text, phrase) {
  return (" " + normalize(text) + " ").includes(" " + normalize(phrase) + " ");
}

async function searchPhrases(url, extract) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000), redirect: "error" });
    if (!response.ok) return [];
    const phrases = extract(await response.json());
    return phrases.filter(value => typeof value === "string" && value.length < 300);
  } catch {
    return [];
  }
}

async function research(topic, titles) {
  const seed = encodeURIComponent(topic.keywords[0]);
  const [suggestions, industryTitles] = await Promise.all([
    searchPhrases("https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=" + seed,
      result => result[1]),
    searchPhrases("https://api.openalex.org/works?filter=title.search:" + seed + "&per_page=20&select=title",
      result => result.results.map(work => work.title))
  ]);
  // Use search results only to rank reviewed phrases. Never send external text to the writer.
  return topic.keywords.map(keyword => {
    const suggested = suggestions.some(value => contains(value, keyword));
    const inResearch = industryTitles.some(value => contains(value, keyword));
    const previous = titles.findIndex(title => contains(title, keyword));
    const freshness = previous === -1 ? 5 : Math.min(4, previous / 4);
    const score = freshness + (suggested ? 3 : 0) + (inResearch ? 1 : 0);
    return { keyword, score, suggested, inResearch, topic };
  });
}

export function publishersFor(sources) {
  return new Set(Object.values(sources).map(source => {
    const host = new URL(source.url).hostname.replace(/^www\./, "");
    return host.endsWith(".gs1.org") ? "gs1.org" : host;
  }));
}

export async function selectKeywords(site, sources, index, titles, date) {
  const history = [...index.matchAll(/data-blog-keyword="([^"]+)"/g)].map(match => match[1]);
  const week = Math.floor(Date.parse(date) / 604800000);
  const byTopic = site.topics.map((topic, position) => {
    const last = history.findIndex(keyword => topic.keywords.includes(keyword));
    const notes = Object.fromEntries([topic.product, ...topic.sources]
      .filter(id => sources[id]).map(id => [id, sources[id]]));
    return { ...topic, notes, last: last === -1 ? history.length + 1 : last, order: (position + week) % site.topics.length };
  }).filter(topic => topic.notes[topic.product] && publishersFor(topic.notes).size >= 2);
  if (!byTopic.length) throw new Error("No product topic has two independent reachable publishers");

  // Give under-covered topics priority and avoid recent themes even if their search terms recur.
  byTopic.sort((a, b) => b.last - a.last || a.order - b.order);
  const pool = byTopic.filter(topic => topic.last >= 2 || topic.last === byTopic[0].last).slice(0, 3);
  const results = await Promise.all(pool.map(topic => research(topic, titles)));
  const ranked = results.flat().map(candidate => {
    const recent = history.indexOf(candidate.keyword);
    const repeats = recent < 0 ? 0 : Math.max(1, 12 - recent);
    return { ...candidate, score: candidate.score - repeats };
  }).sort((a, b) => b.score - a.score);
  const { keyword, topic, suggested, inResearch } = ranked[0];
  const origin = [suggested && "Google suggestions", inResearch && "OpenAlex titles"].filter(Boolean);
  console.log("Keyword: " + keyword + " (" + (origin.join(", ") || "reviewed site keywords") + ")");
  return { keyword, topic, origin };
}
