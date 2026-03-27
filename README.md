# MoodCalendar

프리미엄 감정 캘린더 + 다이어리 웹 애플리케이션

> **핵심 가치**: 일상 계획을 감정 인지 경험으로 변환하여 활동과 정서적 웰빙의 연결고리 이해 돕기

---

## 기능 개요

### 핵심 기능
- **감정 기록**: 이모지/슬라이더/색상으로 3초 내 감정 캡처
- **일기 작성**: 텍스트, 사진 첨부, 음성 입력 지원
- **통계 분석**: 주간/월간 리포트, 차트, 인사이트 제공
- **캘린더 뷰**: 감정 표시된 캘린더로 시각적 관리
- **연속 기록**: 스트릭 추적 및 알림

### 부가 기능
- **키보드 단축키**: Ctrl+N(새 일기), Ctrl+/(도움말), 등
- **데이터 백업**: JSON/CSV 형식으로보내기/가져오기
- **다국어 지원**: 한국어, 영어, 일본어
- **다크/라이트 모드**: 시스템 설정 연동
- **온보딩 가이드**: 4단계 인터랙티브 튜토리얼

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT |
| **Deployment** | Vercel |

---

## 설치 및 실행

```bash
# 저장소 클론
git clone <repo-url>
cd moodcalendar-web

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build
```

### 환경 변수 설정 (`.env`)

```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-super-secret-key
```

---

## 디자인 시스템

### 컬러 팔레트
- **Primary**: #6366F1 (Indigo)
- **Joy**: #FCD34D (Amber)
- **Calm**: #6EE7B7 (Emerald)
- **Sad**: #93C5FD (Blue)
- **Anxious**: #C4B5FD (Purple)
- **Angry**: #FCA5A5 (Red)

### 감정 매핑 (Moods)

| 이모지 | 이름 | 색상 | 점수 |
|--------|------|------|------|
| 😊 | Happy | #FCD34D | 8 |
| 😌 | Calm | #6EE7B7 | 7 |
| 😐 | Neutral | #D1D5DB | 5 |
| 😔 | Sad | #93C5FD | 3 |
| 😰 | Anxious | #C4B5FD | 2 |
| 😤 | Frustrated | #FCA5A5 | 2 |
| 😴 | Tired | #9CA3AF | 4 |
| 🤩 | Excited | #F472B6 | 9 |

---

## 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API 엔드포인트
│   ├── diary/             # 일기 페이지
│   ├── calendar/          # 캘린더 페이지
│   ├── analytics/         # 통계 페이지
│   └── page.tsx           # 홈
├── components/
│   ├── ui/                # UI 컴포넌트 (Skeleton, EmptyState, 등)
│   ├── diary/             # 일기 관련
│   ├── calendar/          # 캘린더 관련
│   ├── analytics/         # 통계 관련
│   ├── layout/            # 레이아웃 (Header, Footer)
│   └── providers/         # Context Providers
├── lib/                   # 유틸리티/DB 연결
├── models/                # MongoDB 모델
└── types/                 # TypeScript 타입
```

---

## API 엔드포인트

### 인증
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인

### 일기
- `GET /api/diary` - 전체 일기 조회
- `POST /api/diary` - 새 일기 작성
- `GET /api/diary/[id]` - 특정 일기 조회
- `PUT /api/diary/[id]` - 일기 수정
- `DELETE /api/diary/[id]` - 일기 삭제

### 통계
- `GET /api/stats` - 감정 통계 조회

### 업로드
- `POST /api/upload` - 이미지 업로드

### 알림
- `GET /api/notifications` - 알림 조회

---

## 데이터베이스 스키마

### Users
```javascript
{
  _id: ObjectId,
  email: String,           // Unique
  passwordHash: String,    // bcrypt
  name: String,
  avatarUrl: String,
  timezone: String,
  locale: String,
  // ... gamification fields
}
```

### DiaryEntries
```javascript
{
  _id: ObjectId,
  userId: ObjectId,        // Reference
  entryDate: String,       // YYYY-MM-DD
  entryTime: String,       // HH:mm
  mood: {
    emoji: String,
    name: String,
    color: String,
    score: Number          // 1-10
  },
  content: String,
  tags: [String],
  images: [String],        // URLs
  isFavorite: Boolean,
  isPinned: Boolean
}
```


---

## 구현된 컴포넌트 목록

### UI/UX 개선
- ✅ **Skeleton** - 로딩 스켈레톤 (Card, Stats, List, Chart)
- ✅ **EmptyState** - 빈 데이터 상태 UI
- ✅ **ErrorBoundary** - 에러 처리 및 폴백 UI
- ✅ **Onboarding** - 4단계 온보딩 가이드
- ✅ **ScrollToTop** - 스크롤 탑 + 프로그레스 링
- ✅ **FloatingActionButton** - 플로팅 액션 버튼
- ✅ **ShortcutsHelp** - 단축키 도움말 모달

### 부가 기능
- ✅ **VoiceInput** - 음성 인식으로 일기 작성
- ✅ **KeyboardShortcuts** - 단축키 시스템
- ✅ **DataExport** - JSON/CSV 데이터보내기/가져오기

---

## 개발 히스토리

### 주요 구현 단계
1. **기본 설정**: Next.js + TypeScript + Tailwind + MongoDB
2. **인증 시스템**: JWT 기반 로그인/회원가입
3. **일기 CRUD**: 작성, 조회, 수정, 삭제 기능
4. **이미지 업로드**: `/api/upload` 엔드포인트
5. **통계 기능**: `/api/stats` + MoodStatistics 컴포넌트
6. **알림 기능**: 실제 DB 기반 알림 시스템
7. **UI/UX 개선**: 스켈레톤, EmptyState, 에러 바운더리 등
8. **부가 기능**: 음성 입력, 단축키, 데이터 백업

---

## 라이선스

MIT License

---

## 문의

프로젝트 관련 문의는 이슈 트래커를 통해 부탁드립니다.
