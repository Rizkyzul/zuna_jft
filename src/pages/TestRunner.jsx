import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TEST_BY_ID } from '../data/curriculum.js';
import { playDing, playWrongTone } from '../lib/soundEffects.js';
import { TestIntroView } from '../components/test/TestIntroView.jsx';
import { TestQuestionView } from '../components/test/TestQuestionView.jsx';
import { TestResultView } from '../components/test/TestResultView.jsx';

const SECTION_LABELS = { A: 'Huruf dan kosakata', B: 'Percakapan dan ungkapan', C: 'Menyimak', D: 'Pemahaman bacaan' };

export function TestRunner({ data, onRecordAttempt, onSaveWeak }) {
  const { testId } = useParams();
  const test = TEST_BY_ID.get(testId);
  const [mode, setMode] = useState('intro');
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [playCounts, setPlayCounts] = useState({});
  const [remainingSec, setRemainingSec] = useState((test?.durationMin || 30) * 60);
  const [submittedResult, setSubmittedResult] = useState(null);

  const saved = data.testResults?.[testId];

  useEffect(() => {
    setMode('intro'); setIdx(0); setAnswers({}); setFlagged({}); setPlayCounts({});
    setRemainingSec((test?.durationMin || 30) * 60); setSubmittedResult(null);
    window.scrollTo({ top: 0 });
  }, [testId, test?.durationMin]);

  useEffect(() => {
    if (mode !== 'running') return undefined;
    const id = window.setInterval(() => setRemainingSec((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  const handleSubmit = () => {
    if (!test) return;
    const sections = { A: 0, B: 0, C: 0, D: 0 };
    const weakNums = [];
    for (const q of test.questions) {
      if (answers[q.num] === q.answer) sections[q.section] += 1;
      else weakNums.push(q.num);
    }
    const total = sections.A + sections.B + sections.C + sections.D;
    const result = { date: new Date().toISOString(), sections, total, maxTotal: test.totalQuestions, answers, flagged, durationSec: test.durationMin * 60 - remainingSec };
    setSubmittedResult(result);
    onRecordAttempt(test.id, result);
    onSaveWeak(test.id, weakNums.slice(0, 3));
    if (data.settings?.soundEnabled !== false) { if (total / test.totalQuestions >= 0.75) playDing(); else playWrongTone(); }
    setMode('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (mode === 'running' && remainingSec === 0) handleSubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec, mode]);

  const activeResult = submittedResult || saved?.first || null;
  const computedSummary = useMemo(() => {
    if (!test) return null;
    const ansMap = activeResult?.answers || answers;
    const sec = { A: 0, B: 0, C: 0, D: 0 };
    const secMax = { A: 0, B: 0, C: 0, D: 0 };
    for (const q of test.questions) { secMax[q.section] += 1; if (ansMap[q.num] === q.answer) sec[q.section] += 1; }
    return { sec, secMax, total: sec.A + sec.B + sec.C + sec.D, maxTotal: test.totalQuestions };
  }, [test, activeResult, answers]);

  if (!test) {
    return <div className="mx-auto max-w-xl text-center py-12"><p className="font-bold">Tes tidak ditemukan.</p><Link to="/tes" className="text-pine-600 underline text-sm mt-2 inline-block">Kembali ke daftar tes</Link></div>;
  }

  const startTest = () => {
    setAnswers({}); setFlagged({}); setPlayCounts({}); setIdx(0);
    setRemainingSec(test.durationMin * 60); setSubmittedResult(null); setMode('running');
  };

  const maxPerSection = test.isSimulation ? 12 : 4;
  const targetPerSection = test.isSimulation ? 9 : 3;

  if (mode === 'intro') {
    return <TestIntroView test={test} sectionLabels={SECTION_LABELS} maxPerSection={maxPerSection} savedFirst={saved?.first} onStart={startTest} onViewResult={() => setMode('result')} />;
  }

  if (mode === 'running' && test.questions[idx]) {
    return (
      <TestQuestionView
        test={test} currentQ={test.questions[idx]} idx={idx} answers={answers} flagged={flagged}
        playCounts={playCounts} remainingSec={remainingSec} sectionLabels={SECTION_LABELS}
        onSelectAnswer={(num, letter) => setAnswers((p) => ({ ...p, [num]: letter }))}
        onToggleFlag={(num) => setFlagged((p) => ({ ...p, [num]: !p[num] }))}
        onAudioOpen={(num) => setPlayCounts((p) => ({ ...p, [num]: (p[num] || 0) + 1 }))}
        onChangeIdx={setIdx} onSubmit={handleSubmit}
      />
    );
  }

  return (
    <TestResultView
      test={test} activeResult={activeResult} submittedResult={submittedResult}
      computedSummary={computedSummary} sectionLabels={SECTION_LABELS}
      maxPerSection={maxPerSection} targetPerSection={targetPerSection} onRestart={startTest}
    />
  );
}
