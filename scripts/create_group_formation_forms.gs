/**
 * =============================================================================
 * 2026학년도 초등 5학년 2반 라인댄스 모둠 구성용 Google Forms & Sheets 자동 생성 스크립트
 * =============================================================================
 * [기능 요약]
 * 1. 설문 A (모둠장 희망 조사) Google Forms 생성
 * 2. 설문 B (일반 모둠원 희망 조사) Google Forms 생성
 * 3. 응답 관리 및 분석용 Google Sheets 1개 생성 (6개 시트 자동 구성)
 *    - 모둠장 설문 응답 / 일반 모둠원 설문 응답 / 학생 명단
 *    - 모둠장별 희망 현황 / 학생별 희망 현황 / 최종 모둠 편성
 * 4. 재실행 시 파일·설문 중복 생성 방지 (ScriptProperties 활용)
 * 5. 응답 데이터 분석 함수(analyzeSurveyResponses) 및 최종 모둠 점검 함수(updateFinalGroupSummary) 제공
 *
 * [실행 순서]
 * 1. 아래 CONFIG 영역에서 학생 이름과 모둠장 출석번호(LEADER_NUMBERS)를 확인·수정합니다.
 * 2. 상단 함수 목록에서 'setupLineDanceGroupSurvey'를 선택하고 [실행]합니다.
 * 3. 실행 로그에 출력된 2개의 학생 배포용 설문 링크와 스프레드시트 링크를 확인합니다.
 * 4. 학생 응답이 모이면 'analyzeSurveyResponses'를 실행해 현황 시트를 자동 업데이트합니다.
 * 5. '최종 모둠 편성' 시트에서 교사가 직접 모둠을 조정한 뒤 'updateFinalGroupSummary'를 실행해
 *    희망 반영 현황 및 배치 조건을 점검합니다.
 * =============================================================================
 */

// =============================================================================
// 1. 교사 설정 영역 (CONFIG) — 실제 학급 정보에 맞게 수정하세요
// =============================================================================
const CONFIG = {
  SCHOOL_YEAR: 2026,
  GRADE: 5,
  CLASS_NUMBER: 2,

  // 설문 및 스프레드시트 제목
  LEADER_FORM_TITLE: '5학년 2반 라인댄스 모둠장 희망 조사',
  MEMBER_FORM_TITLE: '5학년 2반 라인댄스 모둠원 희망 조사',
  SPREADSHEET_TITLE: '2026학년도 5학년 2반 라인댄스 모둠 희망 조사',

  // 예상 학급 규모 (검증용)
  EXPECTED_TOTAL_STUDENTS: 21,
  EXPECTED_LEADER_COUNT: 5,

  // 모둠장 5명의 출석번호 (남학생 2명: 12, 19 / 여학생 3명: 7, 8, 20)
  // ※ 모둠장 번호만 수정하면 일반 모둠원 16명은 자동으로 분리됩니다.
  LEADER_NUMBERS: [7, 8, 12, 19, 20],

  // 전체 학생 명단 (출석번호, 이름, 성별)
  // ※ 실제 사용 시 name 값을 학급 학생 실명으로 수정하세요.
  // 남학생(9명): 1, 3, 4, 11, 12, 14, 18, 19, 21
  // 여학생(12명): 2, 5, 6, 7, 8, 9, 10, 13, 15, 16, 17, 20
  STUDENTS: [
    { number: 1, name: '학생01', gender: '남' },
    { number: 2, name: '학생02', gender: '여' },
    { number: 3, name: '학생03', gender: '남' },
    { number: 4, name: '학생04', gender: '남' },
    { number: 5, name: '학생05', gender: '여' },
    { number: 6, name: '학생06', gender: '여' },
    { number: 7, name: '학생07', gender: '여' },
    { number: 8, name: '학생08', gender: '여' },
    { number: 9, name: '학생09', gender: '여' },
    { number: 10, name: '학생10', gender: '여' },
    { number: 11, name: '학생11', gender: '남' },
    { number: 12, name: '학생12', gender: '남' },
    { number: 13, name: '학생13', gender: '여' },
    { number: 14, name: '학생14', gender: '남' },
    { number: 15, name: '학생15', gender: '여' },
    { number: 16, name: '학생16', gender: '여' },
    { number: 17, name: '학생17', gender: '여' },
    { number: 18, name: '학생18', gender: '남' },
    { number: 19, name: '학생19', gender: '남' },
    { number: 20, name: '학생20', gender: '여' },
    { number: 21, name: '학생21', gender: '남' }
  ],

  // [확장용] 교사 배치 조건 (추후 필요 시 출석번호 쌍 입력)
  // 예: separatePairs: [[1, 3]]  -> 1번과 3번이 같은 모둠에 배치되면 경고 표시
  // 예: togetherPairs: [[2, 5]]  -> 2번과 5번이 다른 모둠에 배치되면 안내 표시
  CONSTRAINTS: {
    separatePairs: [],
    togetherPairs: []
  },

  // 시트 이름 상수
  SHEETS: {
    LEADER_RESPONSES: '모둠장 설문 응답',
    MEMBER_RESPONSES: '일반 모둠원 설문 응답',
    ROSTER: '학생 명단',
    LEADER_SUMMARY: '모둠장별 희망 현황',
    STUDENT_SUMMARY: '학생별 희망 현황',
    FINAL_GROUPS: '최종 모둠 편성'
  },

  // 공통 제출 완료 문구
  CONFIRMATION_MESSAGE:
    '희망 조사에 참여해 주어서 고맙습니다. 선생님이 여러분의 의견을 참고하여 모둠을 구성하겠습니다. 어떤 모둠이 되더라도 친구들과 함께 열심히 연습해 주세요.'
};

// ScriptProperties 저장 키 (중복 생성 방지용)
const PROP_KEYS = {
  SPREADSHEET_ID: 'LINEDANCE_GROUP_SS_ID',
  LEADER_FORM_ID: 'LINEDANCE_LEADER_FORM_ID',
  MEMBER_FORM_ID: 'LINEDANCE_MEMBER_FORM_ID'
};

// =============================================================================
// 2. 메인 실행 함수: 설문 2개 + 응답 관리 스프레드시트 1개 생성
// =============================================================================
function setupLineDanceGroupSurvey() {
  // 1) 설정 데이터 유효성 검증 및 명단 자동 분리
  const roster = validateAndSplitRoster_();

  // 2) 기존 생성 여부 확인 (재실행 시 중복 생성 방지)
  const existing = checkExistingResources_();
  if (existing.allValid) {
    Logger.log('================================================================');
    Logger.log('ℹ️ 이미 생성된 설문과 스프레드시트가 있습니다. 중복 생성을 방지합니다.');
    Logger.log('   (기존 응답 데이터를 보호하기 위해 새 파일을 만들지 않았습니다.)');
    Logger.log('   ※ 완전히 새로 만들고 싶다면 clearSavedResourceIds()를 먼저 실행하세요.');
    Logger.log('----------------------------------------------------------------');
    logResourceUrls_(existing.leaderForm, existing.memberForm, existing.spreadsheet);
    Logger.log('================================================================');
    return;
  }

  // 3) 응답 관리용 통합 Google Sheets 생성
  const ss = SpreadsheetApp.create(CONFIG.SPREADSHEET_TITLE);

  // 4) 설문 A (모둠장용) 생성 및 스프레드시트 연결
  const leaderForm = createLeaderForm_(roster.leaders, roster.members);
  const leaderSheet = attachFormToSpreadsheetAndRename_(
    leaderForm,
    ss,
    CONFIG.SHEETS.LEADER_RESPONSES
  );

  // 5) 설문 B (일반 모둠원용) 생성 및 스프레드시트 연결
  const memberForm = createMemberForm_(roster.leaders, roster.members);
  const memberSheet = attachFormToSpreadsheetAndRename_(
    memberForm,
    ss,
    CONFIG.SHEETS.MEMBER_RESPONSES
  );

  // 6) 나머지 4개 시트 구성 (학생 명단 / 모둠장별 희망 현황 / 학생별 희망 현황 / 최종 모둠 편성)
  setupManagementSheets_(ss, roster, leaderSheet, memberSheet);

  // 7) 생성된 ID 저장 (재실행 시 중복 생성 방지)
  const props = PropertiesService.getScriptProperties();
  props.setProperties({
    [PROP_KEYS.SPREADSHEET_ID]: ss.getId(),
    [PROP_KEYS.LEADER_FORM_ID]: leaderForm.getId(),
    [PROP_KEYS.MEMBER_FORM_ID]: memberForm.getId()
  });

  // 8) 실행 결과 URL 로그 출력
  Logger.log('================================================================');
  Logger.log('✅ 5학년 2반 라인댄스 모둠 구성 설문 2개와 통합 스프레드시트 생성 완료!');
  Logger.log('----------------------------------------------------------------');
  logResourceUrls_(leaderForm, memberForm, ss);
  Logger.log('----------------------------------------------------------------');
  Logger.log('※ [안내] 학교 Google Workspace 계정의 경우, 각 설문의 [설정 > 응답]에서');
  Logger.log('   로그인 제한 및 조직 내 응답 권한이 의도한 대로 설정되었는지 꼭 확인해 주세요.');
  Logger.log('================================================================');
}

// =============================================================================
// 3. 명단 검증 및 모둠장/일반 모둠원 자동 분리
// =============================================================================
function validateAndSplitRoster_() {
  const students = CONFIG.STUDENTS || [];
  const leaderNums = CONFIG.LEADER_NUMBERS || [];

  // 학생 수 검증
  if (students.length !== CONFIG.EXPECTED_TOTAL_STUDENTS) {
    throw new Error(
      `학생 수 검증 오류: 설정된 학생 수는 ${students.length}명이며, 예상 인원은 ${CONFIG.EXPECTED_TOTAL_STUDENTS}명입니다.`
    );
  }

  // 모둠장 수 검증
  if (leaderNums.length !== CONFIG.EXPECTED_LEADER_COUNT) {
    throw new Error(
      `모둠장 수 검증 오류: 설정된 모둠장 수는 ${leaderNums.length}명이며, 예상 인원은 ${CONFIG.EXPECTED_LEADER_COUNT}명입니다.`
    );
  }

  // 학생 출석번호 중복 및 유효성 검증
  const seenNumbers = new Set();
  const studentMap = new Map();
  students.forEach((s, idx) => {
    if (typeof s.number !== 'number' || !Number.isInteger(s.number) || s.number <= 0) {
      throw new Error(`학생 명단 ${idx + 1}번째 항목의 출석번호(${s.number})가 올바르지 않습니다.`);
    }
    if (seenNumbers.has(s.number)) {
      throw new Error(`중복 출석번호 오류: ${s.number}번이 학생 명단에 중복 등록되었습니다.`);
    }
    if (!s.name || String(s.name).trim() === '') {
      throw new Error(`${s.number}번 학생의 이름이 비어 있습니다.`);
    }
    if (s.gender !== '남' && s.gender !== '여') {
      throw new Error(`${s.number}번 학생의 성별('${s.gender}')은 '남' 또는 '여'여야 합니다.`);
    }
    seenNumbers.add(s.number);
    studentMap.set(s.number, {
      number: s.number,
      name: String(s.name).trim(),
      gender: s.gender,
      label: formatStudentLabel_(s.number, String(s.name).trim())
    });
  });

  // 모둠장 출석번호 중복 및 명단 존재 여부 검증
  const seenLeaders = new Set();
  leaderNums.forEach((num) => {
    if (seenLeaders.has(num)) {
      throw new Error(`모둠장 출석번호 중복 오류: ${num}번이 LEADER_NUMBERS에 중복되었습니다.`);
    }
    if (!studentMap.has(num)) {
      throw new Error(`모둠장 출석번호 오류: ${num}번이 전체 학생 명단에 존재하지 않습니다.`);
    }
    seenLeaders.add(num);
  });

  // 출석번호 오름차순 정렬 및 분리
  const sortedAll = Array.from(studentMap.values()).sort((a, b) => a.number - b.number);
  const leaders = sortedAll
    .filter((s) => seenLeaders.has(s.number))
    .map((s) => Object.assign({}, s, { role: '모둠장' }));
  const members = sortedAll
    .filter((s) => !seenLeaders.has(s.number))
    .map((s) => Object.assign({}, s, { role: '일반 모둠원' }));

  return {
    all: sortedAll.map((s) =>
      Object.assign({}, s, { role: seenLeaders.has(s.number) ? '모둠장' : '일반 모둠원' })
    ),
    leaders: leaders,
    members: members,
    studentMap: studentMap,
    leaderNumberSet: seenLeaders
  };
}

function formatStudentLabel_(number, name) {
  return `${number}번 ${name}`;
}

// =============================================================================
// 4. 설문 A 생성: 모둠장 희망 조사
// =============================================================================
function createLeaderForm_(leaders, members) {
  const form = FormApp.create(CONFIG.LEADER_FORM_TITLE);

  // 기본 설정 (비공개, 퀴즈 미사용, 요약 비공개, 무작위 미사용, 이메일 미수집)
  applyCommonFormSettings_(
    form,
    '모둠장은 친구들에게 지시하는 사람이 아니라 모둠원 모두가 함께 연습하고 작품을 완성하도록 돕는 사람입니다.\n\n' +
      '이 설문은 모둠 구성에 여러분의 의견을 반영하기 위한 것입니다. 응답 내용은 선생님만 확인하며, 최종 모둠은 선생님이 결정합니다. 희망한 친구가 반드시 같은 모둠이 되는 것은 아닙니다.'
  );

  // 문항 1. 자신의 출석번호 (드롭다운, 필수)
  form
    .addListItem()
    .setTitle('1. 자신의 출석번호를 선택하세요.')
    .setChoiceValues(leaders.map((s) => s.label))
    .setRequired(true);

  // 문항 2. 어떤 모둠을 만들고 싶나요? (체크박스, 복수 선택, 기타 포함, 필수)
  const q2 = form.addCheckboxItem();
  q2.setTitle('2. 어떤 모둠을 만들고 싶나요?')
    .setHelpText('여러 개를 선택할 수 있어요.')
    .setChoiceValues([
      '모두가 빠짐없이 참여하는 모둠',
      '서로 동작을 알려 주고 도와주는 모둠',
      '즐겁게 연습하는 모둠',
      '약속을 잘 지키는 모둠',
      '어려운 동작에도 도전하는 모둠',
      '서로의 의견을 존중하는 모둠',
      '새로운 동작을 함께 생각하는 모둠'
    ])
    .showOtherOption(true)
    .setRequired(true);

  // 문항 3. 함께 활동하고 싶은 친구 선택 (체크박스, 최대 5명 검증, 필수)
  const q3Validation = FormApp.createCheckboxValidation()
    .requireSelectAtMost(5)
    .setHelpText('최대 5명까지만 선택할 수 있어요. 5명 이하로 선택해 주세요.')
    .build();

  form
    .addCheckboxItem()
    .setTitle('3. 함께 활동하고 싶은 친구를 선택하세요.')
    .setHelpText(
      '친한 친구뿐만 아니라 함께 열심히 연습하거나 서로 도움을 주고받을 수 있는 친구를 생각해 보세요.\n' +
        '※ 최대 5명까지 선택할 수 있으며, 선택한 순서는 순위로 보지 않아요.'
    )
    .setChoiceValues(members.map((s) => s.label))
    .setValidation(q3Validation)
    .setRequired(true);

  // 문항 4. 함께 활동하고 싶은 이유 (장문형, 필수)
  form
    .addParagraphTextItem()
    .setTitle('4. 위 친구들과 함께 활동하고 싶은 이유는 무엇인가요?')
    .setRequired(true);

  // 문항 5. 어려워하는 친구 돕는 방법 (장문형, 필수)
  form
    .addParagraphTextItem()
    .setTitle('5. 라인댄스를 어려워하거나 동작을 잘 따라 하지 못하는 친구가 있다면 어떻게 도와줄 건가요?')
    .setRequired(true);

  // 문항 6. 모둠장으로서 지키고 싶은 약속 (장문형, 필수)
  form
    .addParagraphTextItem()
    .setTitle('6. 모둠장이 된 후 자신이 지키고 싶은 약속은 무엇인가요?')
    .setRequired(true);

  // 문항 7. 교사 참고 사항 (장문형, 선택)
  form
    .addParagraphTextItem()
    .setTitle('7. 모둠을 구성할 때 선생님이 참고했으면 하는 내용이 있나요?')
    .setHelpText('공개하기 어려운 의견이나 고민이 있다면 편하게 적어 주세요. 선생님만 확인합니다. (없으면 비워 두어도 됩니다.)')
    .setRequired(false);

  return form;
}

// =============================================================================
// 5. 설문 B 생성: 일반 모둠원 희망 조사
// =============================================================================
function createMemberForm_(leaders, members) {
  const form = FormApp.create(CONFIG.MEMBER_FORM_TITLE);

  applyCommonFormSettings_(
    form,
    '앞으로 모둠을 이루어 라인댄스를 연습하고 작품을 완성할 예정입니다.\n\n' +
      '친한 친구가 있는 모둠뿐만 아니라 내가 즐겁게 참여하고 열심히 연습할 수 있는 모둠을 생각해 보세요.\n\n' +
      '여러분의 응답은 선생님만 확인합니다. 희망 조사 결과와 여러 상황을 종합하여 선생님이 최종 모둠을 구성합니다. 모든 희망이 그대로 반영되는 것은 아닙니다.'
  );

  // 문항 1. 자신의 출석번호 (드롭다운, 필수)
  form
    .addListItem()
    .setTitle('1. 자신의 출석번호를 선택하세요.')
    .setChoiceValues(members.map((s) => s.label))
    .setRequired(true);

  // 문항 2~4. 함께 활동하고 싶은 모둠장 1~3순위 (객관식 그리드 + 열별 중복 선택 제한)
  // ※ 각 행마다 1개 필수 응답 + 열당 1개 제한으로 같은 모둠장의 중복 선택을 원천 차단합니다.
  const gridValidation = FormApp.createGridValidation()
    .requireLimitOneResponsePerColumn()
    .setHelpText('같은 모둠장을 여러 순위에서 중복 선택할 수 없어요. 서로 다른 모둠장 3명을 골라 주세요.')
    .build();

  form
    .addGridItem()
    .setTitle('2~4. 함께 활동하고 싶은 모둠장을 1순위, 2순위, 3순위로 선택하세요.')
    .setHelpText(
      '서로 다른 모둠장 3명을 골라 주세요. 같은 모둠장은 한 번만 선택할 수 있어요.\n' +
        '(아이패드 세로 화면에서 오른쪽 끝이 안 보이면 옆으로 살짝 밀어 주세요.)'
    )
    .setRows(['1순위 희망 모둠장', '2순위 희망 모둠장', '3순위 희망 모둠장'])
    .setColumns(leaders.map((s) => s.label))
    .setValidation(gridValidation)
    .setRequired(true);

  // 문항 5. 모둠장 선택 이유 (장문형, 필수)
  form
    .addParagraphTextItem()
    .setTitle('5. 위 모둠장들을 선택한 이유는 무엇인가요?')
    .setHelpText('친구들과 어떻게 연습하고 싶은지, 어떤 모둠에서 잘 참여할 수 있을지 생각해서 작성하세요.')
    .setRequired(true);

  // 문항 6. 라인댄스 자기 평가 (객관식, 필수)
  form
    .addMultipleChoiceItem()
    .setTitle('6. 현재 자신의 라인댄스 실력은 어느 정도라고 생각하나요?')
    .setHelpText('이 응답은 체육 수행평가 점수가 아니라 모둠 구성 참고 자료로만 사용합니다. 솔직하게 선택해 주세요.')
    .setChoiceValues([
      '1. 기본 동작을 따라 하는 것이 아직 어려워요.',
      '2. 천천히 연습하면 기본 동작을 따라 할 수 있어요.',
      '3. 대부분의 기본 동작을 따라 할 수 있어요.',
      '4. 음악에 맞춰 여러 동작을 연결할 수 있어요.',
      '5. 동작을 잘 익히고 다른 친구에게 알려 줄 수도 있어요.'
    ])
    .setRequired(true);

  // 문항 7. 모둠에서 줄 수 있는 도움 (체크박스, 복수 선택, 기타 포함, 필수)
  form
    .addCheckboxItem()
    .setTitle('7. 나는 모둠에서 어떤 도움을 줄 수 있나요?')
    .setHelpText('해당하는 내용을 모두 선택해 주세요.')
    .setChoiceValues([
      '동작을 빠르게 익히기',
      '친구에게 동작 알려 주기',
      '어려워하는 친구 도와주기',
      '친구들을 격려하기',
      '새로운 동작이나 아이디어 제안하기',
      '음악과 박자 맞추기',
      '꾸준히 연습하기',
      '모둠의 약속 잘 지키기',
      '친구들의 의견 잘 듣기'
    ])
    .showOtherOption(true)
    .setRequired(true);

  // 문항 8. 모둠 활동에서 노력하고 싶은 것 (장문형, 필수)
  form
    .addParagraphTextItem()
    .setTitle('8. 라인댄스 모둠 활동에서 자신이 노력하고 싶은 것은 무엇인가요?')
    .setRequired(true);

  // 문항 9. 교사 참고 사항 (장문형, 선택)
  form
    .addParagraphTextItem()
    .setTitle('9. 모둠을 구성할 때 선생님이 참고했으면 하는 내용이 있나요?')
    .setHelpText('공개하기 어려운 의견이나 고민이 있다면 편하게 적어 주세요. 선생님만 확인합니다. (없으면 비워 두어도 됩니다.)')
    .setRequired(false);

  return form;
}

// 공통 Google Forms 설정 적용
function applyCommonFormSettings_(form, description) {
  form.setDescription(description);
  form.setIsQuiz(false);                // 퀴즈 모드 미사용
  form.setCollectEmail(false);          // 이메일 자동 수집 미사용
  form.setPublishingSummary(false);     // 다른 학생 응답 요약 비공개
  form.setShowLinkToRespondAgain(false);// 중복 제출 유도 링크 숨김
  form.setAllowResponseEdits(false);    // 제출 후 임의 수정 비활성화
  form.setShuffleQuestions(false);      // 질문 순서 무작위 변경 미사용
  form.setConfirmationMessage(CONFIG.CONFIRMATION_MESSAGE);
}

// =============================================================================
// 6. 스프레드시트 연결 및 6개 시트 초기 구성
// =============================================================================
function attachFormToSpreadsheetAndRename_(form, ss, targetSheetName) {
  const beforeIds = new Set(ss.getSheets().map((sh) => sh.getSheetId()));
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();

  // 새로 생성된 응답 시트 찾기 (계정 언어 설정과 무관하게 정확히 식별)
  const newSheet = ss.getSheets().find((sh) => !beforeIds.has(sh.getSheetId()));
  if (!newSheet) {
    throw new Error(`'${targetSheetName}' 응답 시트 연결에 실패했습니다.`);
  }
  newSheet.setName(targetSheetName);
  return newSheet;
}

function setupManagementSheets_(ss, roster, leaderRespSheet, memberRespSheet) {
  // 초기 기본 시트('시트1' 등)를 '학생 명단'으로 변경
  const defaultSheet = ss
    .getSheets()
    .find(
      (sh) =>
        sh.getSheetId() !== leaderRespSheet.getSheetId() &&
        sh.getSheetId() !== memberRespSheet.getSheetId()
    );
  const rosterSheet = defaultSheet
    ? defaultSheet.setName(CONFIG.SHEETS.ROSTER)
    : ss.insertSheet(CONFIG.SHEETS.ROSTER);

  const leaderSummarySheet = ss.insertSheet(CONFIG.SHEETS.LEADER_SUMMARY);
  const studentSummarySheet = ss.insertSheet(CONFIG.SHEETS.STUDENT_SUMMARY);
  const finalGroupSheet = ss.insertSheet(CONFIG.SHEETS.FINAL_GROUPS);

  // 1) 학생 명단 시트 채우기
  const rosterHeaders = ['출석번호', '이름', '성별', '구분', '표시 라벨'];
  const rosterRows = roster.all.map((s) => [s.number, s.name, s.gender, s.role, s.label]);
  rosterSheet.getRange(1, 1, 1, rosterHeaders.length).setValues([rosterHeaders]);
  rosterSheet.getRange(2, 1, rosterRows.length, rosterHeaders.length).setValues(rosterRows);
  styleHeaderRow_(rosterSheet, rosterHeaders.length, '#0FA98A');
  rosterSheet.setFrozenRows(1);

  // 2) 모둠장별 희망 현황 시트 헤더 구성
  const leaderSumHeaders = [
    '모둠장',
    '모둠장이 희망한 학생',
    '1순위 희망 학생',
    '2순위 희망 학생',
    '3순위 희망 학생',
    '순위별 희망 인원',
    '전체 희망 인원',
    '서로 희망한 학생',
    '응답 상태 / 점검'
  ];
  leaderSummarySheet.getRange(1, 1, 1, leaderSumHeaders.length).setValues([leaderSumHeaders]);
  styleHeaderRow_(leaderSummarySheet, leaderSumHeaders.length, '#1E6F5C');
  leaderSummarySheet.setFrozenRows(1);

  // 3) 학생별 희망 현황 시트 헤더 구성
  const studentSumHeaders = [
    '출석번호',
    '이름',
    '성별',
    '1순위 희망 모둠장',
    '2순위 희망 모둠장',
    '3순위 희망 모둠장',
    '모둠장 선택 이유',
    '해당 학생을 희망한 모둠장',
    '라인댄스 자기 평가',
    '모둠 내 기여 가능 영역',
    '교사 참고 사항'
  ];
  studentSummarySheet.getRange(1, 1, 1, studentSumHeaders.length).setValues([studentSumHeaders]);
  styleHeaderRow_(studentSummarySheet, studentSumHeaders.length, '#2B6CB0');
  studentSummarySheet.setFrozenRows(1);

  // 4) 최종 모둠 편성 시트 구성 (교사가 직접 수정·결정, 인원·성비 자동 수식)
  const finalHeaders = [
    '모둠 번호',
    '모둠장',
    '모둠원 1',
    '모둠원 2',
    '모둠원 3',
    '모둠원 4(5명 모둠)',
    '전체 인원',
    '남학생 수',
    '여학생 수',
    '학생 희망 반영 현황',
    '교사 참고 사항'
  ];
  finalGroupSheet.getRange(1, 1, 1, finalHeaders.length).setValues([finalHeaders]);
  styleHeaderRow_(finalGroupSheet, finalHeaders.length, '#D97706');
  finalGroupSheet.setFrozenRows(1);

  // 5개 모둠 기본 행 생성 (모둠장은 참고용으로 배치하되 교사가 언제든 변경 가능)
  const finalRows = roster.leaders.map((leader, idx) => {
    const rowNum = idx + 2;
    const rosterLabelRange = `'${CONFIG.SHEETS.ROSTER}'!$E$2:$E$${roster.all.length + 1}`;
    const rosterGenderRange = `'${CONFIG.SHEETS.ROSTER}'!$C$2:$C$${roster.all.length + 1}`;
    const groupRange = `B${rowNum}:F${rowNum}`;

    // 전체 인원 / 남학생 수 / 여학생 수 자동 계산 수식
    const totalFormula = `=COUNTA(${groupRange})`;
    const maleFormula = `=SUMPRODUCT((COUNTIF(${groupRange}, ${rosterLabelRange})>0)*(${rosterGenderRange}="남"))`;
    const femaleFormula = `=SUMPRODUCT((COUNTIF(${groupRange}, ${rosterLabelRange})>0)*(${rosterGenderRange}="여"))`;

    return [
      `${idx + 1}모둠`,
      leader.label,
      '',
      '',
      '',
      '',
      totalFormula,
      maleFormula,
      femaleFormula,
      '분석 실행 후 자동 표시',
      ''
    ];
  });
  finalGroupSheet.getRange(2, 1, finalRows.length, finalHeaders.length).setValues(finalRows);

  // 최종 모둠 편성 시트에 드롭다운(데이터 유효성 검사) 적용
  const leaderLabels = roster.leaders.map((s) => s.label);
  const memberLabels = roster.members.map((s) => s.label);
  const leaderRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(leaderLabels, true)
    .setAllowInvalid(true)
    .build();
  const memberRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(memberLabels, true)
    .setAllowInvalid(true)
    .build();

  finalGroupSheet.getRange(2, 2, roster.leaders.length, 1).setDataValidation(leaderRule);
  finalGroupSheet.getRange(2, 3, roster.leaders.length, 4).setDataValidation(memberRule);

  // 시트 순서 정렬: 1.모둠장 응답 2.일반 모둠원 응답 3.학생 명단 4.모둠장별 현황 5.학생별 현황 6.최종 편성
  const desiredOrder = [
    CONFIG.SHEETS.LEADER_RESPONSES,
    CONFIG.SHEETS.MEMBER_RESPONSES,
    CONFIG.SHEETS.ROSTER,
    CONFIG.SHEETS.LEADER_SUMMARY,
    CONFIG.SHEETS.STUDENT_SUMMARY,
    CONFIG.SHEETS.FINAL_GROUPS
  ];
  desiredOrder.forEach((name, idx) => {
    const sh = ss.getSheetByName(name);
    if (sh) {
      ss.setActiveSheet(sh);
      ss.moveActiveSheet(idx + 1);
    }
  });

  // 열 너비 가독성 조정
  [rosterSheet, leaderSummarySheet, studentSummarySheet, finalGroupSheet].forEach((sh) => {
    sh.autoResizeColumns(1, sh.getLastColumn());
  });
}

function styleHeaderRow_(sheet, colCount, bgColor) {
  sheet
    .getRange(1, 1, 1, colCount)
    .setBackground(bgColor)
    .setFontColor('#FFFFFF')
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');
  sheet.setRowHeight(1, 30);
}

// =============================================================================
// 7. 응답 데이터 분석 함수 (모둠장별·학생별 희망 현황 자동 갱신)
//    ※ 원본 응답 시트 및 교사가 작성한 최종 모둠 편성은 절대 삭제하지 않습니다.
// =============================================================================
function analyzeSurveyResponses() {
  const ss = getSavedSpreadsheet_();
  const roster = validateAndSplitRoster_();

  const leaderRespSheet = ss.getSheetByName(CONFIG.SHEETS.LEADER_RESPONSES);
  const memberRespSheet = ss.getSheetByName(CONFIG.SHEETS.MEMBER_RESPONSES);
  const leaderSumSheet = ss.getSheetByName(CONFIG.SHEETS.LEADER_SUMMARY);
  const studentSumSheet = ss.getSheetByName(CONFIG.SHEETS.STUDENT_SUMMARY);

  if (!leaderRespSheet || !memberRespSheet || !leaderSumSheet || !studentSumSheet) {
    throw new Error('필수 시트를 찾을 수 없습니다. 시트 이름을 변경하지 않았는지 확인해 주세요.');
  }

  // 1) 모둠장 설문 응답 파싱 (중복 제출 시 최신 응답 사용 + 중복 기록 보관)
  const leaderParsed = parseLeaderResponses_(leaderRespSheet);

  // 2) 일반 모둠원 설문 응답 파싱 (중복 제출 + 희망 순위 중복 검증)
  const memberParsed = parseMemberResponses_(memberRespSheet);

  // 3) 학생별 "나를 희망한 모둠장" 역인덱스 생성
  const leadersWantingStudent = new Map(); // studentLabel -> [leaderLabel, ...]
  roster.leaders.forEach((leader) => {
    const resp = leaderParsed.latestByLabel.get(leader.label);
    if (!resp) return;
    resp.wantedFriends.forEach((friendLabel) => {
      if (!leadersWantingStudent.has(friendLabel)) {
        leadersWantingStudent.set(friendLabel, []);
      }
      leadersWantingStudent.get(friendLabel).push(leader.label);
    });
  });

  // 4) 모둠장별 희망 현황 데이터 생성
  const leaderSummaryRows = roster.leaders.map((leader) => {
    const lResp = leaderParsed.latestByLabel.get(leader.label);
    const wantedFriends = lResp ? lResp.wantedFriends : [];

    const rank1Students = [];
    const rank2Students = [];
    const rank3Students = [];

    roster.members.forEach((member) => {
      const mResp = memberParsed.latestByLabel.get(member.label);
      if (!mResp) return;
      if (mResp.rank1 === leader.label) rank1Students.push(member.label);
      if (mResp.rank2 === leader.label) rank2Students.push(member.label);
      if (mResp.rank3 === leader.label) rank3Students.push(member.label);
    });

    // 상호 희망 학생 (모둠장이 선택했고, 학생도 1~3순위 중 하나로 선택한 경우)
    const allWhoChoseLeader = new Set([...rank1Students, ...rank2Students, ...rank3Students]);
    const mutualStudents = wantedFriends.filter((f) => allWhoChoseLeader.has(f));

    // 상태 및 중복 제출 점검 메시지
    const statusParts = [];
    const submitCount = leaderParsed.countByLabel.get(leader.label) || 0;
    if (submitCount === 0) {
      statusParts.push('미응답');
    } else if (submitCount > 1) {
      statusParts.push(`중복 제출(${submitCount}회, 최신 반영)`);
    } else {
      statusParts.push('제출 완료');
    }
    if (lResp && lResp.wantedFriends.length > 5) {
      statusParts.push('⚠️ 희망 친구 5명 초과');
    }
    if (lResp && lResp.teacherNote) {
      statusParts.push(`참고: ${lResp.teacherNote}`);
    }

    const totalWishCount = rank1Students.length + rank2Students.length + rank3Students.length;

    return [
      leader.label,
      wantedFriends.join(', ') || '-',
      rank1Students.join(', ') || '-',
      rank2Students.join(', ') || '-',
      rank3Students.join(', ') || '-',
      `1순위 ${rank1Students.length} / 2순위 ${rank2Students.length} / 3순위 ${rank3Students.length}`,
      totalWishCount,
      mutualStudents.join(', ') || '-',
      statusParts.join(' | ')
    ];
  });

  // 기존 현황 데이터 영역만 지우고 갱신 (헤더 유지)
  writeTableRowsSafely_(leaderSumSheet, leaderSummaryRows);

  // 5) 학생별 희망 현황 데이터 생성 (일반 모둠원 16명)
  const studentSummaryRows = roster.members.map((member) => {
    const mResp = memberParsed.latestByLabel.get(member.label);
    const submitCount = memberParsed.countByLabel.get(member.label) || 0;
    const wantedByLeaders = leadersWantingStudent.get(member.label) || [];

    const notes = [];
    if (submitCount === 0) {
      notes.push('[미응답]');
    } else if (submitCount > 1) {
      notes.push(`[중복 제출 ${submitCount}회 · 최신 반영]`);
    }
    if (mResp && mResp.hasDuplicateRank) {
      notes.push('[⚠️ 희망 모둠장 중복 선택 확인 필요]');
    }
    if (mResp && mResp.teacherNote) {
      notes.push(mResp.teacherNote);
    }

    return [
      member.number,
      member.name,
      member.gender,
      mResp ? mResp.rank1 : '-',
      mResp ? mResp.rank2 : '-',
      mResp ? mResp.rank3 : '-',
      mResp ? mResp.reason : '-',
      wantedByLeaders.join(', ') || '-',
      mResp ? mResp.skillLevel : '-',
      mResp ? mResp.contributions : '-',
      notes.join(' ') || '-'
    ];
  });

  writeTableRowsSafely_(studentSumSheet, studentSummaryRows);

  // 6) 최종 모둠 편성 시트의 희망 반영 현황도 함께 갱신 (교사 배치 및 참고사항은 유지)
  updateFinalGroupSummaryInternal_(ss, roster, leaderParsed, memberParsed);

  // 7) 미응답자 및 점검 결과 로그 출력
  const missingLeaders = roster.leaders
    .filter((l) => (leaderParsed.countByLabel.get(l.label) || 0) === 0)
    .map((l) => l.label);
  const missingMembers = roster.members
    .filter((m) => (memberParsed.countByLabel.get(m.label) || 0) === 0)
    .map((m) => m.label);

  Logger.log('================================================================');
  Logger.log('✅ 설문 응답 분석 및 현황 시트 갱신이 완료되었습니다.');
  Logger.log(`- 모둠장 응답: ${roster.leaders.length - missingLeaders.length} / ${roster.leaders.length}명`);
  if (missingLeaders.length > 0) {
    Logger.log(`  · 미응답 모둠장: ${missingLeaders.join(', ')}`);
  }
  Logger.log(`- 일반 모둠원 응답: ${roster.members.length - missingMembers.length} / ${roster.members.length}명`);
  if (missingMembers.length > 0) {
    Logger.log(`  · 미응답 모둠원: ${missingMembers.join(', ')}`);
  }
  Logger.log('================================================================');
}

// 교사가 '최종 모둠 편성' 시트에서 모둠을 수정한 뒤 희망 반영 현황만 빠르게 다시 계산하는 함수
function updateFinalGroupSummary() {
  const ss = getSavedSpreadsheet_();
  const roster = validateAndSplitRoster_();
  const leaderRespSheet = ss.getSheetByName(CONFIG.SHEETS.LEADER_RESPONSES);
  const memberRespSheet = ss.getSheetByName(CONFIG.SHEETS.MEMBER_RESPONSES);

  const leaderParsed = parseLeaderResponses_(leaderRespSheet);
  const memberParsed = parseMemberResponses_(memberRespSheet);
  updateFinalGroupSummaryInternal_(ss, roster, leaderParsed, memberParsed);

  Logger.log('✅ [최종 모둠 편성] 시트의 학생 희망 반영 현황을 업데이트했습니다.');
}

function updateFinalGroupSummaryInternal_(ss, roster, leaderParsed, memberParsed) {
  const finalSheet = ss.getSheetByName(CONFIG.SHEETS.FINAL_GROUPS);
  if (!finalSheet) return;

  const lastRow = finalSheet.getLastRow();
  if (lastRow < 2) return;

  // B열(모둠장) ~ F열(모둠원 4) 읽기
  const data = finalSheet.getRange(2, 1, lastRow - 1, 6).getValues();
  const labelToNumber = new Map(roster.all.map((s) => [s.label, s.number]));

  // 전체 배치 중복 여부 확인용
  const assignedCount = new Map();
  data.forEach((row) => {
    for (let c = 1; c <= 5; c++) {
      const val = String(row[c] || '').trim();
      if (val) assignedCount.set(val, (assignedCount.get(val) || 0) + 1);
    }
  });

  const summaryColumnValues = data.map((row) => {
    const leaderLabel = String(row[1] || '').trim();
    const memberLabels = row
      .slice(2, 6)
      .map((v) => String(v || '').trim())
      .filter((v) => v !== '');

    if (!leaderLabel && memberLabels.length === 0) {
      return ['미배정'];
    }

    const lResp = leaderParsed.latestByLabel.get(leaderLabel);
    const leaderWantedSet = new Set(lResp ? lResp.wantedFriends : []);

    const detailList = memberLabels.map((mLabel) => {
      const mResp = memberParsed.latestByLabel.get(mLabel);
      let rankTag = '미응답';
      if (mResp) {
        if (mResp.rank1 === leaderLabel) rankTag = '1순위';
        else if (mResp.rank2 === leaderLabel) rankTag = '2순위';
        else if (mResp.rank3 === leaderLabel) rankTag = '3순위';
        else rankTag = '순위외';
      }
      const isMutual = leaderWantedSet.has(mLabel) && (rankTag === '1순위' || rankTag === '2순위' || rankTag === '3순위');
      const leaderPickedOnly = leaderWantedSet.has(mLabel) && !isMutual;

      let extra = '';
      if (isMutual) extra = '★상호희망';
      else if (leaderPickedOnly) extra = '모둠장희망';

      const dupMark = (assignedCount.get(mLabel) || 0) > 1 ? '⚠️중복배치' : '';
      return `${mLabel}(${rankTag}${extra ? '·' + extra : ''}${dupMark ? '·' + dupMark : ''})`;
    });

    // 교사 배치 제약 조건 점검 (분리 배치 / 함께 배치)
    const groupNumbers = new Set(
      [leaderLabel, ...memberLabels]
        .map((lbl) => labelToNumber.get(lbl))
        .filter((n) => n !== undefined)
    );
    const alerts = [];
    (CONFIG.CONSTRAINTS.separatePairs || []).forEach((pair) => {
      if (groupNumbers.has(pair[0]) && groupNumbers.has(pair[1])) {
        alerts.push(`⚠️분리필요(${pair[0]}번,${pair[1]}번)`);
      }
    });
    (CONFIG.CONSTRAINTS.togetherPairs || []).forEach((pair) => {
      const hasA = groupNumbers.has(pair[0]);
      const hasB = groupNumbers.has(pair[1]);
      if ((hasA && !hasB) || (!hasA && hasB)) {
        alerts.push(`ℹ️함께배치검토(${pair[0]}번,${pair[1]}번)`);
      }
    });

    const text = detailList.join(', ') + (alerts.length > 0 ? ' | ' + alerts.join(' ') : '');
    return [text || '모둠원 미배정'];
  });

  // J열(10번째 열: '학생 희망 반영 현황')만 안전하게 갱신 (K열 교사 참고 사항은 건드리지 않음)
  finalSheet.getRange(2, 10, summaryColumnValues.length, 1).setValues(summaryColumnValues);
}

// =============================================================================
// 8. 응답 시트 파싱 유틸리티
// =============================================================================
function parseLeaderResponses_(sheet) {
  const latestByLabel = new Map();
  const countByLabel = new Map();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return { latestByLabel, countByLabel };
  }

  const headers = values[0].map((h) => String(h || ''));
  const idxSelf = findColIndex_(headers, ['1. 자신의 출석번호', '출석번호']);
  const idxWanted = findColIndex_(headers, ['3. 함께 활동하고 싶은 친구', '함께 활동하고 싶은 친구']);
  const idxNote = findColIndex_(headers, ['7. 모둠을 구성할 때', '참고했으면 하는 내용']);

  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const label = String(idxSelf >= 0 ? row[idxSelf] : '').trim();
    if (!label) continue;

    countByLabel.set(label, (countByLabel.get(label) || 0) + 1);

    const rawWanted = String(idxWanted >= 0 ? row[idxWanted] : '').trim();
    const wantedFriends = rawWanted
      ? rawWanted
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s !== '')
      : [];

    latestByLabel.set(label, {
      label: label,
      wantedFriends: wantedFriends,
      teacherNote: String(idxNote >= 0 ? row[idxNote] : '').trim()
    });
  }

  return { latestByLabel, countByLabel };
}

function parseMemberResponses_(sheet) {
  const latestByLabel = new Map();
  const countByLabel = new Map();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) {
    return { latestByLabel, countByLabel };
  }

  const headers = values[0].map((h) => String(h || ''));
  const idxSelf = findColIndex_(headers, ['1. 자신의 출석번호', '출석번호']);
  const idxRank1 = findColIndex_(headers, ['1순위 희망 모둠장', '1순위']);
  const idxRank2 = findColIndex_(headers, ['2순위 희망 모둠장', '2순위']);
  const idxRank3 = findColIndex_(headers, ['3순위 희망 모둠장', '3순위']);
  const idxReason = findColIndex_(headers, ['5. 위 모둠장들을 선택한 이유', '선택한 이유']);
  const idxSkill = findColIndex_(headers, ['6. 현재 자신의 라인댄스 실력', '라인댄스 실력']);
  const idxContrib = findColIndex_(headers, ['7. 나는 모둠에서 어떤 도움', '어떤 도움을 줄 수']);
  const idxNote = findColIndex_(headers, ['9. 모둠을 구성할 때', '참고했으면 하는 내용']);

  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    const label = String(idxSelf >= 0 ? row[idxSelf] : '').trim();
    if (!label) continue;

    countByLabel.set(label, (countByLabel.get(label) || 0) + 1);

    const rank1 = String(idxRank1 >= 0 ? row[idxRank1] : '').trim();
    const rank2 = String(idxRank2 >= 0 ? row[idxRank2] : '').trim();
    const rank3 = String(idxRank3 >= 0 ? row[idxRank3] : '').trim();

    const ranks = [rank1, rank2, rank3].filter((v) => v !== '');
    const hasDuplicateRank = new Set(ranks).size !== ranks.length;

    latestByLabel.set(label, {
      label: label,
      rank1: rank1,
      rank2: rank2,
      rank3: rank3,
      hasDuplicateRank: hasDuplicateRank,
      reason: String(idxReason >= 0 ? row[idxReason] : '').trim(),
      skillLevel: String(idxSkill >= 0 ? row[idxSkill] : '').trim(),
      contributions: String(idxContrib >= 0 ? row[idxContrib] : '').trim(),
      teacherNote: String(idxNote >= 0 ? row[idxNote] : '').trim()
    });
  }

  return { latestByLabel, countByLabel };
}

function findColIndex_(headers, keywords) {
  for (let k = 0; k < keywords.length; k++) {
    const idx = headers.findIndex((h) => h.indexOf(keywords[k]) !== -1);
    if (idx !== -1) return idx;
  }
  return -1;
}

function writeTableRowsSafely_(sheet, rows) {
  const maxRows = sheet.getLastRow();
  if (maxRows > 1) {
    sheet.getRange(2, 1, maxRows - 1, sheet.getLastColumn()).clearContent();
  }
  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
  }
}

// =============================================================================
// 9. 리소스 조회 · 중복 생성 방지 · 초기화 보조 함수
// =============================================================================
function checkExistingResources_() {
  const props = PropertiesService.getScriptProperties();
  const ssId = props.getProperty(PROP_KEYS.SPREADSHEET_ID);
  const leaderFormId = props.getProperty(PROP_KEYS.LEADER_FORM_ID);
  const memberFormId = props.getProperty(PROP_KEYS.MEMBER_FORM_ID);

  if (!ssId || !leaderFormId || !memberFormId) {
    return { allValid: false };
  }

  try {
    const spreadsheet = SpreadsheetApp.openById(ssId);
    const leaderForm = FormApp.openById(leaderFormId);
    const memberForm = FormApp.openById(memberFormId);
    return {
      allValid: true,
      spreadsheet: spreadsheet,
      leaderForm: leaderForm,
      memberForm: memberForm
    };
  } catch (err) {
    // 기존 파일이 삭제되었거나 접근 불가한 경우 새로 생성 허용
    return { allValid: false };
  }
}

function getSavedSpreadsheet_() {
  const ssId = PropertiesService.getScriptProperties().getProperty(PROP_KEYS.SPREADSHEET_ID);
  if (!ssId) {
    throw new Error('저장된 스프레드시트 ID가 없습니다. 먼저 setupLineDanceGroupSurvey()를 실행해 주세요.');
  }
  return SpreadsheetApp.openById(ssId);
}

function logResourceUrls_(leaderForm, memberForm, ss) {
  Logger.log('▶ [설문 A · 모둠장용] 학생 응답 링크: ' + leaderForm.getPublishedUrl());
  Logger.log('▶ [설문 A · 모둠장용] 교사 편집 링크: ' + leaderForm.getEditUrl());
  Logger.log('▶ [설문 B · 일반 모둠원용] 학생 응답 링크: ' + memberForm.getPublishedUrl());
  Logger.log('▶ [설문 B · 일반 모둠원용] 교사 편집 링크: ' + memberForm.getEditUrl());
  Logger.log('▶ [통합 응답 관리] Google Sheets 링크: ' + ss.getUrl());
}

/**
 * [주의] 기존에 연결된 ID 기억만 지웁니다. (실제 구글 드라이브 파일이나 응답은 삭제하지 않음)
 * 테스트 후 완전히 새 설문과 새 스프레드시트를 다시 만들고 싶을 때만 실행하세요.
 */
function clearSavedResourceIds() {
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty(PROP_KEYS.SPREADSHEET_ID);
  props.deleteProperty(PROP_KEYS.LEADER_FORM_ID);
  props.deleteProperty(PROP_KEYS.MEMBER_FORM_ID);
  Logger.log('✅ 저장된 리소스 ID를 초기화했습니다. 이제 setupLineDanceGroupSurvey()를 실행하면 새로 생성됩니다.');
}
