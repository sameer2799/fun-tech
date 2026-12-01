import { useState } from 'react';
import { questions } from './data/sqlQuestions';
import { useStore } from './hooks/useStore';
import { applyResult } from './lib/rewards';
import Onboarding from './components/Onboarding';
import Header from './components/Header';
import QuestionNav from './components/QuestionNav';
import QuestionPanel from './components/QuestionPanel';
import AnswerPanel from './components/AnswerPanel';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  const { store, commit, reset } = useStore();
  const [editing, setEditing] = useState(false);
  const darkMode = store.theme === 'dark';
  const firstOpen = questions.find((q) => !store.progress[q.id]?.solved) || questions[0];
  const [activeId, setActiveId] = useState(firstOpen.id);

  if (!store.profile || editing) {
    return <Onboarding initial={store.profile} onDone={(profile) => { commit({ ...store, profile }); setEditing(false); }} />;
  }

  const index = questions.findIndex((q) => q.id === activeId);
  const question = questions[index];
  const handleSubmit = (q, correct, hintsUsed) => {
    const { state, gained } = applyResult(store, q, correct, hintsUsed);
    commit(state);
    return { gained };
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header
        store={store}
        total={questions.length}
        darkMode={darkMode}
        onToggleDarkMode={() => commit({ ...store, theme: darkMode ? 'light' : 'dark' })}
        onEditProfile={() => setEditing(true)}
        onReset={reset}
      />
      <div className="layout">
        <QuestionNav questions={questions} progress={store.progress} activeId={activeId} onSelect={setActiveId} />
        <div className="work">
          <QuestionPanel question={question} />
          <AnswerPanel
            key={question.id}
            question={question}
            profile={store.profile}
            solved={store.progress[question.id]?.solved}
            onSubmit={handleSubmit}
            onNext={() => setActiveId(questions[index + 1].id)}
            hasNext={index < questions.length - 1}
          />
        </div>
      </div>
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
