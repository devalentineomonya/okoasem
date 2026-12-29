import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  BookOpen01Icon,
  Cancel01Icon,
  FavouriteIcon,
  Maximize01Icon,
  Minimize01Icon,
  PlayCircle02Icon,
  SigmaIcon,
  SparklesIcon,
  StarIcon,
  Tick02Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { CourseUnit, NodeStatus, StudyModule } from '@/types/course';
import { InteractiveDiagram } from '@/features/study/components/diagrams/interactive-diagrams';
import { MathFormula, MathText, RichLine } from '@/components/math-text';
import { StructuredQuestion } from '@/components/structured-question';
import { CodeDisplay } from '@/components/code-display';
import { resolveMediaUrl } from '@/lib/media';

interface Props {
  unit: CourseUnit;
  module: StudyModule | null;
  focusSection?: string | null;
  theme: 'light' | 'dark';
  status: NodeStatus;
  onClose: () => void;
  onSetStatus: (moduleId: string, status: NodeStatus) => void;
  onSelectModule: (moduleId: string) => void;
}

export const TopicDrawer: React.FC<Props> = ({
  unit,
  module,
  focusSection,
  theme,
  status,
  onClose,
  onSetStatus,
  onSelectModule,
}) => {
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!module || !focusSection || !bodyRef.current) return;
    const target = bodyRef.current.querySelector<HTMLElement>(
      `[data-section-key="${CSS.escape(focusSection)}"]`
    );
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [module, focusSection]);

  useEffect(() => {
    if (!module) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [module, onClose]);

  useEffect(() => {
    setOpenAnswers({});
    setPlaybackRate(1);
  }, [module?.id]);

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const relatedQuestions = useMemo(() => {
    if (!module) return [];
    const text = `${module.title} ${module.subtitle} ${module.keyPoints.map((k) => k.heading).join(' ')}`.toLowerCase();
    const words = new Set(text.match(/[a-z]{4,}/g) || []);
    return unit.pastQuestions
      .map((q) => {
        const qWords = `${q.topic} ${q.question}`.toLowerCase().match(/[a-z]{4,}/g) || [];
        let score = 0;
        for (const w of qWords) {
          if (words.has(w)) score++;
        }
        return { q, score };
      })
      .filter((x) => x.score >= 2)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.q);
  }, [module, unit.pastQuestions]);

  if (!module) return null;

  const idx = unit.modules.findIndex((m) => m.id === module.id);
  const prevMod = idx > 0 ? unit.modules[idx - 1] : null;
  const nextMod = idx < unit.modules.length - 1 ? unit.modules[idx + 1] : null;

  return (
    <div className={`drawer-backdrop ${isFullscreen ? 'is-full' : ''}`} onClick={onClose}>
      <aside
        className={`drawer-panel ${isFullscreen ? 'is-fullscreen' : ''}`}
        onClick={(e) => e.stopPropagation()}
        aria-label={module.title}
      >
        {/* Calm Sticky Drawer Header (Maximize/Minimize desktop-only; hidden on mobile via CSS) */}
        <div className="drawer-head">
          <div className="drawer-status-bar">
            {(['todo', 'progress', 'done'] as const).map((st) => (
              <button
                type="button"
                key={st}
                className={`drawer-st-btn ${status === st ? `active-${st}` : ''}`}
                onClick={() => onSetStatus(module.id, st)}
              >
                {st === 'done' && <Icon icon={Tick02Icon} size={12} strokeWidth={2.5} />}
                {st === 'todo' ? 'Pending' : st === 'progress' ? 'In Progress' : 'Done'}
              </button>
            ))}
          </div>

          <div className="drawer-head-actions">
            <button
              type="button"
              className="drawer-icon-btn drawer-fullscreen-btn"
              title={isFullscreen ? 'Restore drawer' : 'Fullscreen drawer'}
              aria-label={isFullscreen ? 'Restore drawer' : 'Fullscreen drawer'}
              onClick={() => setIsFullscreen((f) => !f)}
            >
              <Icon icon={isFullscreen ? Minimize01Icon : Maximize01Icon} size={15} />
            </button>
            <button
              type="button"
              className="drawer-icon-btn"
              onClick={onClose}
              title="Close (Esc)"
              aria-label="Close topic drawer"
            >
              <Icon icon={Cancel01Icon} size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Calm Content */}
        <div className="drawer-body" ref={bodyRef}>
          <div className={isFullscreen ? 'drawer-content-centered' : undefined}>
          {/* Top-of-drawer 16:9 Narrated Explainer Video (matches roadmap.sh drawer!) */}
          {module.videoUrl && (
            <div className="drawer-video-card">
              <div className="drawer-video-stage">
                <video
                  ref={videoRef}
                  key={module.videoUrl}
                  className="drawer-video-el"
                  src={resolveMediaUrl(module.videoUrl)}
                  poster={resolveMediaUrl(module.videoPoster)}
                  controls
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={() => {
                    if (videoRef.current) {
                      videoRef.current.playbackRate = playbackRate;
                    }
                  }}
                />
              </div>
              <div className="drawer-video-bar">
                <div className="drawer-video-info">
                  <div className="drawer-video-title">
                    <Icon icon={PlayCircle02Icon} size={15} className="calm-blue" />
                    <span>{module.title.replace(/^\d+\.\s*/, '')}</span>
                  </div>
                  <div className="drawer-video-sub">
                    Visual explainer{module.videoDuration ? ` · ${module.videoDuration}` : ''}
                  </div>
                </div>
                <div className="drawer-video-speeds" role="group" aria-label="Playback speed">
                  {[1, 1.25, 1.5].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      className={`drawer-speed-btn ${playbackRate === rate ? 'is-active' : ''}`}
                      onClick={() => handleSpeedChange(rate)}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="drawer-unit-crumb">
            <span>{unit.code}</span>
            <span>·</span>
            <span>
              Topic {idx + 1} of {unit.modules.length}
            </span>
            {module.highYield && <span className="soft-pill-purple">Exam Repeat</span>}
          </div>

          <h2 className="drawer-title">{module.title.replace(/^\d+\.\s*/, '')}</h2>
          <p className="drawer-summary">{module.summary}</p>

          {/* Interactive Simulator Card (Calm Blue accent like "Learn with AI") */}
          {module.diagramId && (
            <div
              className={`calm-card ${focusSection === 'Interactive Lab' ? 'is-focused' : ''}`}
              data-section-key="Interactive Lab"
            >
              <div className="calm-card-head calm-blue">
                <Icon icon={SparklesIcon} size={15} />
                <span>Interactive Visual Lab</span>
              </div>
              <InteractiveDiagram diagramId={module.diagramId} accent={unit.accent} />
            </div>
          )}

          {/* Core Study Concepts Card */}
          <div className="calm-card">
            <div className="calm-card-head calm-slate">
              <Icon icon={BookOpen01Icon} size={15} />
              <span>Core Concepts &amp; Definitions</span>
            </div>
            <div className="drawer-sections">
              {module.keyPoints.map((kp) => (
                <section
                  className={`drawer-section ${focusSection === kp.heading ? 'is-focused-sec' : ''}`}
                  key={kp.heading}
                  data-section-key={kp.heading}
                >
                  <h3 className="drawer-section-h">{kp.heading}</h3>
                  <ul className="drawer-list readable-list">
                    {kp.bullets.map((b, i) => (
                      <li key={i}><RichLine text={b} /></li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>

          {/* Comparison Tables */}
          {module.comparisons?.map((tbl) => (
            <div className="calm-card" key={tbl.title} style={{ padding: 0, overflow: 'hidden' }}>
              <div className="table-title">{tbl.title}</div>
              <div style={{ overflowX: 'auto' }}>
                <table className="cmp-table">
                  <thead>
                    <tr>
                      {tbl.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((r, i) => (
                      <tr key={i}>
                        {r.map((c, j) => (
                          <td key={j} style={j === 0 ? { fontWeight: 600 } : undefined}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Key Formulas Card */}
          {module.formulas && module.formulas.length > 0 && (
            <div className="calm-card">
              <div className="calm-card-head calm-purple">
                <Icon icon={SigmaIcon} size={15} />
                <span>Key Formulas to Memorize</span>
              </div>
              <div className="formula-stack">
                {module.formulas.map((f) => (
                  <div className="calm-resource-row" key={f.name}>
                    <div className="calm-resource-top">
                      <span className="tag-pill tag-yellow">Formula</span>
                      <span className="calm-resource-title">{f.name}</span>
                    </div>
                    <div className="formula-expr-calm"><MathFormula tex={f.expression} /></div>
                    <div className="formula-note"><MathText text={f.note} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Code Block Card — prism-react-renderer (nightOwl / nightOwlLight + line numbers!) */}
          {module.codeBlock && (
            <div style={{ marginBottom: 18 }}>
              <CodeDisplay
                title={module.codeBlock.title}
                language={module.codeBlock.language}
                code={module.codeBlock.code}
                themeMode={theme}
              />
            </div>
          )}

          {/* Worked Exam Example Card (Calm Purple Star like "Premium Resources") */}
          {module.workedExample && (
            <div
              className={`calm-card ${focusSection === 'Worked Exam Math' ? 'is-focused' : ''}`}
              data-section-key="Worked Exam Math"
            >
              <div className="calm-card-head calm-purple">
                <Icon icon={StarIcon} size={15} fill="currentColor" />
                <span>Worked Exam Example</span>
              </div>
              <div className="calm-resource-top" style={{ marginBottom: 8 }}>
                <span className="tag-pill tag-yellow">Step-by-Step</span>
                <span className="calm-resource-title">{module.workedExample.title}</span>
              </div>
              <p className="worked-prob"><MathText text={module.workedExample.problem} /></p>
              <ol className="calm-steps">
                {module.workedExample.steps.map((s, i) => (
                  <li key={i}><MathText text={s} /></li>
                ))}
              </ol>
              <div className="worked-answer-calm">Result: <MathText text={module.workedExample.answer} /></div>
            </div>
          )}

          {/* Related Past Paper Questions Card (Calm Green Heart like "Free Resources") */}
          {relatedQuestions.length > 0 && (
            <div className="calm-card">
              <div className="calm-card-head calm-green">
                <Icon icon={FavouriteIcon} size={15} fill="currentColor" />
                <span>Related Past-Paper Questions</span>
              </div>
              <div className="calm-qa-stack">
                {relatedQuestions.map((q) => {
                  const isOpen = !!openAnswers[q.id];
                  return (
                    <div className="calm-qa-item" key={q.id}>
                      <div className="calm-resource-top">
                        <span className="tag-pill tag-dark">{q.marks} mks</span>
                        <span className="tag-pill tag-purple-soft">{q.source}</span>
                      </div>
                      <StructuredQuestion q={q} />
                      <button
                        type="button"
                        className="btn-link"
                        onClick={() => setOpenAnswers((p) => ({ ...p, [q.id]: !p[q.id] }))}
                      >
                        <Icon icon={isOpen ? ViewOffSlashIcon : ViewIcon} size={13} />
                        {isOpen ? 'Hide model answer' : 'Reveal model answer'}
                      </button>
                      {isOpen && (
                        <div className="qa-answer" style={{ marginTop: 12 }}>
                          <div className="qa-answer-label">Model Answer</div>
                          {q.diagramId && (
                            <div style={{ marginBottom: 12 }}>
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
          )}
          </div>
        </div>

        {/* Sticky Footer Navigation */}
        <div className="drawer-foot">
          <button
            className="btn-flat"
            disabled={!prevMod}
            onClick={() => prevMod && onSelectModule(prevMod.id)}
          >
            <Icon icon={ArrowLeft01Icon} size={15} /> {prevMod ? 'Previous topic' : 'Start'}
          </button>

          {status !== 'done' ? (
            <button
              className="btn-ink"
              onClick={() => {
                onSetStatus(module.id, 'done');
                if (nextMod) onSelectModule(nextMod.id);
              }}
            >
              <Icon icon={Tick02Icon} size={14} /> Mark Done {nextMod ? '& Next' : ''}
            </button>
          ) : (
            <button
              className="btn-flat"
              disabled={!nextMod}
              onClick={() => nextMod && onSelectModule(nextMod.id)}
            >
              {nextMod ? 'Next topic' : 'End of roadmap'} <Icon icon={ArrowRight01Icon} size={15} />
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
