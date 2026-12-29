import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Database,
  FileText,
  Brain,
  BarChart3,
  Lock,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { PHASE_1_UNITS, SEVEN_DAY_PLAN, UPCOMING_UNITS } from '../data';
import { UnitId } from '../types';
import { CardRating } from './FlashcardsView';
import { NodeStatus } from './RoadmapCanvas';

interface Props {
  onOpenUnit: (id: UnitId, initialTab?: 'notes' | 'papers' | 'flashcards' | 'quiz') => void;
  moduleStatuses: Record<string, NodeStatus>;
  flashcardRatings: Record<string, CardRating>;
  practicedQA: Record<string, boolean>;
  bestQuizScores: Record<string, number>;
  planChecks: Record<string, boolean>;
  onTogglePlanTask: (key: string) => void;
}

function daysUntil(iso: string): string {
  const diffMs = new Date(iso).getTime() - Date.now();
  if (diffMs <= 0) return 'Exam time';
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hrs = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  return days > 0 ? `${days}d ${hrs}h left` : `${hrs}h left`;
}

const UNIT_META: Record<string, { desc: string; iconBg: string; Icon: React.FC<{ size?: number; color?: string }> }> = {
  dwm: {
    desc: 'Inmon’s 4 traits, Three-Tier & ETL architecture, Star/Snowflake schemas, OLAP cube operations, KDD, Apriori, Decision Trees, and ANN/GA.',
    iconBg: '#3b82f6',
    Icon: Database,
  },
  da: {
    desc: 'Analytics lifecycle, Pandas & SQL cleaning, IQR outliers, Hypothesis testing/ANOVA, OLS linear regression, K-Means clustering, Confusion Matrix & ANNs.',
    iconBg: '#14b8a6',
    Icon: BarChart3,
  },
  kbs: {
    desc: 'KBS architecture, DIKW & SECI, CommonKADS & CBR, Knowledge Acquisition, Semantic Nets/Frames, Propositional & FOL logic, Prolog, Chaining, DFS/BFS & Bayes/CF.',
    iconBg: '#a855f7',
    Icon: Brain,
  },
};

export const DashboardView: React.FC<Props> = ({
  onOpenUnit,
  moduleStatuses,
  flashcardRatings,
  practicedQA,
  bestQuizScores,
  planChecks,
  onTogglePlanTask,
}) => {
  return (
    <div className="home-container">
      {/* Clean airy landing header */}
      <header className="home-head">
        <h1 className="home-title">SEM 1 Exam Roadmaps</h1>
        <p className="home-sub">
          Interactive roadmaps, visual labs, and worked past-paper solutions for Year 4 Sem 1 BSc Software Engineering.
        </p>
      </header>

      {/* Section 1: Featured Horizontal Exam Cards */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="home-section-title">Phase 1 · Jan 6–7 Exams</h2>
          <span className="home-section-sub">3 active roadmaps</span>
        </div>

        <div className="featured-exam-stack">
          {PHASE_1_UNITS.map((u, idx) => {
            const doneNodes = u.modules.filter((m) => moduleStatuses[m.id] === 'done').length;
            const pct = Math.round((doneNodes / (u.modules.length || 1)) * 100);
            const qaDone = u.pastQuestions.filter((q) => practicedQA[q.id]).length;
            const cardsDone = u.flashcards.filter((c) => flashcardRatings[c.id] === 'mastered').length;
            const meta = UNIT_META[u.id];
            const IconComp = meta?.Icon ?? BookOpen;
            const isNextUp = idx === 0;

            return (
              <article
                key={u.id}
                className={`featured-exam-card ${isNextUp ? 'is-featured' : ''}`}
                onClick={() => onOpenUnit(u.id, 'notes')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onOpenUnit(u.id, 'notes');
                }}
              >
                {/* Left dark thumbnail tile (exact roadmap.sh course card style!) */}
                <div className="exam-thumb">
                  <div className="exam-thumb-icon" style={{ background: meta?.iconBg || u.accent }}>
                    <IconComp size={20} color="#ffffff" />
                  </div>
                  <div className="exam-thumb-title">{u.name}</div>
                  <div className="exam-thumb-meta">
                    {u.modules.length} topics · {u.paperCount} papers · {u.flashcards.length} cards
                  </div>
                  <span className="exam-thumb-play" aria-hidden="true">
                    <Play size={11} fill="#0f172a" color="#0f172a" />
                  </span>
                </div>

                {/* Right readable content area */}
                <div className="exam-card-body">
                  <div className="exam-card-eyebrow">
                    {isNextUp && <span className="soft-pill-yellow-solid">FIRST EXAM</span>}
                    <span className="exam-card-kicker">
                      {u.code} · {u.venue} · {u.examDateLabel}, {u.examTimeLabel}
                    </span>
                    {pct > 0 && <span className="soft-pill-green">{pct}% done</span>}
                  </div>

                  <h3 className="exam-card-title">{u.name}</h3>
                  <p className="exam-card-desc">{meta?.desc || u.studyTip}</p>

                  <div className="exam-card-footer">
                    <div className="exam-card-stats">
                      <span>
                        <BookOpen size={14} /> <strong>{doneNodes}/{u.modules.length}</strong> Modules
                      </span>
                      <span>
                        <FileText size={14} /> <strong>{qaDone}/{u.pastQuestions.length}</strong> Past Q&amp;As
                      </span>
                      <span>
                        <Clock size={14} /> {daysUntil(u.examDateISO)}
                      </span>
                    </div>

                    <div className="exam-card-cta-group" onClick={(e) => e.stopPropagation()}>
                      <button className="subtle-link-btn" onClick={() => onOpenUnit(u.id, 'papers')}>
                        Past Q&amp;A
                      </button>
                      <button className="subtle-link-btn" onClick={() => onOpenUnit(u.id, 'flashcards')}>
                        Cards ({cardsDone}/{u.flashcards.length})
                      </button>
                      <button className="subtle-link-btn" onClick={() => onOpenUnit(u.id, 'quiz')}>
                        Quiz ({bestQuizScores[u.id] ?? 0}%)
                      </button>
                      <button className="primary-cta-link" onClick={() => onOpenUnit(u.id, 'notes')}>
                        Open roadmap <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Phase 2–4 Later Exams */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="home-section-title">Phase 2–4 · Later Exams</h2>
          <span className="home-section-sub">Jan 11–15 · Coming soon</span>
        </div>

        <div className="compact-course-grid">
          {UPCOMING_UNITS.map((u) => (
            <div className="compact-course-card" key={u.id}>
              <div className="compact-course-top">
                <h3 className="compact-course-title">{u.name}</h3>
                <span className="circle-arrow-btn" title={`Unlocks in Phase ${u.phase}`}>
                  <Lock size={14} />
                </span>
              </div>
              <p className="compact-course-desc">{u.studyTip}</p>
              <div className="compact-course-foot">
                <span>
                  <BookOpen size={13} /> <strong>{u.noteCount}</strong> Notes
                </span>
                <span>
                  <FileText size={13} /> <strong>{u.paperCount}</strong> Papers
                </span>
                <span>
                  <Calendar size={13} /> {u.examDateLabel.replace(', 2027', '')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Revision Schedule */}
      <section className="home-section">
        <div className="home-section-head">
          <h2 className="home-section-title">Revision Schedule</h2>
          <span className="home-section-sub">Dec 29 – Jan 6 · Suggested checklist</span>
        </div>

        <div className="sprint-grid-clean">
          {SEVEN_DAY_PLAN.map((p, pIdx) => {
            const doneTasks = p.tasks.filter((_, tIdx) => !!planChecks[`${pIdx}-${tIdx}`]).length;
            const unitLabel = p.unitIds
              .map((id) => (id === 'kbs' ? 'SPC 2404' : id === 'da' ? 'SSE 2403' : 'SSE 2306'))
              .join(' · ');

            return (
              <div className="sprint-card-clean" key={p.day}>
                <div className="sprint-pills-row">
                  <span className="soft-pill-amber">{p.day}</span>
                  <span className="soft-pill-slate">{unitLabel}</span>
                </div>

                <h3 className="sprint-card-title">{p.focus}</h3>
                <div className="sprint-card-date">{p.date} · {p.badge}</div>

                <div className="sprint-tasks-wrap">
                  {p.tasks.map((task, tIdx) => {
                    const key = `${pIdx}-${tIdx}`;
                    const checked = !!planChecks[key];
                    return (
                      <label className={`plan-task-clean ${checked ? 'done' : ''}`} key={key}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onTogglePlanTask(key)}
                        />
                        <span>{task}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="sprint-card-foot">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <CheckCircle2 size={13} /> {doneTasks} of {p.tasks.length} completed
                  </span>
                  {p.unitIds.length === 1 && (
                    <button
                      className="subtle-open-link"
                      onClick={() => onOpenUnit(p.unitIds[0], 'notes')}
                    >
                      Study <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
