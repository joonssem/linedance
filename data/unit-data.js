/**
 * ============================================================
 * [교사용] 단원 안내 · 모둠 구성 · 발표 관리 데이터 (data/unit-data.js)
 * ============================================================
 * 우리 반 모둠 구성, 차시별 흐름, 발표 순서 및 평가 기준을
 * 이곳에서 손쉽게 수정할 수 있습니다.
 */

window.LINEDANCE_UNIT = {
  classTitle: "5학년 체육 표현활동 · 라인댄스 프로젝트",
  notice: "5학년 2반 라인댄스 5개 모둠이 확정되었어요! [모둠 활동]에서 우리 모둠을 확인하고, 오늘 3차시 안무·대형 계획을 세워 보아요.",

  // 오늘의 수업 안내 (홈 화면 상단 강조 카드)
  todayLesson: {
    badge: "오늘의 활동 (3차시)",
    title: "확정 모둠 확인 & 역할 · 음악 · 32박자 안무·대형 계획",
    steps: [
      "1. [모둠 활동] 탭에서 확정된 우리 모둠원(출석번호)과 모둠장을 확인해요.",
      "2. 4가지 역할(리더 · 박자 · 동작 · 대형)을 나누고 우리 모둠 발표 곡을 토의해요.",
      "3. [자료실]의 기본 스텝과 4·5명 대형 변화 코스를 보며 32박자 안무를 계획해요.",
      "4. 모둠 연습실 메모장에 계획을 적고, 수업 끝에 체육 마무리 기록을 남겨요."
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
      title: "모둠 구성 & 안무 계획",
      sessions: "3차시",
      icon: "groups",
      status: "진행 중",
      goal: "확정된 5개 모둠을 중심으로 역할·발표 음악·32박자 안무와 대형을 계획합니다."
    },
    {
      step: 3,
      title: "모둠 연습 & 피드백",
      sessions: "4~5차시",
      icon: "sports_gymnastics",
      status: "예정",
      goal: "아이패드 자료와 8박자 카운터를 활용해 연습하고, 서로의 동작과 대형을 점검하며 완성도를 높입니다."
    },
    {
      step: 4,
      title: "모둠 발표 & 감상·평가",
      sessions: "6차시",
      icon: "celebration",
      status: "예정",
      goal: "자신감 있게 우리 모둠의 라인댄스를 발표하고, 다른 모둠의 무대를 응원하며 서로의 장점을 나눕니다."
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
      musicTitle: "음악 선정 전",
      musicUrl: "",
      musicSource: "",
      formation: "일렬 → V자",
      defaultSong: ""
    },
    {
      id: "group-2",
      name: "2모둠 (5명)",
      zone: "월: 체육관 구역 2 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "19번",
      members: ["19번", "1번", "3번", "18번", "21번"],
      musicTitle: "음악 선정 전",
      musicUrl: "",
      musicSource: "",
      formation: "V자 (센터 1명)",
      defaultSong: ""
    },
    {
      id: "group-3",
      name: "3모둠 (4명)",
      zone: "월: 체육관 구역 3 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "7번",
      members: ["7번", "5번", "6번", "9번"],
      musicTitle: "음악 선정 전",
      musicUrl: "",
      musicSource: "",
      formation: "2열 교차",
      defaultSong: ""
    },
    {
      id: "group-4",
      name: "4모둠 (4명)",
      zone: "월: 체육관 구역 4 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "8번",
      members: ["8번", "2번", "15번", "17번"],
      musicTitle: "음악 선정 전",
      musicUrl: "",
      musicSource: "",
      formation: "일렬 → 지그재그",
      defaultSong: ""
    },
    {
      id: "group-5",
      name: "5모둠 (4명)",
      zone: "월: 체육관 구역 5 / 목: 건강해짐(교실 2칸 · 양 끝 거울 교대)",
      leader: "20번",
      members: ["20번", "10번", "13번", "16번"],
      musicTitle: "음악 선정 전",
      musicUrl: "",
      musicSource: "",
      formation: "자유 대형",
      defaultSong: ""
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

  // 모둠별 연습 체크리스트 항목
  checklistItems: [
    "모둠원 4가지 역할(리더/박자/동작/대형)을 모두 정했어요.",
    "발표할 음악(선생님 확인 완료)을 선정했어요.",
    "기본 스텝 2가지 이상을 정확하게 익혔어요.",
    "우리 모둠만의 창작 동작(8박자)을 만들었어요.",
    "대형 변화(일렬 → V자 등)를 1번 이상 넣었어요.",
    "음악에 맞춰 처음부터 끝까지 멈추지 않고 연습했어요."
  ],

  // 3. 발표 & 평가 데이터 (5개 모둠 기준)
  presentation: {
    // [교사 설정] 발표 순서 (모둠 ID 순서만 바꾸면 발표 순서표 + 관찰 모둠 2개 배정이 자동 연동됩니다!)
    // - 각 모둠은 자기 차례와 발표 직전(준비 차례)·직후(정리 차례) 모둠을 피해 2개 모둠을 공정하게 관찰합니다.
    orderGroupIds: ["group-1", "group-2", "group-3", "group-4", "group-5"],
    order: [
      { order: 1, groupName: "1모둠 (4명)", song: "발표 전 확정", formation: "일렬 → V자" },
      { order: 2, groupName: "2모둠 (5명)", song: "발표 전 확정", formation: "V자 (센터 1명)" },
      { order: 3, groupName: "3모둠 (4명)", song: "발표 전 확정", formation: "2열 교차" },
      { order: 4, groupName: "4모둠 (4명)", song: "발표 전 확정", formation: "일렬 → 지그재그" },
      { order: 5, groupName: "5모둠 (4명)", song: "발표 전 확정", formation: "자유 대형" }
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
      { criterion: "동작의 정확성", desc: "기본 스텝과 창작 동작을 박자에 맞춰 정확하게 표현했나요?" },
      { criterion: "창의성 및 대형", desc: "모둠만의 개성 있는 동작이나 대형 변화가 잘 드러났나요?" },
      { criterion: "협동과 참여 태도", desc: "모든 모둠원이 소외되지 않고 서로 배려하며 즐겁게 참여했나요?" }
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
    practiceReflectionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfdKEmqlgMje83tF-E4YCDF9ppQSkEYsq-PgW5UnxXpkkjh6g/viewform?usp=sharing&ouid=107203502738425102450", // 체육 시간 마무리: 연습 기록 & 모둠 평가 구글 폼
    finalPresentationUrl: "https://docs.google.com/forms/d/e/1FAIpQLScx7HyVdPjt-TGf8QkNYbccSrjwPbb8QMYDHlakDC3gBwOs5w/viewform?usp=dialog"   // 최종 발표회: 관찰 2개 모둠 & 우리 모둠·자기 평가 구글 폼
  }
};
