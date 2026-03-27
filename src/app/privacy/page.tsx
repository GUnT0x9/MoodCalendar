'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Lock, Eye, Database, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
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
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-surface-900 dark:text-white">개인정보 처리방침</h1>
              <p className="text-surface-500">Privacy Policy</p>
            </div>
          </div>

          <div className="prose dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">1. 개인정보의 처리 목적</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                MoodCalendar(이하 "회사")는 다음의 목적을 위하여 개인정보를 처리합니다. 
                처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 
                이용 목적이 변경되는 경우에는 개인정보 보호법에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">2. 수집하는 개인정보 항목</h2>
              <div className="space-y-4">
                <div className="bg-surface-50 dark:bg-surface-700/50 rounded-xl p-4">
                  <h3 className="font-medium text-surface-800 dark:text-surface-200 mb-2 flex items-center gap-2">
                    <Database className="w-4 h-4 text-brand-500" />
                    회원가입 시 수집 항목
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-surface-600 dark:text-surface-300 text-sm">
                    <li>필수: 이메일 주소, 비밀번호, 이름</li>
                    <li>선택: 프로필 사진</li>
                  </ul>
                </div>

                <div className="bg-surface-50 dark:bg-surface-700/50 rounded-xl p-4">
                  <h3 className="font-medium text-surface-800 dark:text-surface-200 mb-2 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-brand-500" />
                    서비스 이용 시 수집 항목
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-surface-600 dark:text-surface-300 text-sm">
                    <li>감정 일기 내용 (암호화 저장)</li>
                    <li>감정 점수 및 태그</li>
                    <li>작성 시간 및 날짜</li>
                    <li>업적 및 스트릭 데이터</li>
                    <li>접속 로그 (IP 주소, 접속 시간)</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">3. 개인정보의 처리 및 보유 기간</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed mb-3">
                회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 
                개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
              </p>
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-surface-700">
                    <th className="py-3 pr-4 text-surface-700 dark:text-surface-300">구분</th>
                    <th className="py-3 text-surface-700 dark:text-surface-300">보유 기간</th>
                  </tr>
                </thead>
                <tbody className="text-surface-600 dark:text-surface-400">
                  <tr className="border-b border-surface-100 dark:border-surface-800">
                    <td className="py-3 pr-4">회원 정보</td>
                    <td>회원 탈퇴 시까지</td>
                  </tr>
                  <tr className="border-b border-surface-100 dark:border-surface-800">
                    <td className="py-3 pr-4">일기 콘텐츠</td>
                    <td>회원 탈퇴 시까지 (백업: 30일)</td>
                  </tr>
                  <tr className="border-b border-surface-100 dark:border-surface-800">
                    <td className="py-3 pr-4">접속 로그</td>
                    <td>3개월</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">불량 이용 기록</td>
                    <td>1년</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">4. 개인정보의 암호화 및 보안</h2>
              <div className="space-y-3">
                <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                  <Lock className="inline w-4 h-4 mr-1 text-brand-500" />
                  <strong>암호화 저장:</strong> 이용자의 일기 콘텐츠는 AES-256 암호화 알고리즘으로 암호화되어 저장됩니다. 
                  회사 직원도 암호화된 콘텐츠를 직접 열람할 수 없습니다.
                </p>
                <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                  <Lock className="inline w-4 h-4 mr-1 text-brand-500" />
                  <strong>전송 보안:</strong> 모든 데이터 전송은 HTTPS/TLS 1.3 프로토콜을 통해 암호화됩니다.
                </p>
                <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                  <Lock className="inline w-4 h-4 mr-1 text-brand-500" />
                  <strong>비밀번호 보안:</strong> 비밀번호는 bcrypt 해싱 알고리즘으로 암호화되어 저장되며, 원본 비밀번호는 복원할 수 없습니다.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">5. 개인정보의 제3자 제공</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                회사는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만, 다음의 경우에는 예외로 합니다:
              </p>
              <ul className="list-disc list-inside space-y-2 text-surface-600 dark:text-surface-300 mt-3">
                <li>이용자가 사전에 동의한 경우</li>
                <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
                <li>AI 분석 기능 사용 시 OpenAI API로 암호화된 텍스트가 전송될 수 있으나, 개인 식별 정보는 제외됩니다</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">6. 정보주체의 권리와 행사 방법</h2>
              <p className="text-surface-600 dark:text-surface-300 mb-3">이용자는 다음의 권리를 행사할 수 있습니다:</p>
              <ul className="list-disc list-inside space-y-2 text-surface-600 dark:text-surface-300">
                <li><strong>열람:</strong> 자신의 개인정보 열람 요청</li>
                <li><strong>정정:</strong> 오류가 있는 개인정보의 정정 요청</li>
                <li><strong>삭제:</strong> 개인정보 삭제 요청 (회원 탈퇴)</li>
                <li><strong>처리 정지:</strong> 개인정보 처리 정지 요청</li>
                <li><strong>보내기(Export):</strong> 자신의 데이터를 JSON/CSV 형식으로보내기</li>
              </ul>
              <p className="text-surface-600 dark:text-surface-300 mt-3">
                위 권리는 서비스 내 설정 메뉴 또는 이메일(contact@moodcalendar.app)을 통해 행사할 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">7. 개인정보의 파기</h2>
              <div className="bg-surface-50 dark:bg-surface-700/50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Trash2 className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-surface-700 dark:text-surface-300 leading-relaxed">
                      회사는 개인정보 보유기간의 경과, 처리 목적 달성 등 개인정보가 불필요하게 되었을 때에는 
                      지체없이 해당 개인정보를 파기합니다. 전자적 파일 형태의 정보는 기술적 방법을 사용하여 
                      복구 불가능하게 삭제하며, 종이 문서는 분쇄기로 분쇄하거나 소각합니다.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">8. 쿠키 및 추적 기술</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                회사는 서비스 이용 편의를 위해 쿠키(cookie)를 사용합니다. 쿠키는 이용자의 장치에 저장되는 
                작은 텍스트 파일로, 세션 관리 및 사용자 설정 유지에 사용됩니다. 이용자는 브라우저 설정을 통해 
                쿠키 저장을 거부할 수 있으나, 이 경우 일부 서비스 기능이 제한될 수 있습니다.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">9. 개인정보 보호책임자</h2>
              <div className="bg-surface-50 dark:bg-surface-700/50 rounded-xl p-4">
                <p className="text-surface-700 dark:text-surface-300 text-sm space-y-1">
                  <strong>책임자:</strong> 김태양 (개인정보 보호 책임자)<br />
                  <strong>연락처:</strong> privacy@moodcalendar.app<br />
                  <strong>주소:</strong> 서울특별시 강남구 테헤란로 123, 456호
                </p>
              </div>
              <p className="text-surface-600 dark:text-surface-300 mt-3">
                개인정보 침해 신고 및 상담이 필요하신 경우 아래 기관에 문의하실 수 있습니다:
              </p>
              <ul className="list-disc list-inside space-y-1 text-surface-600 dark:text-surface-300 text-sm mt-2">
                <li>개인정보분쟁조정위원회 (www.kopico.go.kr / 1833-6972)</li>
                <li>개인정보침해신고센터 (privacy.kisa.or.kr / 118)</li>
                <li>대검찰청 사이버수사과 (www.spo.go.kr / 1301)</li>
                <li>경찰청 사이버안전국 (cyberbureau.police.go.kr / 182)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-surface-900 dark:text-white mb-3">10. 개인정보처리방침의 변경</h2>
              <p className="text-surface-600 dark:text-surface-300 leading-relaxed">
                본 개인정보처리방침은 2026년 1월 1일부터 적용됩니다. 
                법령 및 방침에 따른 변경 내용의 추가, 삭제 및 정정이 있을 경우 변경사항의 시행 7일 전부터 
                서비스 내 공지사항을 통해 고지할 것입니다.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-6 border-t border-surface-200 dark:border-surface-700">
            <p className="text-sm text-surface-500 text-center">
              개인정보 관련 문의: <a href="mailto:privacy@moodcalendar.app" className="text-brand-500 hover:text-brand-600">privacy@moodcalendar.app</a>
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
