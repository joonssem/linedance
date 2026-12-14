/**
 * ============================================================
 * [교사용] 단원 안내 · 모둠 구성 · 발표 관리 데이터 (data/unit-data.js)
 * ============================================================
 * 우리 반 모둠 구성, 차시별 흐름, 발표 순서 및 평가 기준을
 * 이곳에서 손쉽게 수정할 수 있습니다.
 */

window.LINEDANCE_UNIT = {
  classTitle: "5학년 체육 표현활동 · 라인댄스 프로젝트",
  notice: "12월 14일(월) 체육관 모둠 연습 진행! 12월 21일(월) 수행평가가 확정되었습니다. [평가·조건]과 '작품 구성 도구'에서 최소 필수 조건을 점검하며 연습해 보세요.",

  // 오늘의 수업 안내 (홈 화면 상단 강조 카드)
  todayLesson: {
    badge: "오늘의 활동 · 12월 14일(월) 체육관 모둠 연습 (수행평가 12/21 확정)",
    title: "필수 조건 점검 & 체육관 동선·대형 집중 연습",
    steps: [
      "1. [모둠 활동]의 '작품 구성 도구'에서 11개 최소 필수 조건을 점검하고, 표의 '가사 / 시작 신호' 칸에 동작이 시작되는 첫 소절이나 시간을 짧게 적어요.",
      "2. 모둠장이 4단계의 [선생님께 제출 코드 복사] 버튼을 눌러 선생님께 보내면, 선생님이 모둠원 모두에게 A4 종이 연습 시트를 출력해 나눠 줘요.",
      "3. 종이 연습 시트를 보며 음악 없이 천천히 발과 대형을 맞춘 뒤, 실제 발표 음악에 맞춰 처음부터 끝까지 이어서 연습해요.",
      "4. 아이패드로 연습 장면을 촬영해 발동작·표정·대형을 함께 확인하고 다음 시간(12/17) 보완할 점을 정리해요."
    ]
  },

  // 1. 수업 안내 - 전체 학습 여정 (4단계)
  stages: [
    {
      step: 1,
      title: "기본 스텝 익히기",
      sessions: "1~2차시",
      icon: "directions_walk",
      status: "완료",
      goal: "라인댄스의 특징을 알고 그레이프바인, 힐-토, 브이 스텝 등 기본 동작을 박자에 맞춰 익힙니다."
    },
    {
      step: 2,
      title: "모둠 편성 & 역할 나누기",
      sessions: "3차시",
      icon: "groups",
      status: "완료",
      goal: "모둠장 5명 선발 및 5개 모둠(총 21명) 편성을 마치고 기본 안무 방향을 토의합니다."
    },
    {
      step: 3,
      title: "모둠 작품 구성 & 체육관 본격 연습",
      sessions: "12월 14일(월) 진행 중",
      icon: "sports_gymnastics",
      status: "진행 중",
      goal: "작품 최소 필수 조건에 맞춰 안무를 구성하고, 음악 없이 천천히 → 실제 음악 연습 → 촬영 피드백으로 완성도를 높입니다."
    },
    {
      step: 4,
      title: "수행평가 발표 & 감상",
      sessions: "12월 21일(월) 확정",
      icon: "celebration",
      status: "예정",
      goal: "모둠별 작품을 자신감 있게 발표하고(개인별 수행 능력 중심 평가), 다른 모둠의 무대를 존중하며 감상합니다."
    }
  ],

  // 라인댄스 소개 텍스트 (출처 포함)
  aboutLineDance: {
    title: "라인댄스(Line Dance)란 무엇인가요?",
    points: [
      "여러 사람이 줄(Line)을 맞추어 서서 파트너 없이 음악에 맞춰 같은 동작을 반복하며 추는 춤입니다.",
      "신체 접촉 부담이 없고 기본 스텝을 익히면 누구나 즐겁게 참여할 수 있습니다.",
      "앞·오른쪽·뒤·왼쪽으로 방향을 바꾸며 추면 더욱 역동적이고 멋진 무대를 만들 수 있습니다."
    ],
    source: "2022 개정 초등학교 5~6학년군 체육 표현 영역 학습 개념 재구성"
  },

  // 확정 모둠장 현황 (5학년 2반)
  leaderSurvey: {
    completed: true,
    badge: "5-2반 모둠 확정",
    note: "5학년 2반 라인댄스 5개 모둠(4/5/4/4/4명, 총 21명)이 확정되었어요! 아래에서 내 모둠을 선택해 출석번호를 확인하고 안무 계획과 연습을 시작해 보세요.",
    applicants: ["1모둠 · 12번", "2모둠 · 19번", "3모둠 · 7번", "4모둠 · 8번", "5모둠 · 20번"]
  },

  // 요일별 모둠 수업 장소 및 공간 활용 안내
  practiceSpaces: [
    {
      id: "space-mon",
      day: "월요일 수업",
      name: "체육관",
      icon: "stadium",
      tone: "mint",
      summary: "넓은 체육관에서 5개 모둠이 충분한 간격을 두고 활동해요.",
      points: [
        "넓은 공간을 활용해 전체 동선과 대형 변화(일렬 → V자, 교차 등)를 연습해요.",
        "음악에 맞춰 처음부터 끝까지 멈추지 않고 발표 리허설을 진행하기 좋아요.",
        "옆 모둠과 부딪히지 않도록 배정된 구역을 지키며 안전하게 움직여요."
      ],
      hasMirrorDiagram: false
    },
    {
      id: "space-thu",
      day: "목요일 수업",
      name: "건강해짐",
      icon: "meeting_room",
      tone: "orange",
      summary: "교실 2개를 연결해 만든 공간으로, 양쪽 끝에 전신 거울이 있어요.",
      points: [
        "거울이 있는 양쪽 끝 공간은 5개 모둠이 돌아가면서 차례대로 사용해요.",
        "거울 차례가 왔을 때 발동작, 팔 각도, 시선과 표정, 모둠원 간 타이밍을 집중 점검해요.",
        "거울에 부딪히지 않도록 안전 거리를 유지하고, 차례를 기다릴 때는 가운데 공간에서 연습해요."
      ],
      rotationTip: "양 끝 전신 거울(2곳)은 모둠이 돌아가면서 공평하게 사용해요!",
      hasMirrorDiagram: true
    }
  ],

  // 2. 모둠 활동 - 우리 반 5개 모둠 구성 (4 / 5 / 4 / 4 / 4명, 총 21명)
  // [교사 입력 가이드]
  // - 공개 웹페이지이므로 개인정보 보호를 위해 학생 이름 대신 '출석번호'만 입력하세요. (예: ["1번", "5번", "12번", "18번"])
  // - name: 학생들이 정한 모둠 이름
  // - leader: 모둠장 출석번호 (모둠원 목록에 ★ 모둠장 배지로 강조 표시됨)
  // - musicTitle / musicUrl / musicSource: 모둠이 정한 음악 제목, 유튜브 링크, 출처
  // - 링크(musicUrl)를 입력하면 모둠 연습실과 발표 순서표에 [유튜브 음악 열기] 버튼이 자동으로 나타납니다.
  groups: [
    {
      id: "group-1",
      name: "1모둠 (4명)",
      zone: "월: 체육관 구역 1 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "12번",
      members: ["12번", "4번", "11번", "14번"],
      musicTitle: "My Name Is (D Billions)",
      musicUrl: "https://www.youtube.com/watch?v=pifBpLAun6U",
      musicSource: "YouTube · D Billions Kids Songs",
      musicBpm: 128,
      musicBpmNote: "빠르고 신나는 템포 · 처음엔 110 BPM으로 천천히 연습 추천",
      formation: "일렬 → V자",
      defaultSong: "My Name Is (D Billions)"
    },
    {
      id: "group-2",
      name: "2모둠 (5명)",
      zone: "월: 체육관 구역 2 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "19번",
      members: ["19번", "1번", "3번", "18번", "21번"],
      musicTitle: "소문의 낙원 (AKMU)",
      musicUrl: "https://www.youtube.com/watch?v=D54StAZFUrc",
      musicSource: "YouTube · AKMU (악뮤)",
      musicBpm: 110,
      musicBpmNote: "보통 빠르기 · 기본 스텝을 맞추기 좋은 템포",
      formation: "V자 (센터 1명)",
      defaultSong: "소문의 낙원 (AKMU)"
    },
    {
      id: "group-3",
      name: "3모둠 (4명)",
      zone: "월: 체육관 구역 3 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "7번",
      members: ["7번", "5번", "6번", "9번"],
      musicTitle: "Baby (Justin Bieber)",
      musicUrl: "https://www.youtube.com/watch?v=k5jBF8fATTA",
      musicSource: "YouTube · Justin Bieber - Baby [Lyrics/가사번역]",
      musicBpm: 130,
      musicBpmNote: "빠르고 신나는 템포 · 처음엔 110 BPM으로 천천히 연습 추천",
      formation: "2열 교차",
      defaultSong: "Baby (Justin Bieber)"
    },
    {
      id: "group-4",
      name: "4모둠 (4명)",
      zone: "월: 체육관 구역 4 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "8번",
      members: ["8번", "2번", "15번", "17번"],
      musicTitle: "To. X (태연)",
      musicUrl: "https://www.youtube.com/watch?v=Myz6pdW07O0",
      musicSource: "YouTube · 태연 (TAEYEON) - To. X [가사/Lyrics]",
      musicBpm: 97,
      musicBpmNote: "안정적인 보통 빠르기 · 기본 스텝과 대형 이동을 맞추기 좋은 템포",
      formation: "일렬 → 지그재그",
      defaultSong: "To. X (태연)"
    },
    {
      id: "group-5",
      name: "5모둠 (4명)",
      zone: "월: 체육관 구역 5 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "20번",
      members: ["20번", "10번", "13번", "16번"],
      musicTitle: "첫 눈 (EXO)",
      musicUrl: "https://www.youtube.com/watch?v=mHe3amVvtVo",
      musicSource: "YouTube · 웅키 (EXO)",
      musicBpm: 83,
      musicBpmNote: "느리고 포근한 템포 (원곡 더블타임 166 BPM · 춤 카운트 83 BPM)",
      formation: "자유 대형",
      defaultSong: "첫 눈 (EXO)"
    }
  ],

  // 모둠 역할 분담 안내 카드
  roles: [
    {
      icon: "record_voice_over",
      title: "리더 (진행)",
      desc: "모둠 토의를 이끌고 연습 시작·종료와 안전을 챙겨요."
    },
    {
      icon: "music_note",
      title: "박자·음악 담당",
      desc: "음악을 재생하고 '5, 6, 7, 8!' 구호로 박자를 맞춰요."
    },
    {
      icon: "accessibility_new",
      title: "동작 점검 담당",
      desc: "영상 자료를 확인하며 어려운 스텝을 천천히 알려줘요."
    },
    {
      icon: "grid_view",
      title: "대형·동선 담당",
      desc: "일렬, V자, 교차 등 우리 모둠의 자리와 이동을 정리해요."
    }
  ],

  // 모둠별 연습 체크리스트 항목 (최소 필수 조건 반영)
  checklistItems: [
    "실제 춤을 추는 시간이 최소 2분 이상(권장 2~3분)이고, 기본 안무 구간을 2회 이상 반복해요.",
    "서로 다른 기본 스텝 5가지 이상을 고르고, 각 스텝을 완전한 단위로 2회 이상 연습했어요.",
    "서로 다른 응용 동작 2가지 이상을 기본 스텝과 박자가 무너지지 않게 넣었어요.",
    "방향 전환(90°·180° 등)을 2회 이상 같은 박자에 맞추어 연습했어요.",
    "시작 포함 서로 다른 대형 3가지 이상, 대형 변화 2회 이상을 멈추지 않고 이동해요.",
    "우리 모둠만의 시작 동작과 마무리 동작을 만들고, 모든 모둠원이 끝까지 함께 참여해요."
  ],

  // 3. 발표 & 평가 데이터 (5개 모둠 기준)
  presentation: {
    // [교사 설정] 발표 순서 (모둠 ID 순서만 바꾸면 발표 순서표 + 관찰 모둠 2개 배정이 자동 연동됩니다!)
    // - 각 모둠은 자기 차례와 발표 직전(준비 차례)·직후(정리 차례) 모둠을 피해 2개 모둠을 공정하게 관찰합니다.
    orderGroupIds: ["group-1", "group-2", "group-3", "group-4", "group-5"],
    order: [
      { order: 1, groupName: "1모둠 (4명)", song: "My Name Is (D Billions)", formation: "일렬 → V자" },
      { order: 2, groupName: "2모둠 (5명)", song: "소문의 낙원 (AKMU)", formation: "V자 (센터 1명)" },
      { order: 3, groupName: "3모둠 (4명)", song: "Baby (Justin Bieber)", formation: "2열 교차" },
      { order: 4, groupName: "4모둠 (4명)", song: "To. X (태연)", formation: "일렬 → 지그재그" },
      { order: 5, groupName: "5모둠 (4명)", song: "첫 눈 (EXO)", formation: "자유 대형" }
    ],
    formations: [
      {
        name: "기본 일렬 (1 Line)",
        diagram: "●   ●   ●   ●",
        tip: "가장 기본 대형! 옆 친구와 팔을 벌려 부딪히지 않게 간격을 맞춰요."
      },
      {
        name: "브이 대형 (V-Shape)",
        diagram: "●           ●\n    ●   ●",
        tip: "가운데 친구가 돋보이고 입체감이 살아나는 인기 대형이에요."
      },
      {
        name: "2열 지그재그 (2 Lines)",
        diagram: "  ●       ●\n●       ●",
        tip: "뒷줄 친구가 앞줄 친구 사이로 보이도록 서면 모두가 잘 보여요."
      }
    ],
    etiquette: [
      "발표 모둠이 무대에 설 때 큰 박수로 응원해 줍니다.",
      "동작을 실수해도 웃거나 놀리지 않고 끝까지 격려합니다.",
      "다른 모둠의 좋은 동작이나 대형 아이디어를 눈여겨봅니다.",
      "발표할 때는 밝은 표정으로 정면을 바라보며 자신 있게 춥니다."
    ],
    rubric: [
      { criterion: "기본 동작 (30점)", desc: "스텝 정확성(10점), 박자(10점), 방향 전환(10점) — 가장 비중이 큰 핵심 영역이에요!" },
      { criterion: "응용 동작 (20점)", desc: "다양한 동작 활용(10점), 자연스러운 연결(10점)" },
      { criterion: "작품 구성 (20점)", desc: "동작 순서와 대형(10점), 음악 및 모둠원과의 조화(10점)" },
      { criterion: "표현 능력 (20점)", desc: "자연스럽고 분명한 움직임(10점), 자신감 있는 표현(10점)" },
      { criterion: "발표 및 감상 (10점)", desc: "발표 참여(5점), 다른 모둠 존중(5점)" }
    ],
    // 다른 모둠 상호 평가(동료 평가) 예시 항목
    peerEvaluationItems: [
      { id: "rhythm", label: "동작과 박자", desc: "음악 박자에 맞춰 동작을 정확하게 표현했나요?" },
      { id: "teamwork", label: "모둠 협동심", desc: "모둠원 모두가 소외되지 않고 함께 어울려 추었나요?" },
      { id: "creativity", label: "대형·창작 아이디어", desc: "대형 변화나 모둠만의 창작 동작이 멋졌나요?" },
      { id: "attitude", label: "자신감과 표정", desc: "밝은 표정과 당당한 태도로 즐겁게 발표했나요?" }
    ],
    // 최종 발표 시 관찰 모둠 2개는 위의 presentation.orderGroupIds(발표 순서)에 따라 자동 계산됩니다.
    // (각 모둠의 발표 직전·직후 순서를 피하고, 모든 모둠이 정확히 2회씩 관찰되도록 공정 배정)
    // ※ 필요 시 아래 observationPairs에 직접 지정하면 수동 배정이 우선 적용됩니다.
    observationPairs: null
  },

  // 4. 매 차시 연습 마무리 점검 항목 (자기 발전 & 모둠 내 참여 점검)
  practiceEvalItems: [
    { id: "myFocus", label: "나의 연습 집중도", desc: "오늘 수업 시간 동안 끝까지 성실하게 연습했나요?" },
    { id: "groupCoop", label: "모둠 내 협동·참여", desc: "우리 모둠원 모두가 나태해지지 않고 서로 도우며 참여했나요?" },
    { id: "goalCheck", label: "오늘 목표 달성", desc: "오늘 정한 동작이나 박자 맞추기 목표에 가까워졌나요?" }
  ],

  // 5. [교사 설정] 구글 Forms 설문 링크
  // 구글 폼을 만든 뒤 아래 주소("")에 붙여넣으면 제출 버튼이 바로 연결됩니다.
  forms: {
    practiceReflectionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdKEmqlgMje83tF-E4YCDF9ppQSkEYsq-PgW5UnxXpkkjh6g/viewform", // 체육 시간 마무리: 연습 기록 & 모둠 평가 구글 폼
    finalPresentationUrl: "https://docs.google.com/forms/d/e/1FAIpQLScx7HyVdPjt-TGf8QkNYbccSrjwPbb8QMYDHlakDC3gBwOs5w/viewform"   // 최종 발표회: 관찰 2개 모둠 & 우리 모둠·자기 평가 구글 폼
  },

  // 6. 수행평가 기준 및 학교 평가계획서 안내
  assessment: {
    schedule: "12월 21일(월) 수행평가 실시 확정 (체육관)",
    individualNotice: "모둠별로 작품을 발표하지만, 수행평가는 학생 한 명 한 명의 '개인별 수행 능력'을 중심으로 평가합니다.",
    classRuleNote: "아래 100점 배점과 작품 최소 필수 조건은 학교 평가계획서를 바탕으로 우리 5학년 2반 수업 운영을 위해 구체화한 기준입니다.",
    schoolPlan: {
      unit: "체육 3. 표현",
      method: "실기 평가",
      element: "세계 여러 나라 민속 무용의 기본 움직임을 익히고 작품으로 구성하여 발표하기",
      standards: [
        "[6체03-02] 스포츠 표현에서 움직임 기술을 응용한 기본 동작을 파악하고 표현한다.",
        "[6체03-03] 스포츠 표현의 기본 동작을 다양하게 구성하여 발표하고 감상한다.",
        "[6체03-08] 다양한 표현 활동 유형을 수용하고, 움직임 표현의 아름다움을 추구한다."
      ],
      levels: [
        { grade: "상", desc: "기본 움직임과 응용 동작을 정확하게 익히고 다양한 동작을 자연스럽게 활용하여 주제에 어울리는 작품을 구성하고 자신감 있게 표현한다." },
        { grade: "중", desc: "기본 움직임과 응용 동작을 익히고 다양한 동작을 활용하여 주제에 맞는 작품을 구성하고 표현한다." },
        { grade: "하", desc: "기본 움직임을 살펴보고 간단한 동작을 따라 한다." }
      ]
    },
    scoring: [
      {
        id: "basic",
        name: "기본 동작",
        points: 30,
        highlight: true,
        color: "primary",
        details: [
          { label: "스텝 정확성", pts: 10 },
          { label: "박자", pts: 10 },
          { label: "방향 전환", pts: 10 }
        ],
        tip: "가장 배점이 커요! 어려운 동작보다 정확한 스텝·박자·방향 전환이 핵심입니다."
      },
      {
        id: "applied",
        name: "응용 동작",
        points: 20,
        highlight: false,
        color: "accent",
        details: [
          { label: "다양한 동작 활용", pts: 10 },
          { label: "자연스러운 연결", pts: 10 }
        ],
        tip: "손·팔 움직임, 높낮이 변화 등을 기본 스텝과 어울리게 연결해요."
      },
      {
        id: "composition",
        name: "작품 구성",
        points: 20,
        highlight: false,
        color: "teal",
        details: [
          { label: "동작 순서와 대형", pts: 10 },
          { label: "음악 및 모둠원과의 조화", pts: 10 }
        ],
        tip: "3가지 이상 대형과 2회 이상 대형 변화, 모둠원과의 호흡을 맞춰요."
      },
      {
        id: "expression",
        name: "표현 능력",
        points: 20,
        highlight: false,
        color: "amber",
        details: [
          { label: "자연스럽고 분명한 움직임", pts: 10 },
          { label: "자신감 있는 표현", pts: 10 }
        ],
        tip: "시선은 정면, 표정은 밝게! 동작을 크고 분명하게 보여 주세요."
      },
      {
        id: "presentation",
        name: "발표 및 감상",
        points: 10,
        highlight: false,
        color: "slate",
        details: [
          { label: "발표 참여", pts: 5 },
          { label: "다른 모둠 존중", pts: 5 }
        ],
        tip: "끝까지 성실히 발표하고, 다른 모둠의 무대도 박수로 응원해요."
      }
    ]
  },

  // 7. 작품 제작 최소 필수 조건 (6대 영역)
  minimumRequirements: [
    {
      id: "req-music",
      icon: "schedule",
      title: "음악 및 작품 길이",
      bigHeadline: "실제 춤 2분 이상 · 기본 안무 2회 반복",
      shortRule: "실제 춤 2분 이상 (권장 2~3분), 기본 안무 2회↑ 반복",
      details: [
        "실제 춤을 추는 시간은 최소 2분 이상으로 합니다. (권장 작품 길이: 2분~3분)",
        "한 곡 전체를 사용하거나 필요한 부분을 편집할 수 있습니다.",
        "음악의 도입부, 정지 상태, 불필요하게 기다리는 시간으로 작품 길이만 늘리지 않습니다.",
        "음악에 맞추어 시작부터 마무리까지 움직임이 이어져야 합니다.",
        "기본 안무 구간을 최소 2회 반복합니다. (음악 전체를 여러 번 반복할 필요는 없어요.)"
      ]
    },
    {
      id: "req-steps",
      icon: "directions_walk",
      title: "기본 스텝",
      bigHeadline: "서로 다른 5가지 이상 · 각 2회 이상",
      shortRule: "기본 스텝 5종 이상, 각 완전한 동작 단위로 2회↑",
      details: [
        "자료실에 소개된 서로 다른 기본 스텝 5가지 이상을 활용합니다.",
        "선택한 기본 스텝은 작품에서 각각 최소 2회 이상 수행합니다.",
        "단순히 발을 한 번 움직이는 것을 1회로 계산하지 않고, 각 스텝의 완전한 동작 단위(예: 2박자/4박자 1세트)를 기준으로 계산합니다.",
        "어려운 스텝보다 모든 모둠원이 정확하게 수행할 수 있는 스텝을 선택합니다."
      ],
      linkAction: { label: "자료실 기본 스텝 보러가기", tab: "resources", topic: "기본 스텝" }
    },
    {
      id: "req-applied",
      icon: "auto_awesome",
      title: "응용 동작",
      bigHeadline: "서로 다른 2가지 이상 포함",
      shortRule: "응용 동작 2종 이상 (손·팔·방향·높낮이 등)",
      details: [
        "서로 다른 응용 동작을 최소 2가지 이상 포함합니다.",
        "손과 팔 움직임, 몸의 방향, 높낮이 변화 등을 자유롭게 활용할 수 있습니다.",
        "기본 스텝에 어울리는 응용 동작을 구성합니다.",
        "응용 동작 때문에 기본 스텝의 정확성과 음악의 박자가 무너지지 않도록 주의합니다."
      ]
    },
    {
      id: "req-turn",
      icon: "rotate_right",
      title: "방향 전환",
      bigHeadline: "최소 2회 이상 (90° · 180° 등)",
      shortRule: "방향 전환 2회 이상, 같은 박자에 맞추기",
      details: [
        "작품에서 방향 전환을 최소 2회 이상 수행합니다.",
        "90도, 180도 등의 전환을 작품 흐름에 적절하게 활용합니다.",
        "모든 모둠원이 가능한 한 같은 박자에 방향을 바꾸도록 연습합니다.",
        "제자리에서 몸 방향만 바꾸는 '방향 전환'과 자리를 이동하는 '대형 변화'를 구분해 구성합니다."
      ]
    },
    {
      id: "req-formation",
      icon: "grid_view",
      title: "대형 변화",
      bigHeadline: "대형 3가지 이상 · 이동 2회 이상",
      shortRule: "시작 포함 서로 다른 대형 3종↑, 이동 2회↑",
      details: [
        "시작 대형을 포함하여 서로 다른 대형을 최소 3가지 이상 사용합니다.",
        "서로 다른 대형으로 자리를 이동하는 대형 변화가 최소 2회 이상 있어야 합니다.",
        "단순히 제자리에서 방향만 바꾸는 것은 대형 변화로 인정하지 않습니다.",
        "대형을 바꿀 때 음악을 멈추지 않고, 이동 자체도 안무의 일부로 자연스럽게 표현합니다.",
        "친구와 부딪히지 않도록 충분한 간격을 유지합니다."
      ],
      linkAction: { label: "4인·5인 대형 자료 보러가기", tab: "resources", topic: "창작 아이디어" }
    },
    {
      id: "req-start-end",
      icon: "diversity_3",
      title: "시작과 마무리",
      bigHeadline: "시작·마무리 동작 + 전원 참여",
      shortRule: "모둠만의 시작·마무리 동작, 처음부터 끝까지 전원 참여",
      details: [
        "모둠원 모두가 함께 시작합니다.",
        "우리 모둠만의 시작 동작과 마무리 동작을 각각 구성합니다.",
        "모든 모둠원이 작품에 처음부터 끝까지 함께 참여합니다.",
        "춤을 어려워하는 친구를 배제하지 않고 서로 도와 완성합니다."
      ]
    }
  ],

  // 8. 4인 모둠 vs 5인 모둠 대형 변화 상세 가이드 (기존 자료실 res-35~38 연결)
  formationGuides: {
    group4: {
      title: "4인 모둠 추천 대형 (1 · 3 · 4 · 5모둠)",
      resourceId: "res-35",
      items: [
        {
          name: "1. 기본 일자 대형 (1열)",
          facing: "정면(앞)",
          positions: [
            { id: "1", x: 20, y: 55, dir: "up" },
            { id: "2", x: 40, y: 55, dir: "up" },
            { id: "3", x: 60, y: 55, dir: "up" },
            { id: "4", x: 80, y: 55, dir: "up" }
          ],
          moveHow: "2번·4번 친구가 4박자 동안 뒤로 두 걸음 물러나면 바로 2×2 지그재그 대형으로 바꿀 수 있어요.",
          safety: "팔을 양옆으로 벌렸을 때 옆 친구 손끝이 닿지 않도록 한 팔 반 간격을 유지해요."
        },
        {
          name: "2. 2×2 지그재그 (창문 대형)",
          facing: "정면(앞) 또는 90° 측면",
          positions: [
            { id: "1", x: 30, y: 34, dir: "up" },
            { id: "3", x: 70, y: 34, dir: "up" },
            { id: "2", x: 20, y: 72, dir: "up" },
            { id: "4", x: 60, y: 72, dir: "up" }
          ],
          moveHow: "앞줄·뒷줄이 대각선으로 4박자 걸어 이동하면 대각선(/) 대형이나 앞뒤 자리 교체가 깔끔해요.",
          safety: "앞뒤 줄이 교차할 때는 '앞사람은 오른쪽, 뒷사람은 왼쪽'처럼 통과 방향을 미리 약속해요."
        },
        {
          name: "3. 대각선 대형 (/)",
          facing: "정면 또는 대각선 앞",
          positions: [
            { id: "1", x: 22, y: 24, dir: "up" },
            { id: "2", x: 41, y: 44, dir: "up" },
            { id: "3", x: 59, y: 64, dir: "up" },
            { id: "4", x: 78, y: 84, dir: "up" }
          ],
          moveHow: "가운데 2·3번이 양옆으로 벌리고 1번이 앞 중앙, 4번이 뒤 중앙으로 모이면 마름모 대형 완성!",
          safety: "대각선으로 설 때 앞친구 뒤통수에 가리지 않게 살짝 비켜서 시야를 확보해요."
        },
        {
          name: "4. 마름모 대형 (◆)",
          facing: "정면(엔딩 포즈 추천)",
          positions: [
            { id: "1", x: 50, y: 22, dir: "up" },
            { id: "2", x: 25, y: 54, dir: "up" },
            { id: "3", x: 75, y: 54, dir: "up" },
            { id: "4", x: 50, y: 84, dir: "up" }
          ],
          moveHow: "마무리 8박자에 1번은 앉고 2·3번은 중립, 4번은 팔을 높이 드는 높낮이 엔딩 포즈로 연결해 보세요.",
          safety: "중앙으로 모일 때 뛰지 말고 4박자에 맞춰 보폭을 줄이며 안전하게 자리를 잡아요."
        }
      ]
    },
    group5: {
      title: "5인 모둠 추천 대형 (2모둠 · 센터 활용)",
      resourceId: "res-36",
      items: [
        {
          name: "1. 브이(V) 대형 (센터 강조)",
          facing: "정면(앞)",
          positions: [
            { id: "C", x: 50, y: 26, dir: "up", isCenter: true },
            { id: "2", x: 32, y: 52, dir: "up" },
            { id: "3", x: 68, y: 52, dir: "up" },
            { id: "1", x: 16, y: 78, dir: "up" },
            { id: "4", x: 84, y: 78, dir: "up" }
          ],
          moveHow: "양옆 4명이 4박자 동안 앞으로 나란히 걸어 나오면 시원한 1열 일자 대형으로 바로 연결돼요.",
          safety: "센터(C) 친구가 기준점이므로 양옆 친구들은 센터 어깨선을 보고 좌우 대칭 간격을 맞춰요."
        },
        {
          name: "2. 기본 일자 대형 (1열)",
          facing: "정면(앞) 또는 180° 전환",
          positions: [
            { id: "1", x: 14, y: 55, dir: "up" },
            { id: "2", x: 32, y: 55, dir: "up" },
            { id: "C", x: 50, y: 55, dir: "up", isCenter: true },
            { id: "3", x: 68, y: 55, dir: "up" },
            { id: "4", x: 86, y: 55, dir: "up" }
          ],
          moveHow: "1·C·4번이 뒤로 2걸음, 2·3번이 앞으로 1걸음 이동하면 2열 지그재그(앞 2 · 뒤 3) 대형이 돼요.",
          safety: "5명이 한 줄로 설 때는 좌우 폭이 넓어지니 체육관 구역 선을 넘지 않도록 간격을 조절해요."
        },
        {
          name: "3. 2열 지그재그 (앞 2 · 뒤 3)",
          facing: "정면(앞)",
          positions: [
            { id: "2", x: 35, y: 34, dir: "up" },
            { id: "3", x: 65, y: 34, dir: "up" },
            { id: "1", x: 18, y: 72, dir: "up" },
            { id: "C", x: 50, y: 72, dir: "up", isCenter: true },
            { id: "4", x: 82, y: 72, dir: "up" }
          ],
          moveHow: "C가 한가운데로 전진하고 2·3번이 좌우, 1번이 앞, 4번이 뒤로 자리 잡으면 십자(+) 대형 완성!",
          safety: "뒷줄 가운데(C)가 앞줄 두 친구 사이 창문으로 정면이 보이는지 거울·영상으로 꼭 확인해요."
        },
        {
          name: "4. 십자(+) / 다이아몬드 대형",
          facing: "정면 또는 90° 순차 회전",
          positions: [
            { id: "1", x: 50, y: 20, dir: "up" },
            { id: "2", x: 22, y: 52, dir: "up" },
            { id: "C", x: 50, y: 52, dir: "up", isCenter: true },
            { id: "3", x: 78, y: 52, dir: "up" },
            { id: "4", x: 50, y: 84, dir: "up" }
          ],
          moveHow: "센터(C)를 축으로 바깥쪽 4명이 시계방향으로 4박자 이동하면 입체적인 회전 효과를 줄 수 있어요.",
          safety: "가운데 센터(C)와 바깥쪽 친구들이 최소 한 걸음 이상 거리를 두어 팔이 부딪히지 않게 해요."
        }
      ]
    }
  },

  // 9. 모둠별 연습 방법 10단계
  practiceSteps10: [
    "기본 스텝 선택하기 (모둠원 모두가 정확하게 출 수 있는 5가지 이상)",
    "모든 모둠원이 기본 스텝 익히기",
    "동작 순서와 반복 횟수 결정하기",
    "음악의 박자에 맞추기",
    "응용 동작 구성하기 (손·팔·방향·높낮이 등 2가지 이상)",
    "방향 전환과 대형 변화 연습하기 (방향 2회↑ · 대형 3종↑ · 이동 2회↑)",
    "시작부터 마무리까지 끊기지 않게 연결하기",
    "아이패드로 연습 모습 촬영하기",
    "모둠원끼리 영상을 확인하고 고칠 점 개선하기",
    "작품 필수 조건 최종 점검하기"
  ],

  // 10. 모둠장의 역할과 활동 약속
  leaderAndPromises: {
    leaderIntro: "모둠장은 친구에게 명령하는 사람이 아니라, 모든 모둠원이 함께 작품을 완성하도록 돕는 사람입니다.",
    leaderRoles: [
      "모둠원 모두의 의견 듣기",
      "연습 순서 조정하기",
      "어려워하는 친구에게 동작 알려 주기",
      "모든 모둠원의 참여 확인하기",
      "연습 목표와 진행 상황 점검하기"
    ],
    memberPromises: [
      "친구의 실수를 놀리지 않기",
      "동작을 어려워하는 친구 기다려 주기",
      "다른 친구의 의견 존중하기",
      "연습 중 장난치거나 활동을 방해하지 않기",
      "실수하더라도 멈추지 않고 다음 동작부터 이어가기",
      "모둠원 모두가 함께 작품 완성하기"
    ]
  }
};
