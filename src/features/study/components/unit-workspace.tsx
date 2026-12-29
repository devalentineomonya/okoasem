import React from 'react';
import { File02Icon, HelpCircleIcon, Layers01Icon, MapsIcon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { parseAsString, parseAsStringLiteral, useQueryState } from 'nuqs';
import { CardRating, CourseUnit, NodeStatus, STUDY_TABS, UnitId } from '@/types/course';
import { RoadmapCanvas } from '@/features/study/features/roadmap/components/roadmap-canvas';
import { TopicDrawer } from '@/features/study/features/roadmap/components/topic-drawer';
import { PastPapersView } from '@/features/study/features/past-papers/components/past-papers-view';
import { FlashcardsView } from '@/features/study/features/flashcards/components/flashcards-view';
import { QuizView } from '@/features/study/features/quiz/components/quiz-view';

interface Props {
  unit: CourseUnit;
  theme: 'light' | 'dark';
  moduleStatuses: Record<string, NodeStatus>;
  onSetModuleStatus: (id: string, status: NodeStatus) => void;
  onCycleModuleStatus: (id: string) => void;
  flashcardRatings: Record<string, CardRating>;
  onRateFlashcard: (id: string, rating: CardRating) => void;
  practicedQA: Record<string, boolean>;
  onTogglePracticedQA: (id: string) => void;
  bestQuizScore: number;
  onSaveQuizScore: (pct: number) => void;
  onSwitchUnit: (id: UnitId) => void;
}

export const UnitWorkspace: React.FC<Props> = ({
  unit,
  theme,
  moduleStatuses,
  onSetModuleStatus,
  onCycleModuleStatus,
  flashcardRatings,
  onRateFlashcard,
  practicedQA,
  onTogglePracticedQA,
  bestQuizScore,
  onSaveQuizScore,
  onSwitchUnit,
}) => {
  const [activeTab, setActiveTab] = useQueryState(
    'tab',
    parseAsStringLiteral(STUDY_TABS).withDefault('notes')
  );
  const [drawerModuleId, setDrawerModuleId] = useQueryState('topic', parseAsString);
  const [focusSection, setFocusSection] = useQueryState('section', parseAsString);

  const drawerModule = drawerModuleId
    ? unit.modules.find((m) => m.id === drawerModuleId) ?? null
    : null;

  const openModule = (id: string, section?: string) => {
    setDrawerModuleId(id);
    setFocusSection(section || null);
  };

  const closeDrawer = () => {
    setDrawerModuleId(null);
    setFocusSection(null);
  };

  return (
    <div style={{ ['--unit-accent' as string]: unit.accent }}>
      {/* Clean full-width white header with underlining tab bar (Screenshot 2!) */}
      <div className="unit-header-band">
        <div className="unit-strip">
          <div>
            <div className="unit-strip-code" style={{ color: unit.accent }}>
              <span>{unit.code}</span>
              <span>·</span>
              <span>{unit.venue}</span>
              <span>·</span>
              <span>{unit.paperCount} Past Papers</span>
            </div>
            <h1 className="unit-strip-title">{unit.name}</h1>
            <div className="unit-strip-meta">
              {unit.examDateLabel} · {unit.examTimeLabel} · {unit.examFormat}
            </div>
          </div>
        </div>

        {/* Underlining Tab Header */}
        <div className="underline-tabs-wrap">
          <div className="underline-tabs" role="tablist">
            {(
              [
                ['notes', 'Roadmap', MapsIcon],
                ['papers', `Past Papers (${unit.pastQuestions.length})`, File02Icon],
                ['flashcards', `Flashcards (${unit.flashcards.length})`, Layers01Icon],
                ['quiz', `Quiz (${unit.quiz.length})`, HelpCircleIcon],
              ] as const
            ).map(([id, label, tabIcon]) => (
              <button
                type="button"
                key={id}
                role="tab"
                aria-selected={activeTab === id}
                className={`underline-tab ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon icon={tabIcon} size={15} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Stage */}
      {activeTab === 'notes' && (
        <RoadmapCanvas
          unit={unit}
          activeModuleId={drawerModuleId}
          statuses={moduleStatuses}
          onOpenModule={openModule}
          onCycleStatus={onCycleModuleStatus}
          onSwitchUnit={onSwitchUnit}
          onJumpTab={(t) => setActiveTab(t)}
        />
      )}

      {activeTab !== 'notes' && (
        <div className="tab-stage-container">
          {activeTab === 'papers' && (
            <PastPapersView
              unit={unit}
              practicedIds={practicedQA}
              onTogglePracticed={onTogglePracticedQA}
            />
          )}

          {activeTab === 'flashcards' && (
            <FlashcardsView
              unit={unit}
              ratings={flashcardRatings}
              onRate={onRateFlashcard}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizView
              unit={unit}
              bestScore={bestQuizScore}
              onSaveScore={onSaveQuizScore}
            />
          )}
        </div>
      )}

      {/* Slide-Over Topic Drawer (URL-persisted via ?topic=...) */}
      <TopicDrawer
        unit={unit}
        module={drawerModule}
        focusSection={focusSection}
        theme={theme}
        status={drawerModule ? moduleStatuses[drawerModule.id] || 'todo' : 'todo'}
        onClose={closeDrawer}
        onSetStatus={onSetModuleStatus}
        onSelectModule={(id) => openModule(id)}
      />
    </div>
  );
};
