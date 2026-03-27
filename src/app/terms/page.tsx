'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Shield } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-surface-900/80 backdrop-blur border-b border-surface-200 dark:border-surface-800">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center">
          <Link
            href="/signup"
            className="flex items-center gap-2 text-surface-600 dark:text-surface-400 hover:text-brand-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Sign Up</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-surface-800 rounded-2xl p-8 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
              <FileText className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-surface-900 dark:text-white">서비스 이용약관</h1>
              <p className="text-surface-500">Terms of Service</p>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제1조 (목적)</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                본 약관은 MoodCalendar(이하 "회사")가 제공하는 감정 일기 및 분석 서비스(이하 "서비스")의 
                이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제2조 (정의)</h2>
              <ol className="list-decimal list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li>"서비스"란 회사가 제공하는 감정 기록, 분석, AI 인사이트 등의 모든 서비스를 의미합니다.</li>
                <li>"이용자"란 본 약관에 따라 서비스를 이용하는 회원 및 비회원을 말합니다.</li>
                <li>"회원"이란 서비스에 가입하여 계정을 생성한 자를 의미합니다.</li>
                <li>"콘텐츠"란 이용자가 서비스 내에서 작성한 일기, 감정 기록 등 모든 정보를 의미합니다.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제3조 (약관의 효력 및 변경)</h2>
              <ol className="list-decimal list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li>본 약관은 서비스 화면에 게시하거나 기타 방법으로 이용자에게 공지함으로써 효력이 발생합니다.</li>
                <li>회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있습니다.</li>
                <li>변경된 약관은 공지일로부터 7일 후에 효력이 발생하며, 이용자가 동의하지 않을 경우 회원 탈퇴를 요청할 수 있습니다.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제4조 (서비스의 제공)</h2>
              <p className="text-surface-600 dark:text-surface-300 mb-3">회사는 이용자에게 다음과 같은 서비스를 제공합니다:</p>
              <ul className="list-disc list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li>감정 일기 작성 및 관리 서비스</li>
                <li>감정 분석 및 통계 제공</li>
                <li>AI 기반 감정 인사이트 및 조언</li>
                <li>목표 설정 및 추적</li>
                <li>업적 및 보상 시스템</li>
                <li>캘린더 및 이벤트 관리</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제5조 (이용자의 의무)</h2>
              <p className="text-surface-600 dark:text-surface-300 mb-3">이용자는 다음 행위를 하여서는 안 됩니다:</p>
              <ol className="list-decimal list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li>타인의 개인정보를 도용하거나 허위 정보를 등록하는 행위</li>
                <li>서비스의 정상적인 운영을 방해하는 행위</li>
                <li>타인의 지식재산권을 침해하는 행위</li>
                <li>불법적이거나 부적절한 콘텐츠를 작성하는 행위</li>
                <li>서비스를 상업적 목적으로 무단 이용하는 행위</li>
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제6조 (개인정보 보호)</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                회사는 관련 법령이 정하는 바에 따라 이용자의 개인정보를 보호하며, 
                개인정보의 보호 및 사용에 대해서는 관련 법령 및 회사의 개인정보처리방침에 따릅니다. 
                단, 이용자가 작성한 일기 등의 콘텐츠는 암호화되어 저장되며, 
                회사는 이용자의 동의 없이 해당 콘텐츠를 열람하거나 제3자에게 제공하지 않습니다.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제7조 (데이터 보관 및 삭제)</h2>
              <ol className="list-decimal list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li>이용자의 콘텐츠는 서비스 이용 기간 동안 보관됩니다.</li>
                <li>회원 탈퇴 시 이용자의 모든 개인정보와 콘텐츠는 즉시 삭제됩니다.</li>
                <li>이용자는 언제든지 자신의 데이터를보내기(export)할 수 있습니다.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제8조 (면책 조항)</h2>
              <ol className="list-decimal list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li>회사는 천재지변, 전쟁, 기간통신사업자의 서비스 중단 등 불가항력으로 인하여 서비스를 제공할 수 없는 경우 책임이 면제됩니다.</li>
                <li>회사는 이용자의 귀책사유로 인한 서비스 이용 장애에 대해 책임을 지지 않습니다.</li>
                <li>AI 인사이트는 참고용으로만 제공되며, 전문적인 의료 조언을 대체할 수 없습니다.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제9조 (분쟁 해결)</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                본 약관과 관련하여 분쟁이 발생하는 경우, 회사와 이용자는 성실히 협의하여 해결하며, 
                협의가 이루어지지 않는 경우 대한민국 법령에 따라 관할 법원에서 해결합니다.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">제10조 (부칙)</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                본 약관은 2026년 1월 1일부터 시행됩니다.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-6 border-t border-surface-200 dark:border-surface-700">
            <p className="text-sm text-surface-500 text-center">
              문의사항이 있으신 경우 <a href="mailto:support@moodcalendar.app" className="text-brand-500 hover:text-brand-600">support@moodcalendar.app</a>으로 연락해 주세요.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
