import { useState } from 'react';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

const listeningExercises = [
  {
    title: 'Part 1: Social Conversation',
    description: 'Ikki kishi o\'rtasidagi kundalik suhbatni tinglang',
    audioUrl: 'sample-audio-1',
    transcript: `Woman: Hi, I'm calling to inquire about the tennis lessons you advertised.
Man: Yes, of course. We offer group and private lessons. Which one are you interested in?
Woman: I think I'd prefer private lessons. How much do they cost?
Man: Private lessons are £40 per hour. We also offer a package of 10 lessons for £350.
Woman: That sounds reasonable. What times are available?
Man: We have morning slots from 9 to 11, and evening slots from 6 to 8.
Woman: I'd prefer evenings. Can I book for Tuesdays and Thursdays?
Man: Absolutely. Let me just check... Yes, we have availability on those days.`,
    questions: [
      {
        question: 'What type of lessons is the woman interested in?',
        type: 'multiple-choice',
        options: ['Group lessons', 'Private lessons', 'Online lessons', 'Weekend lessons'],
        correct: 1,
      },
      {
        question: 'How much does a package of 10 private lessons cost?',
        type: 'fill-blank',
        answer: '350',
      },
      {
        question: 'When does the woman prefer to have lessons?',
        type: 'multiple-choice',
        options: ['Morning', 'Afternoon', 'Evening', 'Anytime'],
        correct: 2,
      },
      {
        question: 'Which days did the woman request?',
        type: 'fill-blank',
        answer: 'Tuesdays and Thursdays',
      },
    ],
  },
];

export default function ListeningPractice() {
  const [selectedExercise] = useState(listeningExercises[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    if (!showResults) {
      setAnswers({ ...answers, [questionIndex]: answer });
    }
  };

  const submitAnswers = () => {
    setShowResults(true);
  };

  const resetTest = () => {
    setAnswers({});
    setShowResults(false);
    setIsPlaying(false);
    setShowTranscript(false);
  };

  const calculateScore = () => {
    let correct = 0;
    selectedExercise.questions.forEach((q, idx) => {
      if (q.type === 'multiple-choice') {
        if (parseInt(answers[idx]) === q.correct) correct++;
      } else if (q.type === 'fill-blank') {
        const userAnswer = (answers[idx] || '').toLowerCase().trim();
        const correctAnswer = q.answer?.toLowerCase().trim() || '';
        if (userAnswer === correctAnswer) correct++;
      }
    });
    return correct;
  };

  const score = showResults ? calculateScore() : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Listening Practice</h2>
        <p className="text-slate-600 mb-6">
          IELTS Listening formatida audio mashqlar bajaring. Diqqat bilan tinglang va savollarga javob bering.
        </p>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="font-semibold text-red-900 mb-2">Eslatma:</h4>
          <p className="text-sm text-red-800">
            Bu demo versiyada audio fayl mavjud emas. Real sharoitda audio tinglash orqali savollarga javob berasiz.
            Hozircha transkriptni o'qib, mashq qilishingiz mumkin.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-800">{selectedExercise.title}</h3>
              <Volume2 className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-slate-600 mb-6">{selectedExercise.description}</p>

            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-8 text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <button
                    onClick={togglePlayPause}
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    {isPlaying ? (
                      <Pause className="w-8 h-8 text-purple-600" />
                    ) : (
                      <Play className="w-8 h-8 text-purple-600 ml-1" />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-white text-lg">
                {isPlaying ? 'Tinglash...' : 'Audio ni boshlash uchun bosing'}
              </p>

              <div className="mt-6 bg-white bg-opacity-20 rounded-lg p-3">
                <div className="w-full bg-white bg-opacity-30 h-1 rounded-full">
                  <div
                    className={`bg-white h-1 rounded-full transition-all duration-300 ${
                      isPlaying ? 'w-1/2' : 'w-0'
                    }`}
                  ></div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => setShowTranscript(!showTranscript)}
                className="w-full bg-slate-100 text-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-200 transition-colors"
              >
                {showTranscript ? 'Transkriptni yashirish' : 'Transkriptni ko\'rish'}
              </button>

              {showTranscript && (
                <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-800 mb-3">Transkript:</h4>
                  <div className="text-slate-700 leading-relaxed whitespace-pre-line text-sm">
                    {selectedExercise.transcript}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">
              Savollar ({selectedExercise.questions.length})
            </h3>

            <div className="space-y-6">
              {selectedExercise.questions.map((q, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-800 mb-3">
                    {idx + 1}. {q.question}
                  </p>

                  {q.type === 'multiple-choice' && (
                    <div className="space-y-2">
                      {q.options?.map((option, oIdx) => {
                        const isSelected = parseInt(answers[idx]) === oIdx;
                        const isCorrect = oIdx === q.correct;
                        const showCorrectAnswer = showResults && isCorrect;
                        const showWrongAnswer = showResults && isSelected && !isCorrect;

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleAnswerChange(idx, oIdx.toString())}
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
                            <span
                              className={
                                showCorrectAnswer
                                  ? 'text-green-800 font-medium'
                                  : showWrongAnswer
                                  ? 'text-red-800'
                                  : 'text-slate-700'
                              }
                            >
                              {option}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'fill-blank' && (
                    <div>
                      <input
                        type="text"
                        value={answers[idx] || ''}
                        onChange={(e) => handleAnswerChange(idx, e.target.value)}
                        disabled={showResults}
                        placeholder="Javobingizni kiriting..."
                        className={`w-full px-4 py-3 border-2 rounded-lg transition-colors ${
                          showResults
                            ? answers[idx]?.toLowerCase().trim() === q.answer?.toLowerCase().trim()
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-slate-300 focus:border-blue-500 focus:outline-none'
                        }`}
                      />
                      {showResults && answers[idx]?.toLowerCase().trim() !== q.answer?.toLowerCase().trim() && (
                        <p className="text-sm text-red-600 mt-2">
                          To'g'ri javob: <span className="font-semibold">{q.answer}</span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!showResults ? (
              <button
                onClick={submitAnswers}
                disabled={Object.keys(answers).length < selectedExercise.questions.length}
                className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
              >
                Javoblarni topshirish
              </button>
            ) : (
              <div className="mt-6 space-y-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6 text-center">
                  <p className="text-lg mb-2">Sizning natijangiz:</p>
                  <p className="text-5xl font-bold">
                    {score} / {selectedExercise.questions.length}
                  </p>
                  <p className="text-sm opacity-90 mt-2">
                    ({Math.round((score / selectedExercise.questions.length) * 100)}%)
                  </p>
                </div>

                <button
                  onClick={resetTest}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Qaytadan boshlash</span>
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Maslahatlar</h3>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Oldinda rejalashtiring</h4>
                <p className="text-sm text-blue-800">
                  Audio boshlanishidan oldin savollarni o'qib chiqing
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 mb-2">Kalit so'zlarga e'tibor bering</h4>
                <p className="text-sm text-green-800">
                  Savollardagi kalit so'zlarni belgilang va ularni tinglang
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 mb-2">Yozib boring</h4>
                <p className="text-sm text-purple-800">
                  Muhim ma'lumotlarni darhol yozib oling
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
