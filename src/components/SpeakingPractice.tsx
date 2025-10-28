import { useState } from 'react';
import { Mic, Play, RotateCcw } from 'lucide-react';

const speakingTopics = [
  {
    part: 'Part 1',
    title: 'Work and Career',
    questions: [
      'What do you do for a living?',
      'Do you enjoy your work? Why or why not?',
      'What are your responsibilities at work?',
      'Would you like to change your job in the future?',
    ],
  },
  {
    part: 'Part 1',
    title: 'Hobbies and Interests',
    questions: [
      'What do you like to do in your free time?',
      'How long have you had this hobby?',
      'Do you prefer indoor or outdoor activities?',
      'Have your hobbies changed since you were a child?',
    ],
  },
  {
    part: 'Part 2',
    title: 'Describe a memorable journey',
    questions: [
      'Describe a memorable journey you have made. You should say:',
      '- Where you went',
      '- How you traveled',
      '- Why the journey was memorable',
      'And explain what you learned from this experience.',
    ],
  },
  {
    part: 'Part 3',
    title: 'Technology and Society',
    questions: [
      'How has technology changed the way people communicate?',
      'What are the advantages and disadvantages of social media?',
      'Do you think technology makes people more or less social?',
      'How might technology develop in the future?',
    ],
  },
];

export default function SpeakingPractice() {
  const [selectedTopic, setSelectedTopic] = useState(speakingTopics[0]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);

  const startRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = 'Your recorded answer would be here';
      setAnswers(newAnswers);
    }, 3000);
  };

  const nextQuestion = () => {
    if (currentQuestion < selectedTopic.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowFeedback(true);
    }
  };

  const resetPractice = () => {
    setCurrentQuestion(0);
    setShowFeedback(false);
    setAnswers([]);
  };

  const mockFeedback = {
    fluency: 7.0,
    lexical_resource: 6.5,
    grammar: 7.5,
    pronunciation: 7.0,
    overall: 7.0,
    comments: 'Your speaking is generally fluent with good use of vocabulary. Try to use more complex sentence structures and work on reducing hesitation.',
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Speaking Practice</h2>
        <p className="text-slate-600 mb-6">
          IELTS Speaking bo'limlari bo'yicha mashq qiling. Real interview formatida savollarga javob bering va batafsil baholash oling.
        </p>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Mavzuni tanlang:
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {speakingTopics.map((topic, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedTopic(topic);
                  resetPractice();
                }}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  selectedTopic === topic
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-600">{topic.part}</span>
                  <Play className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="font-semibold text-slate-800">{topic.title}</h3>
                <p className="text-sm text-slate-500 mt-1">
                  {topic.questions.length} savol
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {!showFeedback ? (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-800">
                Savol {currentQuestion + 1} / {selectedTopic.questions.length}
              </h3>
              <button
                onClick={resetPractice}
                className="flex items-center space-x-2 text-slate-600 hover:text-slate-800"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="text-sm">Qaytadan boshlash</span>
              </button>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6 mb-6">
              <div className="mb-4">
                <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full mb-3">
                  {selectedTopic.part}
                </span>
              </div>
              <p className="text-lg text-slate-800 font-medium whitespace-pre-line">
                {selectedTopic.questions[currentQuestion]}
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="bg-slate-50 rounded-lg p-8">
                <button
                  onClick={startRecording}
                  disabled={isRecording}
                  className={`inline-flex items-center justify-center w-24 h-24 rounded-full transition-all ${
                    isRecording
                      ? 'bg-red-600 animate-pulse'
                      : 'bg-blue-600 hover:bg-blue-700'
                  } text-white shadow-lg`}
                >
                  <Mic className="w-10 h-10" />
                </button>

                <p className="mt-4 text-slate-600">
                  {isRecording
                    ? 'Yozilmoqda...'
                    : answers[currentQuestion]
                    ? 'Javob yozildi'
                    : 'Yozishni boshlash uchun mikrofon tugmasini bosing'}
                </p>

                {selectedTopic.part === 'Part 2' && !isRecording && (
                  <p className="text-sm text-slate-500 mt-2">
                    1-2 daqiqa davomida gapiring
                  </p>
                )}
              </div>

              {answers[currentQuestion] && (
                <button
                  onClick={nextQuestion}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  {currentQuestion < selectedTopic.questions.length - 1
                    ? 'Keyingi savol'
                    : 'Baholashni ko\'rish'}
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <h4 className="font-semibold text-slate-800 mb-3">Maslahatlar:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-semibold text-blue-900 mb-2">Fluency</h5>
                <p className="text-sm text-blue-800">
                  To'xtovsiz gapiring. "Umm" va "err" kabi to'ldirgichlardan qoching.
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h5 className="font-semibold text-green-900 mb-2">Vocabulary</h5>
                <p className="text-sm text-green-800">
                  Turli xil so'zlar ishlatishga harakat qiling. Takrorlanishdan saqlaning.
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h5 className="font-semibold text-purple-900 mb-2">Grammar</h5>
                <p className="text-sm text-purple-800">
                  Turli xil grammatik strukturalardan foydalaning. Murakkab gaplar qurishga urining.
                </p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h5 className="font-semibold text-orange-900 mb-2">Pronunciation</h5>
                <p className="text-sm text-orange-800">
                  So'zlarni aniq talaffuz qiling. Urg'u va intonatsiyaga e'tibor bering.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-slate-800">Baholash Natijalari</h3>
            <button
              onClick={resetPractice}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Yana mashq qilish</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <ScoreCard title="Umumiy" score={mockFeedback.overall} color="bg-blue-600" />
            <ScoreCard title="Fluency" score={mockFeedback.fluency} color="bg-green-600" />
            <ScoreCard title="Vocabulary" score={mockFeedback.lexical_resource} color="bg-purple-600" />
            <ScoreCard title="Grammar" score={mockFeedback.grammar} color="bg-orange-600" />
            <ScoreCard title="Pronunciation" score={mockFeedback.pronunciation} color="bg-red-600" />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 mb-3">Umumiy Izoh</h4>
            <p className="text-blue-800 leading-relaxed">{mockFeedback.comments}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-3">Kuchli Tomonlar</h4>
              <ul className="space-y-2">
                <li className="text-green-800 flex items-start space-x-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Natural speaking pace and good fluency</span>
                </li>
                <li className="text-green-800 flex items-start space-x-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Clear pronunciation and intonation</span>
                </li>
                <li className="text-green-800 flex items-start space-x-2">
                  <span className="text-green-600 font-bold">•</span>
                  <span>Good use of examples to support ideas</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h4 className="font-semibold text-orange-900 mb-3">Yaxshilash Kerak</h4>
              <ul className="space-y-2">
                <li className="text-orange-800 flex items-start space-x-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Use more advanced vocabulary</span>
                </li>
                <li className="text-orange-800 flex items-start space-x-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Include more complex sentence structures</span>
                </li>
                <li className="text-orange-800 flex items-start space-x-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>Reduce hesitation and filler words</span>
                </li>
              </ul>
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
