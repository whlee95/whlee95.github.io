# Woonghee Lee — Academic Portfolio

기존 홈페이지의 연구·논문·보안 영향·연구 경험·발표·학술 활동 내용을 한 페이지 흐름으로 재구성한 정적 포트폴리오입니다. 별도 빌드 과정이나 프레임워크가 필요하지 않아 GitHub Pages에 그대로 배포할 수 있습니다.

## 로컬 미리보기

```bash
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173`을 열면 됩니다.

## 파일 구성

- `index.html` — 전체 콘텐츠와 SEO 메타데이터
- `styles.css` — 반응형 레이아웃, 라이트/다크 테마, 모션
- `script.js` — 모바일 메뉴, 테마 전환, 논문 펼치기, 이메일 복사
- `assets/profile.jpg` — 기존 홈페이지의 프로필 사진
- `assets/favicon.svg` — WL 모노그램 파비콘

## 콘텐츠 수정

논문, CVE, 언론 보도, 연구 경험, 발표, 수상 내역은 모두 `index.html`에 있습니다. 새 논문을 기본 목록에 추가하려면 `.publication` 항목을 복제하고, 접혀 있는 추가 목록에 넣으려면 `data-extra-publication` 속성과 `hidden` 속성을 함께 추가합니다.

## GitHub Pages 배포

이 파일들을 `whlee95.github.io` 저장소의 루트에 올리면 됩니다. 현재 사이트의 CV 링크는 404이므로 이번 버전에서는 제외했습니다. CV PDF를 추가할 경우 `assets/woonghee-lee-cv.pdf`처럼 저장한 뒤 헤더 또는 히어로에 다운로드 링크를 연결하는 것을 권장합니다.
