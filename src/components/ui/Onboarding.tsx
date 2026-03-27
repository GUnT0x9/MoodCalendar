'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookHeart, BarChart3, CalendarDays, Bell, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasCompleted = localStorage.getItem('onboarding-completed');
    if (!hasCompleted) {
      setIsVisible(true);
    }
  }, []);

  const steps = [
    {
      icon: BookHeart,
      title: t('onboarding.step1.title') || '일기 작성',
      description: t('onboarding.step1.desc') || '매일의 감정과 생각을 기록하세요. 사진과 음성으로도 작성할 수 있어요.',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: BarChart3,
      title: t('onboarding.step2.title') || '감정 분석',
      description: t('onboarding.step2.desc') || '통계와 차트로 나의 감정 패턴을 분석하고 인사이트를 얻으세요.',
      color: 'bg-brand-100 text-brand-600',
    },
    {
      icon: CalendarDays,
      title: t('onboarding.step3.title') || '캘린더',
      description: t('onboarding.step3.desc') || '월별로 일기를 확인하고 감정의 변화를 한눈에 보세요.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Bell,
      title: t('onboarding.step4.title') || '알림',
      description: t('onboarding.step4.desc') || '연속 기록 알림과 감정 통찰을 받아보세요.',
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    localStorage.setItem('onboarding-completed', 'true');
    setIsVisible(false);
    onComplete();
  };

  const handleSkip = () => {
    handleComplete();
  };

  if (!isVisible) return null;

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass-panel max-w-md w-full p-6 relative"
        >
          {/* Close Button */}
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 p-2 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-surface-400" />
          </button>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mb-6">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep
                    ? 'bg-brand-500'
                    : index < currentStep
                    ? 'bg-brand-300'
                    : 'bg-surface-300 dark:bg-surface-600'
                }`}
              />
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <div className={`w-20 h-20 ${currentStepData.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Icon className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-3">
                {currentStepData.title}
              </h2>
              <p className="text-surface-500 mb-6">
                {currentStepData.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={currentStep === 0 ? handleSkip : () => setCurrentStep(currentStep - 1)}
              className="flex-1 px-4 py-3 border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400 rounded-xl font-medium hover:bg-surface-50 dark:hover:bg-surface-700 transition-all"
            >
              {currentStep === 0 ? (t('onboarding.skip') || '건너뛰기') : (
                <span className="flex items-center justify-center gap-2">
                  <ChevronLeft className="w-4 h-4" />
                  {t('onboarding.prev') || '이전'}
                </span>
              )}
            </button>
            <button
              onClick={handleNext}
              className="flex-[2] px-4 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2"
            >
              {currentStep === steps.length - 1 ? (
                t('onboarding.start') || '시작하기!'
              ) : (
                <>
                  {t('onboarding.next') || '다음'}
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Quick Tips Component
export function QuickTip() {
  const { t } = useLanguage();
  const [currentTip, setCurrentTip] = useState(0);

  const tips = [
    t('tip.keyboard') || '⌨️ 키보드 단축키: Ctrl+N으로 새 일기 작성',
    t('tip.voice') || '🎤 음성으로 일기를 작성해보세요',
    t('tip.streak') || '🔥 연속 7일 작성하면 특별한 배지를 받아요',
    t('tip.photo') || '📸 사진을 첨부하면 더 생생한 기록이 돼요',
    t('tip.tag') || '🏷️ 태그를 사용하면 일기를 쉽게 찾을 수 있어요',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [tips.length]);

  return (
    <motion.div
      key={currentTip}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="text-sm text-surface-500 text-center"
    >
      {tips[currentTip]}
    </motion.div>
  );
}
