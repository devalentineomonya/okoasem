import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight01Icon,
  CheckmarkCircle02Icon,
  File02Icon,
  FilterHorizontalIcon,
  SparklesIcon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { parseAsString, useQueryState } from 'nuqs';
import { CourseUnit } from '@/types/course';
import { InteractiveDiagram } from '@/features/study/components/diagrams/interactive-diagrams';
import { RichLine } from '@/components/math-text';
import { StructuredQuestion } from '@/components/structured-question';

interface Props {
  unit: CourseUnit;
  practicedIds: Record<string, boolean>;
  onTogglePracticed: (id: string) => void;
}

export const PastPapersView: React.FC<Props> = ({ unit, practicedIds, onTogglePracticed }) => {
  const [topicFilter, setTopicFilter] = useQueryState('qaTopic', parseAsString.withDefault('all'));
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const qaSectionRef = useRef<HTMLDivElement>(null);

  const topics = useMemo(() => {
    return ['all', ...Array.from(new Set(unit.pastQuestions.map((q) => q.topic)))];
  }, [unit.pastQuestions]);

  // Match a hot topic card to the closest Q&A topic so clicking any Hot Topic card filters & scrolls!
  const findBestQaTopic = (hotTopicName: string): string => {
    const words = new Set(hotTopicName.toLowerCase().match(/[a-z]{4,}/g) || []);
    let bestTopic = 'all';
    let bestScore = 0;
    for (const t of topics) {
      if (t === 'all') continue;
      const tw = t.toLowerCase().match(/[a-z]{4,}/g) || [];
      let score = 0;
      for (const w of tw) {
        if (words.has(w)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        bestTopic = t;
      }
    }
    return bestTopic;
  };

  const handleHotTopicClick = (hotTopicName: string) => {
    const matched = findBestQaTopic(hotTopicName);
    setTopicFilter(matched === topicFilter ? 'all' : matched);
    qaSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredQuestions = useMemo(() => {
    if (topicFilter === 'all' || !topics.includes(topicFilter)) return unit.pastQuestions;
    return unit.pastQuestions.filter((q) => q.topic === topicFilter);
  }, [unit.pastQuestions, topicFilter, topics]);

  const toggleAnswer = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const practicedCount = unit.pastQuestions.filter((q) => practicedIds[q.id]).length;

  return (
    <div>
      {/* Calm Intelligence Strip */}
      <div className="calm-banner">
        <Icon icon={SparklesIcon} size={16} className="calm-blue" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Exam Pattern Intelligence ({unit.paperCount} papers): </strong>
          <span>{unit.studyTip}</span>
        </div>
      </div>

      {/* Calm, Clickable Hot Topics Grid (Screenshot 2 calm style + slim progress bar!) */}
      <div className="section-head" style={{ marginTop: 0 }}>
        <div>
          <h3 className="section-title">Past-Paper Frequency Map</h3>
          <span className="section-sub">
            Select a topic card to filter matching past-paper questions
          </span>
        </div>
        {topicFilter !== 'all' && (
          <button className="btn-flat" onClick={() => setTopicFilter('all')}>
            Clear filter: {topicFilter} ×
          </button>
        )}
      </div>

      <div className="calm-hot-grid">
        {unit.hotTopics.map((ht) => {
          const pct = Math.round((ht.count / ht.totalPapers) * 100);
          const matchedTopic = findBestQaTopic(ht.topic);
          const isActive = topicFilter !== 'all' && topicFilter === matchedTopic;
          const tierLabel =
            ht.priority === 'critical' ? 'Must-Know' : ht.priority === 'high' ? 'High-Yield' : 'Recurring';

          return (
            <button
              type="button"
              className={`calm-hot-card ${isActive ? 'is-active' : ''}`}
              key={ht.topic}
              onClick={() => handleHotTopicClick(ht.topic)}
            >
              <div className="sprint-pills-row">
                <span className={ht.priority === 'critical' ? 'soft-pill-amber' : 'soft-pill-slate'}>
                  {tierLabel}
                </span>
                <span className="soft-pill-slate">
                  {ht.count}/{ht.totalPapers} · {pct}%
                </span>
              </div>

              <div className="calm-hot-title">{ht.topic}</div>
              <p className="calm-hot-tip">{ht.tip}</p>

              {/* Calm slim progress bar */}
              <div className="calm-bar-track">
                <div
                  className={`calm-bar-fill calm-bar-${ht.priority}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="calm-hot-foot">
                <span>
                  <Icon icon={File02Icon} size={13} /> {ht.count} of {ht.totalPapers} papers
                </span>
                <span className="calm-hot-action">
                  {isActive ? 'Filtered' : 'View Q&As'} <Icon icon={ArrowUpRight01Icon} size={13} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Q&A Bank Controls */}
      <div className="section-head" ref={qaSectionRef} style={{ scrollMarginTop: 72 }}>
        <div>
          <h3 className="section-title">Past-Paper Q&amp;A Bank</h3>
          <span className="section-sub">
            Practiced {practicedCount} / {unit.pastQuestions.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon icon={FilterHorizontalIcon} size={14} color="var(--ink-3)" />
            <select
              value={topics.includes(topicFilter) ? topicFilter : 'all'}
              onChange={(e) => setTopicFilter(e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: 6,
                border: '1px solid var(--line)',
                background: 'var(--bg-page)',
                fontSize: 12.5,
              }}
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t === 'all' ? `All Topics (${unit.pastQuestions.length})` : t}
                </option>
              ))}
            </select>
          </div>

          <button className="btn-flat" onClick={() => setShowAllAnswers((v) => !v)}>
            <Icon icon={showAllAnswers ? ViewOffSlashIcon : ViewIcon} size={14} />
            {showAllAnswers ? 'Hide All' : 'Reveal All'}
          </button>
        </div>
      </div>

      {/* Q&A Cards */}
      <div>
        {filteredQuestions.map((q, idx) => {
          const isOpen = showAllAnswers || !!revealed[q.id];
          const isDone = !!practicedIds[q.id];
          return (
            <div
              className="qa-card"
              key={q.id}
              style={isDone ? { borderColor: 'var(--green)' } : undefined}
            >
              <div className="qa-head">
                <div className="qa-meta">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--ink)' }}>
                    Q{idx + 1} · {q.source}
                  </span>
                  <span className="soft-pill-slate">{q.marks} marks</span>
                  <span className="soft-pill-slate">{q.topic}</span>
                  {q.frequency && <span className="soft-pill-amber">{q.frequency}</span>}
                </div>

                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => onTogglePracticed(q.id)}
                  style={
                    isDone
                      ? { background: 'var(--green-soft)', color: 'var(--green)', borderColor: 'var(--green)' }
                      : undefined
                  }
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Icon icon={CheckmarkCircle02Icon} size={13} />
                    {isDone ? 'Practiced' : 'Mark Practiced'}
                  </span>
                </button>
              </div>

              <StructuredQuestion q={q} />

              <button type="button" className="btn-flat" onClick={() => toggleAnswer(q.id)}>
                <Icon icon={isOpen ? ViewOffSlashIcon : ViewIcon} size={14} />
                {isOpen ? 'Hide Model Answer' : 'Reveal Model Answer'}
              </button>

              {isOpen && (
                <div className="qa-answer">
                  <div className="qa-answer-label">Model Answer</div>
                  {q.diagramId && (
                    <div style={{ marginBottom: 14 }}>
                      <InteractiveDiagram diagramId={q.diagramId} accent={unit.accent} />
                    </div>
                  )}
                  <ul className="readable-list">
                    {q.modelAnswer.map((line, i) => (
                      <li key={i}><RichLine text={line} /></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
