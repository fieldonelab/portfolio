# 접근성·성능 점검 기록

2026-12-29, 로컬 빌드(`npm run build`)를 Lighthouse(모바일 에뮬레이션 기본값, 헤드리스 Chrome)로 점검.

| 페이지 | 성능 | 접근성 | 권장사항 | SEO |
|---|---|---|---|---|
| 목록(/) | 100 | 100 | 100 | 100 |
| 상세 11개 | 0.97 이상(대부분 1.00) | 100 | 100 | 100 |

한 일: 카드용 작은 WebP(`src/assets/img/thumb/`)와 상세용 WebP 를 `scripts/make-thumbs.py` 로 만들어 먼저 내려 주고(`<picture>`), 그림에 width/height 를 적어 레이아웃 흔들림(CLS)을 없앴으며, 첫 그림만 `fetchpriority=high`, 나머지는 지연 로딩. 분야 필터는 JS 가 없으면 버튼이 보이지 않고 카드 전부가 보이며, 버튼은 `aria-pressed`·상태 안내(`role=status`)를 가진다. 링크·버튼의 누를 영역은 2.75rem 이상.

새 그림을 넣으면 `python scripts/make-thumbs.py`(Pillow) 를 돌려야 하고, 빠지면 `npm run check` 가 알려 준다.
다시 재려면: `npx http-server _site -p 8099` 후 `npx lighthouse http://localhost:8099/ --only-categories=performance,accessibility`.
