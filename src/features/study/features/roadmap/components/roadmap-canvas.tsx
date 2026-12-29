import React, { useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  MiniMap,
  Node,
  Edge,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Move01Icon, SquareLock02Icon } from '@hugeicons/core-free-icons';
import { Icon } from '@/components/icon';
import { parseAsBoolean, useQueryState } from 'nuqs';
import { CourseUnit, NodeStatus, StudyTab, UnitId } from '@/types/course';
import { PHASE_1_UNITS } from '@/data/courses';
import { CoreNodeData, ROADMAP_NODE_TYPES, SubNodeData } from './roadmap-flow-nodes';

interface Props {
  unit: CourseUnit;
  activeModuleId: string | null;
  statuses: Record<string, NodeStatus>;
  onOpenModule: (moduleId: string, focusHeading?: string) => void;
  onCycleStatus: (moduleId: string) => void;
  onSwitchUnit: (id: UnitId) => void;
  onJumpTab: (tab: StudyTab) => void;
}

const EDGE_COLOR = 'var(--rm-connector)';

const solidEdge = (
  id: string,
  source: string,
  sourceHandle: string,
  target: string,
  targetHandle: string,
  type: 'smoothstep' | 'straight' = 'smoothstep'
): Edge => ({
  id,
  source,
  sourceHandle,
  target,
  targetHandle,
  type,
  style: { stroke: EDGE_COLOR, strokeWidth: 2.5 },
});

const dottedEdge = (
  id: string,
  source: string,
  sourceHandle: string,
  target: string,
  targetHandle: string,
  type: 'default' | 'straight' = 'default'
): Edge => ({
  id,
  source,
  sourceHandle,
  target,
  targetHandle,
  type,
  style: {
    stroke: EDGE_COLOR,
    strokeWidth: 2.2,
    strokeDasharray: '2 6',
    strokeLinecap: 'round',
  },
});

const RoadmapFlowInner: React.FC<Props> = ({
  unit,
  activeModuleId,
  statuses,
  onOpenModule,
  onCycleStatus,
  onSwitchUnit,
  onJumpTab,
}) => {
  const [freeExplore, setFreeExplore] = useQueryState('pan', parseAsBoolean.withDefault(false));

  const doneCount = unit.modules.filter((m) => statuses[m.id] === 'done').length;
  const pct = Math.round((doneCount / (unit.modules.length || 1)) * 100);

  const { nodes, edges, canvasHeight } = useMemo(() => {
    const ns: Node[] = [];
    const es: Edge[] = [];
    const mods = unit.modules;

    // Helper: build satellite items for a module
    const getSats = (modIdx: number) => {
      const m = mods[modIdx];
      if (!m) return [];
      const items: { key: string; label: string; kind: 'topic' | 'lab' | 'worked' | 'table' }[] = [];
      m.keyPoints.forEach((kp, i) => items.push({ key: `kp-${i}`, label: kp.heading, kind: 'topic' }));
      if (m.diagramId) items.push({ key: 'lab', label: 'Interactive Lab', kind: 'lab' });
      if (m.workedExample) items.push({ key: 'wk', label: 'Worked Exam Math', kind: 'worked' });
      else if (m.comparisons?.length) {
        items.push({ key: 'tbl', label: m.comparisons[0].title.split('(')[0].trim(), kind: 'table' });
      }
      return items.slice(0, 5);
    };

    const addCore = (modIdx: number, x: number, y: number) => {
      const m = mods[modIdx];
      if (!m) return;
      ns.push({
        id: m.id,
        type: 'coreMilestone',
        position: { x, y },
        data: {
          moduleId: m.id,
          label: m.title.replace(/^\d+\.\s*/, ''),
          highYield: m.highYield,
          hasLab: !!m.diagramId,
          status: statuses[m.id] || 'todo',
          selected: activeModuleId === m.id,
          onOpen: onOpenModule,
          onCycle: onCycleStatus,
        },
      });
    };

    const fanSats = (
      modIdx: number,
      side: 'left' | 'right',
      anchorY: number,
      satX: number,
      items: ReturnType<typeof getSats>
    ) => {
      const m = mods[modIdx];
      if (!m || !items.length) return;
      const spacing = 46;
      const startY = anchorY - ((items.length - 1) * spacing) / 2;
      items.forEach((sat, idx) => {
        const sid = `${m.id}-${sat.key}`;
        ns.push({
          id: sid,
          type: 'subTopic',
          position: { x: satX, y: startY + idx * spacing },
          data: {
            moduleId: m.id,
            label: sat.label,
            kind: sat.kind,
            done: statuses[m.id] === 'done',
            onOpen: onOpenModule,
          },
        });
        if (side === 'left') {
          es.push(dottedEdge(`e-${m.id}-${sid}`, m.id, 'l-out', sid, 'r-in', 'default'));
        } else {
          es.push(dottedEdge(`e-${m.id}-${sid}`, m.id, 'r-out', sid, 'l-in', 'default'));
        }
      });
    };

    // Logical horizontal anchors (total ~1040px wide so nothing clips horizontally):
    const X_LEFT = 20;
    const X_CENTER = 405;
    const X_RIGHT = 790;

    // 0. Top Legend + Dotted Lead-In + Course Title + Exam Signal Checkpoint
    ns.push({ id: 'legend', type: 'legendBox', position: { x: X_LEFT, y: 20 }, data: {} });
    ns.push({ id: 'lead-top', type: 'anchorDot', position: { x: X_CENTER + 114, y: 12 }, data: {} });
    ns.push({
      id: 'hero-title',
      type: 'titleLabel',
      position: { x: X_CENTER - 25, y: 74 },
      data: { label: unit.name, size: 'lg' },
    });
    es.push(dottedEdge('e-lead-in', 'lead-top', 'b-out', 'hero-title', 't-in', 'straight'));

    ns.push({
      id: 'top-signal',
      type: 'checkpointCard',
      position: { x: X_RIGHT - 15, y: 18 },
      data: {
        text: `${unit.code} · ${unit.paperCount} past papers covered.`,
        buttonLabel: `Open ${unit.pastQuestions.length} Past Paper Q&As`,
        kind: 'papers',
        onAction: () => onJumpTab('papers'),
      },
    });

    // 1. Module 1 (Center, y=195) — fan out Left & Right
    const Y1 = 195;
    addCore(0, X_CENTER, Y1);
    if (mods[0]) {
      es.push(solidEdge('e-title-m0', 'hero-title', 'b-out', mods[0].id, 't-in', 'straight'));
      const s0 = getSats(0);
      const mid0 = Math.ceil(s0.length / 2);
      fanSats(0, 'left', Y1, X_LEFT, s0.slice(0, mid0));
      fanSats(0, 'right', Y1, X_RIGHT, s0.slice(mid0));
    }

    // 2. Module 2 (Center, y=385) — fan out Left, then elbow right to Module 3!
    const Y2 = 385;
    addCore(1, X_CENTER, Y2);
    if (mods[0] && mods[1]) {
      es.push(solidEdge('e-m0-m1', mods[0].id, 'b-out', mods[1].id, 't-in', 'straight'));
      fanSats(1, 'left', Y2, X_LEFT, getSats(1));
    }

    // 3. Module 3 (Right-shifted S-curve! x=740, y=525) — fan sub-nodes to Left/Center
    const Y3 = 525;
    addCore(2, X_RIGHT - 35, Y3);
    if (mods[1] && mods[2]) {
      es.push(solidEdge('e-m1-m2', mods[1].id, 'r-out', mods[2].id, 't-in', 'smoothstep'));
      fanSats(2, 'left', Y3, X_CENTER - 35, getSats(2));
    }

    // Embedded Checkpoint Card in Left negative space beside Module 3
    ns.push({
      id: 'mid-checkpoint',
      type: 'checkpointCard',
      position: { x: X_LEFT, y: Y3 - 15 },
      data: {
        text: 'Mid-way checkpoint covering the first 3 core topics.',
        buttonLabel: `Drill ${unit.quiz.length}-Question Quiz`,
        kind: 'quiz',
        onAction: () => onJumpTab('quiz'),
      },
    });

    // 4. Module 4 (Back to Center, y=755) — enter cleanly through TOP (t-in) so zero overlap with right sub-nodes!
    const Y4 = 755;
    addCore(3, X_CENTER, Y4);
    if (mods[2] && mods[3]) {
      es.push(solidEdge('e-m2-m3', mods[2].id, 'b-out', mods[3].id, 't-in', 'smoothstep'));
      const s3 = getSats(3);
      const mid3 = Math.ceil(s3.length / 2);
      fanSats(3, 'left', Y4, X_LEFT, s3.slice(0, mid3));
      fanSats(3, 'right', Y4, X_RIGHT, s3.slice(mid3));
    }

    // 5. Module 5 (Left-shifted S-curve! x=55, y=960) — fan sub-nodes to Center/Right
    const Y5 = 960;
    addCore(4, X_LEFT + 35, Y5);
    if (mods[3] && mods[4]) {
      es.push(solidEdge('e-m3-m4', mods[3].id, 'b-out', mods[4].id, 't-in', 'smoothstep'));
      fanSats(4, 'right', Y5, X_CENTER + 15, getSats(4));
    }

    // Section Label on the right beside Module 5
    ns.push({
      id: 'sec-adv',
      type: 'titleLabel',
      position: { x: X_RIGHT - 10, y: Y5 + 4 },
      data: { label: 'Core Exam Algorithms', size: 'sm' },
    });

    // 6. Module 6 (Back to Center, y=1185) — enter cleanly through TOP (t-in) so zero overlap with left sub-nodes!
    const Y6 = 1185;
    addCore(5, X_CENTER, Y6);
    if (mods[4] && mods[5]) {
      es.push(solidEdge('e-m4-m5', mods[4].id, 'b-out', mods[5].id, 't-in', 'smoothstep'));
      const s5 = getSats(5);
      const mid5 = Math.ceil(s5.length / 2);
      fanSats(5, 'left', Y6, X_LEFT, s5.slice(0, mid5));
      fanSats(5, 'right', Y6, X_RIGHT, s5.slice(mid5));
    }

    // 7 & 8. Parallel Split Row (Module 7 Left & Module 8 Right, y=1395)
    const Y78 = 1395;
    addCore(6, X_LEFT + 95, Y78);
    addCore(7, X_RIGHT - 95, Y78);
    if (mods[5] && mods[6]) {
      es.push(solidEdge('e-m5-m6', mods[5].id, 'b-out', mods[6].id, 't-in', 'smoothstep'));
      // Stack M7 sub-nodes neatly below M7
      const s6 = getSats(6).slice(0, 3);
      s6.forEach((sat, idx) => {
        const sid = `${mods[6].id}-${sat.key}`;
        ns.push({
          id: sid,
          type: 'subTopic',
          position: { x: X_LEFT + 95, y: Y78 + 68 + idx * 46 },
          data: {
            moduleId: mods[6].id,
            label: sat.label,
            kind: sat.kind,
            done: statuses[mods[6].id] === 'done',
            onOpen: onOpenModule,
          },
        });
        if (idx === 0) {
          es.push(dottedEdge(`e-m6-${sid}`, mods[6].id, 'b-out', sid, 't-in', 'straight'));
        }
      });
    }
    if (mods[5] && mods[7]) {
      es.push(solidEdge('e-m5-m7', mods[5].id, 'b-out', mods[7].id, 't-in', 'smoothstep'));
      const s7 = getSats(7).slice(0, 3);
      s7.forEach((sat, idx) => {
        const sid = `${mods[7].id}-${sat.key}`;
        ns.push({
          id: sid,
          type: 'subTopic',
          position: { x: X_RIGHT - 95, y: Y78 + 68 + idx * 46 },
          data: {
            moduleId: mods[7].id,
            label: sat.label,
            kind: sat.kind,
            done: statuses[mods[7].id] === 'done',
            onOpen: onOpenModule,
          },
        });
        if (idx === 0) {
          es.push(dottedEdge(`e-m7-${sid}`, mods[7].id, 'b-out', sid, 't-in', 'straight'));
        }
      });
    }

    // Connect M7 & M8 into Continue Studying box
    const Y_CONT = 1665;
    const otherUnits = PHASE_1_UNITS.filter((u) => u.id !== unit.id).map((u) => ({
      id: u.id,
      code: u.code,
      name: u.name,
    }));

    ns.push({
      id: 'continue-box',
      type: 'continueBox',
      position: { x: X_CENTER - 165, y: Y_CONT },
      data: {
        units: otherUnits,
        onSwitch: (id: string) => onSwitchUnit(id as UnitId),
      },
    });

    if (mods[6]) {
      es.push(solidEdge('e-m6-cont', mods[6].id, 'l-out', 'continue-box', 'l-in', 'smoothstep'));
    }
    if (mods[7]) {
      es.push(solidEdge('e-m7-cont', mods[7].id, 'r-out', 'continue-box', 'r-in', 'smoothstep'));
    }

    // Bottom dotted blue tail
    ns.push({ id: 'tail-end', type: 'anchorDot', position: { x: X_CENTER + 114, y: Y_CONT + 148 }, data: {} });
    es.push(dottedEdge('e-tail', 'continue-box', 'b-out', 'tail-end', 't-in', 'straight'));

    return { nodes: ns, edges: es, canvasHeight: Y_CONT + 190 };
  }, [unit, statuses, activeModuleId, onOpenModule, onCycleStatus, onSwitchUnit, onJumpTab]);

  return (
    <div className="rm-open-canvas">
      {/* Slim progress + Pan/Zoom toggle bar */}
      <div className="rm-progress-strip">
        <div className="rm-progress-strip-inner">
          <span className="rm-pct-pill">{pct}% DONE</span>
          <span className="rm-progress-count">
            {doneCount} of {unit.modules.length} Done
          </span>
          <span className="rm-progress-hint">
            Click node to study · Right-click to mark done
          </span>
          <button
            className={`chip-btn rm-pan-toggle ${freeExplore ? 'active' : ''}`}
            onClick={() => setFreeExplore((v) => !v)}
            title="Toggle interactive pan & zoom on the flowchart"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Icon icon={freeExplore ? Move01Icon : SquareLock02Icon} size={12} />
            {freeExplore ? 'Pan & Zoom: ON' : 'Pan & Zoom: OFF'}
          </button>
        </div>
      </div>

      {/* Zero-border full-bleed React Flow canvas (scales cleanly on mobile too!) */}
      <div
        className={`rf-open-stage ${freeExplore ? 'is-free' : 'is-locked'}`}
        style={freeExplore ? undefined : { ['--rf-canvas-h' as string]: `${canvasHeight}px` }}
      >
        <ReactFlow
          key={`${unit.id}-${freeExplore ? 'free' : 'scroll'}`}
          nodes={nodes}
          edges={edges}
          nodeTypes={ROADMAP_NODE_TYPES}
          onNodeClick={(_, node) => {
            if (node.type === 'coreMilestone') {
              const d = node.data as CoreNodeData;
              onOpenModule(d.moduleId);
            } else if (node.type === 'subTopic') {
              const d = node.data as SubNodeData;
              onOpenModule(d.moduleId, d.label);
            }
          }}
          fitView
          fitViewOptions={{ padding: 0.04, maxZoom: 1 }}
          minZoom={0.2}
          maxZoom={1.5}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={true}
          panOnDrag={freeExplore}
          zoomOnScroll={freeExplore}
          zoomOnPinch={freeExplore}
          zoomOnDoubleClick={freeExplore}
          preventScrolling={freeExplore}
          proOptions={{ hideAttribution: true }}
          style={{ background: 'transparent' }}
        >
          {freeExplore && <Controls showInteractive={false} />}
          {freeExplore && (
            <MiniMap
              nodeColor={(n) => (n.type === 'coreMilestone' ? '#ffff00' : '#ffe599')}
              pannable
              zoomable
            />
          )}
        </ReactFlow>
      </div>
    </div>
  );
};

export const RoadmapCanvas: React.FC<Props> = (props) => (
  <ReactFlowProvider>
    <RoadmapFlowInner {...props} />
  </ReactFlowProvider>
);
