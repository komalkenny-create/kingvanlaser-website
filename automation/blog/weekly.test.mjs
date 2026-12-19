import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { sites } from "./sources.mjs";
import { postPath } from "./pages.mjs";
import { issueExists, weeklyDate, main } from "./run.mjs";

const date = "2026-12-19";
const filename = postPath(date);

test("Saturday 09:23 Shanghai starts one issue, even across midnight and New Year", () => {
  assert.equal(weeklyDate("2026-12-19T01:22:59Z"), "2026-12-12");
  for (const t of ["2026-12-19T01:23:00Z", "2026-12-19T21:37:00+08:00",
    "2026-12-20T10:47:00+08:00", "2026-12-26T09:22:59+08:00"]) {
    assert.equal(weeklyDate(t), date);
  }
  assert.equal(weeklyDate("2026-12-26T09:23:00+08:00"), "2026-12-26");
  assert.equal(weeklyDate("2027-01-01T10:47:00+08:00"), "2026-12-26");
});

for (const [name, site] of Object.entries(sites)) {
  const image = new URL(site.covers.default.path, site.url).href;
  const photo = '<img class="blog-cover" src="' + image + '">';
  const link = '<a href="' + filename + '">Read more</a>';
  const index = "<article>" + link + photo + link + "</article>";
  const sitemap = "<url><loc>" + site.url + "/" + filename + "</loc></url>";
  const article = '<meta property="og:url" content="' + site.url + "/" + filename + '">' + photo;

  test(name + " counts cards, not individual links, and blocks partial writes", () => {
    assert.equal(issueExists(site, date, { article, index, sitemap }), true);
    assert.equal(issueExists(site, date, { article: null, index: "", sitemap: "" }), false);
    for (const partial of [{ article: null }, { index: "" }, { sitemap: "" },
      { index: index.repeat(2) }, { sitemap: sitemap.repeat(2) }]) {
      assert.throws(() => issueExists(site, date, { article, index, sitemap, ...partial }), /Inconsistent/);
    }
  });

  test(name + " retries the missing stage only and never calls the writer after a commit", async t => {
    const tmp = await mkdtemp(join(tmpdir(), "weekly-blog-"));
    const env = { ...process.env };
    t.after(async () => {
      for (const key of ["GITHUB_OUTPUT", "GITHUB_STEP_SUMMARY", "GITHUB_EVENT_NAME", "GITHUB_RUN_ID", "GITHUB_REPOSITORY"]) {
        if (env[key] === undefined) delete process.env[key];
        else process.env[key] = env[key];
      }
      await rm(tmp, { recursive: true, force: true });
    });
    delete process.env.GITHUB_STEP_SUMMARY;
    process.env.GITHUB_EVENT_NAME = "workflow_dispatch";
    process.env.GITHUB_RUN_ID = "17";
    process.env.GITHUB_REPOSITORY = site.repository;
    const sha = "a".repeat(40);
    const repo = { "blog.html": "", "sitemap.xml": "" };
    const live = {};
    let badRead = false;
    const requests = t.mock.method(globalThis, "fetch", async input => {
      const url = new URL(input);
      const path = url.pathname;
      if (url.hostname === "api.github.com") {
        if (path.endsWith("/actions/runs/17")) return Response.json({ created_at: "2026-12-22T02:47:00Z" });
        if (path.includes("/git/ref/")) return Response.json({ object: { sha }, node_id: "ref" });
        const file = path.split("/contents/")[1];
        if (badRead && file === filename) return new Response(null, { status: 503 });
        return Object.hasOwn(repo, file)
          ? Response.json({ encoding: "base64", content: Buffer.from(repo[file]).toString("base64") })
          : new Response(null, { status: 404 });
      }
      if (url.href === image) {
        const png = Buffer.from("89504e470d0a1a0a0000000d494844520000000100000001", "hex");
        return new Response(png);
      }
      return Object.hasOwn(live, path) ? new Response(live[path]) : new Response(null, { status: 404 });
    });
    async function plan(id, action) {
      process.env.GITHUB_OUTPUT = join(tmp, id);
      await main(["plan", "--site", name]);
      const result = await readFile(process.env.GITHUB_OUTPUT, "utf8");
      assert.equal(result, "date=" + date + "\naction=" + action + "\n" + (action === "deploy" ? "sha=" + sha + "\n" : ""));
    }
    badRead = true;
    await assert.rejects(plan("bad-read", "write"), /503/);
    badRead = false;
    await plan("missing", "write");
    Object.assign(repo, { [filename]: article, "blog.html": index, "sitemap.xml": sitemap });
    await plan("pending", "deploy");
    Object.assign(live, { ["/" + filename]: article, "/blog.html": index });
    await plan("stale-map", "deploy");
    live["/sitemap.xml"] = sitemap;
    process.env.GITHUB_EVENT_NAME = "schedule";
    await plan("done", "skip");
    await plan("again", "skip");
    await main(["draft", "--site", name, "--date", date, "--out", tmp]);
    assert.equal(JSON.parse(await readFile(join(tmp, "manifest.json"), "utf8")).existing, true);
    assert(requests.mock.calls.every(call => !call.arguments[1]?.method || call.arguments[1].method === "GET"));
  });
}
