import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router';
import { AppShell } from '@/components/layout/app-shell';
import { PHASE_1_UNITS } from '@/data/courses';
import { DashboardView } from '@/features/dashboard/components/dashboard-view';
import { UnitWorkspace } from '@/features/study/components/unit-workspace';
import { usePersistedState } from '@/hooks/use-persisted-state';
import { CardRating, NodeStatus, StudyTab, UnitId } from '@/types/course';

interface UnitRouteProps {
  theme: 'light' | 'dark';
  moduleStatuses: Record<string, NodeStatus>;
  onSetModuleStatus: (id: string, status: NodeStatus) => void;
  onCycleModuleStatus: (id: string) => void;
  flashcardRatings: Record<string, CardRating>;
  onRateFlashcard: (id: string, rating: CardRating) => void;
  practicedQA: Record<string, boolean>;
  onTogglePracticedQA: (id: string) => void;
  bestQuizScores: Record<string, number>;
  onSaveQuizScore: (unitId: UnitId, pct: number) => void;
  onSwitchUnit: (id: UnitId) => void;
}

const UnitRoutePage: React.FC<UnitRouteProps> = ({
  theme,
  moduleStatuses,
  onSetModuleStatus,
  onCycleModuleStatus,
  flashcardRatings,
  onRateFlashcard,
  practicedQA,
  onTogglePracticedQA,
  bestQuizScores,
  onSaveQuizScore,
  onSwitchUnit,
}) => {
  const { unitId } = useParams<{ unitId: string }>();
  const unit = PHASE_1_UNITS.find((u) => u.id === unitId);
  if (!unit) return <Navigate to="/" replace />;

  return (
    <main className="main-fullbleed">
      <UnitWorkspace
        unit={unit}
        theme={theme}
        moduleStatuses={moduleStatuses}
        onSetModuleStatus={onSetModuleStatus}
        onCycleModuleStatus={onCycleModuleStatus}
        flashcardRatings={flashcardRatings}
        onRateFlashcard={onRateFlashcard}
        practicedQA={practicedQA}
        onTogglePracticedQA={onTogglePracticedQA}
        bestQuizScore={bestQuizScores[unit.id] ?? 0}
        onSaveQuizScore={(pct) => onSaveQuizScore(unit.id, pct)}
        onSwitchUnit={onSwitchUnit}
      />
    </main>
  );
};

export const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = usePersistedState<'light' | 'dark'>('atlas-theme', 'light');

  const [moduleStatuses, setModuleStatuses] = usePersistedState<Record<string, NodeStatus>>('atlas-node-status', {});
  const [flashcardRatings, setFlashcardRatings] = usePersistedState<Record<string, CardRating>>('atlas-cards', {});
  const [practicedQA, setPracticedQA] = usePersistedState<Record<string, boolean>>('atlas-qa', {});
  const [bestQuizScores, setBestQuizScores] = usePersistedState<Record<string, number>>('atlas-quiz', {});
  const [planChecks, setPlanChecks] = usePersistedState<Record<string, boolean>>('atlas-plan', {});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openUnit = (id: UnitId, tab: StudyTab = 'notes', modId?: string) => {
    const params = new URLSearchParams();
    if (tab !== 'notes') params.set('tab', tab);
    if (modId) params.set('topic', modId);
    const qs = params.toString();
    navigate(`/unit/${id}${qs ? `?${qs}` : ''}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cycleStatus = (id: string) => {
    setModuleStatuses((prev) => {
      const cur = prev[id] || 'todo';
      const next: NodeStatus = cur === 'todo' ? 'done' : cur === 'done' ? 'progress' : 'todo';
      return { ...prev, [id]: next };
    });
  };

  const isDashboard = location.pathname === '/';
  const activeUnitMatch = location.pathname.match(/^\/unit\/([^/]+)/);
  const currentUnitId = activeUnitMatch?.[1];

  return (
    <AppShell
      isDashboard={isDashboard}
      currentUnitId={currentUnitId}
      theme={theme}
      searchOpen={searchOpen}
      onGoHome={() => navigate('/')}
      onOpenUnit={openUnit}
      onOpenSearch={() => setSearchOpen(true)}
      onCloseSearch={() => setSearchOpen(false)}
      onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
    >
      <Routes>
        <Route
          path="/"
          element={
            <main className="main-shell">
              <DashboardView
                onOpenUnit={openUnit}
                moduleStatuses={moduleStatuses}
                flashcardRatings={flashcardRatings}
                practicedQA={practicedQA}
                bestQuizScores={bestQuizScores}
                planChecks={planChecks}
                onTogglePlanTask={(key) => setPlanChecks((p) => ({ ...p, [key]: !p[key] }))}
              />
            </main>
          }
        />
        <Route
          path="/unit/:unitId"
          element={
            <UnitRoutePage
              theme={theme}
              moduleStatuses={moduleStatuses}
              onSetModuleStatus={(id, st) => setModuleStatuses((p) => ({ ...p, [id]: st }))}
              onCycleModuleStatus={cycleStatus}
              flashcardRatings={flashcardRatings}
              onRateFlashcard={(id, rating) => setFlashcardRatings((p) => ({ ...p, [id]: rating }))}
              practicedQA={practicedQA}
              onTogglePracticedQA={(id) => setPracticedQA((p) => ({ ...p, [id]: !p[id] }))}
              bestQuizScores={bestQuizScores}
              onSaveQuizScore={(uid, pct) => setBestQuizScores((p) => ({ ...p, [uid]: pct }))}
              onSwitchUnit={(id) => openUnit(id, 'notes')}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
};

export default App;
