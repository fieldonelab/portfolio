[English](README.en.md) | [한국어](README.md)

# 필드원랩 포트폴리오

[저장소 구조도](docs/구조도.md)

필드원랩(Field One Lab)이 GitHub에서 개발·공개하는 업무 성과물을 모아 보여 주는 사이트의 저장소입니다.

- 사이트: https://portfolio.fieldonelab.com
- 구성: [Eleventy](https://www.11ty.dev/)(MIT) 정적 사이트. 성과물은 `src/_data/works.json` 한 파일로 관리합니다(비공개 도구는 `"private": true` + `privateNote`, 저장소 주소 없음, 링크 점검 제외). 빌드: `npm ci && npm run check && npm run build`. 카드가 각 저장소의 실제 상태와 맞는지는 `npm run check:links`(저장소·README 200, 그림 원본과 해시 비교, 재현 명령의 파일 존재, 지표 숫자가 README 에 있는지, 빌드 결과·sitemap; 네트워크 필요)로 점검합니다. 그림에 `source`(저장소 안 경로)를 적으면 원본과 대조합니다
- 문서: [docs/benchmark.md](docs/benchmark.md)(생성기 비교) · [docs/roadmap.md](docs/roadmap.md)(다음 성과물 후보) · [docs/deploy.md](docs/deploy.md)(배포·주소)
- 문의: contact@fieldonelab.com · https://fieldonelab.com
- 라이선스: [MIT](LICENSE)(사이트 코드). 성과물의 그림·글은 각 성과물 저장소의 라이선스를 따릅니다.

한국어 README를 고치면 README.en.md도 함께 고칩니다.
