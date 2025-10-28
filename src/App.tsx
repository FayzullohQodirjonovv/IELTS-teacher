import { useState } from 'react';
import { BookOpen, Mic, PenTool, Headphones, BookMarked, Menu, X } from 'lucide-react';
import WritingPractice from './components/WritingPractice';
import SpeakingPractice from './components/SpeakingPractice';
import VocabularyPractice from './components/VocabularyPractice';
import ReadingPractice from './components/ReadingPractice';
import ListeningPractice from './components/ListeningPractice';

type Section = 'home' | 'writing' | 'speaking' | 'vocabulary' | 'reading' | 'listening';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'writing':
        return <WritingPractice />;
      case 'speaking':
        return <SpeakingPractice />;
      case 'vocabulary':
        return <VocabularyPractice />;
      case 'reading':
        return <ReadingPractice />;
      case 'listening':
        return <ListeningPractice />;
      default:
        return <HomePage setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveSection('home')}>
              <BookOpen className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-slate-800">Fayzullox</span>
            </div>

            <button
              className="md:hidden text-slate-700"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div className="hidden md:flex space-x-1">
              <NavButton
                icon={<PenTool className="w-4 h-4" />}
                label="Writing"
                onClick={() => setActiveSection('writing')}
                active={activeSection === 'writing'}
              />
              <NavButton
                icon={<Mic className="w-4 h-4" />}
                label="Speaking"
                onClick={() => setActiveSection('speaking')}
                active={activeSection === 'speaking'}
              />
              <NavButton
                icon={<BookMarked className="w-4 h-4" />}
                label="Vocabulary"
                onClick={() => setActiveSection('vocabulary')}
                active={activeSection === 'vocabulary'}
              />
              <NavButton
                icon={<BookOpen className="w-4 h-4" />}
                label="Reading"
                onClick={() => setActiveSection('reading')}
                active={activeSection === 'reading'}
              />
              <NavButton
                icon={<Headphones className="w-4 h-4" />}
                label="Listening"
                onClick={() => setActiveSection('listening')}
                active={activeSection === 'listening'}
              />
            </div>
          </div>

          {menuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <MobileNavButton
                icon={<PenTool className="w-5 h-5" />}
                label="Writing"
                onClick={() => { setActiveSection('writing'); setMenuOpen(false); }}
              />
              <MobileNavButton
                icon={<Mic className="w-5 h-5" />}
                label="Speaking"
                onClick={() => { setActiveSection('speaking'); setMenuOpen(false); }}
              />
              <MobileNavButton
                icon={<BookMarked className="w-5 h-5" />}
                label="Vocabulary"
                onClick={() => { setActiveSection('vocabulary'); setMenuOpen(false); }}
              />
              <MobileNavButton
                icon={<BookOpen className="w-5 h-5" />}
                label="Reading"
                onClick={() => { setActiveSection('reading'); setMenuOpen(false); }}
              />
              <MobileNavButton
                icon={<Headphones className="w-5 h-5" />}
                label="Listening"
                onClick={() => { setActiveSection('listening'); setMenuOpen(false); }}
              />
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderSection()}
      </main>
    </div>
  );
}

function NavButton({ icon, label, onClick, active }: { icon: React.ReactNode; label: string; onClick: () => void; active: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
        active
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-slate-700 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function MobileNavButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function HomePage({ setActiveSection }: { setActiveSection: (section: Section) => void }) {
  const sections = [
    {
      id: 'writing' as Section,
      icon: <PenTool className="w-12 h-12" />,
      title: 'Writing Practice',
      description: 'IELTS Task 1 & 2 yozish mashqlari. Strukturani tekshirish, grammatik va leksik xatolarni aniqlash.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'speaking' as Section,
      icon: <Mic className="w-12 h-12" />,
      title: 'Speaking Practice',
      description: 'Intervyu roll-play, fluency, vocabulary, grammar va pronunciation baholash.',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'vocabulary' as Section,
      icon: <BookMarked className="w-12 h-12" />,
      title: 'Vocabulary Builder',
      description: 'SRS flashcards, misollar, synonyms, antonyms va collocations bilan so\'z boyligini oshirish.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'reading' as Section,
      icon: <BookOpen className="w-12 h-12" />,
      title: 'Reading Practice',
      description: 'IELTS Reading formatida matnlar va savollarga javob berish ko\'nikmasini rivojlantirish.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'listening' as Section,
      icon: <Headphones className="w-12 h-12" />,
      title: 'Listening Practice',
      description: 'IELTS Listening formatida audio mashqlar va tushunish darajasini baholash.',
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4 pt-8">
        <h1 className="text-5xl font-bold text-slate-800">
          Salom! Men <span className="text-blue-600">Fayzullox</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Professional ingliz tili o'qituvchisi va sizning mehribon yordamchingiz.
          IELTS imtihoniga tayyorgarlik ko'ring va ingliz tilini mukammal o'rganing!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

            <div className="relative p-8 space-y-4">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${section.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {section.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                {section.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {section.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <h2 className="text-3xl font-bold text-slate-800 text-center">Qanday yordam bera olaman?</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-blue-600">IELTS Tayyorgarlik</h3>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Reading, Listening, Writing va Speaking bo'yicha to'liq tayyorlov</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Real IELTS formatiga mos mashqlar va testlar</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>Band score bo'yicha batafsil baholash va takliflar</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-green-600">Shaxsiy Yondashuv</h3>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Har bir xatoni batafsil tushuntirish</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Darajangizga mos mashqlar va materiallar</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Do'stona va tushunarli tarzda yo'l-yo'riq</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
