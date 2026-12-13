# Japanese Context Coach — 무료 MVP

프로그래밍 경험이 없는 사용자를 위한 iPhone 우선 일본어 학습 PWA입니다.

## 현재 구현된 기능
- 한국어 키워드 질문 및 내장 표현 분석
- 자연스러운 표현 / 정중한 표현 / 비즈니스 표현 구분
- 예문 및 한국어 뜻
- iPhone 브라우저 일본어 음성 재생(Web Speech API 지원 여부에 따름)
- 표현 저장 및 삭제
- 저장 표현 기반 간단 복습
- PWA 기본 설정 및 오프라인 캐시
- 데이터는 현재 사용 중인 브라우저의 localStorage에 저장

## 중요한 제한
- 현재 버전은 완전한 생성형 AI가 아닙니다. 내장된 표현 4종과 키워드 매칭으로 작동합니다.
- 목록에 없는 자유 질문은 ChatGPT에 붙여넣을 질문문을 복사합니다.
- OpenAI API는 별도 과금이 발생할 수 있으므로 무료 조건에 맞춰 API 키를 넣지 않았습니다.
- Google Fonts는 온라인일 때만 불러옵니다. 기본 글꼴로도 사용 가능합니다.

## iPhone에 설치하는 방법
PWA는 HTTPS 주소에서 제공되어야 홈 화면 설치와 서비스워커 캐시가 정상 동작합니다.

### 가장 쉬운 무료 배포: GitHub Pages
1. GitHub 계정을 만듭니다.
2. 새 Public repository를 만듭니다. 예: `japanese-context-coach`
3. 압축을 풀고 파일 6개와 이 README를 저장소 최상위에 업로드합니다.
4. 저장소 Settings → Pages로 이동합니다.
5. Build and deployment에서 Deploy from a branch를 선택합니다.
6. Branch는 `main`, folder는 `/ (root)`로 선택하고 Save를 누릅니다.
7. 몇 분 뒤 표시되는 `https://계정명.github.io/japanese-context-coach/` 주소를 iPhone Safari에서 엽니다.
8. 공유 버튼 → 홈 화면에 추가 → 추가를 누릅니다.

## 업데이트
파일을 수정한 뒤 GitHub 저장소에 다시 업로드하면 배포됩니다. 캐시가 남으면 Safari를 새로고침하거나 홈 화면 앱을 다시 실행하세요.

## 개인정보
저장한 표현은 해당 기기의 브라우저 저장소에 보관됩니다. 브라우저 데이터 삭제 시 함께 삭제될 수 있습니다. 다른 기기와 자동 동기화되지 않습니다.
