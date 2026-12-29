import React, { useEffect, useState } from 'react';
import {
  CancelCircleIcon,
  ChampionIcon,
  CheckmarkCircle02Icon,
  RefreshCcwIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { CourseUnit } from '@/types/course';
import { MathText } from '@/components/math-text';

interface Props {
  unit: CourseUnit;
  bestScore: number;
  onSaveScore: (pct: number) => void;
}

export const QuizView: React.FC<Props> = ({ unit, bestScore, onSaveScore }) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, [unit.id]);

  const qs = unit.quiz;
  const current = qs[idx];

  const choose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const next = () => {
    if (idx + 1 >= qs.length) {
      const pct = Math.round((score / qs.length) * 100);
      if (pct > bestScore) onSaveScore(pct);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (!qs.length) return null;

  if (finished) {
    const pct = Math.round((score / qs.length) * 100);
    return (
      <div className="quiz-shell">
        <div className="quiz-card" style={{ textAlign: 'center', padding: 36 }}>
          <Icon icon={ChampionIcon} size={42} className="calm-blue" />
          <h2 style={{ fontFamily: 'var(--font-display)', margin: '12px 0 6px' }}>
            Drill Complete — {score} / {qs.length} ({pct}%)
          </h2>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 18 }}>
            {pct >= 80
              ? 'Exam-ready accuracy! Focus on writing structured Section B answers.'
              : 'Solid warm-up — review the missed explanations in the Core Notes and retake.'}
          </p>
          <button
            className="btn-primary"
            style={{ background: unit.accent, color: '#ffffff', borderColor: 'transparent' }}
            onClick={restart}
          >
            <Icon icon={RefreshCcwIcon} size={14} /> Retake Exam Drill
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-shell">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, fontSize: 13 }}>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>
          Question {idx + 1} of {qs.length} · {current.topic}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
          Score: {score}/{idx + (selected !== null ? 1 : 0)} · Best: {bestScore}%
        </span>
      </div>

      <div className="progress-bar-track" style={{ marginBottom: 16 }}>
        <div className="progress-bar-fill" style={{ width: `${((idx + 1) / qs.length) * 100}%`, background: unit.accent }} />
      </div>

      <div className="quiz-card">
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, margin: '0 0 18px', lineHeight: 1.45 }}>
          <MathText text={current.question} />
        </h3>

        <div>
          {current.options.map((opt, i) => {
            const isCorrect = i === current.correctIndex;
            const isChosen = i === selected;
            let cls = 'quiz-option';
            if (selected !== null) {
              if (isCorrect) cls += ' correct';
              else if (isChosen) cls += ' wrong';
            }
            return (
              <button key={i} className={cls} disabled={selected !== null} onClick={() => choose(i)}>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, minWidth: 22 }}>
                  {String.fromCharCode(65 + i)}.
                </span>
                <span style={{ flex: 1 }}><MathText text={opt} /></span>
                {selected !== null && isCorrect && <Icon icon={CheckmarkCircle02Icon} size={17} color="var(--accent-green)" />}
                {selected !== null && isChosen && !isCorrect && <Icon icon={CancelCircleIcon} size={17} color="var(--accent-red)" />}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div
            style={{
              marginTop: 14,
              padding: '13px 15px',
              borderRadius: 10,
              background: 'var(--bg-subtle)',
              fontSize: 13.5,
            }}
          >
            <strong>Explanation:</strong> <MathText text={current.explanation} />
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                className="btn-primary"
                style={{ background: unit.accent, color: '#ffffff', borderColor: 'transparent' }}
                onClick={next}
              >
                {idx + 1 >= qs.length ? 'Finish Drill' : 'Next Question →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
