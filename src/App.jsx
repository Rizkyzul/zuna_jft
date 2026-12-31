import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useAppStore } from './hooks/useLocalStorage.js';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis.js';
import { getNextIncompleteDay } from './data/curriculum.js';
import { Header } from './components/Header.jsx';
import { SettingsPanel } from './components/SettingsPanel.jsx';
import { CoffeeDonationModal, CoffeeSupportBanner } from './components/CoffeeDonation.jsx';
import { Home } from './pages/Home.jsx';
import { LessonDay } from './pages/LessonDay.jsx';
import { VocabTrainer } from './pages/VocabTrainer.jsx';
import { TestsHub } from './pages/TestsHub.jsx';
import { TestRunner } from './pages/TestRunner.jsx';
import { Bekal } from './pages/Bekal.jsx';
import { Evaluasi } from './pages/Evaluasi.jsx';
import { SswReadiness } from './pages/SswReadiness.jsx';

export default function App() {
  const store = useAppStore();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [coffeeOpen, setCoffeeOpen] = useState(false);
  const tts = useSpeechSynthesis({ rate: store.settings?.speechRate || 0.9 });
  const nextDay = getNextIncompleteDay(store.data.completedDays);

  const handleToggleTheme = () => {
    const isDark = document.documentElement.classList.contains('dark');
    store.updateSettings({ theme: isDark ? 'light' : 'dark' });
  };

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-[100dvh] flex flex-col text-sumi dark:text-[#F4F1EC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-pine-600 focus:text-white focus:font-bold"
        >
          Lewati ke konten utama
        </a>

        <Header
          theme={store.settings.theme}
          onToggleTheme={handleToggleTheme}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenCoffee={() => setCoffeeOpen(true)}
          nextDay={nextDay}
        />

        {store.storageWarning && (
          <div role="alert" className="mx-auto max-w-6xl w-full px-4 pt-3">
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200">
              {store.storageWarning}
            </div>
          </div>
        )}

        <main id="main-content" className="flex-1 w-full px-3 sm:px-5 py-5 sm:py-7 safe-bottom">
          <Routes>
            <Route
              path="/"
              element={<Home data={store.data} onUpdateSettings={store.updateSettings} />}
            />
            <Route
              path="/hari/:day"
              element={
                <LessonDay
                  data={store.data}
                  tts={tts}
                  onUpdateSettings={store.updateSettings}
                  onToggleCheck={store.toggleDayCheck}
                  onSetDraft={store.setDayDraft}
                  onCompleteDay={store.completeDay}
                  onReviewVocab={store.reviewVocab}
                  onRecordVoice={store.recordVoicePractice}
                />
              }
            />
            <Route
              path="/kosakata"
              element={
                <VocabTrainer
                  data={store.data}
                  tts={tts}
                  onUpdateSettings={store.updateSettings}
                  onReviewVocab={store.reviewVocab}
                  onRecordVoice={store.recordVoicePractice}
                />
              }
            />
            <Route path="/tes" element={<TestsHub data={store.data} />} />
            <Route
              path="/tes/:testId"
              element={
                <TestRunner
                  data={store.data}
                  onRecordAttempt={store.recordTestAttempt}
                  onSaveWeak={store.saveWeakReview}
                />
              }
            />
            <Route
              path="/bekal"
              element={
                <Bekal
                  data={store.data}
                  tts={tts}
                  onUpdateSettings={store.updateSettings}
                  onSaveKatakanaBest={store.saveKatakanaBest}
                />
              }
            />
            <Route
              path="/evaluasi"
              element={
                <Evaluasi
                  data={store.data}
                  onSaveManualScore={store.saveManualScore}
                  onExportJson={store.exportJson}
                  onImportJson={store.importJson}
                  onResetAll={store.resetAll}
                />
              }
            />
            <Route
              path="/ssw"
              element={
                <SswReadiness
                  data={store.data}
                  tts={tts}
                  onUpdateSettings={store.updateSettings}
                  onUpdateSsw={store.updateSsw}
                  onToggleSswCheck={store.toggleSswCheck}
                  onSaveSswSkillBest={store.saveSswSkillBest}
                  onRecordVoice={store.recordVoicePractice}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="py-5 px-3 sm:px-5 text-center text-[11px] font-medium text-slate-500 dark:text-[#A6B0CE] border-t border-slate-200/70 dark:border-[#27345A]">
          <CoffeeSupportBanner appName="zuna JFT & SSW" onOpen={() => setCoffeeOpen(true)} />
          <div>
            zuna JFT · Tema Gunung Fuji · A1 → JFT-Basic A2 &amp; SSW ·{' '}
            <a
              href="https://zuna-hirakata.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-rose-500 dark:text-rose-300 hover:underline inline-flex items-center gap-0.5"
            >
              zuna HiraKata <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>{' '}
            ·{' '}
            <a
              href="https://zuna-jlpt.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber-600 dark:text-amber-300 hover:underline inline-flex items-center gap-0.5"
            >
              zuna JLPT (N5–N1) <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </footer>

        <SettingsPanel
          open={settingsOpen}
          settings={store.settings}
          onUpdate={store.updateSettings}
          onClose={() => setSettingsOpen(false)}
          onTestSpeak={tts.speak}
        />

        <CoffeeDonationModal
          open={coffeeOpen}
          onClose={() => setCoffeeOpen(false)}
          appName="zuna JFT & SSW"
        />
      </div>
    </BrowserRouter>
  );
}
