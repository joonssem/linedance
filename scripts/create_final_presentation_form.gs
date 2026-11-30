/**
 * =========================================================================
 * 초등 5학년 체육 표현활동(라인댄스) - [최종 발표회 평가] 구글 폼 자동 생성 스크립트
 * =========================================================================
 * 구성: 내 모둠 확인 → 관찰 모둠 1 평가 → 관찰 모둠 2 평가 → 우리 모둠 & 자기 평가
 *
 * [사용 방법]
 * 1. https://script.google.com 접속 → [새 프로젝트] 클릭 (또는 기존 프로젝트에 파일 추가)
 * 2. 코드를 붙여넣고 저장(Ctrl+S) 후 함수 'createFinalPresentationForm' 선택 → [실행] 클릭
 * 3. 최초 실행 시 구글 계정 권한 승인 진행
 * 4. 하단 [실행 로그]에 출력된 '학생 배포용 설문 링크'를 복사해
 *    웹 프로젝트의 data/unit-data.js → forms.finalPresentationUrl 에 입력!
 */

function createFinalPresentationForm() {
  // 1. 구글 폼 생성 및 기본 설정
  var form = FormApp.create('5학년 체육 라인댄스 · 최종 발표회 평가 및 소감');
  form.setDescription(
    '최종 라인댄스 발표회에서 내가 배정받은 [관찰 모둠 2개]를 응원·평가하고, 우리 모둠과 나 스스로의 활동을 돌아보는 설문입니다.\n' +
    '※ 개인정보 보호를 위해 이름 대신 [출석번호]만 적어 주세요.\n' +
    '※ 내 아이패드에 먼저 기록해 둔 내용을 보면서 작성하면 훨씬 쉽고 정확해요!'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true); // 아이패드에서 진행 단계 표시
  form.setConfirmationMessage(
    '최종 발표회 평가와 소감을 모두 제출했어요! 그동안 열심히 연습한 우리 반 모두 정말 멋집니다!'
  );

  var groupChoices = ['1모둠', '2모둠', '3모둠', '4모둠', '5모둠'];
  var ratingChoices = ['★★★ 최고예요', '★★ 잘했어요', '★ 노력해요'];

  // ==================== PAGE 1: 내 정보 확인 ====================
  form.addMultipleChoiceItem()
    .setTitle('1. 내 모둠을 선택해 주세요.')
    .setHelpText(
      '관찰 모둠 배정 안내: 1모둠→2·3모둠 / 2모둠→3·4모둠 / 3모둠→4·5모둠 / 4모둠→5·1모둠 / 5모둠→1·2모둠'
    )
    .setChoiceValues(groupChoices)
    .setRequired(true);

  form.addTextItem()
    .setTitle('2. 내 출석번호를 적어 주세요. (이름은 적지 않아요!)')
    .setHelpText('예: 7번')
    .setRequired(true);

  // ==================== Helper: 관찰 모둠 평가 페이지 추가 ====================
  function addObservationPage(orderLabel) {
    form.addPageBreakItem()
      .setTitle(orderLabel + ' 관찰 모둠 평가')
      .setHelpText('배정된 ' + orderLabel + ' 관찰 모둠의 발표를 보고 공정하고 따뜻하게 평가해 주세요.');

    form.addMultipleChoiceItem()
      .setTitle('[' + orderLabel + ' 관찰 모둠] 어느 모둠을 관찰했나요?')
      .setChoiceValues(groupChoices)
      .setRequired(true);

    form.addMultipleChoiceItem()
      .setTitle('[' + orderLabel + ' 관찰 모둠 · 동작과 박자] 음악 박자에 맞춰 동작을 정확하게 표현했나요?')
      .setChoiceValues(ratingChoices)
      .setRequired(true);

    form.addMultipleChoiceItem()
      .setTitle('[' + orderLabel + ' 관찰 모둠 · 모둠 협동심] 모둠원 모두가 소외되지 않고 함께 어울려 추었나요?')
      .setChoiceValues(ratingChoices)
      .setRequired(true);

    form.addMultipleChoiceItem()
      .setTitle('[' + orderLabel + ' 관찰 모둠 · 대형·창작] 대형 변화나 모둠만의 창작 동작이 멋졌나요?')
      .setChoiceValues(ratingChoices)
      .setRequired(true);

    form.addMultipleChoiceItem()
      .setTitle('[' + orderLabel + ' 관찰 모둠 · 자신감과 표정] 밝은 표정과 당당한 태도로 즐겁게 발표했나요?')
      .setChoiceValues(ratingChoices)
      .setRequired(true);

    form.addParagraphTextItem()
      .setTitle('[' + orderLabel + ' 관찰 모둠] 이 모둠에게 전하는 한 줄 응원 메시지를 적어 주세요.')
      .setHelpText('예: 박자가 딱 맞고 V자 대형으로 바뀔 때 정말 멋졌어요!')
      .setRequired(true);
  }

  // ==================== PAGE 2 & 3: 관찰 모둠 1, 2 ====================
  addObservationPage('첫 번째');
  addObservationPage('두 번째');

  // ==================== PAGE 4: 우리 모둠 & 자기 평가 ====================
  form.addPageBreakItem()
    .setTitle('우리 모둠 발표 & 나 스스로의 평가')
    .setHelpText('마지막으로 우리 모둠의 발표와 라인댄스 프로젝트 전체를 돌아보아요.');

  form.addMultipleChoiceItem()
    .setTitle('[우리 모둠 발표 평가] 우리 모둠은 서로 협동하며 연습한 만큼 멋지게 발표했나요?')
    .setChoiceValues(ratingChoices)
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('우리 모둠이 잘한 점과 아쉬운 점을 적어 주세요.')
    .setHelpText('예: 연습 때보다 표정이 밝았고 끝까지 박자를 잘 맞췄어요.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('[나 스스로의 평가] 나는 라인댄스 전 과정에서 끝까지 성실하고 즐겁게 참여했나요?')
    .setChoiceValues(ratingChoices)
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('라인댄스 프로젝트를 마치며 느낀 점을 적어 주세요.')
    .setHelpText('예: 처음엔 스텝이 헷갈렸지만 친구들과 연습하며 자신감이 생겼어요!')
    .setRequired(true);

  // 응답 자동 수집용 구글 스프레드시트 생성 및 연결
  var ss = SpreadsheetApp.create('5학년 라인댄스 · 최종 발표 평가 응답 모음');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // 링크 출력
  Logger.log('======================================================');
  Logger.log('✅ [최종 발표회 평가] 구글 폼 생성이 완료되었습니다!');
  Logger.log('▶ 학생 배포용 링크 (unit-data.js에 입력): ' + form.getPublishedUrl());
  Logger.log('▶ 교사용 폼 편집 링크: ' + form.getEditUrl());
  Logger.log('▶ 응답 모음 스프레드시트: ' + ss.getUrl());
  Logger.log('======================================================');
}
