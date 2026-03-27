'use client';

import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  TrendingUp, 
  Calendar, 
  Clock,
  Target,
  Zap,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface Insight {
  id: string;
  type: 'pattern' | 'correlation' | 'trend' | 'encouragement' | 'suggestion';
  title: string;
  description: string;
  confidence: number;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface InsightCardsProps {
  insights: Insight[];
}

export function InsightCards({ insights }: InsightCardsProps) {
  const { t } = useLanguage();

  if (insights.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <Sparkles className="w-12 h-12 mx-auto mb-3 text-surface-300" />
        <p className="text-surface-500">
          {t('analytics.insights.moreData') || 'Write more entries to unlock AI insights'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-surface-900 dark:text-white">
          {t('analytics.charts.aiInsights') || 'AI Insights'}
        </h3>
        <span className="text-xs text-surface-500">
          {insights.length} {insights.length === 1 ? 'insight' : 'insights'}
        </span>
      </div>

      <div className="grid gap-4">
        {insights.map((insight, index) => (
          <InsightCard key={insight.id} insight={insight} index={index} />
        ))}
      </div>
    </div>
  );
}

function InsightCard({ insight, index }: { insight: Insight; index: number }) {
  const { t } = useLanguage();

  const getIcon = () => {
    if (insight.icon) return insight.icon;
    
    switch (insight.type) {
      case 'pattern':
        return <Calendar className="w-5 h-5" />;
      case 'correlation':
        return <Target className="w-5 h-5" />;
      case 'trend':
        return <TrendingUp className="w-5 h-5" />;
      case 'encouragement':
        return <Zap className="w-5 h-5" />;
      case 'suggestion':
        return <Lightbulb className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const getTypeColor = () => {
    switch (insight.type) {
      case 'pattern':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'correlation':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'trend':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'encouragement':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'suggestion':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      default:
        return 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400';
    }
  };

  const getTypeLabel = () => {
    switch (insight.type) {
      case 'pattern':
        return t('analytics.insights.pattern') || 'Pattern';
      case 'correlation':
        return t('analytics.insights.correlation') || 'Correlation';
      case 'trend':
        return t('analytics.insights.trend') || 'Trend';
      case 'encouragement':
        return 'Milestone';
      case 'suggestion':
        return 'Suggestion';
      default:
        return 'Insight';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-panel p-4 hover:shadow-lg transition-all cursor-pointer group"
    >
      <div className="flex items-start gap-4">
        <div className={`p-2.5 rounded-xl ${getTypeColor()}`}>
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getTypeColor()}`}>
              {getTypeLabel()}
            </span>
            <span className="text-xs text-surface-400">
              {Math.round(insight.confidence * 100)}% confidence
            </span>
          </div>
          
          <h4 className="font-semibold text-surface-900 dark:text-white mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
            {insight.title}
          </h4>
          
          <p className="text-sm text-surface-600 dark:text-surface-400 leading-relaxed">
            {insight.description}
          </p>

          {insight.action && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                insight.action?.onClick();
              }}
              className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
            >
              {insight.action.label}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Helper function to generate sample insights
export function generateSampleInsights(): Insight[] {
  return [
    {
      id: '1',
      type: 'pattern',
      title: 'Your Sundays are calmest',
      description: 'You average 8.2 mood score on Sundays compared to 6.5 overall. Consider what makes Sundays special and try to bring more of that into your week.',
      confidence: 0.89,
      action: {
        label: 'View Sunday entries',
        onClick: () => console.log('View Sunday entries')
      }
    },
    {
      id: '2',
      type: 'correlation',
      title: 'Exercise boosts your mood',
      description: 'Entries tagged with "exercise" average 1.3 points higher mood score. Your mood tends to improve significantly on days with physical activity.',
      confidence: 0.82,
      action: {
        label: 'See exercise entries',
        onClick: () => console.log('See exercise entries')
      }
    },
    {
      id: '3',
      type: 'trend',
      title: 'Positive momentum building',
      description: 'Your mood has been trending upward over the last 2 weeks. You\'ve averaged 7.4 compared to 6.1 in the previous period.',
      confidence: 0.76,
    },
    {
      id: '4',
      type: 'suggestion',
      title: 'Try journaling in the morning',
      description: 'Your entries written before 10 AM tend to be 23% longer and more reflective. Consider making morning journaling a habit.',
      confidence: 0.71,
    },
    {
      id: '5',
      type: 'encouragement',
      title: '12-day streak! Keep it up!',
      description: 'You\'re on your longest streak ever. Consistent reflection is building a strong foundation for self-awareness.',
      confidence: 1.0,
    }
  ];
}
