# 5학년 체육 표현활동 · 라인댄스 학습 웹

초등학교 5학년 학생들이 **아이패드 10세대**로 접속하여 라인댄스의 기본 스텝을 익히고, 모둠을 구성해 연습·발표하는 전 과정을 지원하는 **초경량 정적 웹페이지**입니다.

---

## 폴더 구조

```text
linedance/
├── index.html          # 메인 웹페이지 (GitHub Pages 진입점)
├── css/
│   └── styles.css      # 밝은 체육관 톤(민트/오렌지) · 아이패드 가로/세로 반응형 스타일
├── js/
│   └── app.js          # 탭 전환, 자료 필터·정렬, 모둠 localStorage 저장, 8박자 카운터
├── data/
│   ├── resources.js    # ★ [교사 편집] 유튜브 영상 · 웹 자료 · 스텝 카드 목록 (출처 필수)
│   └── unit-data.js    # ★ [교사 편집] 차시 안내, 우리 반 모둠 목록, 발표 순서 및 평가 기준
└── README.md           # 사용 및 GitHub Pages 배포 가이드
```

---

## 1. 새로운 자료 추가하는 방법 (`data/resources.js`)

`data/resources.js` 파일을 열고 `window.LINEDANCE_RESOURCES` 배열 안에 아래 형식의 블록을 추가하면 **자료실 카드, 주제 필터, 난이도 정렬, 출처 표기가 자동으로 반영**됩니다.

```javascript
{
  id: "res-12",                             // 중복되지 않는 고유 ID
  title: "신나는 라인댄스 응용 안무",          // 자료 제목
  topic: "완성 안무",                        // 주제 (새 주제를 쓰면 필터 칩이 자동 생성됩니다)
  difficulty: 2,                            // 1(★ 입문), 2(★★ 보통), 3(★★★ 도전)
  type: "youtube",                          // "youtube" | "web" | "text"
  duration: "3분 20초",                     // 짧은 분량 표시
  summary: "모둠 발표에 활용하기 좋은 32박자 완성 안무 영상입니다.",
  url: "https://youtu.be/...",              // 외부 링크 (text 유형이면 "")
  textBody: [],                             // text 유형일 때 팝업에 띄울 문장 배열
  source: "유튜브 채널 'OOO'",               // [필수] 출처 표기
  sourceUrl: "https://youtu.be/...",        // 출처 원문 링크
  addedDate: "2026-12-01"                   // 최신순 정렬용 날짜
}
```

## 2. 우리 반 모둠·발표 순서 수정 (`data/unit-data.js`)

* `groups`: 우리 반 모둠 이름, 연습 구역, 모둠원 이름을 수정하세요.
* `stages`: 현재 진행 중인 차시 단계의 `status`를 `"진행 중"`으로 바꾸면 홈 화면에서 강조 표시됩니다.
* `presentation.order`: 발표 순서와 확정된 곡명, 대형을 입력할 수 있습니다.
* `presentation.feedbackFormUrl`: 구글 폼이나 패들렛 등 동료 평가 설문 주소를 넣으면 **발표·평가** 탭에 `동료 평가 작성하기` 버튼이 자동으로 나타납니다.

## 3. GitHub Pages로 무료 배포하기

1. GitHub에서 새 저장소(예: `linedance`)를 만들고 이 폴더의 파일들을 업로드(Push)합니다.
2. 저장소 상단 메뉴 **Settings → Pages**로 이동합니다.
3. **Build and deployment → Source**에서 `Deploy from a branch`를 선택하고, 브랜치를 `main` / 폴더를 `/ (root)`로 지정 후 **Save**를 누릅니다.
4. 1~2분 뒤 생성되는 `https://<아이디>.github.io/linedance/` 주소를 QR코드로 만들어 학생들의 아이패드 10세대로 접속하게 하면 됩니다.

---

## 사용된 무료 디자인 에셋
* **Google Fonts**: `Jua`, `Noto Sans KR`
* **Google Material Symbols Rounded**: 아이콘 세트 (CDN 경량 로드)
