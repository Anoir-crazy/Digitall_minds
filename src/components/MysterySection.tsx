import React, { useState } from 'react';
import { Sparkles, Gift, HelpCircle, Trophy, CheckCircle, AlertCircle, Clock, Send } from 'lucide-react';

interface MysteryGuess {
  id: string;
  name: string;
  guess: string;
  date: string;
  status: 'pending' | 'correct' | 'incorrect';
}

const INITIAL_MYSTERY_GUESSES: MysteryGuess[] = [
  { id: 'g-1', name: 'أحمد زغواني (مستثمر)', guess: 'نظام تأمين صحي واجتماعي شامل لجميع المستقلين', date: '2026-02-18', status: 'pending' },
  { id: 'g-2', name: 'سارة م. (رائدة أعمال)', guess: 'منصة خدمات حكومية وإدارية موحدة لجميع المؤسسات والأفراد', date: '2026-02-19', status: 'pending' }
];

interface MysterySectionProps {
  lang: 'ar' | 'en';
  addToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
}

export const MysterySection: React.FC<MysterySectionProps> = ({ lang, addToast }) => {
  const [guesses, setGuesses] = useState<MysteryGuess[]>(INITIAL_MYSTERY_GUESSES);
  const [name, setName] = useState('');
  const [guess, setGuess] = useState('');
  const [hintRevealed, setHintRevealed] = useState(false);

  const t = {
    title: { ar: 'القسم الغامض المجهول 🎁 (مسابقة التوقعات الكبرى)', en: 'The Secret Mystery Box 🎁 (Major Expansion Contest)' },
    subtitle: { 
      ar: 'خمن ماهو التوسع أو النظام الجديد الذي سنضيفه قريباً إلى منصة Digital Mind Hub. صاحب التوقع الصحيح يفوز بخدمة برمجية، إعلانية أو إبداعية مجانية بالكامل 100%!', 
      en: 'Guess our next major ecosystem expansion. The correct guesser wins a 100% free premium tech or creative service!' 
    },
    inputName: { ar: 'الاسم الكريم / الصفة (مثال: أ. محمد - خبير / مستثمر):', en: 'Your Name / Role (e.g. Mr. Ahmed - Expert / Investor):' },
    inputGuess: { ar: 'توقعك أو تخمينك للنظام المجهول:', en: 'Your Guess for the secret expansion:' },
    submit: { ar: 'إرسال التوقع للتحكيم', en: 'Submit Guess' },
    showHint: { ar: 'كشف تلميح غامض', en: 'Reveal Secret Hint' },
    hintText: { ar: '💡 تلميح: إنه قسم شامل يخدم كل الهيئات وكل الأشخاص في مختلف القطاعات دون استثناء.', en: '💡 Hint: It is a comprehensive section that serves all entities and all people across all sectors without exception.' },
    leaderboard: { ar: 'سجل التوقعات والتخمينات الحية:', en: 'Live Guesses & Submissions:' },
    statusPending: { ar: 'قيد المراجعة والتحكيم', en: 'Under Evaluation' },
    statusCorrect: { ar: 'توقع صحيح! (فائز 🏆)', en: 'Correct Guess! (Winner 🏆)' }
  };

  const handleSubmitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !guess.trim()) {
      addToast(lang === 'ar' ? 'حقل مفقود' : 'Required Field', lang === 'ar' ? 'يرجى كتابة الاسم والتوقع' : 'Please fill all fields', 'warning');
      return;
    }

    const isMatch = guess.includes('حكوم') || guess.includes('إدار') || guess.includes('موحد') || guess.includes('شامل') || guess.includes('كل');
    const newGuess: MysteryGuess = {
      id: `g-${Date.now()}`,
      name,
      guess,
      date: new Date().toLocaleDateString(lang === 'ar' ? 'ar-DZ' : 'en-US'),
      status: isMatch ? 'correct' : 'pending'
    };

    setGuesses([newGuess, ...guesses]);
    setName('');
    setGuess('');

    if (isMatch) {
      addToast(lang === 'ar' ? '🏆 مبروك! توقعك قريب جداً من الصحة!' : '🏆 Correct Guess!', lang === 'ar' ? 'لقد ربحت خدمة مجانية بالكامل من المنصة!' : 'You won a 100% free premium service!');
    } else {
      addToast(lang === 'ar' ? 'تم استلام التوقع' : 'Guess Submitted', lang === 'ar' ? 'تم إدراج توقعك في سجل التحكيم' : 'Your guess is listed for evaluation', 'info');
    }
  };

  return (
    <div className="py-16 bg-gradient-to-b from-slate-950 via-purple-950/40 to-slate-950 min-h-screen text-slate-100 border-b border-purple-500/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/20 text-amber-300 text-xs sm:text-sm font-black border border-amber-400/40 shadow-lg animate-bounce">
            <Gift className="w-5 h-5 text-amber-400" />
            <span>{t.title[lang]}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white">{t.title[lang].split(' 🎁')[0]}</h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-semibold">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Contest Submission Card */}
        <div className="bg-slate-900/80 backdrop-blur-2xl p-6 sm:p-10 rounded-[32px] border-2 border-amber-500/50 shadow-2xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-slate-950 p-4 rounded-2xl border border-amber-500/30">
            <span className="font-extrabold text-sm text-amber-300 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" /> هل تحتاج تلميحاً عن القسم المجهول؟
            </span>
            <button
              type="button"
              onClick={() => {
                setHintRevealed(true);
                addToast(lang === 'ar' ? 'تلميح ذكي' : 'Smart Hint', t.hintText[lang], 'info');
              }}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2 rounded-xl font-black text-xs transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.showHint[lang]}</span>
            </button>
          </div>

          {hintRevealed && (
            <div className="bg-amber-950/40 border border-amber-500/30 p-5 rounded-2xl text-xs sm:text-sm text-amber-200 font-bold mb-8 animate-fadeIn leading-relaxed">
              {t.hintText[lang]}
            </div>
          )}

          <form onSubmit={handleSubmitGuess} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">{t.inputName[lang]}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: محمد أمين (مطور / رائد أعمال)"
                  className="w-full bg-slate-950 border border-amber-500/40 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-amber-400 shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">{t.inputGuess[lang]}</label>
                <input
                  type="text"
                  required
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder="مثال: منصة خدمات موحدة لجميع الأفراد والمؤسسات..."
                  className="w-full bg-slate-950 border border-amber-500/40 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-amber-400 shadow-inner"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-purple-600 hover:from-amber-400 hover:to-purple-500 text-white py-4 rounded-2xl font-black text-sm sm:text-base shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 hover:scale-105 transition-all"
            >
              <Trophy className="w-5 h-5 text-amber-300 fill-current" />
              <span>{t.submit[lang]}</span>
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        </div>

        {/* Live Leaderboard / Submissions */}
        <div className="space-y-4">
          <h3 className="font-black text-xl text-white flex items-center gap-2 mb-6">
            <Trophy className="w-6 h-6 text-amber-400" /> {t.leaderboard[lang]}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            {guesses.map((item) => {
              const isCorrect = item.status === 'correct';

              return (
                <div
                  key={item.id}
                  className={`p-6 rounded-3xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                    isCorrect 
                      ? 'bg-emerald-950/80 border-emerald-500 shadow-lg shadow-emerald-500/20' 
                      : 'bg-slate-900/80 border-purple-500/40'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 font-bold ${
                      isCorrect ? 'bg-emerald-500 text-slate-950 shadow-md' : 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    }`}>
                      {isCorrect ? <Trophy className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                    </div>

                    <div>
                      <span className="text-xs font-bold text-slate-400 block mb-1">{item.date}</span>
                      <h4 className="font-extrabold text-base text-white mb-1">{item.name}</h4>
                      <p className="text-sm text-amber-300 font-semibold leading-relaxed">« {item.guess} »</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                    <span className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border ${
                      isCorrect 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                        : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                    }`}>
                      {isCorrect ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-purple-400" />}
                      <span>
                        {isCorrect ? t.statusCorrect[lang] : t.statusPending[lang]}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
