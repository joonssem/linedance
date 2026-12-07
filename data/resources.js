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
    id: "res-21",
    title: "[교과서 기본] 터치(Touch) & 탭(Tap)",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "touch-tap",
    duration: "교과서 기본 1·2 · 2박자",
    stepMeta: {
      shortName: "터치 & 탭 (Touch & Tap)",
      beats: 2,
      beatUnit: "2박자(오른발·왼발 1세트) = 1회",
      footOrder: "지지발 고정 → 반대발 앞꿈치/뒤꿈치 가볍게 대고 떼기(터치) 또는 발끝 톡톡(탭)",
      connectTip: "터치·탭하는 발에 체중을 싣지 않아야 다음 스텝을 바로 그 발로 시작할 수 있어요.",
      videoResourceId: "res-03"
    },
    summary: "체중을 싣지 않고 발을 바닥에 가볍게 댔다 떼는 '터치'와 발끝으로 경쾌하게 톡톡 치는 '탭' 동작입니다.",
    url: "",
    textBody: [
      "1. 터치 (Touch): 체중을 지지발에 둔 채, 다른 발의 앞꿈치나 뒤꿈치를 앞·옆·뒤 바닥에 가볍게 톡 대고 돌아옵니다.",
      "2. 탭 (Tap): 체중을 싣지 않고 발끝(앞꿈치)으로 바닥을 짧고 경쾌하게 톡톡 두드립니다.",
      "팁: 터치와 탭 모두 무게중심이 넘어가지 않아야 다음 스텝으로 바로 연결하기 쉽습니다!"
    ],
    source: "초등 5학년 체육 교과서 표현 영역 (라인댄스 기본 동작) 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-22",
    title: "[교과서 기본] 킥(Kick) & 훅(Hook)",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "kick-hook",
    duration: "교과서 기본 3·5 · 2박자",
    stepMeta: {
      shortName: "킥 & 훅 (Kick & Hook)",
      beats: 2,
      beatUnit: "2박자(앞으로 킥 또는 정강이 앞 훅 1세트) = 1회",
      footOrder: "지지발 균형 → 반대발 앞으로 가볍게 킥(1박) → 반대 정강이 앞으로 훅 교차(2박)",
      connectTip: "너무 높게 차면 중심이 흔들려 다음 스텝 박자를 놓치기 쉬워요. 리듬에 맞춰 가볍게 차세요.",
      videoResourceId: "res-03"
    },
    summary: "한 발을 앞으로 경쾌하게 차는 '킥'과 반대쪽 정강이 앞으로 고리처럼 걸어 교차하는 '훅' 동작입니다.",
    url: "",
    textBody: [
      "3. 킥 (Kick): 지지발로 균형을 잡고, 다른 발을 앞으로 가볍게 뻗어 차올립니다. (너무 높게 차지 않고 리듬감 있게!)",
      "5. 훅 (Hook): 한쪽 발을 반대쪽 다리 정강이(무릎 아래) 앞으로 고리(Hook) 모양처럼 교차해 들어 올립니다.",
      "팁: '힐(뒤꿈치) → 훅(정강이 앞 교차)'으로 이어서 연습하면 콘티넨털 폴카가 아주 쉬워져요!"
    ],
    source: "초등 5학년 체육 교과서 표현 영역 (라인댄스 기본 동작) 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-23",
    title: "[교과서 기본] 시미(Shimmy) · 어깨 흔들기",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "shimmy",
    duration: "교과서 기본 4 · 4박자",
    stepMeta: {
      shortName: "시미 (Shimmy · 어깨 흔들기)",
      beats: 4,
      beatUnit: "4박자 동안 양어깨 번갈아 흔들기 = 1회",
      footOrder: "두 발 어깨너비 고정(무릎 살짝 굽힘) → 오른어깨·왼어깨 앞뒤로 빠르게 교대",
      connectTip: "4박자가 끝날 때 체중을 다음 스텝의 지지발 쪽으로 살짝 모아 주면 이동 스텝으로 자연스럽게 이어져요.",
      videoResourceId: "res-03"
    },
    summary: "두 발을 안정적으로 디딘 상태에서 양쪽 어깨를 앞뒤로 빠르게 번갈아 흔들며 신나는 느낌을 표현합니다.",
    url: "",
    textBody: [
      "1. 두 발을 어깨너비로 편하게 벌리고 무릎을 살짝 굽혀 중심을 잡습니다.",
      "2. 오른쪽 어깨를 앞으로 내밀 때 왼쪽 어깨를 뒤로 빼고, 빠르게 번갈아 흔듭니다.",
      "팁: 밝은 표정과 함께 제자리 동작이나 창작 구간에 넣으면 무대가 훨씬 신나 보여요!"
    ],
    source: "초등 5학년 체육 교과서 표현 영역 (라인댄스 기본 동작) 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-24",
    title: "[교과서 기본] 트리플 스텝(Triple Step)",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "triple-step",
    duration: "교과서 기본 6 · 2박자(1-&-2)",
    stepMeta: {
      shortName: "트리플 스텝 (Triple Step)",
      beats: 2,
      beatUnit: "2박자(1-&-2, 세 걸음) = 1회",
      footOrder: "오른발(1) → 왼발(&) → 오른발(2) (반대쪽은 왼-오-왼)",
      connectTip: "보폭을 너무 크게 하면 엇박자(&)가 밀려요. 작고 가볍게 밟아 다음 동작과 박자를 맞추세요.",
      videoResourceId: "res-03"
    },
    summary: "두 박자(1-&-2) 안에 오른발-왼발-오른발(또는 왼-오-왼) 세 걸음을 빠르게 밟는 교과서 핵심 스텝입니다.",
    url: "",
    textBody: [
      "1박자: 첫 번째 발(오른발)을 가볍게 디딥니다.",
      "& 엇박자: 반대쪽 발(왼발)을 빠르게 교대해 디딥니다.",
      "2박자: 다시 첫 번째 발(오른발)을 디디며 마무리합니다.",
      "팁: '원-앤-투!' 구호에 맞춰 제자리, 앞뒤, 또는 교차(크로싱 트리플) 등 다양하게 응용할 수 있습니다."
    ],
    source: "초등 5학년 체육 교과서 표현 영역 (라인댄스 기본 동작) 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-25",
    title: "[교과서 작품] 카우보이 찰스톤 핵심 동작",
    topic: "완성 안무",
    difficulty: 2,
    type: "text",
    diagramKey: "cowboy-charleston",
    duration: "교과서 작품 ①",
    summary: "찰스톤 스텝(앞 걷기-앞 킥-뒤 걷기-뒤 터치)과 탭-크로싱 트리플 스텝으로 이루어진 신나는 라인댄스입니다.",
    url: "",
    textBody: [
      "1. 찰스톤 스텝 (4박자): ① 오른발 앞으로 걷기 → ② 왼발 앞으로 킥 → ③ 왼발 뒤로 걷기 → ④ 오른발 뒤로 터치(탭)",
      "2. 탭 - 크로싱 트리플 스텝: 발끝으로 바닥을 경쾌하게 탭(톡)한 뒤, 발을 앞으로 교차하며 트리플 스텝(1-&-2)으로 이동합니다.",
      "팁: 찰스톤 스텝은 팔을 앞뒤로 크게 흔들면 카우보이처럼 훨씬 멋지고 리듬감이 살아나요!"
    ],
    source: "초등 5학년 체육 교과서 표현 영역 ('카우보이 찰스톤') 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-26",
    title: "[교과서 작품] 콘티넨털 폴카 (5단계 전체 루틴)",
    topic: "완성 안무",
    difficulty: 3,
    type: "text",
    diagramKey: "continental-polka",
    duration: "교과서 작품 ②",
    summary: "힐-훅-트리플 → 앞으로 걷기-킥 → 뒤로 걷기-코스터 → 재즈 박스 2회로 이어지는 5단계 도전 루틴입니다.",
    url: "",
    textBody: [
      "1단계 [힐 - 훅 - 트리플]: 오른발 뒤꿈치 앞 톡(힐) → 왼 정강이 앞 걸기(훅) → 빠른 3걸음(트리플 스텝)",
      "2단계 [앞으로 걷기 - 킥]: 앞으로 3걸음(1, 2, 3) 걸어가고 4박자에 킥!",
      "3단계 [뒤로 걷기 - 코스터]: 뒤로 걸어오다가 코스터 스텝(뒤로-모으고-앞으로, 1-&-2)으로 마무리!",
      "4단계 [재즈 박스]: 앞 교차 → 뒤 → 옆 → 모으기 (4박자 네모 그리기)",
      "5단계 [재즈 박스 한 번 더]: 같은 재즈 박스를 한 번 더 반복하여 전체 루틴을 완성합니다!"
    ],
    source: "초등 5학년 체육 교과서 표현 영역 ('콘티넨털 폴카') 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-27",
    title: "[학교체육진흥회] 스커프(Scuff) & 히치(Hitch)",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "scuff-hitch",
    duration: "베이직 챌린지 · 2박자",
    stepMeta: {
      shortName: "스커프 & 히치 (Scuff & Hitch)",
      beats: 2,
      beatUnit: "2박자(바닥 스치기 → 무릎 들기 1세트) = 1회",
      footOrder: "뒤꿈치로 바닥 앞쪽 스치기(1박) → 같은 다리 무릎 들어 중심 잡기(2박)",
      connectTip: "히치로 무릎을 들었을 때 상체가 뒤로 젖혀지지 않게 코어에 힘을 주면 다음 착지가 안정돼요.",
      videoResourceId: "res-03"
    },
    summary: "발로 바닥을 부드럽게 스쳐 지나가는 '스커프'와 무릎을 가볍게 들어 중심을 잡는 '히치' 기본 스텝입니다.",
    url: "",
    textBody: [
      "1. 스커프 (Scuff): 뒤꿈치 또는 발끝으로 바닥을 가볍게 스쳐 지나가며(쓱 긁으며) 리듬의 흐름을 이어갑니다.",
      "2. 히치 (Hitch): 스커프가 끝나면 무릎을 가볍게 들어 올려 한 발로 중심을 안정적으로 잡습니다.",
      "3. 연결 순서 (6종 베이직 챌린지): 바인 스텝 → 터치 → 스커프 → 히치 → 플릭 → 홉!",
      "팁: 동작을 크게 하기보다 정확한 박자에 맞추고, 상체와 어깨에 힘을 빼세요."
    ],
    source: "유튜브 채널 '학교체육진흥회' (라인댄스 2주제: 리듬에 몸을 맡겨 - 기본 스텝 챌린지)",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-30"
  },
  {
    id: "res-28",
    title: "[학교체육진흥회] 플릭(Flick) & 홉(Hop)",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "flick-hop",
    duration: "베이직 챌린지 · 2박자",
    stepMeta: {
      shortName: "플릭 & 홉 (Flick & Hop)",
      beats: 2,
      beatUnit: "2박자(뒤로 차올리기 → 가볍게 뛰기 1세트) = 1회",
      footOrder: "한 발 뒤로 경쾌하게 플릭(1박) → 지지발로 낮고 부드럽게 홉 착지(2박)",
      connectTip: "높이 뛰지 말고 낮게 착지해야 무릎에 무리가 없고 다음 스텝의 1박자를 정확히 밟을 수 있어요.",
      videoResourceId: "res-03"
    },
    summary: "발을 뒤로 경쾌하게 차올리는 '플릭'과 한 발로 가볍게 뛰어 이동하는 '홉' 마무리 스텝입니다.",
    url: "",
    textBody: [
      "1. 플릭 (Flick): 히치(무릎 들기) 직후 발을 뒤쪽으로 가볍게 차올려 경쾌한 강조점을 만듭니다.",
      "2. 홉 (Hop): 한 발로 바닥을 가볍게 톡 뛰어 이동하며 6가지 베이직 스텝을 마무리합니다.",
      "3. 안전 수칙: 무릎과 발목에 무리가 가지 않도록 높이 뛰지 말고 부드럽게 착지하세요.",
      "팁: 시선은 정면을 바라보고 '하나, 둘, 셋, 넷!' 구호를 외치면 균형이 훨씬 잘 잡혀요!"
    ],
    source: "유튜브 채널 '학교체육진흥회' (라인댄스 2주제: 리듬에 몸을 맡겨 - 기본 스텝 챌린지)",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-30"
  },
  {
    id: "res-29",
    title: "[학교체육진흥회] 핵심 스텝 실수 교정 & 90° 크루 챌린지",
    topic: "창작 아이디어",
    difficulty: 2,
    type: "text",
    diagramKey: "crew-sync",
    duration: "실수 교정 · 협동",
    summary: "바인·셔플·재즈 박스에서 자주 틀리는 실수를 바로잡고, 모둠원과 90도씩 방향을 바꾸며 호흡을 맞추는 가이드입니다.",
    url: "",
    textBody: [
      "① 바인 스텝 실수 교정: 발폭을 너무 넓히지 말고, 옆-옆-옆이 아닌 '옆 → 뒤 → 옆' 정석 순서를 지켜요.",
      "② 셔플 실수 교정: 뒤꿈치부터 딛으면 리듬이 끊겨요! 발끝(토)으로 시작해 가볍게 끌어오세요.",
      "③ 재즈 박스 실수 교정: 크로스-크로스 반복 금지! '크로스(앞) → 백(뒤) → 사이드(옆) → 모으기' 순서를 지켜요.",
      "④ 크루 챌린지 (루틴 싱크로): 짝이나 모둠원과 거울처럼 호흡을 맞추며 90도씩 방향 전환 → 4면 완주에 도전해요!",
      "⑤ 준비운동 팁: 목·어깨·골반 돌리기 → 상체 비틀기 → 팔 돌리기(또는 2인 짝 스트레칭)로 몸을 먼저 풀어요."
    ],
    source: "유튜브 채널 '학교체육진흥회' (라인댄스 2주제 & 3주제: 핵심 스텝 정복)",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-30"
  },
  {
    id: "res-01",
    title: "그레이프바인(Grapevine) 기본 스텝 익히기",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "grapevine",
    duration: "4박자 · 입문",
    stepMeta: {
      shortName: "그레이프바인 (Grapevine)",
      beats: 4,
      beatUnit: "4박자(옆-뒤교차-옆-터치 1방향 완료) = 1회",
      footOrder: "오른발 옆(1) → 왼발 뒤 교차(2) → 오른발 옆(3) → 왼발 옆 터치(4)",
      connectTip: "4박자 터치한 발에 체중을 싣지 않아야 바로 반대 방향 그레이프바인이나 다음 스텝으로 자연스럽게 연결돼요.",
      videoResourceId: "res-03"
    },
    summary: "옆으로 4박자 이동하며 발을 뒤로 교차하는 가장 대표적인 라인댄스 기본 스텝입니다.",
    url: "",
    textBody: [
      "1박자: 오른발을 오른쪽으로 한 걸음 벌립니다.",
      "2박자: 왼발을 오른발 뒤쪽으로 교차해 디딥니다.",
      "3박자: 오른발을 다시 오른쪽으로 한 걸음 벌립니다.",
      "4박자: 왼발을 오른발 옆에 붙이며 가볍게 터치(또는 박수)합니다.",
      "팁: 왼쪽으로 돌아올 때는 왼발부터 반대로 똑같이 4박자를 밟습니다."
    ],
    source: "초등 5학년 체육 표현활동 기본 스텝 가이드 (교사 재구성)",
    sourceUrl: "",
    addedDate: "2026-11-20"
  },
  {
    id: "res-02",
    title: "힐-토(Heel-Toe) 리듬 스텝",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "heel-toe",
    duration: "4박자 · 입문",
    stepMeta: {
      shortName: "힐-토 (Heel-Toe)",
      beats: 4,
      beatUnit: "4박자(뒤꿈치-발끝 찍기 1세트) = 1회",
      footOrder: "오른발 뒤꿈치 앞(1) → 발끝 뒤/옆(2) → 제자리·왼발 교대(3~4)",
      connectTip: "찍는 발에 체중이 실리면 다음 이동 스텝이 꼬여요. 지지발 무릎을 살짝 굽혀 탄력을 유지하세요.",
      videoResourceId: "res-03"
    },
    summary: "발뒤꿈치(Heel)와 발끝(Toe)을 번갈아 바닥에 찍으며 박자를 타는 경쾌한 스텝입니다.",
    url: "",
    textBody: [
      "1박자: 오른발 뒤꿈치를 앞쪽 바닥에 톡 찍습니다.",
      "2박자: 오른발 끝을 뒤쪽(또는 제자리 옆) 바닥에 톡 찍습니다.",
      "3~4박자: 오른발을 제자리에 두고, 같은 방법으로 왼발을 반복하거나 2번 연속 찍습니다.",
      "팁: 무릎을 살짝 굽혀 리듬을 타면 훨씬 자연스럽고 신나 보입니다."
    ],
    source: "초등 체육 표현 영역 기초 움직임 안내서 (교사 재구성)",
    sourceUrl: "",
    addedDate: "2026-11-21"
  },
  {
    id: "res-03",
    title: "[스파크 댄스] 전체 15곡 유튜브 재생목록",
    topic: "기본 스텝",
    difficulty: 1,
    type: "youtube",
    duration: "총 15곡 · 재생목록",
    summary: "첫 시간 강당 단체 연습 및 기본 동작 참고용 재생목록입니다. (Alunelul, 5-6-7-8, California Strut, Achy Breaky Heart, Cotton Eyed Joe, Mambo #5 등 15곡)",
    url: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    textBody: [],
    source: "유튜브 채널 '스포타임코리아' ([스파크 댄스] 15곡 재생목록)",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-30",
    title: "[스파크 댄스] 15곡 전체 목차 & 난이도별 가이드",
    topic: "완성 안무",
    difficulty: 1,
    type: "text",
    duration: "15곡 목차 · 참고용",
    summary: "스포타임코리아 [스파크 댄스] 재생목록 15곡의 제목·재생시간·특징을 한눈에 보고 우리 모둠에 맞는 곡을 골라 보세요.",
    url: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    textBody: [
      "1. SPARK Alunelul (3:08) — ★ 입문 · 원형/일렬로 함께 추기 좋은 전통 리듬",
      "2. SPARK 5-6-7-8 (2:53) — ★ 입문 · 신나는 카운트와 대표 기본 스텝",
      "3. SPARK California Strut (2:15) — ★ 입문 · 짧고 경쾌한 기본 이동 스텝",
      "4. SPARK Achy Breaky Heart (2:51) — ★ 입문 · 바인 스텝 중심의 대표 라인댄스",
      "5. SPARK Cotton Eyed Joe (3:00) — ★★ 보통 · 활기찬 템포의 인기 컨트리 라인댄스",
      "6. SPARK Whomp It Up (2:37) — ★★ 보통 · 짧고 신나는 리듬 챌린지",
      "7. SPARK Virginia Reel (4:20) — ★★ 보통 · 두 줄로 마주 보고 추는 협동 대형 댄스",
      "8. SPARK Scatter Square Dance 개인 (4:14) — ★★ 보통 · 개인 스퀘어 스텝 익히기",
      "9. SPARK Scatter Square Dance 파트너 (5:00) — ★★★ 도전 · 짝과 호흡을 맞추는 파트너 스퀘어",
      "10. SPARK Rocky Top (3:02) — ★★ 보통 · 경쾌한 컨트리 리듬 스텝",
      "11. SPARK Pata Pata (2:40) — ★ 입문 · 반복 리듬이 쉬워 초등학생에게 인기 만점!",
      "12. SPARK Mambo #5 (3:26) — ★★ 보통 · 친숙하고 신나는 맘보 리듬",
      "13. SPARK Louisiana Saturday Night (3:24) — ★★ 보통 · 빠른 템포의 신나는 스텝 연결",
      "14. SPARK Jekyll Island Stomp (3:02) — ★★ 보통 · 발구르기(스톰프) 포인트가 돋보이는 안무",
      "15. SPARK Irish Jig (4:27) — ★★★ 도전 · 빠른 발놀림과 체력이 필요한 도전 안무!"
    ],
    source: "유튜브 채널 '스포타임코리아' ([스파크 댄스] 재생목록 15곡 정리)",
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
    id: "res-16",
    title: "스텝 터치(Step Touch) · 가장 쉬운 좌우 스텝",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "step-touch",
    duration: "4박자 · 입문",
    stepMeta: {
      shortName: "스텝 터치 (Step Touch)",
      beats: 4,
      beatUnit: "4박자(오른쪽 2박 + 왼쪽 2박 왕복 1세트) = 1회",
      footOrder: "오른발 옆(1) → 왼발 붙이며 터치(2) → 왼발 옆(3) → 오른발 붙이며 터치(4)",
      connectTip: "가장 안정적인 연결 스텝이에요. 대형 이동 직전이나 어려운 스텝 사이에 넣으면 박자를 정리하기 좋아요.",
      videoResourceId: "res-03"
    },
    summary: "스파크 댄스 첫 시간에 가장 많이 쓰는 동작! 옆으로 한 걸음 딛고 반대쪽 발을 가볍게 붙이며 박자를 탑니다.",
    url: "",
    textBody: [
      "1박자: 오른발을 오른쪽으로 한 걸음 벌려 디딥니다.",
      "2박자: 왼발을 오른발 옆에 가볍게 붙이며 톡 터치(또는 손뼉)합니다.",
      "3박자: 왼발을 왼쪽으로 한 걸음 벌려 디딥니다.",
      "4박자: 오른발을 왼발 옆에 가볍게 붙이며 톡 터치합니다.",
      "팁: 팔을 가볍게 흔들거나 무릎을 살짝 굽혀 리듬을 타면 훨씬 신나 보입니다."
    ],
    source: "스포타임코리아 [스파크 댄스] 및 초등 5학년 라인댄스 기본 동작 재구성",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-17",
    title: "락 스텝(Rock Step) · 앞뒤 중심 이동",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "rock-step",
    duration: "4박자 · 입문",
    stepMeta: {
      shortName: "락 스텝 (Rock Step)",
      beats: 4,
      beatUnit: "4박자(앞 락·복귀 + 뒤 락·복귀 1세트) = 1회",
      footOrder: "오른발 앞 체중(1) → 왼발 복귀(2) → 오른발 뒤 체중(3) → 왼발 복귀(4)",
      connectTip: "앞뒤로 중심을 옮길 때 상체가 너무 숙여지지 않게 하면 바로 90°/180° 방향 전환으로 잇기 좋아요.",
      videoResourceId: "res-03"
    },
    summary: "한 발에 체중을 앞·뒤로 살짝 실었다가 반대발로 되돌아오는(Rock & Recover) 기본 리듬 스텝입니다.",
    url: "",
    textBody: [
      "1박자 (앞 락): 오른발을 앞으로 한 걸음 내딛으며 앞발에 체중을 싣습니다.",
      "2박자 (복귀): 왼발에 다시 체중을 옮기며 제자리로 돌아옵니다.",
      "3박자 (뒤 락): 오른발을 뒤로 한 걸음 빼며 뒷발에 체중을 싣습니다.",
      "4박자 (복귀): 왼발에 다시 체중을 옮기며 제자리로 돌아옵니다.",
      "팁: 그네를 타듯 몸의 중심이 앞뒤로 부드럽게 흔들리게 해 보세요."
    ],
    source: "스포타임코리아 [스파크 댄스] 및 초등 5학년 체육 표현활동 기본 스텝 재구성",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-18",
    title: "재즈 박스(Jazz Box) · 네모 그리기 스텝",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "jazz-box",
    duration: "4박자 · 보통",
    stepMeta: {
      shortName: "재즈 박스 (Jazz Box)",
      beats: 4,
      beatUnit: "4박자(앞교차-뒤-옆-모으기 네모 1회) = 1회",
      footOrder: "오른발 앞 교차(1) → 왼발 뒤(2) → 오른발 옆(3) → 왼발 모으기(4)",
      connectTip: "3박자(옆)에서 몸을 90도 돌리면 아주 깔끔한 '재즈 박스 90° 턴'으로 방향 전환과 바로 연결돼요!",
      videoResourceId: "res-03"
    },
    summary: "네 박자 동안 발자국으로 바닥에 사각형(네모)을 그리며 추는 라인댄스 대표 중급 스텝입니다.",
    url: "",
    textBody: [
      "1박자 (앞 교차): 오른발을 왼발 앞쪽으로 교차해 디딥니다.",
      "2박자 (뒤로): 왼발을 뒤쪽으로 한 걸음 뺍니다.",
      "3박자 (옆으로): 오른발을 오른쪽 옆으로 한 걸음 벌립니다.",
      "4박자 (모으기): 왼발을 오른발 옆(또는 약간 앞)에 모아 디딥니다.",
      "팁: '앞-뒤-옆-모으기' 구호를 외치며 천천히 밟으면 헷갈리지 않아요!"
    ],
    source: "스포타임코리아 [스파크 댄스] 및 초등 체육 라인댄스 핵심 스텝 가이드 재구성",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-31",
    title: "스톰프(Stomp) & 힐 스트럿(Heel Strut)",
    topic: "기본 스텝",
    difficulty: 1,
    type: "text",
    diagramKey: "stomp-strut",
    duration: "스파크 댄스 연계 · 4박자",
    stepMeta: {
      shortName: "스톰프 & 힐 스트럿 (Stomp & Heel Strut)",
      beats: 4,
      beatUnit: "4박자(스톰프 또는 힐 스트럿 2걸음 1세트) = 1회",
      footOrder: "발바닥 전체 힘차게 쿵(스톰프) 또는 뒤꿈치 앞(1)→발바닥 내림(2) 반복(힐 스트럿)",
      connectTip: "스톰프 후 체중을 남길지(Stomp) 떼고 이동할지(Stomp Up) 모둠원과 미리 약속해야 다음 발이 맞아요.",
      videoResourceId: "res-03"
    },
    summary: "발을 바닥에 힘차게 구르는 '스톰프'와 뒤꿈치부터 멋지게 걸어 나가는 '힐 스트럿' 기본 스텝입니다.",
    url: "",
    textBody: [
      "1. 스톰프 (Stomp): 발바닥 전체로 바닥을 힘차게 '쿵!' 구르며 강한 박자를 표현합니다. (Jekyll Island Stomp 활용)",
      "2. 힐 스트럿 (Heel Strut): 1박자에 발뒤꿈치를 앞으로 먼저 대고, 2박자에 발바닥을 내려놓으며 당당하게 전진합니다. (California Strut 활용)",
      "팁: 스톰프는 무릎에 무리가 가지 않게 리듬감 있게 구르고, 스트럿은 어깨를 살짝 흔들면 훨씬 멋집니다!"
    ],
    source: "스포타임코리아 [스파크 댄스] ('Jekyll Island Stomp', 'California Strut') 연계 재구성",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-32",
    title: "코스터 스텝(Coaster Step) · 뒤-모으고-앞",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "coaster-step",
    duration: "2박자(1-&-2) · 보통",
    stepMeta: {
      shortName: "코스터 스텝 (Coaster Step)",
      beats: 2,
      beatUnit: "2박자(1-&-2, 뒤-모으고-앞) = 1회",
      footOrder: "오른발 뒤(1) → 왼발 옆으로 모으기(&) → 오른발 앞(2)",
      connectTip: "뒤로 걷는 동작에서 앞으로 전진하는 스텝으로 방향을 매끄럽게 바꿀 때 연결 고리로 쓰기 딱 좋아요.",
      videoResourceId: "res-03"
    },
    summary: "뒤로 걷다가 앞으로 방향을 부드럽게 전환하는 핵심 스텝! 교과서 작품 '콘티넨털 폴카' 3단계에 꼭 쓰입니다.",
    url: "",
    textBody: [
      "1박자 (뒤): 오른발을 뒤쪽으로 한 걸음 내딛습니다.",
      "& 엇박자 (모으기): 왼발을 오른발 옆으로 빠르게 끌어와 모읍니다.",
      "2박자 (앞): 오른발을 다시 앞으로 한 걸음 내딛으며 전진 준비를 마칩니다.",
      "팁: '뒤-모-앞!(1-&-2)' 구호를 외치며 연습하면 콘티넨털 폴카 연결이 아주 매끄러워져요!"
    ],
    source: "초등 5학년 체육 교과서 ('콘티넨털 폴카') 및 라인댄스 핵심 스텝 가이드 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-33",
    title: "맘보 스텝(Mambo Step) · 신나는 3박 리듬",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "mambo-step",
    duration: "2박자(1-&-2) · 보통",
    stepMeta: {
      shortName: "맘보 스텝 (Mambo Step)",
      beats: 2,
      beatUnit: "2박자(1-&-2, 앞-복귀-모으기) = 1회",
      footOrder: "오른발 앞 체중(1) → 왼발 빠르게 복귀(&) → 오른발 제자리 모으기(2)",
      connectTip: "2박자에 오른발을 모으면서 체중을 확실히 딛어야 다음 3박자에 왼발로 바로 반대쪽 맘보를 이어갈 수 있어요.",
      videoResourceId: "res-03"
    },
    summary: "락 스텝의 업그레이드 버전! 앞·뒤·옆으로 체중을 빠르게 옮겼다 돌아오며 경쾌한 라틴 리듬을 탑니다.",
    url: "",
    textBody: [
      "1박자: 오른발을 앞으로 살짝 내딛으며 체중을 싣습니다.",
      "& 엇박자: 왼발로 빠르게 체중을 되돌립니다(제자리 복귀).",
      "2박자: 오른발을 왼발 옆 제자리로 모아 마무리합니다.",
      "팁: 'Mambo #5' 같은 신나는 음악에 맞춰 옆(사이드 맘보)이나 뒤(백 맘보)로 응용해 보세요!"
    ],
    source: "스포타임코리아 [스파크 댄스] ('Mambo #5') 및 초등 라인댄스 기본 스텝 재구성",
    sourceUrl: "https://www.youtube.com/watch?v=ebeLSC1LU0M&list=PLQsz0aeIB93ypxfytqvx7VSZvxquK3EdY",
    addedDate: "2026-11-30"
  },
  {
    id: "res-34",
    title: "[학교체육진흥회] 샤세(Chassé) · 옆으로 연속 이동",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "chasse-step",
    duration: "3주제 핵심 이동 · 2박자(1-&-2)",
    stepMeta: {
      shortName: "샤세 (Chassé · 옆 연속 이동)",
      beats: 2,
      beatUnit: "2박자(1-&-2, 옆-따라붙기-옆) = 1회",
      footOrder: "오른발 옆(1) → 왼발 빠르게 따라붙기(&) → 오른발 옆(2)",
      connectTip: "옆으로 이동하는 거리가 커지므로 대형을 바꿀 때 옆 친구와 간격을 먼저 확인하며 연결하세요.",
      videoResourceId: "res-03"
    },
    summary: "한 발을 옆으로 이동한 뒤 반대발이 따라붙으며 옆으로 미끄러지듯 연속 이동하는 스텝입니다. (셔플은 앞뒤, 샤세는 옆 이동!)",
    url: "",
    textBody: [
      "1박자: 오른발을 오른쪽 옆으로 가볍게 내딛습니다.",
      "& 엇박자: 왼발이 오른발 쪽으로 빠르게 따라붙습니다.",
      "2박자: 오른발을 다시 오른쪽 옆으로 내딛으며 연속 이동합니다.",
      "구분 팁: 학교체육진흥회 3주제 기준, 옆으로 따라붙으며 이동하면 '샤세(Chassé)', 앞으로 내딛고 끌어오면 '셔플(Shuffle)'로 구분해요!"
    ],
    source: "유튜브 채널 '학교체육진흥회' (라인댄스 3주제: 핵심 스텝 정복)",
    sourceUrl: "https://www.youtube.com/",
    addedDate: "2026-11-30"
  },
  {
    id: "res-19",
    title: "셔플 스텝(Shuffle) · 발끝으로 빠른 3걸음",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "shuffle",
    duration: "2박자(1-&-2) · 보통",
    stepMeta: {
      shortName: "셔플 스텝 (Shuffle)",
      beats: 2,
      beatUnit: "2박자(1-&-2, 앞-끌어오기-앞) = 1회",
      footOrder: "오른발 앞 발끝(1) → 왼발 뒤로 끌어오기(&) → 오른발 앞(2)",
      connectTip: "뒤꿈치부터 딛지 말고 발끝으로 가볍게 시작해야 다음 셔플이나 피벗 턴으로 매끄럽게 이어져요.",
      videoResourceId: "res-03"
    },
    summary: "한 발을 내딛고 뒤따르는 발을 빠르게 끌어오며 3걸음을 밟는 이동 스텝입니다. 뒤꿈치가 아닌 발끝(토)으로 시작하세요!",
    url: "",
    textBody: [
      "1박자 (Step): 오른발을 발끝(토)부터 가볍게 내딛습니다.",
      "& 엇박자 (Ball): 왼발을 오른발 뒤로 빠르게 끌어당겨 붙입니다.",
      "2박자 (Step): 오른발을 다시 가볍게 내딛으며 마무리합니다.",
      "3~&~4박자: 반대쪽(왼발-붙이고-왼발)도 똑같이 이어서 이동합니다.",
      "팁: 뒤꿈치부터 딛으면 리듬이 끊겨요! 발폭을 너무 넓히지 말고 '원-앤-투!' 구호에 맞춰 부드럽게 이동하세요."
    ],
    source: "유튜브 채널 '학교체육진흥회' (3주제) 및 초등 5학년 라인댄스 기본 스텝 가이드 재구성",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-20",
    title: "위브 스텝(Weave) · 앞뒤 교차 이동",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "weave",
    duration: "4~8박자 · 보통",
    stepMeta: {
      shortName: "위브 스텝 (Weave)",
      beats: 4,
      beatUnit: "4박자(옆-앞교차-옆-뒤교차 1세트) = 1회",
      footOrder: "오른발 옆(1) → 왼발 앞 교차(2) → 오른발 옆(3) → 왼발 뒤 교차(4)",
      connectTip: "그레이프바인보다 옆 이동 폭이 크니 모둠원 모두 보폭을 비슷하게 맞춰야 줄이 흐트러지지 않아요.",
      videoResourceId: "res-03"
    },
    summary: "그레이프바인에서 한 단계 업그레이드! 옆-앞교차-옆-뒤교차로 발을 엮으며 매끄럽게 옆으로 이동합니다.",
    url: "",
    textBody: [
      "1박자: 오른발을 오른쪽으로 한 걸음 벌립니다.",
      "2박자: 왼발을 오른발 앞쪽으로 교차해 디딥니다.",
      "3박자: 오른발을 다시 오른쪽으로 한 걸음 벌립니다.",
      "4박자: 왼발을 오른발 뒤쪽으로 교차해 디딥니다.",
      "팁: 그레이프바인은 뒤로만 교차하지만, 위브는 '앞 교차 → 뒤 교차'를 번갈아 밟아 훨씬 멋집니다!"
    ],
    source: "초등 5학년 체육 표현활동 라인댄스 기본 스텝 가이드 (교사 재구성)",
    sourceUrl: "",
    addedDate: "2026-11-30"
  },
  {
    id: "res-05",
    title: "브이 스텝(V-Step) & 피벗 턴(Pivot Turn)",
    topic: "기본 스텝",
    difficulty: 2,
    type: "text",
    diagramKey: "vstep-pivot",
    duration: "8박자 · 보통",
    stepMeta: {
      shortName: "브이 스텝 & 피벗 턴 (V-Step & Pivot Turn)",
      beats: 8,
      beatUnit: "브이 스텝 4박자 = 1회 / 피벗 턴 4박자 = 1회 (연결 8박자)",
      footOrder: "브이(오앞-왼앞-오뒤-왼뒤 4박) → 피벗(오른발 앞 딛고 두 발끝 축으로 180° 회전 4박)",
      connectTip: "피벗 턴을 할 때 고개를 먼저 돌리고 시선을 고정하면 어지럽지 않고 모든 모둠원이 같은 박자에 돌 수 있어요.",
      videoResourceId: "res-07"
    },
    summary: "알파벳 V자 모양으로 발을 벌렸다 모으고, 방향을 90도·180도 전환하는 중급 핵심 스텝입니다.",
    url: "",
    textBody: [
      "[브이 스텝 4박자] 1: 오른발 대각선 앞 → 2: 왼발 대각선 앞 → 3: 오른발 제자리 → 4: 왼발 제자리",
      "[피벗 턴 4박자] 1: 오른발을 앞으로 내딛기 → 2: 두 발끝을 축으로 왼쪽으로 180도 돌기 → 3~4: 반복하여 정면 복귀",
      "팁: 방향을 바꿀 때 고개를 먼저 돌리면 어지럽지 않고 동작이 깔끔해집니다."
    ],
    source: "초등 5학년 표현활동 스텝 카드 (교사 재구성)",
    sourceUrl: "",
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
    diagramKey: "routine-32",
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
    diagramKey: "rhythm-8",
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
  },
  {
    id: "res-35",
    title: "4명 모둠 추천 대형 변화 코스 (일자 → 지그재그 → 대각선 → 마름모)",
    topic: "창작 아이디어",
    difficulty: 1,
    type: "text",
    diagramKey: "formation-4",
    duration: "대형 가이드",
    summary: "4명 모둠(1·3·4·5모둠)이 가리는 사람 없이 입체감 있게 무대를 꾸미는 대표 대형 변화 4단계입니다.",
    url: "",
    textBody: [
      "① 일자 대형(1열): 시작 인사와 기본 스텝을 나란히 맞추며 깔끔하게 출발해요.",
      "② 2×2 지그재그(창문 대형): 앞줄 2명 사이 틈으로 뒷줄 2명이 보이게 살짝 어긋나 서면 4명 모두 잘 보여요.",
      "③ 대각선 대형(/): 무대를 비스듬히 가로질러 서면 일자보다 훨씬 역동적이고 입체감이 살아나요.",
      "④ 마름모 대형(◆): 앞 1명 · 양옆 2명 · 뒤 1명으로 모여 하이라이트 동작이나 엔딩 포즈를 멋지게 마무리해요!"
    ],
    source: "초등 체육 표현활동 소그룹 대형 구성 가이드 (교사 재구성)",
    sourceUrl: "",
    addedDate: "2026-12-03"
  },
  {
    id: "res-36",
    title: "5명 모둠 추천 대형 변화 코스 (V자 → 일자 → 2열 → 십자)",
    topic: "창작 아이디어",
    difficulty: 2,
    type: "text",
    diagramKey: "formation-5",
    duration: "대형 가이드",
    summary: "5명 모둠(2모둠)의 강점인 '센터(기준점)'를 살려 아이돌 무대처럼 연출하는 대형 변화 4단계입니다.",
    url: "",
    textBody: [
      "① V자 대형(센터 강조): 정중앙 1명이 앞 꼭짓점에 서고 양옆 2명씩 뒤로 펼쳐져 시선을 한 번에 집중시켜요.",
      "② 일자 대형(1열): V자에서 양옆 친구들이 앞으로 걸어 나와 5명이 한 줄로 넓게 펼쳐지며 시원한 느낌을 줘요.",
      "③ 2열 지그재그(앞 2 · 뒤 3): 앞줄 2명 사이 공간에 뒷줄 3명이 보이도록 서면 무대가 꽉 차 보여요.",
      "④ 십자(+) 대형: 센터를 중심으로 앞·뒤·좌·우 4방향으로 서서 회전하거나 다 함께 엔딩 포즈를 취해요!"
    ],
    source: "초등 체육 표현활동 소그룹 대형 구성 가이드 (교사 재구성)",
    sourceUrl: "",
    addedDate: "2026-12-03"
  },
  {
    id: "res-37",
    title: "부딪히지 않는 4가지 대형 이동 기술 (교차 · 회전 · 슬라이딩 · 파도타기)",
    topic: "창작 아이디어",
    difficulty: 2,
    type: "text",
    diagramKey: "formation-moves",
    duration: "창작 기술",
    summary: "모둠원끼리 엉키지 않고 박자에 맞춰 자연스럽게 자리를 바꾸는 4가지 실전 대형 이동 아이디어입니다.",
    url: "",
    textBody: [
      "① X자 교차 이동: 앞·뒷줄이나 양옆 친구가 대각선으로 엇갈리며 자리를 맞교대해요. (부딪히지 않게 눈을 맞추고 간격 유지!)",
      "② 시계바늘 회전(핀휠): 한쪽 끝 친구가 제자리에서 축이 되고, 바깥쪽 친구들은 보폭을 크게 걸어 줄 전체를 회전해요.",
      "③ 한 칸 슬라이딩: 한 줄에서 모두 옆으로 한 칸씩 이동하고, 맨 끝 친구는 뒤로 돌아 반대쪽 끝으로 이동해 자리를 순환해요.",
      "④ 파도타기 · 카논(Canon): 같은 동작을 동시에 하지 않고 1박자씩 차례대로(1→2→3→4→5) 이어서 하면 물결 같은 무대 효과가 나요!"
    ],
    source: "2022 개정 초등 체육 표현 영역 카논·대형 이동 기법 재구성",
    sourceUrl: "",
    addedDate: "2026-12-03"
  },
  {
    id: "res-38",
    title: "대형 바꿀 때 실수 줄이는 4가지 약속 (박자 · 걷기 · 기준점 · 거울)",
    topic: "창작 아이디어",
    difficulty: 1,
    type: "text",
    diagramKey: "formation-rules",
    duration: "연습 꿀팁",
    summary: "발표 날 우왕좌왕하지 않고 모든 모둠원이 안전하고 정확하게 대형을 바꾸기 위한 4가지 핵심 약속입니다.",
    url: "",
    textBody: [
      "1. 박자 약속: '1~4박자에 이동 완료, 5~8박자에 제자리 스텝'처럼 이동하는 박자를 숫자로 정확히 약속해요.",
      "2. 뛰지 않고 당당히 걷기: 허둥지둥 뛰면 넘어지거나 박자가 깨져요. 리듬에 맞춰 당당하게 걷는(Power Walk) 것이 훨씬 멋져요.",
      "3. 바닥 기준점 기억하기: 체육관 바닥의 선이나 콘을 기준점으로 삼아 '내가 설 자리'를 미리 눈으로 찍어 두세요.",
      "4. 거울로 겹침 확인하기: 목요일 '건강해짐' 전신 거울을 보며 앞사람 어깨 사이로 뒷사람 얼굴이 모두 보이는지 꼭 점검해요!"
    ],
    source: "5학년 체육 라인댄스 모둠 발표 지도안 (교사 자체 제작)",
    sourceUrl: "",
    addedDate: "2026-12-03"
  }
];
