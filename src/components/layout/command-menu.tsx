import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown02Icon,
  ArrowTurnBackwardIcon,
  ArrowUp02Icon,
  BookOpen01Icon,
  CommandIcon,
  DashboardSquare01Icon,
  File02Icon,
  Layers01Icon,
  MapsIcon,
  Moon02Icon,
  Sun03Icon,
} from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { PHASE_1_UNITS } from '@/data/courses';
import { UnitId } from '@/types/course';
import { StudyTab } from '@/types/course';

interface Props {
  open: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onGoHome: () => void;
  onClose: () => void;
  onNavigate: (unitId: UnitId, tab: StudyTab, moduleId?: string) => void;
}

interface CmdItem {
  id: string;
  group: 'Suggestions' | 'Navigation' | 'Topics' | 'Past Paper Q&As' | 'Flashcards';
  label: string;
  meta?: string;
  shortcut?: string;
  icon: 'home' | 'theme' | 'map' | 'module' | 'paper' | 'card';
  keywords: string;
  action: () => void;
}

export const CommandMenu: React.FC<Props> = ({
  open,
  theme,
  onToggleTheme,
  onGoHome,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setQuery('');
    setActiveIdx(0);
    setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const allItems = useMemo<CmdItem[]>(() => {
    const items: CmdItem[] = [
      {
        id: 'cmd-theme',
        group: 'Suggestions',
        label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        icon: 'theme',
        keywords: 'theme dark light mode appearance',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'cmd-home',
        group: 'Navigation',
        label: 'Go to Roadmaps Home',
        meta: 'Overview',
        icon: 'home',
        keywords: 'home dashboard overview exams schedule sprint',
        action: () => {
          onGoHome();
          onClose();
        },
      },
    ];

    for (const u of PHASE_1_UNITS) {
      items.push({
        id: `nav-${u.id}`,
        group: 'Navigation',
        label: `Go to ${u.name}`,
        meta: `${u.code} · Roadmap`,
        icon: 'map',
        keywords: `${u.code} ${u.name} ${u.shortName} roadmap`,
        action: () => {
          onNavigate(u.id, 'notes');
          onClose();
        },
      });
      items.push({
        id: `nav-${u.id}-papers`,
        group: 'Navigation',
        label: `${u.shortName} Past Papers Q&A`,
        meta: `${u.pastQuestions.length} solutions`,
        icon: 'paper',
        keywords: `${u.code} ${u.name} past papers exam questions`,
        action: () => {
          onNavigate(u.id, 'papers');
          onClose();
        },
      });
    }

    for (const u of PHASE_1_UNITS) {
      for (const m of u.modules) {
        const body = [m.summary, ...m.keyPoints.flatMap((k) => [k.heading, ...k.bullets])].join(' ');
        items.push({
          id: m.id,
          group: 'Topics',
          label: m.title.replace(/^\d+\.\s*/, ''),
          meta: u.code,
          icon: 'module',
          keywords: `${u.code} ${u.name} ${m.title} ${m.subtitle} ${body}`,
          action: () => {
            onNavigate(u.id, 'notes', m.id);
            onClose();
          },
        });
      }
      for (const q of u.pastQuestions) {
        items.push({
          id: q.id,
          group: 'Past Paper Q&As',
          label: `${q.topic} — ${q.source}`,
          meta: `${q.marks} mks`,
          icon: 'paper',
          keywords: `${u.code} ${q.topic} ${q.source} ${q.question} ${q.modelAnswer.join(' ')}`,
          action: () => {
            onNavigate(u.id, 'papers');
            onClose();
          },
        });
      }
      for (const f of u.flashcards) {
        items.push({
          id: f.id,
          group: 'Flashcards',
          label: f.front,
          meta: `${u.shortName} · ${f.topic}`,
          icon: 'card',
          keywords: `${u.code} ${f.topic} ${f.front} ${f.back}`,
          action: () => {
            onNavigate(u.id, 'flashcards');
            onClose();
          },
        });
      }
    }
    return items;
  }, [theme, onToggleTheme, onGoHome, onNavigate, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Calm default view: Suggestions + Navigation (just like Screenshot 3!)
      return allItems.filter((i) => i.group === 'Suggestions' || i.group === 'Navigation');
    }
    return allItems
      .filter((i) => i.label.toLowerCase().includes(q) || i.keywords.toLowerCase().includes(q))
      .slice(0, 18);
  }, [query, allItems]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const grouped = useMemo(() => {
    const order: CmdItem['group'][] = ['Suggestions', 'Navigation', 'Topics', 'Past Paper Q&As', 'Flashcards'];
    const map = new Map<CmdItem['group'], CmdItem[]>();
    for (const item of filtered) {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group)!.push(item);
    }
    return order.filter((g) => map.has(g)).map((g) => ({ group: g, items: map.get(g)! }));
  }, [filtered]);

  if (!open) return null;

  const renderIcon = (kind: CmdItem['icon']) => {
    switch (kind) {
      case 'home':
        return <Icon icon={DashboardSquare01Icon} size={15} />;
      case 'theme':
        return <Icon icon={theme === 'dark' ? Sun03Icon : Moon02Icon} size={15} />;
      case 'map':
        return <Icon icon={MapsIcon} size={15} />;
      case 'module':
        return <Icon icon={BookOpen01Icon} size={15} />;
      case 'paper':
        return <Icon icon={File02Icon} size={15} />;
      case 'card':
        return <Icon icon={Layers01Icon} size={15} />;
    }
  };

  let runningIndex = -1;

  return (
    <div className="cmd-backdrop" onClick={onClose}>
      <div className="cmd-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command menu">
        <div className="cmd-input-row">
          <Icon icon={CommandIcon} size={15} className="cmd-icon-muted" />
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
              } else if (e.key === 'Enter' && filtered[activeIdx]) {
                e.preventDefault();
                filtered[activeIdx].action();
              }
            }}
          />
          <span className="cmd-kbd">Esc</span>
        </div>

        <div className="cmd-list" ref={listRef}>
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              No matches for "{query}". Try Apriori, OLAP, IQR, Prolog, Bayes, or CommonKADS.
            </div>
          ) : (
            grouped.map(({ group, items }) => (
              <div className="cmd-group" key={group}>
                <div className="cmd-group-heading">{group}</div>
                {items.map((item) => {
                  runningIndex += 1;
                  const idx = runningIndex;
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={`cmd-item ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.action}
                    >
                      <span className="cmd-item-icon">{renderIcon(item.icon)}</span>
                      <span className="cmd-item-label">{item.label}</span>
                      {item.meta && <span className="cmd-item-meta">{item.meta}</span>}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span className="cmd-foot-hint">
            <span className="cmd-kbd-sm"><Icon icon={ArrowUp02Icon} size={10} /></span>
            <span className="cmd-kbd-sm"><Icon icon={ArrowDown02Icon} size={10} /></span>
            <span>navigate</span>
          </span>
          <span className="cmd-foot-hint">
            <span className="cmd-kbd-sm"><Icon icon={ArrowTurnBackwardIcon} size={10} /></span>
            <span>select</span>
          </span>
        </div>
      </div>
    </div>
  );
};
