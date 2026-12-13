// 2027 나만의 AI 달력 만들기 — 설정 파일
// 이 파일만 고치면 돼요. (index.html은 고치지 않아도 돼요)
window.APP_CONFIG = {
  // Apps Script 웹 앱 주소 (https://script.google.com/macros/s/.../exec)
  // 비워 두면 전시회가 '미리보기 모드'로 동작해요(그 브라우저에만 저장).
  apiUrl: 'https://script.google.com/macros/s/AKfycbydkmXXMulmTiFXQp2V8m1zd8qoTNRIvDLp3sIHAv-3VAdMA8Y5IO2nKYL_BtHICFYW/exec',

  // 2차시 Canva 학습지(월별 프롬프트 작성) 템플릿 링크 (2~4차시 바로가기 버튼)
  // Canva 학습지 → 공유 → '템플릿 링크'를 복사해 넣으면 학생이 누를 때마다 사본이 만들어져요.
  worksheetUrl: '',

  // 선생님 Canva 달력 템플릿 링크 (5차시 바로가기 버튼)
  canvaTemplateUrl: '',

  // 달력 이미지 비율 (3·4차시 꼬리 문장에 들어가요) 예: '가로 4:3', '세로 3:4'
  ratio: '가로 4:3',

  // 사이트 주소 (비워 두면 자동). 전시회 QR에 쓰여요.
  // 예: 'https://kyulssam.github.io/calendar-2027/'
  siteUrl: ''
};
