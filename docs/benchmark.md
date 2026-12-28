# 벤치마킹 — 포트폴리오 사이트 만드는 법 고르기 (2026-12-28)

목표: 성과물 카드 목록을 **데이터 파일 하나**로 관리하고, 홈페이지와 같은 디자인 규칙(디자인 v2 「계측기」 토큰)을 입히며, GitHub Pages 로 배포하는 정적 사이트.
라이선스는 2026-12-28 에 GitHub API(`gh api repos/…`)와 npm 레지스트리로 확인했다.

## 1. 정적 사이트 생성기·테마 비교

| 후보 | 라이선스(확인) | 상업 이용 | 데이터 파일→카드 | 장점 | 단점 |
|---|---|---|---|---|---|
| **Eleventy 3** (`11ty/eleventy`) | MIT | 가능 | `_data/*.json` 을 템플릿이 바로 읽음 | 브라우저로 가는 JS 0, 의존성 1개, 구조가 단순, 기본 `pathPrefix` 지원 | 기본 테마가 없음(직접 CSS) |
| Astro (`withastro/astro`) | MIT(npm `astro`; GitHub 가 하위 고지 때문에 NOASSERTION 으로 표시) | 가능 | 콘텐츠 컬렉션 | 컴포넌트·이미지 최적화 강함 | 이 규모엔 무겁고 의존성 많음 |
| Astro 테마 AstroPaper (`satnaing/astro-paper`) | MIT | 가능(고지 유지) | 마크다운 글 중심 | 블로그형 완성도 | 「성과물 카드」가 아니라 블로그 구조, 디자인 토큰과 충돌 |
| Astro 테마 Astro Theme Pure (`cworld1/astro-theme-pure`) | Apache-2.0 | 가능(고지·변경 표시) | 블로그·문서 중심 | 깔끔 | 같은 이유로 맞지 않음 |
| Hugo (`gohugoio/hugo`) | Apache-2.0 | 가능 | `data/*.json` | 빌드 매우 빠름, 단일 실행 파일 | 이 환경에 미설치, 템플릿 문법이 낯섦, 테마 대부분 블로그형 |
| Hugo Blox (`HugoBlox/hugo-blox-builder`) | MIT | 가능 | 프런트매터 | 연구자·포트폴리오 템플릿 | 학술 개인 사이트 성격이 강하고 무거움 |
| Jekyll (`jekyll/jekyll`) | MIT | 가능 | `_data` | GitHub Pages 기본 지원 | Ruby 환경 필요, 2026-10 이후 갱신 느림 |
| academicpages (`academicpages/academicpages.github.io`) | MIT | 가능 | 마크다운 | 포트폴리오 틀 | 개인 학술 페이지 형식(개인 이름 중심) — 우리 규칙과 맞지 않음 |

## 2. 기술 회사 오픈소스 쇼케이스 사례(구조만 참고, 코드·문구 복사 없음)

2026-12-28 에 응답(HTTP 200)을 확인한 공개 사이트: Spotify(`spotify.github.io`), Netflix(`netflix.github.io`), Uber(`uber.github.io`), Meta(`opensource.fb.com`), Google(`opensource.googleblog.com`), Stripe(`stripe.com/open-source`).

배운 것(우리 규모에 맞게 줄여 반영):

1. **프로젝트 = 카드 한 장**: 이름·한 줄 설명·기술 꼬리표·저장소 링크. → 그대로 채택(`works.json`).
2. **분야로 묶기**: 큰 회사는 언어·분야 필터를 둔다. → 성과물이 3건뿐이라 필터는 넣지 않고 「분야」 꼬리표만. 10건을 넘으면 추가.
3. **상태 표시**(활성·보관 등). → 「공개/소개」 상태 꼬리표.
4. **회사 전체 소개와 분리**: 쇼케이스는 홈페이지가 아니라 별도 주소. → `portfolio.fieldonelab.com` 계획과 같은 구조.
5. 우리만의 규칙: 카드마다 **한계**와 **라이선스**를 함께 적는다(과장 방지).

## 3. 고른 것

**Eleventy 3(MIT) + 직접 만든 CSS(홈페이지 디자인 토큰).**

이유
- 데이터 파일 하나(`src/_data/works.json`)로 카드·상세 쪽이 모두 만들어진다. 항목 추가가 곧 성과물 추가.
- 외부 테마를 가져오지 않아 테마 라이선스 의존이 없다. 디자인은 이미 확정된 v2 「계측기」 토큰(`src/assets/css/tokens.css`, 홈페이지·장부와 같은 원본)을 쓰는 편이 일관성이 높다. 블로그형 테마를 뜯어 맞추는 것보다 적게 든다.
- 의존성: `@11ty/eleventy` 하나(개발용). 방문자 브라우저로 가는 스크립트 없음.

라이선스 고지 이행
- Eleventy: MIT — 저장소 `package.json` 의존성으로만 쓰고 코드를 복사하지 않는다. 그래도 사이트 「고지」 쪽(`/notices/`)에 저작권 문구를 적었다.
- 글꼴(Fieldone Sans/Mono = Pretendard·JetBrains Mono 를 줄인 판, SIL OFL 1.1): 라이선스 글을 `src/assets/fonts/` 에 함께 두고 「고지」 쪽에 적었다. 줄인 판이므로 원래 이름(Reserved Font Name)을 쓰지 않고 새 이름을 쓴다.
- 구조는 `11ty/eleventy-base-blog`(MIT) 등을 참고했으나 코드를 복사하지 않았다.

## 4. 이 문서가 확인하지 못한 것

- 각 사례 사이트의 디자인 라이선스는 확인하지 않았다(구조만 참고하고 복사하지 않으므로 필요 없음).
- 별 수·갱신일은 확인 시점의 값이며 선정 기준으로 쓰지 않았다.
