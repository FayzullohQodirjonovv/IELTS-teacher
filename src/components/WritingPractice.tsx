import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const writingPrompts = {
  task1: [
    'The chart below shows the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
    'The diagram below shows how instant noodles are manufactured. Summarize the information by selecting and reporting the main features.',
  ],
  task2: [
    'Some people think that it is more beneficial to take part in sports which are played in teams, like football. Others, however, think that taking part in individual sports, like tennis or swimming, is better. Discuss both views and give your own opinion.',
    'In many countries, the proportion of older people is steadily increasing. Does this trend have positive or negative effects on society?',
    'Some people believe that unpaid community service should be a compulsory part of high school programmes. To what extent do you agree or disagree?',
  ],
};

export default function WritingPractice() {
  const [taskType, setTaskType] = useState<'task1' | 'task2'>('task2');
  const [selectedPrompt, setSelectedPrompt] = useState(writingPrompts.task2[0]);
  const [essayText, setEssayText] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleTaskTypeChange = (type: 'task1' | 'task2') => {
    setTaskType(type);
    setSelectedPrompt(writingPrompts[type][0]);
    setEssayText('');
    setFeedback(null);
  };

  const analyzeEssay = () => {
    if (!essayText.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const mockFeedback = {
        band_score: 7.0,
        task_achievement: 7.0,
        coherence_cohesion: 7.5,
        lexical_resource: 6.5,
        grammatical_range: 7.0,
        strengths: [
          'Clear position throughout the essay',
          'Good use of topic sentences',
          'Relevant examples provided',
        ],
        improvements: [
          'Use more varied sentence structures',
          'Include more advanced vocabulary',
          'Improve paragraph transitions',
        ],
        grammar_errors: [
          { error: 'Subject-verb agreement issue', suggestion: 'Check line 3' },
          { error: 'Article usage', suggestion: 'Consider using "the" before specific nouns' },
        ],
        vocabulary_suggestions: [
          { basic: 'good', advanced: 'beneficial, advantageous, favorable' },
          { basic: 'bad', advanced: 'detrimental, adverse, unfavorable' },
        ],
      };

      setFeedback(mockFeedback);
      setIsAnalyzing(false);
    }, 2000);
  };

  const wordCount = essayText.trim().split(/\s+/).filter(w => w.length > 0).length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Writing Practice</h2>
        <p className="text-slate-600 mb-6">
          IELTS Writing Task 1 & 2 bo'yicha mashq qiling. Yozgan inshoingizni yuklang va batafsil baholash oling.
        </p>

        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => handleTaskTypeChange('task1')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              taskType === 'task1'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Task 1
          </button>
          <button
            onClick={() => handleTaskTypeChange('task2')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              taskType === 'task2'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Task 2
          </button>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Mavzuni tanlang:
          </label>
          <select
            value={selectedPrompt}
            onChange={(e) => setSelectedPrompt(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {writingPrompts[taskType].map((prompt, idx) => (
              <option key={idx} value={prompt}>
                {prompt.slice(0, 80)}...
              </option>
            ))}
          </select>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Mavzu:</h3>
          <p className="text-blue-800 leading-relaxed">{selectedPrompt}</p>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-slate-700">
              Inshoingizni yozing:
            </label>
            <span className={`text-sm font-medium ${
              wordCount < (taskType === 'task1' ? 150 : 250)
                ? 'text-orange-600'
                : 'text-green-600'
            }`}>
              {wordCount} so'z {taskType === 'task1' ? '(min: 150)' : '(min: 250)'}
            </span>
          </div>
          <textarea
            value={essayText}
            onChange={(e) => setEssayText(e.target.value)}
            placeholder="Inshoingizni shu yerga yozing..."
            className="w-full h-64 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        <button
          onClick={analyzeEssay}
          disabled={!essayText.trim() || isAnalyzing}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Tekshirilmoqda...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Tekshirish</span>
            </>
          )}
        </button>
      </div>

      {feedback && (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">Baholash Natijalari</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <ScoreCard title="Umumiy Ball" score={feedback.band_score} color="bg-blue-600" />
            <ScoreCard title="Task Achievement" score={feedback.task_achievement} color="bg-green-600" />
            <ScoreCard title="Coherence & Cohesion" score={feedback.coherence_cohesion} color="bg-purple-600" />
            <ScoreCard title="Lexical Resource" score={feedback.lexical_resource} color="bg-orange-600" />
            <ScoreCard title="Grammar" score={feedback.grammatical_range} color="bg-red-600" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h4 className="font-semibold text-green-900">Kuchli Tomonlar</h4>
              </div>
              <ul className="space-y-2">
                {feedback.strengths.map((strength: string, idx: number) => (
                  <li key={idx} className="text-green-800 flex items-start space-x-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <h4 className="font-semibold text-orange-900">Yaxshilash Kerak</h4>
              </div>
              <ul className="space-y-2">
                {feedback.improvements.map((improvement: string, idx: number) => (
                  <li key={idx} className="text-orange-800 flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="font-semibold text-red-900 mb-3">Grammatik Xatolar</h4>
            <div className="space-y-2">
              {feedback.grammar_errors.map((error: any, idx: number) => (
                <div key={idx} className="bg-white p-3 rounded border border-red-200">
                  <p className="text-red-800 font-medium">{error.error}</p>
                  <p className="text-slate-600 text-sm mt-1">{error.suggestion}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-3">Vocabulary Takliflari</h4>
            <div className="space-y-2">
              {feedback.vocabulary_suggestions.map((vocab: any, idx: number) => (
                <div key={idx} className="bg-white p-3 rounded border border-blue-200">
                  <p className="text-slate-600">
                    <span className="font-medium text-orange-600">{vocab.basic}</span>
                    {' → '}
                    <span className="font-medium text-green-600">{vocab.advanced}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreCard({ title, score, color }: { title: string; score: number; color: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 text-center">
      <p className="text-sm text-slate-600 mb-2">{title}</p>
      <div className={`${color} text-white text-3xl font-bold rounded-lg py-2`}>
        {score.toFixed(1)}
      </div>
    </div>
  );
}
