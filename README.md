# flyout.kr

Flyout 스마트 앱 링크 (GitHub Pages, 커스텀 도메인 flyout.kr).

- 앱 스토어 링크: `/` 기본, `/x/` X 광고, `/exo/` 엑소클릭 — 폴더명이 캠페인명. 캠페인 추가 = 폴더 만들고 index.html 복사.
- 비밀 게시물 활용법(2026-11-19): /secret/ — 크리에이터용 구글 슬라이드(6장)를 단계별 그림 12장(img/01~12.webp)으로 보여 주는 안내 페이지. 슬라이드가 바뀌면 `flyout-marketing/scripts/secret_guide_build.py` 다시 돌리고 커밋. GA4·픽셀 없음(CF 비콘만), 매일 광고 보고 경로(/meta·/ig·/fb·/x·/naver·/exo)와 안 겹침.
- 칩 목업(2026-12-08): /chip/ — 앱 기능 요청용 칩 목업 페이지. 원본 `C:/Users/claude/tools/flyout_chip_mockup_1207`(build.py 로 만든 index.html 한 파일을 그대로 복사). 외부 요청 0(CSP connect-src none), GA4·픽셀·CF 비콘 없음, 매일 광고 보고 경로(/meta·/ig·/fb·/x·/naver·/exo)와 안 겹침.
- 아이폰·아이패드(2026-11-20): 앱 링크(/x/ · /exo/ · 404.html)와 첫 화면 크리에이터 버튼('대화하기')은 아이폰을 https://flyout.fun/ios-app (TestFlight 초대 신청 화면)으로 보냄 — 앱 링크는 utm 3종, 첫 화면은 웹 가입과 같은 귀속값을 붙임. 첫 화면에서 앱 안 브라우저(인스타·카톡 등) 아이폰만 안내창('iPhone 앱 받기' · Safari 안내 · 링크 복사)을 거쳐 ios-app 으로 감(앱 안에선 구글 가입이 막힘). /exo/web/ 은 그대로 모든 기기 flyout.fun/.
- 엑소 웹 광고 연결(2026-11-09): /exo/web/ — 받은 질의 문자열(utm·tracker)을 그대로 붙여 flyout.fun/ 첫 화면으로 보냄(모든 기기 같은 곳, 앱 스토어 분기 없음).
- 웹 가입 중간 페이지(2026-09-30): 템플릿 `join/index.html`, 복사본 `/meta/`(인스타·페북) · `/naver/`(네이버 카페). flyout.fun/register 로 utm 붙여 보내고, 앱 안 브라우저(구글 로그인 막힘)는 크롬·사파리로 넘김. 폴더별 출처값은 파일 안 `CONF` 표, 표에 없는 폴더는 폴더명이 캠페인. `/join/?c=캠페인&s=출처&m=매체` 로 임시 링크. 템플릿 고치면 복사본도 다시 복사(md5 같아야 함). 시험 = `flyout-marketing/scripts/join_test.js <base>`.
- 원본 템플릿: `C:/Users/claude/gocue/site/flyout/app/index.html` (곰튀김.com/flyout/app 과 동일 로직, 로고 경로만 `/logo.png`).
- 클라우드플레어 Web Analytics 비콘 토큰은 flyout.kr 전용 사이트.
