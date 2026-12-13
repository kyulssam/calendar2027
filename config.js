// 2027 나만의 AI 달력 만들기 — 설정 파일
// 이 파일만 고치면 돼요. (index.html은 고치지 않아도 돼요)
window.APP_CONFIG = {
  // Apps Script 웹 앱 주소 (https://script.google.com/macros/s/.../exec)
  // 비워 두면 전시회가 '미리보기 모드'로 동작해요(그 브라우저에만 저장).
  apiUrl: 'https://script.google.com/macros/s/AKfycbydkmXXMulmTiFXQp2V8m1zd8qoTNRIvDLp3sIHAv-3VAdMA8Y5IO2nKYL_BtHICFYW/exec',

  // Canva 프롬프트 활동지 템플릿 링크 (2~4차시 '📝 Canva 학습지' 버튼)
  // Canva 활동지 → 공유 → '템플릿 링크'를 복사해 넣으면 학생이 누를 때마다 사본이 만들어져요.
  worksheetUrl: 'https://canva.link/cqmahjozxvqo2cb',

  // 2027 달력 양식 템플릿 링크 (6차시 '📅 선생님 달력 템플릿' 버튼)
  canvaTemplateUrl: 'https://canva.link/yyaq7simsd0ahez',

  // 그림을 올릴 구글 드라이브 저장소 폴더 링크 (3~6차시 '📁 구글 드라이브' 버튼)
  // 비워 두면 구글 드라이브 첫 화면이 열려요. 예: calendar2027_back 폴더 링크
  driveUrl: '',

  // 달력 이미지 비율 (3·4차시 꼬리 문장에 들어가요). 달력 양식에 맞춰 정사각형.
  ratio: '1:1',

  // 사이트 주소 (비워 두면 자동). 전시회 QR에 쓰여요.
  // 예: 'https://calendar2027-kappa.vercel.app/'
  siteUrl: ''
};
