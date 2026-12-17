import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Gang Yang's academic portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Gang Yang — Embodied AI Researcher<\/title>/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/lalayang123456-ctrl\.github\.io\/"/);
  assert.match(html, /Building intelligent/);
  assert.match(html, /class="hero-accent-agents">agents/);
  assert.match(html, /Publications/);
  assert.match(html, /Research Projects/);
  assert.match(html, /Professional Experience/);
  assert.match(html, /Humanoid Robot Navigation in Open Environments/);
  assert.match(html, /24\.9% to 59\.0%/);
  assert.match(html, /assets\/images\/profile-photo\.jpg/);
  assert.match(html, /assets\/images\/signature\.jpg/);
  assert.match(html, /assets\/images\/walkerbench-figure\.png/);
  assert.match(html, /assets\/images\/forest-remix-figure\.png/);
  assert.match(html, /CityLoop: Sandbox for Tool-Grounded Urban Navigation/);
  assert.match(html, /RoboColosseum: Evaluating Physical Intelligence at Scale In-The-Wild/);
  assert.match(html, /VLALagBench: Understanding When and Why VLA Inference Latency Matters/);
  assert.match(html, /assets\/images\/robocolosseum-figure\.webp/);
  assert.match(html, /assets\/images\/vlalagbench-figure\.webp/);
  assert.match(html, /href="https:\/\/arxiv\.org\/abs\/2612\.09755"/);
  assert.match(html, /href="https:\/\/github\.com\/lalayang123456-ctrl\/cityloop"/);
  assert.match(html, /href="https:\/\/arxiv\.org\/abs\/2611\.37509"/);
  assert.match(html, /href="https:\/\/arxiv\.org\/abs\/2611\.02497"/);
  assert.match(html, /href="https:\/\/arxiv\.org\/abs\/2611\.03103"/);
  assert.match(html, /href="https:\/\/robocolosseum\.ai\/"/);
  assert.match(html, /href="https:\/\/magiclab-nus\.github\.io\/"[^>]*>MagicLab<\/a>/);
  assert.match(html, /href="https:\/\/jiafei1224\.github\.io\/"[^>]*>Prof\. Jiafei Duan<\/a>/);
  assert.match(html, /APR 2026 — JUL 2026/);
  assert.match(html, /JUN 2025 — APR 2026/);
  assert.match(html, /<span class="resource-label">PAPER<\/span>/);
  assert.equal(html.match(/<strong class="author-self">Gang Yang<\/strong>/g)?.length, 6);
  assert.match(html, /EMBODIED AI \/ VLN \/ VLA/);
  assert.match(html, /vision-language navigation, spatial intelligence, vision-language-action models, and real-world robot evaluation/);
  assert.match(html, /<span>Robot Evaluation &amp; Benchmarking<\/span>/);
  assert.match(html, /CityLoop was accepted to ICLR 2027\./);
  assert.match(html, /Our <a href="https:\/\/robocolosseum\.ai\/"[^>]*>RoboColosseum<\/a> is now open! Submit your policy and see where it ranks on real robots\./);
  assert.match(html, /href="https:\/\/drive\.google\.com\/file\/d\/1-VkwN83FM33FkVEFDZYl_CUZkbqBcApU\/view\?usp=sharing"/);
  assert.doesNotMatch(html, /1Dygww9mM7rm8daEqCgXXLXIrhRxDZFSh/);
  assert.match(html, /href="https:\/\/github\.com\/lalayang123456-ctrl\/WalkerBench"/);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=GBDFQY9WLPo"/);
  assert.doesNotMatch(html, />POSTER</);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});
