import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckmarkCircle02Icon,
  FireIcon,
  RotateClockwiseIcon,
  SkullIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryState } from 'nuqs';
import { CardRating, CourseUnit } from '@/types/course';
import { MathText, RichLine } from '@/components/math-text';

const FC_FILTERS = ['all', 'hot', 'review'] as const;

interface Props {
  unit: CourseUnit;
  ratings: Record<string, CardRating>;
  onRate: (cardId: string, rating: CardRating) => void;
}

export const FlashcardsView: React.FC<Props> = ({ unit, ratings, onRate }) => {
  const [filter, setFilter] = useQueryState('fcFilter', parseAsStringLiteral(FC_FILTERS).withDefault('all'));
  const [topicFilter, setTopicFilter] = useQueryState('fcTopic', parseAsString.withDefault('all'));
  const [index, setIndex] = useQueryState('fcIdx', parseAsInteger.withDefault(0));
  const [flipped, setFlipped] = useState(false);

  const topics = useMemo(() => {
    const s = new Set(unit.flashcards.map((c) => c.topic));
    return ['all', ...Array.from(s)];
  }, [unit.flashcards]);

  const deck = useMemo(() => {
    return unit.flashcards.filter((c) => {
      if (filter === 'hot' && !c.highYield) return false;
      if (filter === 'review' && ratings[c.id] === 'mastered') return false;
      if (topicFilter !== 'all' && c.topic !== topicFilter) return false;
      return true;
    });
  }, [unit.flashcards, filter, topicFilter, ratings]);

  const safeIndex = deck.length ? ((index % deck.length) + deck.length) % deck.length : 0;
  const current = deck[safeIndex];

  useEffect(() => {
    setFlipped(false);
  }, [unit.id, filter, topicFilter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (!current) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setFlipped(false);
        setIndex((i) => (i + 1) % deck.length);
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setIndex((i) => (i - 1 + deck.length) % deck.length);
      } else if (flipped && e.key === '1') {
        handleRate('again');
      } else if (flipped && e.key === '2') {
        handleRate('good');
      } else if (flipped && e.key === '3') {
        handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleRate = (rating: CardRating) => {
    if (!current) return;
    onRate(current.id, rating);
    setFlipped(false);
    setIndex((i) => (deck.length > 1 ? (i + 1) % deck.length : 0));
  };

  const masteredCount = unit.flashcards.filter((c) => ratings[c.id] === 'mastered').length;
  const answerLines = current ? current.back.split('\n').map((l) => l.trim()).filter(Boolean) : [];

  return (
    <div className="fc-shell">
      <div className="fc-toolbar">
        <div className="diagram-controls">
          <button type="button" className={`chip-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            All ({unit.flashcards.length})
          </button>
          <button type="button" className={`chip-btn ${filter === 'hot' ? 'active' : ''}`} onClick={() => setFilter('hot')}>
            High-Yield ({unit.flashcards.filter((c) => c.highYield).length})
          </button>
          <button type="button" className={`chip-btn ${filter === 'review' ? 'active' : ''}`} onClick={() => setFilter('review')}>
            Needs Review ({unit.flashcards.length - masteredCount})
          </button>
        </div>

        <select
          value={topics.includes(topicFilter) ? topicFilter : 'all'}
          onChange={(e) => setTopicFilter(e.target.value)}
          className="fc-topic-select"
        >
          {topics.map((t) => (
            <option key={t} value={t}>
              {t === 'all' ? 'All Topics' : t}
            </option>
          ))}
        </select>
      </div>

      <div className="fc-progress-block">
        <div className="fc-progress-meta">
          <span>Mastered: {masteredCount} / {unit.flashcards.length}</span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>
            {deck.length ? `Card ${safeIndex + 1} of ${deck.length}` : '0 cards'}
          </span>
        </div>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${(masteredCount / (unit.flashcards.length || 1)) * 100}%`, background: unit.accent }}
          />
        </div>
      </div>

      {!current ? (
        <div className="fc-empty-card">
          <Icon icon={CheckmarkCircle02Icon} size={38} color="var(--green)" />
          <h3 style={{ margin: '14px 0 8px' }}>Every card in this filter is mastered!</h3>
          <p style={{ color: 'var(--ink-2)', margin: '0 0 18px' }}>
            Switch back to All Cards for a quick retention sweep.
          </p>
          <button
            type="button"
            className="btn-flat"
            onClick={() => {
              setFilter('all');
              setTopicFilter('all');
            }}
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <>
          {/* True 3D GPU-Accelerated Flip Scene */}
          <div
            className="fc-scene"
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'Show question' : 'Flip card to reveal answer'}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
          >
            <div className={`fc-flipper ${flipped ? 'is-flipped' : ''}`}>
              {/* Front Face (Question) */}
              <div className="fc-face fc-face-front">
                <div className="fc-side-tag">
                  <span>{current.topic}</span>
                  <span className="fc-side-badges">
                    {current.highYield && (
                      <span className="soft-pill-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Icon icon={FireIcon} size={11} /> High-Yield
                      </span>
                    )}
                    <span>QUESTION</span>
                  </span>
                </div>

                <div className="fc-body fc-body-question">
                  <MathText text={current.front} />
                </div>

                <div className="fc-side-tag">
                  <span>
                    Status:{' '}
                    <strong>
                      {ratings[current.id] === 'again'
                        ? 'cooked'
                        : ratings[current.id] ?? 'unseen'}
                    </strong>
                  </span>
                  <span className="fc-flip-hint">
                    <Icon icon={RotateClockwiseIcon} size={12} /> Tap card or press Space
                  </span>
                </div>
              </div>

              {/* Back Face (Spacious Answer) */}
              <div className="fc-face fc-face-back">
                <div className="fc-side-tag">
                  <span>{current.topic}</span>
                  <span className="soft-pill-green">ANSWER</span>
                </div>

                <div className="fc-body fc-body-answer">
                  {answerLines.map((line, i) => (
                    <div className="fc-answer-line" key={i}>
                      <RichLine text={line} />
                    </div>
                  ))}
                </div>

                <div className="fc-side-tag">
                  <span>Rate your recall below</span>
                  <span className="fc-flip-hint">
                    <Icon icon={RotateClockwiseIcon} size={12} /> Flip back
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="fc-actions">
            {!flipped ? (
              <>
                <button
                  type="button"
                  className="btn-flat fc-btn"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i - 1 + deck.length) % deck.length);
                  }}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="btn-ink fc-btn fc-btn-primary"
                  onClick={() => setFlipped(true)}
                >
                  <Icon icon={RotateClockwiseIcon} size={14} /> Flip &amp; Reveal
                </button>
                <button
                  type="button"
                  className="btn-flat fc-btn"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i + 1) % deck.length);
                  }}
                >
                  Next →
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-flat fc-btn fc-rate-again"
                  onClick={() => handleRate('again')}
                >
                  <Icon icon={SkullIcon} size={14} /> 1 · Cooked
                </button>
                <button
                  type="button"
                  className="btn-flat fc-btn fc-rate-good"
                  onClick={() => handleRate('good')}
                >
                  2 · Getting It
                </button>
                <button
                  type="button"
                  className="btn-ink fc-btn fc-rate-mastered"
                  onClick={() => handleRate('mastered')}
                >
                  <Icon icon={CheckmarkCircle02Icon} size={14} /> 3 · Mastered
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};
