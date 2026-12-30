// 온라인 점검: 카드 데이터가 각 저장소의 실제 상태와 맞는지 확인한다. 실패하면 종료 코드 1.
//   1) 저장소 주소와 README 가 200
//   2) 그림에 `source`(저장소 안 경로)가 있으면 내려받아 내용(sha256)이 같은지
//   3) 재현 명령에 적힌 scripts/·tools/·examples/ 파일이 저장소에 있는지
//   4) 지표(metrics) 값 속 숫자가 저장소 README 에 있는지(`readmeSkip` 에 적은 항목은 제외)
//   5) 빌드 결과(_site)에 상세 페이지·저장소 링크·사이트맵 항목이 있는지(_site 가 있을 때)
//   6) 공개하면 안 되는 문자열(개인 계정명)이 데이터·빌드 결과에 없는지
// 사용: node scripts/check-links.mjs [--offline]   (--offline: 5·6 만)
import fs from "node:fs";
import crypto from "node:crypto";

const offline = process.argv.includes("--offline");
const works = JSON.parse(fs.readFileSync("src/_data/works.json", "utf8"));
const site = JSON.parse(fs.readFileSync("src/_data/site.json", "utf8"));
let bad = 0;
const fail = (w, msg) => { console.error(`${w}: ${msg}`); bad++; };

async function get(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { redirect: "follow", headers: { "User-Agent": "portfolio-check" } });
      if (r.status === 200 || r.status === 404) return r;
    } catch { /* 재시도 */ }
    await new Promise((s) => setTimeout(s, 1000 * (i + 1)));
  }
  return null;
}

function parseRepo(url) {
  const m = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)(?:\/tree\/[^/]+\/(.+))?$/);
  return m && { owner: m[1], name: m[2], sub: m[3] || "" };
}
const raw = (r, path) => `https://raw.githubusercontent.com/${r.owner}/${r.name}/main/${path}`;
const norm = (s) => s.replace(/\s+/g, "").replace(/[−–]/g, "-");

if (!offline) {
  for (const w of works) {
    if (w.private) continue; // 비공개 도구: 저장소 링크 없음
    const r = parseRepo(w.repo);
    if (!r) { fail(w.slug, `repo 주소 형식: ${w.repo}`); continue; }
    const page = await get(w.repo);
    if (!page || page.status !== 200) { fail(w.slug, `저장소 ${w.repo} 응답 ${page?.status ?? "없음"}`); continue; }
    const rd = await get(raw(r, (r.sub ? r.sub + "/" : "") + "README.md"));
    let readme = "";
    if (!rd || rd.status !== 200) fail(w.slug, "README.md 를 받을 수 없음");
    else readme = await rd.text();
    for (const f of w.figures || []) {
      if (!f.source) continue;
      const res = await get(raw(r, f.source));
      if (!res || res.status !== 200) { fail(w.slug, `그림 원본 없음: ${f.source}`); continue; }
      const remote = crypto.createHash("sha256").update(Buffer.from(await res.arrayBuffer())).digest("hex");
      const local = crypto.createHash("sha256").update(fs.readFileSync(`src/assets/img/${f.src}`)).digest("hex");
      if (remote !== local) fail(w.slug, `그림 ${f.src} 이(가) 저장소의 ${f.source} 와 다름(저장소에서 다시 복사 필요)`);
    }
    const paths = new Set((w.repro || []).join("\n").match(/\b(?:scripts|tools|examples)\/[\w./-]+/g) || []);
    for (const p of paths) {
      const res = await get(raw(r, (r.sub ? r.sub + "/" : "") + p));
      if (!res || res.status !== 200) fail(w.slug, `재현 명령의 파일이 저장소에 없음: ${p}`);
    }
    const skip = new Set(w.readmeSkip || []);
    for (const [k, v] of w.metrics || []) {
      if (skip.has(k)) continue;
      // 숫자 토큰(예: 1,000 · 0.39 · 78)이 모두 README 에 있어야 한다. 숫자가 없는 지표는 건너뜀.
      const nums = (String(v).replace(/[−–]/g, "-").replace(/(?<=\d),(?=\d{3})/g, "").match(/\d+(?:\.\d+)?/g)) || [];
      const text = readme.replace(/[−–]/g, "-").replace(/(?<=\d),(?=\d{3})/g, "");
      for (const n of nums) {
        const re = new RegExp(`(?<![\\d.])${n.replace(/\./g, "\\.")}(?![\\d]|\\.\\d)`);
        if (readme && !re.test(text)) fail(w.slug, `지표 「${k}: ${v}」 의 숫자 ${n} 이(가) 저장소 README 에 없음`);
      }
    }
  }
}

if (fs.existsSync("_site")) {
  const sm = fs.existsSync("_site/sitemap.xml") ? fs.readFileSync("_site/sitemap.xml", "utf8") : "";
  for (const w of works) {
    const f = `_site/works/${w.slug}/index.html`;
    if (!fs.existsSync(f)) { fail(w.slug, `빌드 결과에 상세 페이지 없음: ${f}`); continue; }
    const html = fs.readFileSync(f, "utf8");
    if (w.private) { if (/github\.com\/fieldonelab\/fieldsim/i.test(html)) fail(w.slug, "비공개 도구의 저장소 주소가 페이지에 있음"); }
    else if (!html.includes(`href="${w.repo}"`)) fail(w.slug, "상세 페이지에 저장소 링크 없음");
    if (!sm.includes(`/works/${w.slug}/`)) fail(w.slug, "sitemap.xml 에 없음");
    for (const x of w.figures || []) if (!fs.existsSync(`_site/assets/img/${x.src}`)) fail(w.slug, `빌드 결과에 그림 없음: ${x.src}`);
  }
  const idx = fs.readFileSync("_site/index.html", "utf8");
  for (const w of works) if (!idx.includes(`/works/${w.slug}/`)) fail(w.slug, "목록 페이지에 카드 링크 없음");
}

const forbidden = [/larrykim/i, /github\.com\/fieldonelab\/fieldsim/i];
const texts = { "works.json": fs.readFileSync("src/_data/works.json", "utf8"), "site.json": JSON.stringify(site) };
for (const [n, t] of Object.entries(texts)) for (const re of forbidden) if (re.test(t)) fail(n, `금지 문자열 ${re}`);

console.log(`${offline ? "오프라인" : "온라인"} 점검: 성과물 ${works.length}건, 문제 ${bad}건`);
process.exit(bad ? 1 : 0);
