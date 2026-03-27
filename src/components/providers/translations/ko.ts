export const ko = {
  app: {
    name: 'MoodCalendar',
    tagline: '기록 • 성찰 • 성장',
  },
  navigation: {
    diary: '일기',
    timeline: '타임라인',
    calendar: '캘린더',
    analytics: '분석',
    settings: '설정',
    logout: '로그아웃',
  },
  login: {
    welcomeBack: '다시 오신 것을 환영합니다',
    subtitle: '감정 여정을 계속하세요. 기분을 추적하고, 패턴을 이해하며, 의도적으로 살아가세요.',
    joinUsers: '1만 명 이상의 사용자가 웰니스 여정을 함께하고 있습니다',
    signIn: '로그인',
    noAccount: '계정이 없으신가요?',
    createOne: '계정 만들기',
    email: '이메일 주소',
    password: '비밀번호',
    rememberMe: '로그인 상태 유지',
    forgotPassword: '비밀번호를 잊으셨나요?',
    orContinueWith: '또는 다음으로 계속',
    continueAsGuest: '게스트로 계속하기',
  },
  signup: {
    createAccount: '계정 만들기',
    subtitle: '오늘부터 자기 발견과 감정 웰니스의 여정을 시작하세요.',
    feature1: '매일의 기분을 추적하세요',
    feature2: '감정의 패턴을 발견하세요',
    feature3: 'AI 기반 통찰력과 가이던스',
    signUp: '회원가입',
    haveAccount: '이미 계정이 있으신가요?',
    signIn: '로그인',
    name: '이름',
    namePlaceholder: '홍길동',
    email: '이메일 주소',
    password: '비밀번호',
    passwordHint: '최소 8자 이상',
    confirmPassword: '비밀번호 확인',
    agreeToTerms: '다음에 동의합니다:',
    termsOfService: '서비스 이용약관',
    and: '및',
    privacyPolicy: '개인정보 처리방침',
    orContinueWith: '또는 다음으로 계속',
    passwordMismatch: '비밀번호가 일치하지 않습니다',
    acceptTerms: '약관에 동의해 주세요',
  },
  calendar: {
    title: '캘린더 및 이벤트',
    subtitle: '일정을 관리하고 이벤트가 기분에 미치는 영향을 추적하세요',
  },
  home: {
    greeting: '좋은 아침이에요, 친구',
    subtitle: '오늘 기분이 어떠신가요?',
    aiCompanion: 'AI Companion',
    selectMood: '기분을 선택하세요',
  },
  mood: {
    title: '기분을 선택하세요',
    happy: '행복',
    calm: '평온',
    excited: '신남',
    neutral: '보통',
    sad: '슬픔',
    anxious: '불안',
    frustrated: '답답',
    tired: '피곤',
  },
  editor: {
    titlePlaceholder: '제목 (선택사항)',
    contentPlaceholder: '오늘 기분이 어떠신가요? 여기에 생각을 적어보세요...',
    focusTitlePlaceholder: '일기 제목...',
    focusContentPlaceholder: '여기에 생각을 적어보세요...',
    wordCount: '단어',
    save: '저장하기',
    saving: '저장 중...',
    favorite: '즐겨찾기',
    addTag: '태그 추가...',
    aiPrompts: 'AI 프롬프트',
    prompts: '프롬프트',
    focusMode: '집중 모드',
    needInspiration: '영감이 필요하신가요? 이런 프롬프트를 시도해보세요:',
    exit: '나가기 (ESC)',
  },
  ai: {
    companion: 'AI 동반자',
    online: '온라인',
    welcomeMessage: `안녕하세요! 저는 당신의 성찰 동반자입니다. 다음을 도와드릴 수 있어요:

• 감정을 더 깊이 탐색하기
• 기분에 따른 글쓰기 프롬프트 제안
• 일기 패턴 파악하기
• 자기 성찰을 위한 부드러운 안내

지금 기분이 어떠신가요?`,
    tryAsking: '이렇게 물어보세요:',
    typeMessage: '메시지를 입력하세요...',
    suggestions: {
      understand: '왜 이런 기분인지 이해하고 싶어요',
      patterns: '최근 기분에서 어떤 패턴이 보이나요?',
      mindfulness: '마음챙김 운동을 추천해주세요',
      prompt: '오늘 글쓰기 프롬프트를 주세요',
    },
    responses: {
      patterns: `최근 일기를 분석한 결과, 이런 패턴을 발견했어요:

🌅 아침에 더 긍정적인 경향이 있어요 (평균 7.2/10)
🌙 저녁에는 성찰과 평온함이 많아요
💪 운동하는 날 기분 점수가 더 높아요

긍정적인势를 유지할 수 있는 활동을 추천해드릴까요?`,
      mindfulness: `간단한 5분 마음챙김 운동이에요:

1️⃣ 편안한 자세를 찾으세요
2️⃣ 눈을 감고 3번 깊게 숨을 쉬세요
3️⃣ 지금 느껴지는 5가지를 인식하세요
4️⃣ 현재 감정을 판단하지 말고 받아들이세요
5️⃣ 다음 시간을 위한 긍정적인 의도를 세우세요

더 긴 명상을 안내해드릴까요?`,
      explore: `들었어요. 이 감정을 함께 탐색해보아요...

🤔 감정은 여러 겹으로 이루어져 있어요. 이런 것들과 연결될 수 있어요:

• 최근 사건이나 상호작용
• 충족되지 않은 필요나 기대
• 신체 상태 (수면, 영양, 운동)
• 근저에 있는 생각이나 믿음

오늘 이 감정을 유발한 원인을 탐색해보고 싶으신가요?`,
    },
  },
  calendar: {
    title: '캘린더',
    events: '일정',
    dailySchedule: '일일 일정',
    addEvent: '새 일정 추가',
    eventTitle: '제목',
    startTime: '시작 시간',
    duration: '소요 시간 (분)',
    category: '카테고리',
    cancel: '취소',
    add: '추가',
    categories: {
      work: '일',
      personal: '개인',
      health: '건강',
      social: '사교',
      other: '기타',
    },
  },
  timeline: {
    title: '나의 타임라인',
    description: '감정 여정의 모든 기록을 둘러보세요',
    loadMore: '더 많은 기록 불러오기',
  },
  analytics: {
    title: '나의 분석',
    description: '감정 웰빙의 패턴과 통찰을 발견하세요',
    timeRange: {
      '7d': '지난 7일',
      '30d': '지난 30일',
      '90d': '지난 3개월',
      '1y': '지난 1년',
    },
    stats: {
      avgMood: '평균 기분',
      totalEntries: '총 일기 수',
      currentStreak: '현재 연속',
      positiveDays: '긍정적인 날',
      days: '일',
    },
    charts: {
      moodTrend: '기분 추이',
      moodDistribution: '기분 분포',
      dayOfWeek: '요일별 기분',
      aiInsights: 'AI 통찰',
    },
    insights: {
      pattern: '패턴',
      correlation: '상관관계',
      trend: '추세',
    },
  },
  settings: {
    title: '설정',
    description: 'MoodCalendar 경험을 맞춤화하세요',
    sections: {
      profile: '프로필',
      appearance: '외관',
      notifications: '알림',
      privacy: '개인정보 보안',
      data: '데이터',
    },
    profile: {
      edit: '프로필 수정',
    },
    appearance: {
      theme: '테마',
      themeDesc: '원하는 테마를 선택하세요',
      language: '언어',
      languageDesc: '언어를 선택하세요',
      themes: {
        light: '밝음',
        dark: '어두움',
        system: '시스템',
      },
      languages: {
        en: '영어',
        ko: '한국어',
        ja: '일본어',
      },
    },
    notifications: {
      dailyReminder: '일일 알림',
      dailyReminderDesc: '매일 일기 작성을 알려드려요',
      weeklyReport: '주간 보고서',
      weeklyReportDesc: '주간 기분 분석 보고서를 받아보세요',
      streakAlert: '연속 알림',
      streakAlertDesc: '일기 연속 기록에 대한 알림을 받아보세요',
      aiInsights: 'AI 통찰',
      aiInsightsDesc: 'AI가 생성한 기분 통찰을 받아보세요',
    },
    privacy: {
      encryption: '종단간 암호화',
      encryptionDesc: '모든 일기 항목을 암호화합니다',
      biometric: '생체 인식 잠금',
      biometricDesc: '지문 또는 얼굴 인식으로 잠금 해제',
      cloudSync: '클라우드 동기화',
      cloudSyncDesc: '기기 간 일기 동기화',
    },
    data: {
      export: '데이터보내기',
      exportDesc: '모든 일기를 JSON으로 다운로드',
      delete: '모든 데이터 삭제',
      deleteDesc: '이 작업은 되돌릴 수 없습니다',
    },
    version: 'MoodCalendar v1.0.0',
  },
  streak: {
    current: '현재 연속',
    best: '최고 연속',
    thisWeek: '이번 주',
    newRecord: '새 기록!',
  },
  common: {
    today: '오늘',
    yesterday: '어제',
    cancel: '취소',
    save: '저장',
    edit: '수정',
    delete: '삭제',
    close: '닫기',
    loading: '로딩 중...',
    search: '검색...',
    searchPlaceholder: '일기, 태그, 내용 검색...',
    noEntries: '검색어를 입력하세요...',
    result: '결과',
    results: '결과',
    tags: '태그',
    days: '일',
    entries: '일기',
    untitled: '제목 없음',
    of: '의',
  },
  theme: {
    light: '라이트 모드',
    dark: '다크 모드',
  },
  sidebar: {
    recent: '최근',
  },
  notifications: {
    streak: '5일 연속 기록 중입니다! 계속坚持하세요!',
    insight: '새로운 통찰: 일요일은 보통 평온합니다',
  },
  export: {
    formats: {
      json: '모든 메타데이터가 포함된 완전한 데이터',
      markdown: '읽기 쉬운 텍스트 형식',
      csv: '스프레드시트 호환',
    },
    range: {
      all: '모든 일기',
    },
    selectFormat: '형식 선택',
    dateRange: '날짜 범위',
    download: '다운로드',
    exporting: '보내는 중...',
    success: '보내기 완료!',
    downloaded: '데이터가 다운로드되었습니다',
  },
  analytics: {
    title: '분석 대시보드',
    subtitle: '감정 웰빙에 대한 패턴과 통찰을 발견하세요',
    overview: '개요',
    achievements: '업적',
    timeRange: {
      '7d': '지난 7일',
      '30d': '지난 30일',
      '90d': '지난 3개월',
      '1y': '지난 1년',
    },
    stats: {
      averageMood: '평균 기분',
      totalEntries: '총 일기 수',
      currentStreak: '현재 연속',
      positiveDays: '긍정적인 날',
      best: '최고!',
    },
    charts: {
      moodTrend: '기분 추세',
      moodDistribution: '기분 분포',
      dayOfWeek: '요일별 기분',
      moodHeatmap: '기분 히트맵',
      aiInsights: 'AI 통찰',
    },
    insights: {
      pattern: '패턴',
      correlation: '상관관계',
      trend: '추세',
      moreData: '더 많은 일기를 써서 AI 통찰을 얻으세요',
    },
  },
  timeline: {
    title: '타임라인',
    subtitle: '모든 감정 여정 일기를 둘러보세요',
    search: '일기 검색',
    filterTitle: '일기 필터',
    showing: '보여주기',
    sort: {
      title: '정렬 기준',
      newest: '최신순',
      oldest: '오래된순',
      highest: '가장 높은 기분',
      lowest: '가장 낮은 기분',
      longest: '가장 긴 일기',
    },
    filter: {
      title: '필터 및 정렬',
      allTime: '전체 기간',
      custom: '사용자 지정 범위',
      dateRange: '날짜 범위',
      other: '기타 필터',
      hasMedia: '사진 또는 오디오 포함',
      favorites: '즐겨찾기만',
      apply: '필터 적용',
      reset: '모두 초기화',
    },
  },
  profile: {
    editTitle: '프로필 수정',
    name: '이름',
    email: '이메일 주소',
    avatar: '프로필 사진',
    changePassword: '비밀번호 변경',
    currentPassword: '현재 비밀번호',
    newPassword: '새 비밀번호',
    confirmNewPassword: '새 비밀번호 확인',
  },
  common: {
    cancel: '취소',
    save: '저장',
    edit: '수정',
    delete: '삭제',
    create: '생성',
    close: '닫기',
    back: '뒤로',
    next: '다음',
    done: '완료',
    search: '검색',
    loading: '로딩 중...',
    result: '결과',
    results: '결과',
    tags: '태그',
    days: '일',
    entries: '일기',
    untitled: '제목 없음',
    of: '의',
  },
};
