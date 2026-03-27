'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Headphones, User, X, HelpCircle } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface FAQItem {
  question: string;
  answer: string;
  keywords: string[];
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

// Levenshtein distance for fuzzy matching
function levenshteinDistance(a: string, b: string): number {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] = b.charAt(i - 1) === a.charAt(j - 1)
        ? matrix[i - 1][j - 1]
        : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
    }
  }
  return matrix[b.length][a.length];
}

function fuzzyMatch(query: string, target: string, threshold: number = 0.3): boolean {
  const distance = levenshteinDistance(query.toLowerCase(), target.toLowerCase());
  const maxLength = Math.max(query.length, target.length);
  return distance / maxLength <= threshold;
}

// Comprehensive FAQ Database - Korean (No Emojis)
const FAQ_KO: FAQItem[] = [
  // Account Management
  {
    question: '비밀번호를 잊어버렸어요',
    answer: '비밀번호 재설정 방법:\n\n1. 로그인 페이지에서 "비밀번호 찾기" 클릭\n2. 가입한 이메일 주소 입력\n3. 이메일로 전송된 재설정 링크 클릭 (유효시간 1시간)\n4. 새로운 비밀번호 설정\n\n이메일이 안 오면 스팸함을 확인해보세요!',
    keywords: ['비번','비밀번호', '잊어버렸', '찾기', 'reset', 'password', '분실', '재설정', '몰라', '까먹'],
    category: 'account',
    relatedQuestions: ['이메일 변경', '계정 찾기']
  },
  {
    question: '이메일 주소를 변경하고 싶어요',
    answer: '이메일 변경 방법:\n\n1. 설정 > 프로필 수정\n2. "이메일 주소" 필드 클릭\n3. 새 이메일 입력 후 "인증 메일 발송"\n4. 새 이메일로 온 인증 코드 입력\n5. 저장 완료!\n\n변경 후 기존 이메일로는 로그인할 수 없어요.',
    keywords: ['이메일', '메일', '변경', '수정', '바꾸', 'email', '바꾸고', '교체'],
    category: 'account',
    relatedQuestions: ['비밀번호 변경', '계정 탈퇴']
  },
  {
    question: '회원탈퇴는 어떻게 하나요?',
    answer: '회원탈퇴 절차:\n\n1. 설정 > 개인정보 보호 > 데이터\n2. "모든 데이터 삭제" 클릭\n3. 탈퇴 사유 선택 (선택사항)\n4. "계정 영구 삭제" 확인\n\n주의사항:\n- 모든 일기, 설정, 통계가 즉시 삭제됩니다\n- 삭제된 데이터는 복구할 수 없습니다\n- 30일 이내 재가입 시 데이터 복구 불가\n\n고민중이시라면 일시적으로 "휴면 모드"를 이용해보세요!',
    keywords: ['탈퇴', '회원탈퇴', '계정삭제', 'delete', '계정', '그만', '끝', '삭제', '해지'],
    category: 'account',
    relatedQuestions: ['데이터 백업', '휴면 모드']
  },
  {
    question: '계정을 여러 개 만들 수 있나요?',
    answer: '계정 정책:\n\n- 한 기기에서 여러 계정 사용 가능\n- 각 계정은 독립적인 데이터 보유\n- 단, 무료 버전은 계정당 1일 1회 일기 제한\n\n계정 추가하기:\n1. 설정 > 계정 > "계정 추가"\n2. 새 이메일로 가입 또는 로그아웃 후 새 계정\n3. 계정 전환은 설정에서 간편하게!',
    keywords: ['여러개', '계정', '추가', 'multiple', '계정', '두개', '계정'],
    category: 'account'
  },
  
  // Payment & Subscription
  {
    question: '구독 취소/환불은 어떻게 하나요?',
    answer: '구독 관리:\n\n구독 취소:\n- 설정 > 구독 > "구독 취소"\n- 현재 결제 기간까지는 사용 가능\n- 다음 결제일부터 취소 적용\n\n환불 정책:\n- 첫 구독 7일 이내: 전액 환불\n- 7일 이후: 남은 기간 일할 계산\n- 연간 결제 시: 남은 월 수 x 월간 요금\n\n환불 처리: 3~5 영업일 소요',
    keywords: ['구독', '취소', '환불', '결제', '해지', 'subscription', 'refund', '멤버십', '유료'],
    category: 'payment',
    relatedQuestions: ['무료 vs 유료', '결제 수단 변경']
  },
  {
    question: '무료와 유료의 차이점은?',
    answer: '플랜 비교:\n\n무료 (Free):\n- 하루 1회 일기 작성\n- 기본 통계 (7일)\n- 기본 테마 3개\n- 광고 있음\n\n프리미엄 (4,900원/월):\n- 무제한 일기 작성\n- AI 인사이트 & 분석\n- 고급 통계 (무제한 기간)\n- 모든 테마 & 배경\n- 광고 없음\n- PDF/CSV보내기\n\n프로 (9,900원/월):\n- 프리미엄 모든 기능\n- 종단간 암호화\n- 음성 녹음 (30분)\n- 우선 지원\n\n연간 결제 시 2개월 무료!',
    keywords: ['무료', '유료', '차이', '구독', '플랜', 'free', 'premium', '가격', '요금', '비용', '얼마'],
    category: 'payment',
    relatedQuestions: ['구독 취소', '학생 할인']
  },
  {
    question: '결제 수단을 변경하고 싶어요',
    answer: '결제 수단 변경:\n\n1. 설정 > 구독 > "결제 수단 관리"\n2. "새 카드 등록" 또는 기존 카드 선택\n3. 다음 결제일부터 새로운 수단으로 청구됩니다\n\n팁:\n- 카드 만료 전 자동 알림\n- 여러 카드 중 기본 결제 수단 설정 가능\n- 페이Pal, 카카오페이, 네이버페이 지원',
    keywords: ['결제', '카드', '수단', '변경', '카드', 'payment', '카드', '등록'],
    category: 'payment'
  },
  {
    question: '학생/군인 할인이 있나요?',
    answer: '특별 할인:\n\n- 학생 할인: 50% (학교 이메일 인증)\n- 군인 할인: 50% (군복무증 업로드)\n- 교사/의료진: 30%\n- 1년 이상 사용자: 충성 고객 20%\n\n신청 방법:\n1. 설정 > 구독 > "학생/할인 신청"\n2. 해당 자격 증명 업로드\n3. 24시간 이내 승인\n\n친구 초대: 친구가 구독 시 1개월 무료!',
    keywords: ['학생', '할인', '군인', '교사', '할인', 'student', 'discount', '혜택', '쿠폰'],
    category: 'payment'
  },
  
  // Data & Export
  {
    question: '데이터를 백업/보내기 하고 싶어요',
    answer: '데이터 보내기:\n\n지원 형식:\n- JSON (완전한 데이터 + 메타데이터)\n- CSV (스프레드시트용)\n- Markdown (읽기 쉬운 텍스트)\n- PDF (프리미엄 전용, 예쁘게 인쇄)\n\n보내기 방법:\n1. 설정 > 데이터 > "데이터보내기"\n2. 날짜 범위 선택 (전체/특정 기간)\n3. 형식 선택 후 "보내기"\n4. 이메일로 다운로드 링크 수신\n\n모든 파일은 암호화되어 전송됩니다.',
    keywords: ['백업', '보내기', 'export', '데이터', '저장', 'download', '파일', '옮기기', '이전'],
    category: 'data',
    relatedQuestions: ['데이터 가져오기', 'iCloud 동기화']
  },
  {
    question: '다른 앱에서 데이터를 가져올 수 있나요?',
    answer: '데이터 가져오기:\n\n지원하는 앱:\n- Day One (JSON)\n- Journey (.zip)\n- Diaro (CSV)\n- Google Keep (JSON)\n- Apple Notes (PDF 변환 후)\n\n가져오기 방법:\n1. 설정 > 데이터 > "데이터 가져오기"\n2. 원본 앱 선택\n3. 파일 업로드 (드래그 앤 드롭 지원)\n4. 일기별 미리보기 확인\n5. "가져오기 실행"\n\n대량 가져오기는 시간이 소요될 수 있습니다.',
    keywords: ['가져오기', 'import', '이전', '옮기기', 'dayone', 'journey', '다른앱', '마이그레이션'],
    category: 'data'
  },
  {
    question: '데이터는 안전하게 보관되나요?',
    answer: '보안 체계:\n\n암호화:\n- 전송: TLS 1.3 (은행급)\n- 저장: AES-256 (군용)\n- 백업: RSA-4096 키 페어\n\n인증:\n- ISO 27001 정보 보안 인증\n- SOC 2 Type II 준수\n- GDPR 개인정보보호법 준수\n\n접근 제어:\n- 당사 직원도 내용 확인 불가\n- 제3자 제공 절대 없음\n- 정부 요청 시에도 암호화된 채 제공\n\n서버 위치: 한국 (AWS Seoul)',
    keywords: ['보안', '암호화', '안전', '개인정보', '보호', 'privacy', 'security', '해킹', '유출', '프라이버시'],
    category: 'data',
    relatedQuestions: ['데이터 백업', '계정 탈퇴']
  },
  
  // Features
  {
    question: '알림 설정은 어디서 하나요?',
    answer: '알림 설정 가이드:\n\n위치: 설정 > 알림\n\n알림 종류:\n- 일기 리마인더 (매일 오후 9시 기본)\n- 연속 기록 알림 (23:00 미작성 시)\n- 주간 요약 (월요일 아침)\n- 월간 인사이트 (1일)\n- 업적 달성 축하\n\n커스터마이징:\n- 시간 설정 (15분 단위)\n- 요일 선택 (주말만 꺼기 등)\n- 알림음 ON/OFF\n- 진동 강도\n\n방해금지 모드도 있어요!',
    keywords: ['알림', '푸시', '리마인더', 'notification', '설정', '시간', '변경', '끄', '켜'],
    category: 'feature',
    relatedQuestions: ['연속 기록', '주간 요약']
  },
  {
    question: '일기 작성 시간을 바꾸고 싶어요',
    answer: '일기 시간 변경:\n\n1. 설정 > 일기 > "기본 시간대"\n2. 원하는 시간 선택 (예: 22:00 취침 전)\n3. 타임존 설정 가능 (여행 시 유용)\n\n유연한 기능:\n- 어제 날짜로 작성 가능 (오전 3시까지)\n- 여러 번 작성 (프리미엄)\n- 자동 저장 (5초마다)\n\n리마인더도 함께 조정됩니다!',
    keywords: ['시간', '시간대', 'timezone', '시간', '변경', '시간', '설정', '날짜', '어제'],
    category: 'feature'
  },
  {
    question: '기분 이모지를 커스텀할 수 있나요?',
    answer: '커스텀 무드 설정:\n\n프리미엄 전용 기능:\n1. 설정 > 일기 > "기분 스타일"\n2. "커스텀 무드 추가"\n3. 이모지 선택 (200+ 개)\n4. 색상 선택 (색상표 또는 HEX 입력)\n5. 이름 지정 (예: "황홀한", "우울한")\n\n추가 기능:\n- 기분 점수 직접 설정 (1-10)\n- 무드 태그 추가\n- 통계에서 별도 표시\n\n프리셋:\n- 미니멀 (5개)\n- 스탠다드 (8개)\n- 디테일 (12개)\n- 풀 (20개)',
    keywords: ['이모지', '무드', '커스텀', '커스텀', '기분', 'emoji', '이모티콘', '스티커', '감정'],
    category: 'feature'
  },
  {
    question: '사진을 일기에 넣을 수 있나요?',
    answer: '미디어 첨부:\n\n지원 형식:\n- 사진: JPG, PNG, HEIC (최대 10MB/장)\n- 동영상: 30초 미만 (프리미엄)\n- 음성: 3분 녹음 (프리미엄)\n- 파일: PDF 문서\n\n첨부 방법:\n1. 일기 작성 중 "클립" 아이콘 클릭\n2. 드래그 앤 드롭으로 파일 이동\n3. 여러 장 선택 가능 (최대 5장)\n\n클라우드:\n- 모든 미디어는 암호화되어 저장\n- 30일간 백업 보관\n- Wi-Fi에서만 자동 업로드 설정 가능',
    keywords: ['사진', '이미지', '첨부', '사진', 'picture', 'photo', '미디어', '업로드', '파일'],
    category: 'feature'
  },
  {
    question: '주간/월간 통계를 보고 싶어요',
    answer: '통계 보기:\n\n위치: 분석 탭 또는 설정 > 데이터 > 통계\n\n제공 통계:\n- 기분 추이 그래프 (선/막대)\n- 요일별 기분 패턴\n- 시간대별 분석\n- 월경 주기 연동 (선택)\n- 날씨와 기분 상관관계\n- 워드 클라우드 (많이 쓴 단어)\n\n공유:\n- 이미지로 저장\n- SNS 공유\n- PDF 리포트 (프리미엄)\n\n주간 요약은 매주 월요일 아침 9시에 알림으로 발송됩니다!',
    keywords: ['통계', '분석', '그래프', '통계', 'analytics', '리포트', '인사이트', '패턴', '기록'],
    category: 'feature',
    relatedQuestions: ['데이터 백업', 'AI 인사이트']
  },
  
  // Technical
  {
    question: '앱이 너무 느려요',
    answer: '성능 개선 방법:\n\n즉시 해결:\n1. 앱 완전 종료 후 재실행\n2. 설정 > 캐시 삭제\n3. 불필요한 오래된 일기 정리\n\n기기 최적화:\n- iOS/Android 최신 버전 업데이트\n- 저장 공간 1GB 이상 확보\n- 백그라운드 앱 정리\n\n네트워크:\n- Wi-Fi 권장 (모바일 데이터는 느릴 수 있음)\n- VPN 끄기\n- DNS 8.8.8.8 변경 시도\n\n지속적 문제 시:\n- 설정 > 디버그 모드 ON > 로그 전송\n- 또는 support@moodcalendar.app',
    keywords: ['느림', '속도', '버벅', '렉', 'slow', 'performance', '최적화', '빠르', '로딩', '느린'],
    category: 'technical'
  },
  {
    question: '동기화가 안 돼요',
    answer: '동기화 문제 해결:\n\n기본 확인:\n1. 인터넷 연결 확인\n2. 로그인 상태 확인 (설정 > 계정)\n3. 동기화 버튼 수동 클릭 (새로고침)\n\n고급 해결:\n- 설정 > "강제 동기화" 실행\n- 앱 데이터 초기화 (설정 > 데이터 > 재설정)\n- 재로그인\n\n동기화 상태 확인:\n- 마지막 동기화 시간 확인\n- 대기 중인 변경사항 수\n- 충돌된 항목 목록\n\n주의: 동기화 중 데이터 충돌이 있으면 최신 버전이 우선 적용됩니다.',
    keywords: ['동기화', '싱크', 'sync', '업로드', '다운로드', '클라우드', '백업', '안됨', '오류', 'sync'],
    category: 'technical'
  },
  {
    question: '다크 모드를 켜고 싶어요',
    answer: '다크 모드 설정:\n\n1. 설정 > 외관 > 테마\n2. "어두움" 선택\n\n추가 옵션:\n- 시스템 따라가기 (자동 전환)\n- 일몰/일출 시간에 맞춰 전환\n- 무드 기반 적응형 (기분에 따라 색상 변화)\n\nOLED 블랙:\n- 완전한 검정 (#000000)으로 배터리 절약\n- 설정 > 외관 > "OLED 다크 모드"\n\n다크 모드는 밤에 눈의 피로를 줄여줍니다.',
    keywords: ['다크', '어두운', '밤', '테마', 'dark', 'black', '모드', '테마', '색상'],
    category: 'feature'
  },
  
  // Contact
  {
    question: '연락처가 궁금해요',
    answer: '고객센터 연락처:\n\n실시간 채팅 (가장 빠름):\n- 지금 보고 계신 이 창!\n- 평일 9:00-18:00 즉시 응답\n\n이메일:\n- support@moodcalendar.app\n- 24시간 접수, 평일 기준 4시간 내 답변\n\n전화:\n- 02-1234-5678\n- 평일 10:00-17:00\n- 점심시간 12:00-13:00 제외\n\nSNS:\n- 카카오톡: @무드캘린더\n- 인스타그램: @moodcalendar\n- 트위터: @moodcalendar\n\n버그 신고:\n- 설정 > 피드백 > "버그 신고"',
    keywords: ['연락처', '전화', '이메일', '고객센터', '문의', 'contact', '전화번호', '연락', '상담', '문의처'],
    category: 'general'
  },
  {
    question: '새로운 기능을 제안하고 싶어요',
    answer: '기능 제안:\n\n로드맵 투표:\n- 설정 > 피드백 > "기능 제안"\n- 다른 사용자들의 아이디어에 투표\n\n직접 제안:\n- feedback@moodcalendar.app\n- 제목에 [기능제안] 태그 필수\n\n현재 개발 중:\n- 음성 일기 (AI 필터링)\n- 위치 기반 추천\n- 그룹 일기 (커플/가족)\n- Apple Watch 앱\n\n채택 시 혜택:\n- 제안자 명예의 전당 등재\n- 프리미엄 1년 무료\n- 베타 테스터 자격',
    keywords: ['제안', '기능', '아이디어', 'feedback', '개선', '추가', '만들', '제안', '로드맵'],
    category: 'general'
  },
  {
    question: '버그를 신고하고 싶어요',
    answer: '버그 신고:\n\n자동 신고 (권장):\n1. 설정 > 피드백 > "버그 신고"\n2. "자동 로그 첨부" ON\n3. 문제 상황 간단히 설명\n4. 제출\n\n수동 신고:\n- 버그@moodcalendar.app\n- 포함해야 할 정보:\n  - 기기 모델 (iPhone 15 Pro 등)\n  - OS 버전 (iOS 17.1 등)\n  - 앱 버전 (설정 > 정보)\n  - 재현 단계\n  - 스크린샷/화면녹화\n\n우선순위:\n- P0 (크리티컬): 4시간 내 답변\n- P1 (중요): 24시간 내 답변\n- P2 (일반): 72시간 내 답변\n\n버그 신고 시 프리미엄 1개월 무료!',
    keywords: ['버그', '오류', '에러', '고장', 'bug', 'error', 'issue', '문제', '작동', '안됨', '오류'],
    category: 'general'
  }
];

// FAQ Database
const FAQ_DATABASE: Record<string, FAQItem[]> = {
  ko: FAQ_KO,
  en: [
    {
      question: 'I forgot my password',
      answer: 'Click "Forgot password" on the login page. We\'ll send a reset link to your registered email.',
      keywords: ['password', 'forgot', 'reset', 'find', 'lost']
    },
    {
      question: 'How do I delete my account?',
      answer: 'Go to Settings > Account Management > Delete Account. All data will be permanently deleted and cannot be recovered.',
      keywords: ['delete', 'account', 'withdraw', 'cancel', 'close']
    },
    {
      question: 'How to backup/export my data?',
      answer: 'Go to Settings > Data Management > Export Data. You can export in JSON or CSV format.',
      keywords: ['backup', 'export', 'data', 'download', 'save']
    },
    {
      question: 'How to cancel/refund subscription?',
      answer: 'Cancel anytime in Settings > Subscription. Full refund within 7 days of first purchase. Prorated refund after that.',
      keywords: ['subscription', 'cancel', 'refund', 'payment', 'unsubscribe']
    },
    {
      question: 'Is my diary data secure?',
      answer: 'Yes, all diary entries are encrypted with AES-256. Our staff cannot access your content, and we never share with third parties without consent.',
      keywords: ['security', 'encryption', 'safe', 'privacy', 'secure']
    },
    {
      question: 'Free vs Premium differences?',
      answer: 'Free: 1 entry/day, basic stats\nPremium: Unlimited entries, AI insights, advanced analytics, PDF export, no ads',
      keywords: ['free', 'premium', 'difference', 'plan', 'subscription']
    },
    {
      question: 'Where are notification settings?',
      answer: 'Go to Settings > Notifications to toggle daily reminders, weekly summaries, and achievement alerts.',
      keywords: ['notification', 'push', 'reminder', 'alert', 'settings']
    },
    {
      question: 'How can I contact you?',
      answer: 'Email: support@moodcalendar.app\nPhone: +1-800-MOOD-APP (Mon-Fri 9AM-6PM)\nLive chat: Available in settings',
      keywords: ['contact', 'phone', 'email', 'support', 'help center']
    }
  ],
  ja: [
    {
      question: 'パスワードを忘れました',
      answer: 'ログインページで「パスワードを忘れた」をクリックしてください。登録メールアドレスにリセットリンクを送信します。',
      keywords: ['パスワード', '忘れた', 'リセット', '探す', '紛失']
    },
    {
      question: 'アカウントを削除する方法',
      answer: '設定 > アカウント管理 > アカウント削除から行えます。削除後、すべてのデータは永久に消去され復元できません。',
      keywords: ['削除', 'アカウント', '退会', '解約', '閉鎖']
    },
    {
      question: 'データのバックアップ/エクスポート方法',
      answer: '設定 > データ管理 > データエクスポートでJSONまたはCSV形式で保存できます。',
      keywords: ['バックアップ', 'エクスポート', 'データ', 'ダウンロード', '保存']
    },
    {
      question: 'サブスクリプションの解約/返金',
      answer: '設定 > サブスクリプション管理で解約可能です。初回購入から7日以内は全額返金、それ以降は日割り計算されます。',
      keywords: ['サブスクリプション', '解約', '返金', '決済', 'キャンセル']
    },
    {
      question: '日記は安全に保管されますか？',
      answer: 'はい、すべての日記はAES-256で暗号化されます。スタッフも内容を確認できず、同意なく第三者に提供されません。',
      keywords: ['セキュリティ', '暗号化', '安全', 'プライバシー', '保護']
    },
    {
      question: '無料と有料の違いは？',
      answer: '無料：1日1回の日記作成、基本統計\n有料：無制限の日記、AIインサイト、高度な分析、PDFエクスポート、広告なし',
      keywords: ['無料', '有料', '違い', 'プラン', 'サブスクリプション']
    },
    {
      question: '通知設定はどこで行いますか？',
      answer: '設定 > 通知設定で日記リマインダー、週間サマリー、アチーブメント通知などのON/OFFができます。',
      keywords: ['通知', 'プッシュ', 'リマインダー', 'アラート', '設定']
    },
    {
      question: '連絡先を教えてください',
      answer: 'メール：support@moodcalendar.app\n電話：03-1234-5678（平日9:00-18:00）\nLINE：@moodcalendar',
      keywords: ['連絡先', '電話', 'メール', 'サポートセンター', '問い合わせ']
    }
  ]
};

// Default welcome messages
const WELCOME_MESSAGES: Record<string, string> = {
  ko: '안녕하세요! 무드캘린더 고객센터입니다.\n\n아래에서 궁금한 내용을 선택하거나 질문을 입력해주세요.',
  en: 'Hello! Welcome to MoodCalendar Support.\n\nPlease select a topic below or type your question.',
  ja: 'こんにちは！ムードカレンダーサポートです。\n\n下からお知りになりたい内容を選択するか、質問を入力してください。'
};

export function AIChat({ isOpen, onClose }: AIChatProps) {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 'welcome', 
      role: 'assistant', 
      content: WELCOME_MESSAGES[language] || WELCOME_MESSAGES.en,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lastCategory, setLastCategory] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const faqList = FAQ_DATABASE[language] || FAQ_DATABASE.en;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Update welcome message when language changes
  useEffect(() => {
    setMessages([
      { 
        id: 'welcome', 
        role: 'assistant', 
        content: WELCOME_MESSAGES[language] || WELCOME_MESSAGES.en,
        timestamp: Date.now()
      }
    ]);
    setLastCategory(null);
  }, [language]);

  // Enhanced findAnswer with fuzzy matching and context
  const findAnswer = useCallback((query: string): { answer: string; category?: string; related?: string[] } => {
    const lowerQuery = query.toLowerCase().trim();
    
    // 1. Exact question match
    const exactMatch = faqList.find(faq => 
      faq.question.toLowerCase() === lowerQuery ||
      lowerQuery.includes(faq.question.toLowerCase())
    );
    if (exactMatch) {
      return { 
        answer: exactMatch.answer, 
        category: exactMatch.category,
        related: exactMatch.relatedQuestions 
      };
    }

    // 2. Keyword match (including partial matches)
    let bestMatch: FAQItem | null = null;
    let bestScore = 0;

    for (const faq of faqList) {
      let score = 0;
      
      // Check exact keywords
      for (const keyword of faq.keywords) {
        if (lowerQuery.includes(keyword.toLowerCase())) {
          score += 2; // Exact match gets higher score
        }
      }
      
      // Fuzzy match for typos
      for (const keyword of faq.keywords) {
        if (fuzzyMatch(lowerQuery, keyword, 0.4)) {
          score += 1;
        }
      }

      // Category context boost (if we know user's last topic)
      if (lastCategory && faq.category === lastCategory) {
        score += 0.5;
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = faq;
      }
    }

    if (bestMatch && bestScore >= 1) {
      return { 
        answer: bestMatch.answer, 
        category: bestMatch.category,
        related: bestMatch.relatedQuestions 
      };
    }

    // 3. Default responses with suggestions based on last category
    const defaultResponses: Record<string, (category: string | null) => string> = {
      ko: (cat) => {
        let response = '죄송합니다, 질문을 정확히 이해하지 못했어요.\n\n';
        if (cat) {
          response += `아까 ${cat} 관련으로 질문하셨네요! 아래에서 관련 질문을 선택하거나 더 구체적으로 입력해주세요.\n\n`;
        } else {
          response += '아래 FAQ 버튼을 클릭하시거나 더 구체적으로 질문해주세요!\n\n';
        }
        response += '[팁] "비밀번호 찾기", "환불", "알림 설정" 처럼 키워드 중심으로 질문하시면 더 잘 찾을 수 있어요.\n\n[직접 문의] support@moodcalendar.app';
        return response;
      },
      en: (cat) => {
        let response = 'Sorry, I didn\'t quite understand.\n\n';
        if (cat) {
          response += `You were asking about ${cat} earlier. Please select a related question below or rephrase!\n\n`;
        } else {
          response += 'Please click an FAQ button below or try different keywords!\n\n';
        }
        response += '[Tip] Try keywords like "password", "refund", "notifications"\n\n[Contact] support@moodcalendar.app';
        return response;
      },
      ja: (cat) => {
        let response = '申し訳ございません、質問がよく理解できませんでした。\n\n';
        if (cat) {
          response += `先ほど${cat}についてお尋ねでしたね。関連質問を選択するか、もう少し具体的に！\n\n`;
        }
        response += '[ヒント] 「パスワード」「返金」「通知設定」などのキーワードをお試しください。\n\n[お問い合わせ] support@moodcalendar.app';
        return response;
      }
    };

    return { 
      answer: defaultResponses[language]?.(lastCategory) || defaultResponses.en(lastCategory),
      category: undefined 
    };
  }, [faqList, language, lastCategory]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate response delay
    setTimeout(() => {
      const result = findAnswer(input);
      
      // Update category context
      if (result.category) {
        setLastCategory(result.category);
      }
      
      let responseContent = result.answer;
      
      // Add related questions if available
      if (result.related && result.related.length > 0) {
        const relatedText = language === 'ko' 
          ? '\n\n[관련 질문]\n' + result.related.map((q, i) => `${i + 1}. ${q}`).join('\n')
          : language === 'ja'
          ? '\n\n[関連質問]\n' + result.related.map((q, i) => `${i + 1}. ${q}`).join('\n')
          : '\n\n[Related questions]\n' + result.related.map((q, i) => `${i + 1}. ${q}`).join('\n');
        responseContent += relatedText;
      }
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: Date.now(),
        intent: result.category,
      }]);
      setIsTyping(false);
    }, 800);
  };

  const handleFAQClick = (faq: FAQItem) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: faq.question,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    setLastCategory(faq.category);

    setTimeout(() => {
      let responseContent = faq.answer;
      
      // Add related questions if available
      if (faq.relatedQuestions && faq.relatedQuestions.length > 0) {
        const relatedText = language === 'ko' 
          ? '\n\n[관련 질문]\n' + faq.relatedQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')
          : language === 'ja'
          ? '\n\n[関連質問]\n' + faq.relatedQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')
          : '\n\n[Related questions]\n' + faq.relatedQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n');
        responseContent += relatedText;
      }
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: Date.now(),
        intent: faq.category,
      }]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-surface-900 shadow-2xl z-50 border-l border-surface-200 dark:border-surface-700 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-surface-200 dark:border-surface-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-surface-900 dark:text-white">
                  {language === 'ko' ? '고객센터' : language === 'ja' ? 'サポート' : 'Support Center'}
                </h3>
                <p className="text-xs text-surface-500 flex items-center gap-1">
                  <span className="w-2 h-2 bg-brand-500 rounded-full" />
                  {language === 'ko' ? '실시간 상담' : language === 'ja' ? 'オンライン' : 'Online'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
            >
              <X className="w-5 h-5 text-surface-500" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user' 
                      ? 'bg-brand-500' 
                      : 'bg-brand-500'
                  }`}>
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Headphones className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className={`p-3 rounded-2xl whitespace-pre-wrap ${
                    message.role === 'user'
                      ? 'bg-brand-500 text-white rounded-br-md'
                      : 'bg-surface-100 dark:bg-surface-800 text-surface-900 dark:text-white rounded-bl-md'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center">
                  <Headphones className="w-4 h-4 text-white" />
                </div>
                <div className="p-3 rounded-2xl bg-surface-100 dark:bg-surface-800 rounded-bl-md">
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-surface-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                      className="w-2 h-2 bg-surface-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-surface-400 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Buttons */}
          <div className="px-4 py-3 border-t border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50">
            <p className="text-xs text-surface-500 mb-2 flex items-center gap-1">
              <HelpCircle className="w-3 h-3" />
              {language === 'ko' ? '자주 묻는 질문' : language === 'ja' ? 'よくある質問' : 'FAQ'}
            </p>
            <div className="flex flex-wrap gap-2">
              {faqList.slice(0, 5).map((faq, index) => (
                <button
                  key={index}
                  onClick={() => handleFAQClick(faq)}
                  className="text-xs px-3 py-1.5 bg-white dark:bg-surface-700 border border-surface-200 dark:border-surface-600 text-surface-700 dark:text-surface-300 rounded-full hover:bg-surface-100 dark:hover:bg-surface-600 transition-colors"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-surface-200 dark:border-surface-700">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={
                  language === 'ko' ? '질문을 입력하세요...' : 
                  language === 'ja' ? '質問を入力してください...' : 
                  'Type your question...'
                }
                className="flex-1 px-4 py-3 rounded-xl bg-surface-100 dark:bg-surface-800 border-none outline-none text-surface-900 dark:text-white placeholder:text-surface-500"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="p-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-surface-400 mt-2 text-center">
              {language === 'ko' 
                ? '더 도움이 필요하신가요? ' 
                : language === 'ja' 
                  ? 'さらにサポートが必要ですか？' 
                  : 'Need more help? '}
              <a href="mailto:support@moodcalendar.app" className="text-brand-500 hover:underline">
                support@moodcalendar.app
              </a>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
