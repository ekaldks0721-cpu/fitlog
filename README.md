# 운동 건강 일지 (웹앱)

운동·물·식단·체중(인바디)을 기록하는 웹앱이에요. Firebase에 로그인하면 휴대폰·컴퓨터 등 여러 기기에서 같은 기록을 볼 수 있어요.
GitHub Pages로 무료로 띄울 수 있어요.

## 1. Firebase 준비 (한 번만)

1. <https://console.firebase.google.com> 에서 **프로젝트 추가**를 눌러요. Google 애널리틱스는 꺼도 돼요.
2. **Authentication → 시작하기 → 로그인 방법**에서 아래 두 가지를 켜요.
   - **이메일/비밀번호**
   - **Google** (지원 이메일만 고르면 돼요)
3. **Firestore Database → 데이터베이스 만들기**를 눌러요.
   - 위치: `asia-northeast3 (서울)` 추천
   - **프로덕션 모드**로 시작
   - 만든 뒤 **규칙** 탭에 이 저장소의 `firestore.rules` 내용을 그대로 붙여 넣고 **게시**를 눌러요.
4. **프로젝트 설정(톱니바퀴) → 일반 → 내 앱**에서 웹 아이콘(`</>`)을 눌러 앱을 등록해요.
   Firebase Hosting은 체크하지 않아도 돼요. 화면에 나오는 `firebaseConfig`의 `apiKey`, `authDomain`, `projectId`, `appId` 값을 `config.js`에 넣어요.
   (이 값들은 공개되어도 괜찮아요. 기록은 3번의 보안 규칙이 지켜 줘요.)
5. **Authentication → 설정 → 승인된 도메인**에 `내아이디.github.io`를 추가해요. (Google 로그인에 필요해요.)

## 2. GitHub Pages 켜기

저장소 **Settings → Pages**에서 Source를 **Deploy from a branch**, Branch를 **main / (root)**로 고르고 저장해요.
1~2분 뒤 `https://내아이디.github.io/저장소이름/` 에서 열려요.
무료 계정에서 GitHub Pages를 쓰려면 저장소가 **공개(public)**여야 해요. 저장소에는 앱 코드와 공개 식품 데이터만 있고, 개인 기록은 Firebase에만 저장돼요.

## 3. 쓰기

- 처음 열면 로그인 화면이 보여요. Google 또는 이메일로 로그인하세요. 로그인 전에 적은 기록은 로그인할 때 계정으로 옮겨져요.
- 휴대폰에서는 브라우저 메뉴의 **홈 화면에 추가**를 누르면 앱처럼 쓸 수 있어요.
- 인터넷이 끊겨도 기록할 수 있고, 다시 연결되면 자동으로 동기화돼요.
- **기록 탭 → 백업**에서 모든 기록을 파일로 내보내거나 가져올 수 있어요. Claude 아티팩트 버전에서 내보낸 파일도 그대로 가져올 수 있어요.

## 데이터 출처

- 운동 목록·사진·설명: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (퍼블릭 도메인)
- 음식·프랜차이즈·가공식품 영양 정보: 식품의약품안전처 식품영양성분 데이터베이스 (공공누리)

## 파일 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 앱 전체 |
| `config.js` | Firebase 설정 값 |
| `firestore.rules` | Firestore 보안 규칙 (콘솔에 붙여 넣는 용도) |
| `exercises.json`, `guide.json`, `s/` | 운동 목록, 동작 설명, 동작 사진 |
| `foods.json` | 일반 음식·프랜차이즈 메뉴 |
| `p/` | 가공식품 (글자별로 나눠 필요한 것만 불러와요) |
| `pets/` | 동물 친구 그림 (align 앱의 8비트 동물 60종) |
| `fonts/` | 픽셀 글꼴 Galmuri11 (SIL OFL 1.1, 라이선스 파일 포함) |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | 홈 화면 설치·오프라인용 |

데이터 파일(`foods.json`, `p/` 등)을 바꾸면 `sw.js`의 `DATA` 이름 끝 숫자를 올려 주세요. 그래야 이미 설치한 기기도 새 데이터를 받아요.
