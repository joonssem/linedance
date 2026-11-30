/**
 * ============================================================
 * [교사용] 라인댄스 학습 자료 데이터 파일 (data/resources.js)
 * ============================================================
 * 새로운 자료를 추가할 때는 아래 RESOURCES 배열에
 * 중괄호 { ... } 블록을 복사해서 붙여넣고 내용만 수정하세요.
 *
 * [필드 설명]
 * - id         : 고유 번호 (중복되지 않게 작성, 예: "res-01")
 * - title      : 학생들에게 보여질 자료 제목
 * - topic      : 주제 분류 ("기본 스텝" | "완성 안무" | "창작 아이디어" | "준비운동" | "음악·박자")
 * - difficulty : 난이도 숫자 (1 = 입문 ★, 2 = 보통 ★★, 3 = 도전 ★★★)
 * - type       : 자료 유형 ("youtube" = 유튜브 영상 | "web" = 외부 웹 자료 | "text" = 앱 내 텍스트 카드)
 * - duration   : 예상 소요 시간 또는 분량 (예: "3분", "8박자", "읽기 1분")
 * - summary    : 카드에 표시될 짧은 설명 (1~2문장)
 * - url        : 외부 링크 주소 (type이 "text"인 경우 빈 문자열 "" 가능)
 * - textBody   : type이 "text"일 때 팝업으로 보여줄 상세 설명 (배열 형태, 한 줄씩 표시)
 * - source     : [필수] 출처 표기 (채널명, 작성자, 사이트명 등)
 * - sourceUrl  : 출처 원문 링크 (없으면 url과 동일하게 입력)
 * - addedDate  : 추가 날짜 (YYYY-MM-DD, 최신순 정렬에 사용)
 */

window.LINEDANCE_RESOURCES = [
  {
    id: "res-01",
    title: "그레이프바인(Grapevine) 기본 스텝 익히기",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    duration: "4박자 · 입문",
    summary: "옆으로 4박자 이동하며 발을 뒤로 교차하는 가장 대표적인 라인댄스 기본 스텝입니다.",
    url: "",
    textBody: [
      "1박자: 오른발을 오른쪽으로 한 걸음 벌립니다.",
      "2박자: 왼발을 오른발 뒤쪽으로 교차해 디딥니다.",
      "3박자: 오른발을 다시 오른쪽으로 한 걸음 벌립니다.",
      "4박자: 왼발을 오른발 옆에 붙이며 가볍게 터치(또는 박수)합니다.",
      "팁: 왼쪽으로 돌아올 때는 왼발부터 반대로 똑같이 4박자를 밟습니다."
    ],
    source: "초등 5학년 체육 표현활동 기본 스텝 가이드 (PE Central 용어집 참고 재구성)",
    sourceUrl: "https://www.pecentral.org/",
    addedDate: "2026-11-20"
  },
  {
    id: "res-02",
    title: "힐-토(Heel-Toe) 리듬 스텝",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    duration: "4박자 · 입문",
    summary: "발뒤꿈치(Heel)와 발끝(Toe)을 번갈아 바닥에 찍으며 박자를 타는 경쾌한 스텝입니다.",
    url: "",
    textBody: [
      "1박자: 오른발 뒤꿈치를 앞쪽 바닥에 톡 찍습니다.",
      "2박자: 오른발 끝을 뒤쪽(또는 제자리 옆) 바닥에 톡 찍습니다.",
      "3~4박자: 오른발을 제자리에 두고, 같은 방법으로 왼발을 반복하거나 2번 연속 찍습니다.",
      "팁: 무릎을 살짝 굽혀 리듬을 타면 훨씬 자연스럽고 신나 보입니다."
    ],
    source: "초등 체육 표현 영역 기초 움직임 안내서 (교사 재구성)",
    sourceUrl: "https://www.pecentral.org/",
    addedDate: "2026-11-21"
  },
  {
    id: "res-03",
    title: "[스파크 댄스] 라인댄스 기본 동작 모음 (재생목록)",
    topic: "기본 스텝",
    difficulty: 1,
    type: "youtube",
    duration: "재생목록 · 첫 수업",
    summary: "첫 시간 강당 단체 연습 및 기본 동작을 다시 찾아볼 때 활용하는 스파크 댄스 유튜브 재생목록입니다.",
    url: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    textBody: [],
    source: "유튜브 채널 '스포타임코리아' ([스파크 댄스] 재생목록)",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-12",
    title: "The Macarena Dance 2022 (마카레나 기본)",
    topic: "완성 안무",
    difficulty: 1,
    type: "youtube",
    duration: "기본 속도 · 입문",
    summary: "가장 기본이 되는 마카레나 댄스! 익숙한 음악과 쉬운 동작으로 누구나 즐겁게 따라 할 수 있습니다.",
    url: "https://www.youtube.com/watch?v=rVBHH5DwYFA",
    textBody: [],
    source: "YouTube 'DJ Raphi' (The Macarena Dance 2022)",
    sourceUrl: "https://www.youtube.com/watch?v=rVBHH5DwYFA",
    addedDate: "2026-11-30"
  },
  {
    id: "res-13",
    title: "마카레나 댄스 천천히 연습하기 (느린 버전)",
    topic: "완성 안무",
    difficulty: 1,
    type: "youtube",
    duration: "느린 속도 · 연습용",
    summary: "마카레나 댄스를 느리게 편집한 영상입니다. 기본 속도가 너무 빠르게 느껴질 때 천천히 동작을 익혀 보세요.",
    url: "https://www.youtube.com/watch?v=n0oX3mWac70&list=RDn0oX3mWac70&start_radio=1",
    textBody: [],
    source: "YouTube (마카레나 댄스 느린 속도 편집 영상)",
    sourceUrl: "https://www.youtube.com/watch?v=n0oX3mWac70&list=RDn0oX3mWac70&start_radio=1",
    addedDate: "2026-11-30"
  },
  {
    id: "res-14",
    title: "YMCA Dance (대표 라인댄스)",
    topic: "완성 안무",
    difficulty: 1,
    type: "youtube",
    duration: "대표곡 · 입문",
    summary: "라인댄스 하면 바로 떠오르는 유명한 노래와 동작! 알파벳 Y-M-C-A를 몸으로 크게 표현하며 춥니다.",
    url: "https://www.youtube.com/watch?v=xU5ikYwR3QQ",
    textBody: [],
    source: "YouTube 'DJ Raphi' (YMCA Dance)",
    sourceUrl: "https://www.youtube.com/watch?v=xU5ikYwR3QQ",
    addedDate: "2026-11-30"
  },
  {
    id: "res-15",
    title: "Cha Cha Slide Dance 2022 (차차 슬라이드)",
    topic: "완성 안무",
    difficulty: 2,
    type: "youtube",
    duration: "방향 전환 · 보통",
    summary: "노래 가사의 방향 지시(왼쪽, 오른쪽, 점프 등)를 들으며 리듬에 맞춰 따라 하는 신나는 대표 라인댄스입니다.",
    url: "https://www.youtube.com/watch?v=7KnVSZbl-fk&list=RD7KnVSZbl-fk&start_radio=1",
    textBody: [],
    source: "YouTube (Cha Cha Slide Dance 2022)",
    sourceUrl: "https://www.youtube.com/watch?v=7KnVSZbl-fk&list=RD7KnVSZbl-fk&start_radio=1",
    addedDate: "2026-11-30"
  },
  {
    id: "res-04",
    title: "신나는 준비운동: GoNoodle 리듬 워밍업",
    topic: "준비운동",
    difficulty: 1,
    type: "web",
    duration: "3~5분",
    summary: "본격적인 라인댄스 연습 전에 몸을 풀고 리듬감을 깨우는 초등학생용 워밍업 활동 사이트입니다.",
    url: "https://www.gonoodle.com/",
    textBody: [],
    source: "GoNoodle 공식 웹사이트",
    sourceUrl: "https://www.gonoodle.com/",
    addedDate: "2026-11-22"
  },
  {
    id: "res-05",
    title: "브이 스텝(V-Step) & 피벗 턴(Pivot Turn)",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    duration: "8박자 · 보통",
    summary: "알파벳 V자 모양으로 발을 벌렸다 모으고, 방향을 90도·180도 전환하는 중급 핵심 스텝입니다.",
    url: "",
    textBody: [
      "[브이 스텝 4박자] 1: 오른발 대각선 앞 → 2: 왼발 대각선 앞 → 3: 오른발 제자리 → 4: 왼발 제자리",
      "[피벗 턴 4박자] 1: 오른발을 앞으로 내딛기 → 2: 두 발끝을 축으로 왼쪽으로 180도 돌기 → 3~4: 반복하여 정면 복귀",
      "팁: 방향을 바꿀 때 고개를 먼저 돌리면 어지럽지 않고 동작이 깔끔해집니다."
    ],
    source: "초등 5학년 표현활동 스텝 카드 (The PE Specialist 지도법 참고 재구성)",
    sourceUrl: "https://www.thepespecialist.com/",
    addedDate: "2026-11-23"
  },
  {
    id: "res-06",
    title: "대구미래교육연구원 [표현활동] 응용댄스 라인댄스",
    topic: "완성 안무",
    difficulty: 2,
    type: "youtube",
    duration: "유튜브 영상",
    summary: "밝은 음악에 맞춰 초등학생이 쉽게 따라 할 수 있는 응용 라인댄스 동작과 대형 변화를 안내합니다.",
    url: "https://www.youtube.com/results?search_query=%EB%8C%80%EA%B5%AC%EB%AF%B8%EB%9E%98%EA%B5%90%EC%9C%A1%EC%97%B0%EA%B5%AC%EC%9B%90+%EB%9D%BC%EC%9D%B8%EB%8C%84%EC%8A%A4",
    textBody: [],
    source: "유튜브 채널 '대구미래교육연구원'",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-24"
  },
  {
    id: "res-07",
    title: "Cupid Shuffle (4방향 전환 입문 라인댄스)",
    topic: "완성 안무",
    difficulty: 2,
    type: "youtube",
    duration: "32박자 · 4벽",
    summary: "가사에 방향 지시(오른쪽, 왼쪽, 킥, 돌기)가 그대로 나와 초등 5학년이 4면 전환을 배우기 가장 좋은 대표곡입니다.",
    url: "https://www.youtube.com/results?search_query=Cupid+Shuffle+line+dance+kids+elementary",
    textBody: [],
    source: "YouTube Elementary PE Line Dance (Cupid Shuffle 검색)",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-25"
  },
  {
    id: "res-08",
    title: "32박자(8박자×4) 우리 모둠 창작 안무 공식",
    topic: "창작 아이디어",
    difficulty: 2,
    type: "text",
    duration: "모둠 계획용",
    summary: "기본 스텝 3가지와 우리 모둠만의 창작 동작 1가지를 조합해 32박자 루틴을 만드는 쉬운 공식입니다.",
    url: "",
    textBody: [
      "1~8박자 (A구간): 좌우 이동 동작 (예: 그레이프바인 오른쪽 4박 + 왼쪽 4박)",
      "9~16박자 (B구간): 앞뒤 이동 동작 (예: 앞으로 4걸음 + 뒤로 4걸음 또는 브이 스텝 2회)",
      "17~24박자 (C구간): 제자리 리듬 동작 (예: 힐-토 스텝 + 손뼉 치기)",
      "25~32박자 (D구간 - 창작!): 우리 모둠 시그니처 동작 + 90도 방향 전환(또는 대형 바꾸기)",
      "팁: 모든 모둠원이 쉽게 따라 할 수 있도록 손동작은 크고 단순하게 맞추면 멋집니다!"
    ],
    source: "5학년 체육 라인댄스 모둠 창작 활동 가이드 (교사 자체 제작)",
    sourceUrl: "",
    addedDate: "2026-11-26"
  },
  {
    id: "res-09",
    title: "PE Central - 초등 체육 댄스 수업 아이디어",
    topic: "창작 아이디어",
    difficulty: 3,
    type: "web",
    duration: "참고 자료",
    summary: "전 세계 체육 교사들이 공유하는 초등 라인댄스 수업안과 응용 동작 아이디어를 찾아볼 수 있습니다.",
    url: "https://www.pecentral.org/",
    textBody: [],
    source: "PE Central (pecentral.org)",
    sourceUrl: "https://www.pecentral.org/",
    addedDate: "2026-11-27"
  },
  {
    id: "res-10",
    title: "K-POP / 빠른 템포 라인댄스 스피드 챌린지",
    topic: "완성 안무",
    difficulty: 3,
    type: "youtube",
    duration: "도전 과제",
    summary: "기본 스텝에 익숙해진 모둠을 위한 빠른 비트(120 BPM 이상) 라인댄스 응용 및 속도 도전 영상입니다.",
    url: "https://www.youtube.com/results?search_query=%EC%B4%88%EB%93%B1+%EC%B2%B4%EC%9C%A1+%EB%9D%BC%EC%9D%B8%EB%8C%84%EC%8A%A4+%EC%86%8D%EB%8F%84+%EB%8F%84%EC%A0%84",
    textBody: [],
    source: "YouTube 초등 체육 라인댄스 응용 영상 모음",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-28"
  },
  {
    id: "res-11",
    title: "박자 맞추기 꿀팁: 8박자 세는 법과 템포 조절",
    topic: "음악·박자",
    difficulty: 1,
    type: "text",
    duration: "읽기 1분",
    summary: "음악에 맞춰 '원-투-쓰리-포-파이브-식스-세븐-에잇' 구호를 외치며 모둠원 박자를 통일하는 방법입니다.",
    url: "",
    textBody: [
      "1. 처음 연습할 때는 음악 없이 박자 담당 친구가 큰 소리로 '5, 6, 7, 8!'을 외치고 시작합니다.",
      "2. 유튜브 영상으로 연습할 때는 톱니바퀴(설정) → 재생 속도를 '0.75배속'으로 낮춰 연습하세요.",
      "3. 동작이 몸에 익으면 1.0배속(원래 속도)으로 올려 모둠원 모두의 발이 동시에 움직이는지 확인합니다.",
      "4. 아래 '모둠 활동' 탭에 있는 [8박자 연습 카운터]를 켜두고 연습하면 박자 맞추기가 훨씬 쉽습니다."
    ],
    source: "5학년 체육 표현활동 리듬 지도안 (교사 자체 제작)",
    sourceUrl: "",
    addedDate: "2026-11-29"
  }
];
