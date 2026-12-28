# 배포와 주소

사이트: https://portfolio.fieldonelab.com (GitHub Pages, 맞춤 주소). `src/CNAME` 이 빌드 결과에 함께 들어간다.

## 로컬 빌드
```sh
npm ci
npm run check   # 데이터 파일 검사
npm run build   # _site/ 에 만들어짐
npm start       # 개발 서버
```

## 워크플로
`.github/workflows/pages.yml` — PR 에서는 빌드만, main 에 올라오면 빌드하고 **저장소 변수 `PAGES_ENABLED` 가 `true` 일 때만** 배포한다.

## 처음 켜는 순서 (저장소 공개 뒤, 비서·owner)
1. DNS(owner, Cloudflare): `portfolio` **CNAME** → `fieldonelab.github.io`, 프록시 **DNS only**(회색 구름).
2. 저장소를 공개로 전환(`gh repo edit fieldonelab/portfolio --visibility public --accept-visibility-change-consequences`).
3. Pages 를 Actions 배포로 켜기: `gh api -X POST repos/fieldonelab/portfolio/pages -f build_type=workflow`
4. 배포 허용 변수: `gh variable set PAGES_ENABLED --body true --repo fieldonelab/portfolio`
5. 배포 실행: `gh workflow run pages.yml --repo fieldonelab/portfolio`
6. 사용자 지정 도메인: `gh api -X PUT repos/fieldonelab/portfolio/pages -f cname=portfolio.fieldonelab.com`
7. 인증서가 발급되면(수 분~1시간, `gh api repos/fieldonelab/portfolio/pages --jq .https_certificate`) HTTPS 강제: `gh api -X PUT repos/fieldonelab/portfolio/pages -F https_enforced=true`
8. 확인: `curl -sI https://portfolio.fieldonelab.com | head -1`

`PATH_PREFIX`(저장소 변수)는 맞춤 주소에서는 설정하지 않는다(기본 `/`). 저장소 주소(`fieldonelab.github.io/portfolio/`)로 쓸 때만 `/portfolio/`.
