import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Intermediate';
const TEST_UNIT = '5';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: '1. I ________ play a lot of cricket when I lived in England.', options: ['used to', 'usually', 'use to'], correct: 0, explanation: '"Used to" is correct because it describes a past habit that is no longer true. "Usually" talks about a general routine, but it does not fit this finished past time so well.' },
        { id: 'g2', text: '2. The referee ________ when the player kicked the goalkeeper.', options: ['wasn’t looking', 'hadn’t look', 'used to look'], correct: 0, explanation: '"Wasn’t looking" fits because it describes an action in progress at the moment of the kick. "Hadn’t look" is not a correct verb form, so it cannot be right.' },
        { id: 'g3', text: '3. When I met Ishan he ________ already lost touch with Susannah.', options: ['has', 'was', 'had'], correct: 2, explanation: '"Had" is correct because the losing touch happened before the later past moment of meeting him. "Was" does not form the past perfect here, so the sequence is wrong.' },
        { id: 'g4', text: '4. I ________ go to the gym on Saturdays, but this weekend I’m going away.', options: ['use to', 'usually', 'used to'], correct: 1, explanation: '"Usually" is right because the speaker is talking about a present routine. "Used to" would suggest a past habit that has already stopped.' },
        { id: 'g5', text: '5. What ________ you doing when I phoned you this morning?', options: ['was', 'were', 'are'], correct: 1, explanation: '"Were" is correct because the subject is "you" and the tense is past continuous. "Was" does not agree with "you", so it sounds wrong.' },
        { id: 'g6', text: '6. Didn’t you ________ be a professional tennis player?', options: ['use to', 'used to', 'used'], correct: 0, explanation: '"Use to" is right after "didn’t" because the auxiliary already carries the past meaning. "Used to" is a common mistake here because it repeats the past marking.' },
        { id: 'g7', text: '7. My parents ________ much money when they were first married.', options: ['didn’t had', 'haven’t had', 'didn’t have'], correct: 2, explanation: '"Didn’t have" is the correct past simple negative form. "Didn’t had" is ungrammatical because the main verb after "didn’t" must be in the base form.' },
        { id: 'g8', text: '8. She turned off the TV and then she ________ to bed.', options: ['went', 'had gone', 'was going'], correct: 0, explanation: '"Went" fits because the sentence describes two completed actions in sequence. "Had gone" would make the trip to bed happen before turning off the TV, which is not the meaning.' },
        { id: 'g9', text: '9. When we were children, we ________ spend all our money on sweets.', options: ['used to', 'usually', 'use to'], correct: 0, explanation: '"Used to" is correct because it describes a repeated habit in childhood. "Usually" can describe frequency, but this item is testing the past-habit form more clearly.' },
        { id: 'g10', text: '10. The referee stopped the match because someone ________ a bottle on the pitch.', options: ['had threw', 'was throwing', 'had thrown'], correct: 2, explanation: '"Had thrown" is right because the bottle landed before the referee stopped the match. "Had threw" is not a correct past participle, so it cannot work.' },
        { id: 'g11', text: '11. I ________ get nervous when I took exams at school.', options: ['use to', 'used to', 'usually'], correct: 1, explanation: '"Used to" fits because it describes a repeated feeling in the past. "Use to" is the wrong form here because there is no auxiliary before it.' },
        { id: 'g12', text: '12. Where did you ________ live when you were a student?', options: ['use to', 'used to', 'to'], correct: 0, explanation: '"Use to" is correct after "did" because the auxiliary already marks the past. "Used to" would be the wrong form after "did you".' },
        { id: 'g13', text: '13. I couldn’t concentrate because my colleagues ________ lots of noise.', options: ['did make', 'were making', 'to make'], correct: 1, explanation: '"Were making" is right because it describes background activity happening at that time. "To make" cannot follow the subject directly, so it does not form a sentence.' },
        { id: 'g14', text: '14. We ________ have our breakfast in the garden in the summer.', options: ['use to', 'used to', 'any more'], correct: 1, explanation: '"Used to" works because it describes a repeated past habit. "Any more" does not fit grammatically after the subject here.' },
        { id: 'g15', text: '15. The food was awful because he ________ too much salt in it.', options: ['’d put', 'was putting', 'hadn’t put'], correct: 0, explanation: '"’d put" means "had put", which is correct because the salt was added before the food was eaten. "Hadn’t put" gives the opposite meaning, so it does not match the sentence.' },
        { id: 'g16', text: '16. They ________ golf when it started to rain.', options: ['were playing', 'played', 'used to play'], correct: 0, explanation: '"Were playing" is right because the rain interrupted an action already in progress. "Played" sounds like a finished action, so it does not fit the interruption pattern.' },
        { id: 'g17', text: '17. After Peter arrived, we ________ his birthday cake.', options: ['had eaten', 'were eating', 'ate'], correct: 2, explanation: '"Ate" is correct because Peter arrived first and the cake was eaten afterwards. "Had eaten" would reverse the order and make the eating happen earlier.' },
        { id: 'g18', text: '18. I ________ like spinach when I was a child, but I love it now.', options: ['didn’t used to', 'used to', 'didn’t use to'], correct: 2, explanation: '"Didn’t use to" is the correct negative form after "didn’t". "Didn’t used to" is a common error because the verb should stay in the base form.' },
        { id: 'g19', text: '19. Saliyah ________ getting up really early, so 6.00 a.m. will be fine for her.', options: ['use to', 'used to', '’s used to'], correct: 2, explanation: '"’s used to" fits because it means she is accustomed to getting up early now. "Used to" would describe only a past habit, not her present situation.' },
        { id: 'g20', text: '20. When we got to the stadium, the match ________ already started.', options: ['had', 'have', 'was'], correct: 0, explanation: '"Had" is correct because it forms the past perfect: "had already started". "Was" would need another form after it, so it is incomplete here.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'v1', text: '21. Formula 1 cars drive around this', options: ['course', 'court', 'circuit'], correct: 2, explanation: '"Circuit" is the correct word for the closed track used in motor racing. "Court" is used for sports like tennis, so it does not fit here.' },
        { id: 'v2', text: '22. have the same number of points as the other team at the end of the game', options: ['win', 'draw', 'beat'], correct: 1, explanation: '"Draw" is right because it means the game finishes level. "Win" means one side gets more points, so it is the opposite idea.' },
        { id: 'v3', text: '23. athletes run on this', options: ['track', 'slope', 'court'], correct: 0, explanation: '"Track" is correct because athletes run on a track. "Slope" belongs to skiing, so it is a different kind of sports surface.' },
        { id: 'v4', text: '24. get points in a game', options: ['score', 'train', 'play'], correct: 0, explanation: '"Score" fits because it means getting points in a game. "Play" is much more general and does not specifically mean getting points.' },
        { id: 'v5', text: '25. the people who support a particular team', options: ['spectators', 'team', 'fans'], correct: 2, explanation: '"Fans" is right because it means supporters of a team. "Spectators" are people watching, but they are not necessarily supporters.' },
        { id: 'v6', text: '26. players do this just before a match', options: ['warm up', 'score', 'get fit'], correct: 0, explanation: '"Warm up" is correct because players do it immediately before a match. "Get fit" describes a longer process, not a short preparation just before playing.' },
        { id: 'v7', text: '27. a person who trains a team', options: ['coach', 'referee', 'fan'], correct: 0, explanation: '"Coach" is the person who trains the team. A "referee" controls the match, so that is a different role.' },
        { id: 'v8', text: '28. you ski down this', options: ['track', 'slope', 'court'], correct: 1, explanation: '"Slope" is correct because skiing happens on a slope. "Court" is used for games like tennis, so it is clearly wrong here.' },
        { id: 'v9', text: '29. the people who watch a sport in a stadium', options: ['spectators', 'team', 'fan'], correct: 0, explanation: '"Spectators" is the best answer because it means people watching a sport. "Fan" is singular here, so it does not match "the people".' },
        { id: 'v10', text: '30. do exercise at the gym', options: ['warm up', 'work out', 'work up'], correct: 1, explanation: '"Work out" is the natural phrasal verb for doing exercise at the gym. "Work up" has a different meaning, so it does not fit this context.' },
        { id: 'v11', text: '31. Greg and Jane are such a lovely ________.', options: ['friend', 'couple', 'partner'], correct: 1, explanation: '"Couple" is correct because Greg and Jane are two people together. "Partner" is singular, so it cannot refer to both of them.' },
        { id: 'v12', text: '32. Farouk is my ________ – we’ve lived together for three years.', options: ['colleague', 'classmate', 'flatmate'], correct: 2, explanation: '"Flatmate" fits because the sentence says they have lived together. "Colleague" only means someone you work with, not someone you share a home with.' },
        { id: 'v13', text: '33. Chris is my ________ – we’re getting married next month.', options: ['ex', 'fiancé', 'close friend'], correct: 1, explanation: '"Fiancé" is right because it refers to the man you are going to marry. "Ex" means a former partner, so it gives the opposite meaning.' },
        { id: 'v14', text: '34. I don’t really enjoy my job but I like my ________ a lot.', options: ['colleagues', 'classmates', 'partners'], correct: 0, explanation: '"Colleagues" is correct because they are the people you work with. "Classmates" are people you study with, so that does not match the context of a job.' },
        { id: 'v15', text: '35. I’m not going out with Tania but we are very ________.', options: ['close partners', 'close colleagues', 'close friends'], correct: 2, explanation: '"Close friends" fits because the speaker says they are not in a romantic relationship. "Close partners" sounds wrong here because "partners" suggests a different kind of relationship.' },
        { id: 'v16', text: '36. We ________ on very well right from the beginning.', options: ['got', 'kept', 'had'], correct: 0, explanation: '"Got" is right because the expression is "get on well". "Kept on well" is not the expression used for relationships.' },
        { id: 'v17', text: '37. Perhaps that’s because we ________ a lot in common.', options: ['get', 'have', 'keep'], correct: 1, explanation: '"Have" is correct in the fixed expression "have a lot in common". "Get in common" is not natural English.' },
        { id: 'v18', text: '38. I ________ Riku at university.', options: ['got to know', 'lost touch', 'broke up'], correct: 0, explanation: '"Got to know" works because it means you met someone and became familiar with them. "Broke up" is used for ending a romantic relationship, so it does not fit here.' },
        { id: 'v19', text: '39. Although Annalise moved to the USA, we still ________.', options: ['lose touch', 'keep in touch', 'keep touch'], correct: 1, explanation: '"Keep in touch" is the correct expression for continuing contact with someone. "Keep touch" is missing the preposition, so it sounds wrong.' },
        { id: 'v20', text: '40. We never ________ – we always agree about everything.', options: ['argue', 'lose touch', 'break up'], correct: 0, explanation: '"Argue" is right because it matches the idea of disagreeing. "Break up" is much stronger and refers to ending a relationship, so it does not fit.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: '41. Which word has a different sound?', options: ['sp<b>or</b>t', 'sc<b>or</b>e', 'w<b>or</b>k out'], correct: 2, explanation: '"Work out" is different because the vowel sound is /ɜː/, not /ɔː/. "Sport" and "score" share the same sound.' },
        { id: 'p2', text: '42. Which word has a different sound?', options: ['plea<b>s</b>ure', 'u<b>s</b>ed to', 'u<b>s</b>ually'], correct: 1, explanation: '"Used to" is different because the marked sound is /s/. In "pleasure" and "usually", the marked sound is /ʒ/.' },
        { id: 'p3', text: '43. Which word has a different sound?', options: ['h<b>ur</b>t', 'dr<b>aw</b>', 'c<b>augh</b>t'], correct: 0, explanation: '"Hurt" is the odd one out because it has the /ɜː/ sound. "Draw" and "caught" match with /ɔː/.' },
        { id: 'p4', text: '44. Which word has a different sound?', options: ['sh<b>ir</b>t', 's<b>er</b>ve', 'w<b>ar</b>m up'], correct: 2, explanation: '"Warm up" is different because the marked vowel sound is /ɔː/. "Shirt" and "serve" both have /ɜː/.' },
        { id: 'p5', text: '45. Which word has a different sound?', options: ['practi<b>s</b>e', 'variou<b>s</b>', 'lo<b>s</b>e'], correct: 2, explanation: '"Lose" is different because the marked sound is /z/. In "practise" and "various", the marked sound is /s/.' },
        { id: 'p6', text: '46. Which is the stressed syllable?', options: ['<b>spec</b>|ta|tor', 'spec|<b>ta</b>|tor', 'spec|ta|<b>tor</b>'], correct: 1, explanation: 'The stress falls on spec|<b>TA</b>|tor, so option B is right. The other options put the stress on the wrong syllable.' },
        { id: 'p7', text: '47. Which is the stressed syllable?', options: ['<b>lead</b>|er|ship', 'lead|<b>er</b>|ship', 'lead|er|<b>ship</b>'], correct: 0, explanation: 'The stress falls on <b>LEAD</b>|er|ship, so option A is correct. The other options move the stress away from the first syllable.' },
        { id: 'p8', text: '48. Which is the stressed syllable?', options: ['<b>su</b>|per|sti|tion', 'su|<b>per</b>|sti|tion', 'su|per|<b>sti</b>|tion'], correct: 2, explanation: 'The stress falls on su|per|<b>STI</b>|tion, so option C is right. The other options stress the wrong part of the word.' },
        { id: 'p9', text: '49. Which is the stressed syllable?', options: ['<b>re</b>|fe|ree', 're|<b>fe</b>|ree', 're|fe|<b>ree</b>'], correct: 2, explanation: 'The stress falls on re|fe|<b>REE</b>, so option C is correct. The other options place the stress too early.' },
        { id: 'p10', text: '50. Which is the stressed syllable?', options: ['<b>sta</b>|di|um', 'sta|<b>di</b>|um', 'sta|di|<b>um</b>'], correct: 0, explanation: 'The stress falls on <b>STA</b>|di|um, so option A is right. The other options stress the second or third syllable instead.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A', 'B', 'C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({ ...student, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({ ...student, class: e.target.value })} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A', 'B', 'C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => {
                setView('start');
                setStudent({ name: '', class: '' });
                setAnswers({});
                setIsSubmitting(false);
                setSubmitStatus(null);
                window.scrollTo(0, 0);
              }} className="mt-8 w-full max-w-sm mx-auto bg-slate-800 text-white font-bold py-4 rounded-xl hover:bg-slate-900 shadow-lg uppercase tracking-widest transition-all flex justify-center items-center gap-3">
                <IconRotateCcw className="w-5 h-5" />
                Restart Test
              </button>
            </div>

            <div className="space-y-8 text-left">
              {testData.sections.map(section => (
                <div key={section.id} className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                  <div className="bg-slate-50 border-b p-6 border-slate-100">
                    <h3 className="text-xl font-black uppercase tracking-tight text-slate-800">{section.title} Review</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    {section.questions.map(q => {
                      const studentAnswer = answers[q.id];
                      const isCorrect = studentAnswer === q.correct;
                      return (
                        <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-200 bg-emerald-50/50' : 'border-red-200 bg-red-50/50'}`}>
                          <div className="flex items-start gap-3 mb-4">
                            {isCorrect ? <IconCheckCircle className="w-6 h-6 text-emerald-600 mt-0.5 flex-shrink-0" /> : <IconXCircle className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />}
                            <p className="font-bold text-slate-800 text-lg leading-relaxed">{q.text}</p>
                          </div>

                          <div className="space-y-3 mb-4">
                            {q.options.map((option, optIndex) => {
                              const isSelected = studentAnswer === optIndex;
                              const isRight = q.correct === optIndex;
                              return (
                                <div
                                  key={optIndex}
                                  className={`p-4 rounded-xl border-2 flex items-center gap-3 ${
                                    isRight
                                      ? 'border-emerald-500 bg-emerald-50'
                                      : isSelected
                                      ? 'border-red-400 bg-red-50'
                                      : 'border-slate-100 bg-slate-50'
                                  }`}
                                >
                                  <span className="font-bold text-slate-500 uppercase">{['A', 'B', 'C'][optIndex]}.</span>
                                  <span className="text-slate-700" dangerouslySetInnerHTML={{ __html: option }}></span>
                                </div>
                              );
                            })}
                          </div>

                          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-1">Explanation</p>
                            <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}