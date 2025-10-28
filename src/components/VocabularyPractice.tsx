import { useState } from 'react';
import { Plus, RotateCcw, Check, X, BookMarked } from 'lucide-react';

interface FlashCard {
  word: string;
  definition: string;
  example: string;
  synonyms: string[];
}

const sampleCards: FlashCard[] = [
  {
    word: 'Beneficial',
    definition: 'Favorable or advantageous; resulting in good',
    example: 'Regular exercise is beneficial to your health.',
    synonyms: ['advantageous', 'favorable', 'helpful', 'useful'],
  },
  {
    word: 'Significant',
    definition: 'Sufficiently great or important to be worthy of attention',
    example: 'There has been a significant improvement in air quality.',
    synonyms: ['important', 'considerable', 'substantial', 'notable'],
  },
  {
    word: 'Contemporary',
    definition: 'Living or occurring at the same time; belonging to the present time',
    example: 'Contemporary art often challenges traditional boundaries.',
    synonyms: ['modern', 'current', 'present-day', 'up-to-date'],
  },
  {
    word: 'Enhance',
    definition: 'To intensify, increase, or further improve the quality, value, or extent of',
    example: 'Technology can enhance the learning experience.',
    synonyms: ['improve', 'boost', 'strengthen', 'augment'],
  },
  {
    word: 'Mitigate',
    definition: 'To make less severe, serious, or painful',
    example: 'Governments are taking steps to mitigate climate change.',
    synonyms: ['alleviate', 'reduce', 'lessen', 'diminish'],
  },
];

export default function VocabularyPractice() {
  const [cards] = useState<FlashCard[]>(sampleCards);
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [mode, setMode] = useState<'study' | 'test'>('study');
  const [userAnswer, setUserAnswer] = useState('');
  const [testResult, setTestResult] = useState<'correct' | 'incorrect' | null>(null);

  const flipCard = () => {
    setShowAnswer(!showAnswer);
  };

  const nextCard = () => {
    setShowAnswer(false);
    setUserAnswer('');
    setTestResult(null);
    setCurrentCard((prev) => (prev + 1) % cards.length);
  };

  const previousCard = () => {
    setShowAnswer(false);
    setUserAnswer('');
    setTestResult(null);
    setCurrentCard((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const checkAnswer = () => {
    const correct = userAnswer.toLowerCase().trim() === cards[currentCard].word.toLowerCase().trim();
    setTestResult(correct ? 'correct' : 'incorrect');
    setTimeout(() => {
      if (correct) {
        nextCard();
      }
    }, 1500);
  };

  const card = cards[currentCard];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Vocabulary Builder</h2>
        <p className="text-slate-600 mb-6">
          SRS (Spaced Repetition System) yordamida so'z boyligingizni oshiring. Flashcardlar, misollar va synonymlar bilan mashq qiling.
        </p>

        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setMode('study')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              mode === 'study'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookMarked className="w-5 h-5" />
            <span>O'rganish</span>
          </button>
          <button
            onClick={() => {
              setMode('test');
              setShowAnswer(false);
              setUserAnswer('');
              setTestResult(null);
            }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              mode === 'test'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Check className="w-5 h-5" />
            <span>Test</span>
          </button>
        </div>

        <div className="mb-4 text-center">
          <span className="text-sm font-medium text-slate-600">
            Karta {currentCard + 1} / {cards.length}
          </span>
        </div>
      </div>

      {mode === 'study' ? (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div
            onClick={flipCard}
            className="relative h-80 cursor-pointer group"
            style={{ perspective: '1000px' }}
          >
            <div
              className={`absolute w-full h-full transition-all duration-500 transform ${
                showAnswer ? 'rotate-y-180' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                className="absolute w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-8 rounded-lg"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <h3 className="text-5xl font-bold text-white mb-4">{card.word}</h3>
                <p className="text-white text-lg opacity-80">
                  Kartani aylantirish uchun bosing
                </p>
              </div>

              <div
                className="absolute w-full h-full bg-gradient-to-br from-green-500 to-teal-600 p-8 rounded-lg"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="h-full flex flex-col justify-center space-y-4 text-white">
                  <div>
                    <h4 className="text-sm font-semibold opacity-80 mb-2">Ma'nosi:</h4>
                    <p className="text-xl">{card.definition}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold opacity-80 mb-2">Misol:</h4>
                    <p className="text-lg italic">{card.example}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold opacity-80 mb-2">Synonyms:</h4>
                    <p className="text-lg">{card.synonyms.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-50 flex items-center justify-between">
            <button
              onClick={previousCard}
              className="px-6 py-3 bg-white border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
            >
              ← Oldingi
            </button>

            <button
              onClick={() => {
                setShowAnswer(false);
                setCurrentCard(Math.floor(Math.random() * cards.length));
              }}
              className="px-6 py-3 bg-white border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-100 transition-colors flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tasodifiy</span>
            </button>

            <button
              onClick={nextCard}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Keyingi →
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-8 text-center text-white">
              <h3 className="text-sm font-semibold opacity-80 mb-2">Ta'rif:</h3>
              <p className="text-xl mb-4">{card.definition}</p>
              <div className="bg-white bg-opacity-20 rounded-lg p-4 mt-4">
                <p className="text-sm font-semibold opacity-80 mb-2">Misol:</p>
                <p className="italic">{card.example}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Bu qaysi so'z?
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                placeholder="Javobingizni kiriting..."
                disabled={testResult !== null}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors ${
                  testResult === 'correct'
                    ? 'border-green-500 bg-green-50'
                    : testResult === 'incorrect'
                    ? 'border-red-500 bg-red-50'
                    : 'border-slate-300 focus:border-blue-500'
                }`}
              />
            </div>

            {testResult === 'correct' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
                <div className="bg-green-500 rounded-full p-2">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-green-900">To'g'ri!</p>
                  <p className="text-sm text-green-700">Keyingi kartaga o'tilmoqda...</p>
                </div>
              </div>
            )}

            {testResult === 'incorrect' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-500 rounded-full p-2">
                    <X className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-red-900">Noto'g'ri</p>
                    <p className="text-sm text-red-700">To'g'ri javob: <span className="font-bold">{card.word}</span></p>
                  </div>
                </div>
                <button
                  onClick={nextCard}
                  className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Keyingi karta
                </button>
              </div>
            )}

            {testResult === null && (
              <button
                onClick={checkAnswer}
                disabled={!userAnswer.trim()}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
              >
                Tekshirish
              </button>
            )}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-800">Barcha So'zlar</h3>
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Yangi so'z qo'shish</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((c, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentCard(idx);
                setShowAnswer(false);
                setUserAnswer('');
                setTestResult(null);
              }}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                currentCard === idx
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <h4 className="font-bold text-slate-800 mb-1">{c.word}</h4>
              <p className="text-sm text-slate-600 line-clamp-2">{c.definition}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
