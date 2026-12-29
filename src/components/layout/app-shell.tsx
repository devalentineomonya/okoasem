import React from 'react';
import { Moon02Icon, Search01Icon, Sun03Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { PHASE_1_UNITS } from '@/data/courses';
import { StudyTab, UnitId } from '@/types/course';
import { CommandMenu } from './command-menu';

interface AppShellProps {
  isDashboard: boolean;
  currentUnitId?: string;
  theme: 'light' | 'dark';
  searchOpen: boolean;
  onGoHome: () => void;
  onOpenUnit: (id: UnitId, tab?: StudyTab, modId?: string) => void;
  onOpenSearch: () => void;
  onCloseSearch: () => void;
  onToggleTheme: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  isDashboard,
  currentUnitId,
  theme,
  searchOpen,
  onGoHome,
  onOpenUnit,
  onOpenSearch,
  onCloseSearch,
  onToggleTheme,
  children,
}) => {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <button className="brand" onClick={onGoHome}>
              <span className="brand-mark">rm</span>
              <span className="brand-title">sem1.roadmap</span>
            </button>
          </div>

          <nav className="nav-pills" aria-label="Course roadmaps">
            <button
              className={`nav-pill ${isDashboard ? 'active' : ''}`}
              onClick={onGoHome}
            >
              Roadmaps
            </button>
            {PHASE_1_UNITS.map((u) => (
              <button
                key={u.id}
                className={`nav-pill ${currentUnitId === u.id ? 'active' : ''}`}
                onClick={() => onOpenUnit(u.id, 'notes')}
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
              onClick={onOpenSearch}
            >
              <Icon icon={Search01Icon} size={15} />
            </button>
            <button
              className="icon-btn"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-label="Toggle theme"
              onClick={onToggleTheme}
            >
              <Icon icon={theme === 'light' ? Moon02Icon : Sun03Icon} size={15} />
            </button>
          </div>
        </div>
      </header>

      {children}

      <CommandMenu
        open={searchOpen}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onGoHome={onGoHome}
        onClose={onCloseSearch}
        onNavigate={(uId, tab, modId) => onOpenUnit(uId, tab, modId)}
      />
    </>
  );
};
