import { useState } from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

const readingPassages = [
  {
    title: 'The Impact of Technology on Education',
    passage: `Technology has revolutionized the educational landscape in unprecedented ways. The integration of digital tools and online platforms has transformed how students learn and teachers instruct. From interactive whiteboards to virtual reality simulations, technology offers diverse methods to engage learners and enhance understanding.

One of the most significant advantages of educational technology is accessibility. Online courses and digital resources have made quality education available to students regardless of their geographical location. Students in remote areas can now access the same educational materials as those in urban centers, democratizing learning opportunities globally.

However, the integration of technology in education is not without challenges. The digital divide remains a pressing concern, as not all students have equal access to technological resources. Additionally, excessive screen time and the potential for distraction are valid concerns that educators must address. The key lies in finding a balanced approach that leverages technology's benefits while mitigating its drawbacks.

Despite these challenges, the future of education is undeniably intertwined with technological advancement. As artificial intelligence and machine learning continue to evolve, personalized learning experiences will become more sophisticated, catering to individual student needs and learning styles. The role of educators is also transforming, shifting from knowledge deliverers to facilitators of learning experiences.`,
    questions: [
      {
        question: 'According to the passage, what is one major advantage of educational technology?',
        options: [
          'It replaces traditional teachers',
          'It makes education more accessible',
          'It eliminates the need for textbooks',
          'It reduces the cost of education',
        ],
        correct: 1,
      },
      {
        question: 'What challenge related to educational technology is mentioned in the passage?',
        options: [
          'Teachers resistance to change',
          'Lack of educational content',
          'The digital divide',
          'Government regulations',
        ],
        correct: 2,
      },
      {
        question: 'How is the role of educators changing according to the passage?',
        options: [
          'They are becoming obsolete',
          'They are focusing more on administration',
          'They are shifting to facilitators of learning',
          'They are specializing in technology',
        ],
        correct: 2,
      },
      {
        question: 'What concern does the passage raise about technology in education?',
        options: [
          'It is too expensive',
          'It causes excessive screen time',
          'It is unreliable',
          'It requires extensive training',
        ],
        correct: 1,
      },
    ],
  },
];

export default function ReadingPractice() {
  const [selectedPassage] = useState(readingPassages[0]);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(selectedPassage.questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1200);
  const [timerActive, setTimerActive] = useState(false);

  const handleAnswerSelect = (questionIndex: number, optionIndex: number) => {
    if (!showResults) {
      const newAnswers = [...answers];
      newAnswers[questionIndex] = optionIndex;
      setAnswers(newAnswers);
    }
  };

  const submitAnswers = () => {
    setShowResults(true);
    setTimerActive(false);
  };

  const resetTest = () => {
    setAnswers(Array(selectedPassage.questions.length).fill(null));
    setShowResults(false);
    setTimeLeft(1200);
    setTimerActive(false);
  };

  const calculateScore = () => {
    let correct = 0;
    selectedPassage.questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) correct++;
    });
    return correct;
  };

  const score = showResults ? calculateScore() : 0;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Reading Practice</h2>
        <p className="text-slate-600 mb-6">
          IELTS Reading formatida matnlarni o'qing va savollarga javob bering. Vaqtni yaxshi boshqaring va diqqat bilan o'qing.
        </p>

        <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-blue-900">
              Vaqt: {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
            </span>
          </div>
          {!timerActive && !showResults && (
            <button
              onClick={() => setTimerActive(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Taymerini boshlash
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">{selectedPassage.title}</h3>
          <div className="prose prose-slate max-w-none">
            {selectedPassage.passage.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-slate-700 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              Savollar ({selectedPassage.questions.length})
            </h3>

            <div className="space-y-6">
              {selectedPassage.questions.map((q, qIdx) => (
                <div key={qIdx} className="border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-800 mb-3">
                    {qIdx + 1}. {q.question}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((option, oIdx) => {
                      const isSelected = answers[qIdx] === oIdx;
                      const isCorrect = oIdx === q.correct;
                      const showCorrectAnswer = showResults && isCorrect;
                      const showWrongAnswer = showResults && isSelected && !isCorrect;

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleAnswerSelect(qIdx, oIdx)}
                          disabled={showResults}
                          className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                            showCorrectAnswer
                              ? 'border-green-500 bg-green-50'
                              : showWrongAnswer
                              ? 'border-red-500 bg-red-50'
                              : isSelected
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-slate-200 hover:border-slate-300'
                          } ${showResults ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className={showCorrectAnswer ? 'text-green-800 font-medium' : showWrongAnswer ? 'text-red-800' : 'text-slate-700'}>
                              {option}
                            </span>
                            {showCorrectAnswer && <CheckCircle className="w-5 h-5 text-green-600" />}
                            {showWrongAnswer && <XCircle className="w-5 h-5 text-red-600" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {!showResults ? (
              <button
                onClick={submitAnswers}
                disabled={answers.some(a => a === null)}
                className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
              >
                Javoblarni topshirish
              </button>
            ) : (
              <div className="mt-6 space-y-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6 text-center">
                  <p className="text-lg mb-2">Sizning natijangiz:</p>
                  <p className="text-5xl font-bold">
                    {score} / {selectedPassage.questions.length}
                  </p>
                  <p className="text-sm opacity-90 mt-2">
                    ({Math.round((score / selectedPassage.questions.length) * 100)}%)
                  </p>
                </div>

                <button
                  onClick={resetTest}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Qaytadan boshlash
                </button>
              </div>
            )}
          </div>

          {showResults && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Tahlil</h3>

              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">Kuchli Tomonlar</h4>
                  <ul className="space-y-1 text-sm text-green-800">
                    <li>• Matnning asosiy g'oyasini yaxshi tushundingiz</li>
                    <li>• Detail savollariga to'g'ri javob berdingiz</li>
                  </ul>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <h4 className="font-semibold text-orange-900 mb-2">Tavsiyalar</h4>
                  <ul className="space-y-1 text-sm text-orange-800">
                    <li>• Matnni diqqat bilan o'qing</li>
                    <li>• Kalit so'zlarni belgilang</li>
                    <li>• Vaqtni to'g'ri taqsimlang</li>
                    <li>• Paragraflarning asosiy g'oyasiga e'tibor bering</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
