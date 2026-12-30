// works.json 필수 항목·그림 파일 존재를 확인한다. 실패하면 종료 코드 1.
import fs from "node:fs";
const works = JSON.parse(fs.readFileSync("src/_data/works.json", "utf8"));
const need = ["slug", "title", "field", "summary", "tech", "repo", "image", "imageAlt", "license"];
// 비공개 도구 카드(private: true)는 저장소 주소가 없다. 대신 privateNote(상담 시 시연 안내)가 필요하다.
let bad = 0;
for (const w of works) {
  for (const k of need) if (!(w.private && k === "repo") && (!w[k] || (Array.isArray(w[k]) && !w[k].length))) { console.error(`${w.slug}: ${k} 없음`); bad++; }
  for (const f of [w.image, ...(w.figures || []).map((x) => x.src)])
    if (!fs.existsSync(`src/assets/img/${f}`)) { console.error(`${w.slug}: 그림 파일 없음 ${f}`); bad++; }
  if (!fs.existsSync(`src/assets/img/thumb/${w.image.replace(/\.(png|jpg)$/, "")}.webp`)) { console.error(`${w.slug}: 카드용 작은 그림 없음 — python scripts/make-thumbs.py`); bad++; }
  for (const f of w.figures || []) if (!fs.existsSync(`src/assets/img/${f.src.replace(/\.(png|jpg)$/, "")}.webp`)) { console.error(`${w.slug}: ${f.src} 의 WebP 없음 — python scripts/make-thumbs.py`); bad++; }
  for (const f of w.figures || []) if (!f.width || !f.height) { console.error(`${w.slug}: 그림 ${f.src} 의 width/height 없음(레이아웃 흔들림 방지)`); bad++; }
  for (const k of ["problem", "method", "results"]) if (!w[k] || (Array.isArray(w[k]) && !w[k].length)) { console.error(`${w.slug}: 상세 ${k} 없음`); bad++; }
  if (w.repro?.length) for (const k of ["reproNeeds", "reproExpect"]) if (!w[k]) { console.error(`${w.slug}: 재현 방법 ${k} 없음`); bad++; }
  if (!w.repro?.length && !w.reproNote) { console.error(`${w.slug}: repro 가 없으면 reproNote 가 필요`); bad++; }
  if (w.private) {
    if (w.repo || w.repoName) { console.error(`${w.slug}: 비공개 카드에 저장소 주소를 넣지 않는다`); bad++; }
    if (!w.privateNote) { console.error(`${w.slug}: 비공개 카드는 privateNote 필요`); bad++; }
  } else if (!/^https:\/\/github\.com\/fieldonelab\//.test(w.repo)) { console.error(`${w.slug}: repo 는 fieldonelab 조직 주소여야 함`); bad++; }
}
console.log(`성과물 ${works.length}건 확인, 문제 ${bad}건`);
process.exit(bad ? 1 : 0);
