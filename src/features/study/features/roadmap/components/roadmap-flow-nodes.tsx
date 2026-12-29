import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { File02Icon, HelpCircleIcon, PlayIcon, Tick02Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { NodeStatus } from '@/types/course';

const hiddenHandleStyle: React.CSSProperties = {
  opacity: 0,
  width: 6,
  height: 6,
  minWidth: 0,
  minHeight: 0,
  border: 'none',
  background: 'transparent',
  pointerEvents: 'none',
};

const AllHandles: React.FC = () => (
  <>
    <Handle type="target" position={Position.Top} id="t-in" style={hiddenHandleStyle} />
    <Handle type="source" position={Position.Top} id="t-out" style={hiddenHandleStyle} />
    <Handle type="target" position={Position.Bottom} id="b-in" style={hiddenHandleStyle} />
    <Handle type="source" position={Position.Bottom} id="b-out" style={hiddenHandleStyle} />
    <Handle type="target" position={Position.Left} id="l-in" style={hiddenHandleStyle} />
    <Handle type="source" position={Position.Left} id="l-out" style={hiddenHandleStyle} />
    <Handle type="target" position={Position.Right} id="r-in" style={hiddenHandleStyle} />
    <Handle type="source" position={Position.Right} id="r-out" style={hiddenHandleStyle} />
  </>
);

/* 1. Primary Bright Yellow Milestone Node (#FFFF00) */
export interface CoreNodeData extends Record<string, unknown> {
  moduleId: string;
  label: string;
  highYield?: boolean;
  hasLab?: boolean;
  status: NodeStatus;
  selected?: boolean;
  onOpen: (id: string, focusHeading?: string) => void;
  onCycle: (id: string) => void;
}

export const CoreMilestoneNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as CoreNodeData;
  return (
    <div
      role="button"
      tabIndex={0}
      className={`rf-yellow-node nodrag nopan rf-st-${d.status} ${d.selected ? 'is-selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        if (e.shiftKey) d.onCycle(d.moduleId);
        else d.onOpen(d.moduleId);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        d.onCycle(d.moduleId);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          d.onOpen(d.moduleId);
        }
      }}
    >
      <AllHandles />
      {d.hasLab && (
        <span className="rm-inline-play" title="Includes interactive simulator">
          <Icon icon={PlayIcon} size={8} fill="currentColor" />
        </span>
      )}
      <span className="rf-yellow-label">{d.label}</span>
      <button
        type="button"
        className={`rm-corner-badge nodrag nopan ${
          d.status === 'done'
            ? 'rm-badge-green'
            : d.status === 'progress'
            ? 'rm-badge-blue'
            : d.highYield
            ? 'rm-badge-purple'
            : 'rm-badge-gray'
        }`}
        title={d.status === 'done' ? 'Done (click to cycle)' : 'Mark Done'}
        onClick={(e) => {
          e.stopPropagation();
          d.onCycle(d.moduleId);
        }}
      >
        <Icon icon={Tick02Icon} size={10} strokeWidth={2.8} />
      </button>
    </div>
  );
};

/* 2. Warm Cream Sub-Topic Node (#FFE599) — uses div[role=button] (no nested buttons!) */
export interface SubNodeData extends Record<string, unknown> {
  moduleId: string;
  label: string;
  kind: 'topic' | 'lab' | 'worked' | 'table';
  done: boolean;
  onOpen: (id: string, focusHeading?: string) => void;
}

export const SubTopicNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as SubNodeData;
  return (
    <div
      role="button"
      tabIndex={0}
      className={`rf-sub-node nodrag nopan ${d.done ? 'is-done' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        d.onOpen(d.moduleId, d.label);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          d.onOpen(d.moduleId, d.label);
        }
      }}
    >
      <AllHandles />
      {d.kind === 'lab' && (
        <span className="rm-inline-play">
          <Icon icon={PlayIcon} size={8} fill="currentColor" />
        </span>
      )}
      <span>{d.label}</span>
      {d.done && (
        <span className="rm-corner-badge rm-badge-green">
          <Icon icon={Tick02Icon} size={9} strokeWidth={2.8} />
        </span>
      )}
    </div>
  );
};

/* 3. Floating Section Title Node */
export const TitleLabelNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as { label: string; size?: 'lg' | 'sm' };
  return (
    <div className={d.size === 'sm' ? 'rf-section-label' : 'rf-hero-label'}>
      <AllHandles />
      {d.label}
    </div>
  );
};

/* 4. Invisible Anchor Node */
export const AnchorDotNode: React.FC<NodeProps> = () => (
  <div style={{ width: 2, height: 2 }}>
    <AllHandles />
  </div>
);

/* 5. Legend Box Node */
export const LegendBoxNode: React.FC<NodeProps> = () => (
  <div className="rf-info-box">
    <div className="rm-legend-row">
      <span className="rm-badge-circle rm-badge-purple">
        <Icon icon={Tick02Icon} size={10} strokeWidth={2.8} />
      </span>
      <span>High-Yield Exam Repeat</span>
    </div>
    <div className="rm-legend-row">
      <span className="rm-badge-circle rm-badge-green">
        <Icon icon={Tick02Icon} size={10} strokeWidth={2.8} />
      </span>
      <span>Mastered / Done</span>
    </div>
    <div className="rm-legend-row">
      <span className="rm-badge-circle rm-badge-dark">
        <Icon icon={PlayIcon} size={8} fill="#fff" color="#fff" />
      </span>
      <span>Interactive Simulator</span>
    </div>
  </div>
);

/* 6. Exam Tip / Checkpoint Callout Node */
export interface CheckpointNodeData extends Record<string, unknown> {
  text: string;
  buttonLabel: string;
  kind: 'papers' | 'quiz';
  onAction: () => void;
}

export const CheckpointCardNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as CheckpointNodeData;
  return (
    <div className="rf-checkpoint-card nodrag nopan">
      <AllHandles />
      <p className="rf-checkpoint-text">{d.text}</p>
      <button
        type="button"
        className="rf-checkpoint-btn nodrag nopan"
        onClick={(e) => {
          e.stopPropagation();
          d.onAction();
        }}
      >
        <Icon icon={d.kind === 'papers' ? File02Icon : HelpCircleIcon} size={12} />
        {d.buttonLabel}
      </button>
    </div>
  );
};

/* 7. Continue Studying Footer Box Node */
export interface ContinueNodeData extends Record<string, unknown> {
  units: { id: string; code: string; name: string }[];
  onSwitch: (id: string) => void;
}

export const ContinueBoxNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as ContinueNodeData;
  return (
    <div className="rf-continue-node nodrag nopan">
      <AllHandles />
      <div className="rm-continue-label">Continue studying with other Phase 1 roadmaps</div>
      <div className="rm-continue-btns">
        {d.units.map((u) => (
          <button
            type="button"
            key={u.id}
            className="rm-indigo-btn nodrag nopan"
            onClick={(e) => {
              e.stopPropagation();
              d.onSwitch(u.id);
            }}
          >
            {u.code} · {u.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export const ROADMAP_NODE_TYPES = {
  coreMilestone: CoreMilestoneNode,
  subTopic: SubTopicNode,
  titleLabel: TitleLabelNode,
  anchorDot: AnchorDotNode,
  legendBox: LegendBoxNode,
  checkpointCard: CheckpointCardNode,
  continueBox: ContinueBoxNode,
};
