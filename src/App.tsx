import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router';
import { Moon, Search, Sun } from 'lucide-react';
import { PHASE_1_UNITS } from './data';
import { UnitId } from './types';
import { DashboardView } from './components/DashboardView';
import { StudyTab, UnitWorkspace } from './components/UnitWorkspace';
import { CardRating } from './components/FlashcardsView';
import { NodeStatus } from './components/RoadmapCanvas';
import { SearchModal } from './components/SearchModal';

function usePersistedState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [val, setVal] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }, [key, val]);
  return [val, setVal];
}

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
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <button className="brand" onClick={() => navigate('/')}>
              <span className="brand-mark">rm</span>
              <span className="brand-title">sem1.roadmap</span>
            </button>
          </div>

          <nav className="nav-pills" aria-label="Course roadmaps">
            <button
              className={`nav-pill ${isDashboard ? 'active' : ''}`}
              onClick={() => navigate('/')}
            >
              Roadmaps
            </button>
            {PHASE_1_UNITS.map((u) => (
              <button
                key={u.id}
                className={`nav-pill ${currentUnitId === u.id ? 'active' : ''}`}
                onClick={() => openUnit(u.id, 'notes')}
              >
                <span className="nav-dot" style={{ background: u.accent }} />
                <span>{u.shortName}</span>
                <span className="nav-date-tag">
                  {u.id === 'dwm' ? 'Jan 6' : u.id === 'da' ? 'Jan 7 AM' : 'Jan 7 PM'}
                </span>
              </button>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              className="icon-btn"
              title="Command menu (Ctrl+K or /)"
              aria-label="Open command menu"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={15} />
            </button>
            <button
              className="icon-btn"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </div>
      </header>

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

      <SearchModal
        open={searchOpen}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onGoHome={() => navigate('/')}
        onClose={() => setSearchOpen(false)}
        onNavigate={(uId, tab, modId) => openUnit(uId, tab, modId)}
      />
    </>
  );
};

export default App;
