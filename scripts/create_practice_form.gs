/**
 * =========================================================================
 * 초등 5학년 체육 표현활동(라인댄스) - [체육 시간 마무리] 구글 폼 자동 생성 스크립트
 * =========================================================================
 * [사용 방법]
 * 1. https://script.google.com 접속 → [새 프로젝트] 클릭
 * 2. 기존 코드를 모두 지우고 이 파일의 내용을 그대로 붙여넣기
 * 3. 상단 저장(Ctrl+S) 후 함수 선택에서 'createPracticeReflectionForm' 선택 → [실행] 클릭
 * 4. 최초 실행 시 구글 계정 권한 승인 진행
 * 5. 하단 [실행 로그]에 출력된 '학생 배포용 설문 링크'를 복사해
 *    웹 프로젝트의 data/unit-data.js → forms.practiceReflectionUrl 에 입력!
 */

function createPracticeReflectionForm() {
  // 1. 구글 폼 생성 및 기본 설정
  var form = FormApp.create('5학년 체육 라인댄스 · 체육 시간 마무리 기록');
  form.setDescription(
    '오늘 라인댄스 연습 시간 동안 내가 잘한 점과 고칠 점, 우리 모둠의 참여 태도를 스스로 돌아보는 설문입니다.\n' +
    '※ 개인정보 보호를 위해 이름 대신 [출석번호]만 적어 주세요.\n' +
    '※ 내 아이패드에 기록해 둔 내용을 복사해서 붙여넣어도 좋아요!'
  );
  form.setCollectEmail(false);          // 이메일 수집 안 함 (학생 기기 간편 제출)
  form.setLimitOneResponsePerUser(false); // 매 차시(1~6차시) 반복 제출 허용
  form.setShowLinkToRespondAgain(true);
  form.setConfirmationMessage(
    '오늘 연습 기록을 멋지게 제출했어요! 다음 체육 시간에도 함께 성장해 보아요.'
  );

  // 2. 문항 1: 오늘 차시 (드롭다운)
  form.addListItem()
    .setTitle('1. 오늘 체육 수업은 몇 차시인가요?')
    .setChoiceValues([
      '1차시 (기본 동작)',
      '2차시 (기본 스텝)',
      '3차시 (모둠 구성·계획)',
      '4차시 (모둠 연습 1)',
      '5차시 (모둠 연습 2)',
      '6차시 (최종 리허설)'
    ])
    .setRequired(true);

  // 3. 문항 2: 내 모둠 (객관식)
  form.addMultipleChoiceItem()
    .setTitle('2. 내 모둠을 선택해 주세요.')
    .setChoiceValues([
      '아직 모둠 구성 전 (전체 연습)',
      '1모둠',
      '2모둠',
      '3모둠',
      '4모둠',
      '5모둠'
    ])
    .setRequired(true);

  // 4. 문항 3: 내 출석번호 (단답형)
  form.addTextItem()
    .setTitle('3. 내 출석번호를 적어 주세요. (이름은 적지 않아요!)')
    .setHelpText('예: 7번 (숫자만 적어도 좋아요)')
    .setRequired(true);

  // 5. 문항 4: 오늘 연습한 동작 / 노래 (단답형)
  form.addTextItem()
    .setTitle('4. 오늘 연습한 동작이나 노래는 무엇인가요?')
    .setHelpText('예: 스파크 댄스 기본 동작, 마카레나, YMCA, 그레이프바인')
    .setRequired(true);

  // 섹션 구분 안내
  form.addSectionHeaderItem()
    .setTitle('오늘의 연습 & 모둠 활동 스스로 점검하기')
    .setHelpText('솔직하게 스스로와 우리 모둠을 돌아보며 선택해 주세요.');

  var ratingChoices = [
    '★★★ 최고예요',
    '★★ 보통이에요',
    '★ 아쉬워요'
  ];

  // 6. 문항 5: 나의 연습 집중도
  form.addMultipleChoiceItem()
    .setTitle('5. [나의 연습 집중도] 오늘 수업 시간 동안 끝까지 성실하게 연습했나요?')
    .setChoiceValues(ratingChoices)
    .setRequired(true);

  // 7. 문항 6: 모둠 내 협동·참여
  form.addMultipleChoiceItem()
    .setTitle('6. [모둠 내 협동·참여] 우리 모둠원 모두가 나태해지지 않고 서로 도우며 참여했나요?')
    .setHelpText('전체 연습 시간(1~2차시)에는 우리 반 친구들과의 협동을 기준으로 선택해요.')
    .setChoiceValues(ratingChoices)
    .setRequired(true);

  // 8. 문항 7: 오늘 목표 달성
  form.addMultipleChoiceItem()
    .setTitle('7. [오늘 목표 달성] 오늘 정한 동작이나 박자 맞추기 목표에 가까워졌나요?')
    .setChoiceValues(ratingChoices)
    .setRequired(true);

  // 9. 문항 8: 잘된 점 · 고칠 점 · 모둠원에게 전하고 싶은 말 (장문형)
  form.addParagraphTextItem()
    .setTitle('8. 오늘 잘된 점, 다음 시간에 고칠 점, 모둠원에게 전하고 싶은 말을 적어 주세요.')
    .setHelpText('내 아이패드에서 [오늘 기록 복사]를 눌렀다면 그대로 붙여넣기 해도 됩니다.')
    .setRequired(true);

  // 10. 문항 9: 오늘 특히 칭찬하고 싶은 친구 (선택)
  form.addTextItem()
    .setTitle('9. (선택) 오늘 연습에서 특히 열심히 했거나 고마웠던 친구의 출석번호와 이유를 적어 주세요.')
    .setHelpText('예: 12번 - 어려운 스텝을 천천히 다시 알려주어서 고마웠어요.')
    .setRequired(false);

  // 11. 응답 자동 수집용 구글 스프레드시트 생성 및 연결
  var ss = SpreadsheetApp.create('5학년 라인댄스 · 체육 시간 마무리 응답 모음');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // 12. 링크 출력
  Logger.log('======================================================');
  Logger.log('✅ [체육 시간 마무리] 구글 폼 생성이 완료되었습니다!');
  Logger.log('▶ 학생 배포용 링크 (unit-data.js에 입력): ' + form.getPublishedUrl());
  Logger.log('▶ 교사용 폼 편집 링크: ' + form.getEditUrl());
  Logger.log('▶ 응답 모음 스프레드시트: ' + ss.getUrl());
  Logger.log('======================================================');
}
