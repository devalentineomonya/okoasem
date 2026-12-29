import React, { useMemo, useState } from 'react';
import {
  ReactFlow,
  Handle,
  Position,
  Node,
  Edge,
  NodeProps,
  MarkerType,
  ReactFlowProvider,
} from '@xyflow/react';

const hStyle: React.CSSProperties = {
  opacity: 0,
  width: 6,
  height: 6,
  minWidth: 0,
  minHeight: 0,
  border: 'none',
  background: 'transparent',
  pointerEvents: 'none',
};

const FourHandles: React.FC = () => (
  <>
    <Handle type="target" position={Position.Top} id="t-in" style={hStyle} />
    <Handle type="source" position={Position.Top} id="t-out" style={hStyle} />
    <Handle type="target" position={Position.Bottom} id="b-in" style={hStyle} />
    <Handle type="source" position={Position.Bottom} id="b-out" style={hStyle} />
    <Handle type="target" position={Position.Left} id="l-in" style={hStyle} />
    <Handle type="source" position={Position.Left} id="l-out" style={hStyle} />
    <Handle type="target" position={Position.Right} id="r-in" style={hStyle} />
    <Handle type="source" position={Position.Right} id="r-out" style={hStyle} />
  </>
);

/* Reusable Database Table / ERD Node (Fact vs Dimension vs Sub-Dimension) */
interface TableNodeData extends Record<string, unknown> {
  title: string;
  role: 'fact' | 'dim' | 'subdim';
  fields: string[];
}

const ErdTableNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as TableNodeData;
  return (
    <div className={`erd-node erd-${d.role}`}>
      <FourHandles />
      <div className="erd-head">{d.title}</div>
      <div className="erd-body">
        {d.fields.map((f) => (
          <div className="erd-field" key={f}>
            {f}
          </div>
        ))}
      </div>
    </div>
  );
};

/* Reusable Semantic Net / Architecture Box Node */
interface ConceptNodeData extends Record<string, unknown> {
  label: string;
  sub?: string;
  tone?: 'yellow' | 'cream' | 'blue' | 'slate';
}

const ConceptBoxNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as ConceptNodeData;
  return (
    <div className={`rf-concept-node tone-${d.tone || 'cream'}`}>
      <FourHandles />
      <div className="rf-concept-title">{d.label}</div>
      {d.sub && <div className="rf-concept-sub">{d.sub}</div>}
    </div>
  );
};

/* Reusable Graph Circle Node (for DFS/BFS search graphs) */
const GraphCircleNode: React.FC<NodeProps> = ({ data }) => {
  const d = data as { label: string; highlight?: boolean; role?: 'start' | 'goal' };
  return (
    <div className={`rf-graph-circle ${d.highlight ? 'is-path' : ''} ${d.role ? `is-${d.role}` : ''}`}>
      <FourHandles />
      <span>{d.label}</span>
    </div>
  );
};

const DIAGRAM_NODE_TYPES = {
  erdTable: ErdTableNode,
  conceptBox: ConceptBoxNode,
  graphCircle: GraphCircleNode,
};

const BLUE = '#2b78e4';

const MiniFlowShell: React.FC<{
  nodes: Node[];
  edges: Edge[];
  height?: number;
  flowKey?: string;
}> = ({ nodes, edges, height = 310, flowKey }) => (
  <ReactFlowProvider>
    <div className="rf-diagram-stage" style={{ height }}>
      <ReactFlow
        key={flowKey}
        nodes={nodes}
        edges={edges}
        nodeTypes={DIAGRAM_NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.1 }}
        minZoom={0.2}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
        style={{ background: 'transparent' }}
      />
    </div>
  </ReactFlowProvider>
);

/* ============================================================================
   1. Interactive Dimensional Modeling Schemas (Star / Snowflake / Constellation)
   ============================================================================ */
export const DwmSchemaFlow: React.FC = () => {
  const [mode, setMode] = useState<'star' | 'snowflake' | 'constellation'>('star');

  const details = {
    star: {
      title: 'Star Schema (Denormalized Dimensions)',
      text: 'One central Fact table (SALES_FACT) directly joined to denormalized Dimension tables. Fastest query performance (fewest joins), simpler SQL, slightly higher dimension redundancy.',
    },
    snowflake: {
      title: 'Snowflake Schema (Normalized Dimensions)',
      text: 'Dimension tables split into normalized sub-dimensions (DIM_ITEM → DIM_SUPPLIER, DIM_LOCATION → DIM_CITY). Eliminates redundancy & saves disk space, but adds extra JOINs at query time.',
    },
    constellation: {
      title: 'Fact Constellation / Galaxy Schema (Multiple Fact Tables)',
      text: 'Multiple Fact tables (SALES_FACT and SHIPPING_FACT) share conformed Dimension tables (Time, Item, Location). Used for enterprise-wide multi-process warehouses.',
    },
  }[mode];

  const { nodes, edges } = useMemo<{ nodes: Node[]; edges: Edge[] }>(() => {
    if (mode === 'constellation') {
      return {
        nodes: [
          {
            id: 'sales',
            type: 'erdTable',
            position: { x: 10, y: 82 },
            data: {
              title: 'SALES_FACT',
              role: 'fact',
              fields: ['FK time_key', 'FK item_key', 'FK location_key', 'units_sold', 'dollars_sold'],
            },
          },
          {
            id: 'shipping',
            type: 'erdTable',
            position: { x: 470, y: 82 },
            data: {
              title: 'SHIPPING_FACT',
              role: 'fact',
              fields: ['FK time_key', 'FK item_key', 'FK location_key', 'units_shipped', 'shipping_cost'],
            },
          },
          {
            id: 'time',
            type: 'erdTable',
            position: { x: 245, y: 0 },
            data: { title: 'DIM_TIME (Shared)', role: 'dim', fields: ['PK time_key', 'day, month, year'] },
          },
          {
            id: 'item',
            type: 'erdTable',
            position: { x: 245, y: 105 },
            data: { title: 'DIM_ITEM (Shared)', role: 'dim', fields: ['PK item_key', 'name, brand, type'] },
          },
          {
            id: 'loc',
            type: 'erdTable',
            position: { x: 245, y: 210 },
            data: { title: 'DIM_LOCATION (Shared)', role: 'dim', fields: ['PK location_key', 'street, city, country'] },
          },
        ],
        edges: [
          { id: 's-t', source: 'sales', sourceHandle: 'r-out', target: 'time', targetHandle: 'l-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2 } },
          { id: 's-i', source: 'sales', sourceHandle: 'r-out', target: 'item', targetHandle: 'l-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2 } },
          { id: 's-l', source: 'sales', sourceHandle: 'r-out', target: 'loc', targetHandle: 'l-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2 } },
          { id: 'sh-t', source: 'shipping', sourceHandle: 'l-out', target: 'time', targetHandle: 'r-in', type: 'default', style: { stroke: '#0f766e', strokeWidth: 2 } },
          { id: 'sh-i', source: 'shipping', sourceHandle: 'l-out', target: 'item', targetHandle: 'r-in', type: 'default', style: { stroke: '#0f766e', strokeWidth: 2 } },
          { id: 'sh-l', source: 'shipping', sourceHandle: 'l-out', target: 'loc', targetHandle: 'r-in', type: 'default', style: { stroke: '#0f766e', strokeWidth: 2 } },
        ],
      };
    }

    const ns: Node[] = [
      {
        id: 'fact',
        type: 'erdTable',
        position: { x: 230, y: 74 },
        data: {
          title: 'SALES_FACT',
          role: 'fact',
          fields: ['FK time_key', 'FK item_key', 'FK branch_key', 'FK location_key', 'units_sold · dollars_sold'],
        },
      },
      {
        id: 'time',
        type: 'erdTable',
        position: { x: 0, y: 4 },
        data: { title: 'DIM_TIME', role: 'dim', fields: ['PK time_key', 'day, month, quarter, year'] },
      },
      {
        id: 'branch',
        type: 'erdTable',
        position: { x: 0, y: 175 },
        data: { title: 'DIM_BRANCH', role: 'dim', fields: ['PK branch_key', 'branch_name, branch_type'] },
      },
      {
        id: 'item',
        type: 'erdTable',
        position: { x: 468, y: 4 },
        data: {
          title: 'DIM_ITEM',
          role: 'dim',
          fields: mode === 'snowflake' ? ['PK item_key', 'item_name, brand', 'FK supplier_key'] : ['PK item_key', 'item_name, brand', 'supplier_type'],
        },
      },
      {
        id: 'loc',
        type: 'erdTable',
        position: { x: 468, y: 175 },
        data: {
          title: 'DIM_LOCATION',
          role: 'dim',
          fields: mode === 'snowflake' ? ['PK location_key', 'street', 'FK city_key'] : ['PK location_key', 'street, city', 'state, country'],
        },
      },
    ];

    const es: Edge[] = [
      { id: 'f-t', source: 'fact', sourceHandle: 'l-out', target: 'time', targetHandle: 'r-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2.2 } },
      { id: 'f-b', source: 'fact', sourceHandle: 'l-out', target: 'branch', targetHandle: 'r-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2.2 } },
      { id: 'f-i', source: 'fact', sourceHandle: 'r-out', target: 'item', targetHandle: 'l-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2.2 } },
      { id: 'f-l', source: 'fact', sourceHandle: 'r-out', target: 'loc', targetHandle: 'l-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2.2 } },
    ];

    if (mode === 'snowflake') {
      ns.push(
        {
          id: 'sup',
          type: 'erdTable',
          position: { x: 690, y: 12 },
          data: { title: 'DIM_SUPPLIER', role: 'subdim', fields: ['PK supplier_key', 'supplier_type'] },
        },
        {
          id: 'city',
          type: 'erdTable',
          position: { x: 690, y: 175 },
          data: { title: 'DIM_CITY', role: 'subdim', fields: ['PK city_key', 'city, state, country'] },
        }
      );
      es.push(
        { id: 'i-s', source: 'item', sourceHandle: 'r-out', target: 'sup', targetHandle: 'l-in', type: 'straight', style: { stroke: '#b45309', strokeWidth: 2, strokeDasharray: '4 3' } },
        { id: 'l-c', source: 'loc', sourceHandle: 'r-out', target: 'city', targetHandle: 'l-in', type: 'straight', style: { stroke: '#b45309', strokeWidth: 2, strokeDasharray: '4 3' } }
      );
    }

    return { nodes: ns, edges: es };
  }, [mode]);

  return (
    <div className="diagram-box">
      <div className="diagram-head">
        <span className="diagram-label">React Flow · Dimensional Modeling Schemas</span>
        <div className="diagram-controls">
          {(['star', 'snowflake', 'constellation'] as const).map((m) => (
            <button
              key={m}
              type="button"
              className={`chip-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'star' ? 'Star Schema' : m === 'snowflake' ? 'Snowflake' : 'Fact Constellation'}
            </button>
          ))}
        </div>
      </div>

      <MiniFlowShell nodes={nodes} edges={edges} height={300} flowKey={`schema-${mode}`} />

      <div className="diagram-info-bar">
        <strong>{details.title}:</strong> {details.text}
      </div>
    </div>
  );
};

/* ============================================================================
   2. Sinai Hospital Star Schema (SPE 2306 Past Paper — 10 Marks!)
   ============================================================================ */
export const SinaiSchemaFlow: React.FC = () => {
  const nodes: Node[] = [
    {
      id: 'fact',
      type: 'erdTable',
      position: { x: 240, y: 80 },
      data: {
        title: 'Fact_Appointment',
        role: 'fact',
        fields: ['FK time_key', 'FK doctor_key', 'FK patient_key', 'patients_attended', 'charge_fee'],
      },
    },
    {
      id: 'time',
      type: 'erdTable',
      position: { x: 0, y: 10 },
      data: { title: 'Dim_Time', role: 'dim', fields: ['PK time_key', 'date, day, month', 'quarter, year'] },
    },
    {
      id: 'doctor',
      type: 'erdTable',
      position: { x: 480, y: 10 },
      data: { title: 'Dim_Doctor', role: 'dim', fields: ['PK doctor_key', 'name, address, contacts', 'gender, specialization'] },
    },
    {
      id: 'patient',
      type: 'erdTable',
      position: { x: 230, y: 245 },
      data: { title: 'Dim_Patient', role: 'dim', fields: ['PK patient_key', 'name, address, contacts', 'gender, illness_description'] },
    },
  ];
  const edges: Edge[] = [
    { id: 'e1', source: 'fact', sourceHandle: 'l-out', target: 'time', targetHandle: 'r-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2.2 } },
    { id: 'e2', source: 'fact', sourceHandle: 'r-out', target: 'doctor', targetHandle: 'l-in', type: 'default', style: { stroke: BLUE, strokeWidth: 2.2 } },
    { id: 'e3', source: 'fact', sourceHandle: 'b-out', target: 'patient', targetHandle: 't-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 } },
  ];
  return (
    <div className="diagram-box" style={{ marginTop: 10 }}>
      <div className="diagram-head">
        <span className="diagram-label">Exam Diagram · Sinai Hospital Star Schema (10 Marks)</span>
      </div>
      <MiniFlowShell nodes={nodes} edges={edges} height={330} flowKey="sinai" />
    </div>
  );
};

/* ============================================================================
   3. Three-Tier Data Warehouse Architecture (SPE 2306 — 6 Marks!)
   ============================================================================ */
export const ThreeTierDwFlow: React.FC = () => {
  const nodes: Node[] = [
    { id: 'src', type: 'conceptBox', position: { x: 10, y: 92 }, data: { label: 'Data Sources', sub: 'OLTP, ERP, Flat Files', tone: 'cream' } },
    { id: 'etl', type: 'conceptBox', position: { x: 175, y: 92 }, data: { label: 'ETL / Staging', sub: 'Extract · Clean · Load', tone: 'cream' } },
    { id: 't1', type: 'conceptBox', position: { x: 345, y: 92 }, data: { label: 'Bottom Tier: DW', sub: 'DW DB & Data Marts', tone: 'yellow' } },
    { id: 'meta', type: 'conceptBox', position: { x: 345, y: 4 }, data: { label: 'Metadata Repo', sub: 'Schemas & Lineage', tone: 'slate' } },
    { id: 't2', type: 'conceptBox', position: { x: 520, y: 92 }, data: { label: 'Middle Tier: OLAP', sub: 'ROLAP / MOLAP / HOLAP', tone: 'blue' } },
    { id: 't3', type: 'conceptBox', position: { x: 705, y: 92 }, data: { label: 'Top Tier: Clients', sub: 'BI, Reports & Mining', tone: 'yellow' } },
  ];
  const arrow = { type: MarkerType.ArrowClosed, color: BLUE };
  const edges: Edge[] = [
    { id: 'e1', source: 'src', sourceHandle: 'r-out', target: 'etl', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e2', source: 'etl', sourceHandle: 'r-out', target: 't1', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e3', source: 't1', sourceHandle: 't-out', target: 'meta', targetHandle: 'b-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2, strokeDasharray: '4 3' } },
    { id: 'e4', source: 't1', sourceHandle: 'r-out', target: 't2', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e5', source: 't2', sourceHandle: 'r-out', target: 't3', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
  ];
  return (
    <div className="diagram-box" style={{ marginTop: 10 }}>
      <div className="diagram-head">
        <span className="diagram-label">Exam Diagram · Three-Tier Data Warehouse Architecture</span>
      </div>
      <MiniFlowShell nodes={nodes} edges={edges} height={210} flowKey="dwm-3tier" />
    </div>
  );
};

/* ============================================================================
   4. 7-Step KDD Process Pipeline (SPB 2403 / SPE 2306)
   ============================================================================ */
export const KddProcessFlow: React.FC = () => {
  const nodes: Node[] = [
    { id: 'k1', type: 'conceptBox', position: { x: 0, y: 12 }, data: { label: '1. Cleaning', sub: 'Remove noise & nulls', tone: 'cream' } },
    { id: 'k2', type: 'conceptBox', position: { x: 175, y: 12 }, data: { label: '2. Integration', sub: 'Merge sources → DW', tone: 'cream' } },
    { id: 'k3', type: 'conceptBox', position: { x: 350, y: 12 }, data: { label: '3. Selection', sub: 'Task-relevant data', tone: 'cream' } },
    { id: 'k4', type: 'conceptBox', position: { x: 525, y: 12 }, data: { label: '4. Transform', sub: 'Normalize & encode', tone: 'cream' } },
    { id: 'k5', type: 'conceptBox', position: { x: 525, y: 118 }, data: { label: '5. Data Mining', sub: 'Extract patterns', tone: 'yellow' } },
    { id: 'k6', type: 'conceptBox', position: { x: 300, y: 118 }, data: { label: '6. Evaluation', sub: 'Lift, Conf, Accuracy', tone: 'blue' } },
    { id: 'k7', type: 'conceptBox', position: { x: 70, y: 118 }, data: { label: '7. Presentation', sub: 'Visual dashboards', tone: 'yellow' } },
  ];
  const arrow = { type: MarkerType.ArrowClosed, color: BLUE };
  const edges: Edge[] = [
    { id: 'e1', source: 'k1', sourceHandle: 'r-out', target: 'k2', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e2', source: 'k2', sourceHandle: 'r-out', target: 'k3', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e3', source: 'k3', sourceHandle: 'r-out', target: 'k4', targetHandle: 'l-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e4', source: 'k4', sourceHandle: 'b-out', target: 'k5', targetHandle: 't-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e5', source: 'k5', sourceHandle: 'l-out', target: 'k6', targetHandle: 'r-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e6', source: 'k6', sourceHandle: 'l-out', target: 'k7', targetHandle: 'r-in', type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
  ];
  return (
    <div className="diagram-box" style={{ marginTop: 10 }}>
      <div className="diagram-head">
        <span className="diagram-label">Exam Diagram · 7 Phases of KDD</span>
      </div>
      <MiniFlowShell nodes={nodes} edges={edges} height={215} flowKey="dwm-kdd" />
    </div>
  );
};

/* ============================================================================
   5. Sam's Car Semantic Network (KBS Apr 2024 & Dec 2025 Q3c — 5 Marks!)
   ============================================================================ */
export const KbsSemNetFlow: React.FC = () => {
  const nodes: Node[] = [
    { id: 'sam', type: 'conceptBox', position: { x: 0, y: 78 }, data: { label: 'Sam', tone: 'yellow' } },
    { id: 'car1', type: 'conceptBox', position: { x: 180, y: 78 }, data: { label: 'Car_1', sub: "Sam's Car", tone: 'cream' } },
    { id: 'honda', type: 'conceptBox', position: { x: 375, y: 78 }, data: { label: 'Honda', tone: 'cream' } },
    { id: 'car', type: 'conceptBox', position: { x: 560, y: 78 }, data: { label: 'Car', tone: 'blue' } },
    { id: 'green', type: 'conceptBox', position: { x: 180, y: 188 }, data: { label: 'Green', tone: 'slate' } },
    { id: 'japan', type: 'conceptBox', position: { x: 375, y: 188 }, data: { label: 'Japan', tone: 'slate' } },
  ];
  const arrow = { type: MarkerType.ArrowClosed, color: BLUE };
  const lbl = { fontSize: 11, fontWeight: 700, fill: '#0f172a' };
  const edges: Edge[] = [
    { id: 'e1', source: 'sam', sourceHandle: 'r-out', target: 'car1', targetHandle: 'l-in', label: 'owns', labelStyle: lbl, type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e2', source: 'car1', sourceHandle: 'r-out', target: 'honda', targetHandle: 'l-in', label: 'is-a', labelStyle: lbl, type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e3', source: 'honda', sourceHandle: 'r-out', target: 'car', targetHandle: 'l-in', label: 'AKO', labelStyle: lbl, type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e4', source: 'car1', sourceHandle: 'b-out', target: 'green', targetHandle: 't-in', label: 'color', labelStyle: lbl, type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
    { id: 'e5', source: 'honda', sourceHandle: 'b-out', target: 'japan', targetHandle: 't-in', label: 'made-in', labelStyle: lbl, type: 'straight', style: { stroke: BLUE, strokeWidth: 2.2 }, markerEnd: arrow },
  ];
  return (
    <div className="diagram-box" style={{ marginTop: 10 }}>
      <div className="diagram-head">
        <span className="diagram-label">Exam Diagram · Sam’s Car Semantic Network (Directed Labeled Graph)</span>
      </div>
      <MiniFlowShell nodes={nodes} edges={edges} height={240} flowKey="kbs-semnet" />
    </div>
  );
};

/* ============================================================================
   6. KBS Search Graph S–A–B–C–D–E–F–G (Apr 2023 Q3a — 14 Marks!)
   ============================================================================ */
export const KbsSearchGraphFlow: React.FC = () => {
  const nodes: Node[] = [
    { id: 'S', type: 'graphCircle', position: { x: 10, y: 78 }, data: { label: 'S', highlight: true, role: 'start' } },
    { id: 'A', type: 'graphCircle', position: { x: 145, y: 12 }, data: { label: 'A' } },
    { id: 'B', type: 'graphCircle', position: { x: 300, y: 12 }, data: { label: 'B' } },
    { id: 'C', type: 'graphCircle', position: { x: 455, y: 12 }, data: { label: 'C' } },
    { id: 'D', type: 'graphCircle', position: { x: 145, y: 146 }, data: { label: 'D', highlight: true } },
    { id: 'E', type: 'graphCircle', position: { x: 300, y: 146 }, data: { label: 'E', highlight: true } },
    { id: 'F', type: 'graphCircle', position: { x: 455, y: 146 }, data: { label: 'F', highlight: true } },
    { id: 'G', type: 'graphCircle', position: { x: 590, y: 78 }, data: { label: 'G', highlight: true, role: 'goal' } },
  ];
  const lbl = { fontSize: 11, fontWeight: 700, fill: '#0f172a' };
  const edges: Edge[] = [
    { id: 'sa', source: 'S', sourceHandle: 'r-out', target: 'A', targetHandle: 'l-in', label: '3', labelStyle: lbl, type: 'straight', style: { stroke: '#94a3b8', strokeWidth: 2 } },
    { id: 'sd', source: 'S', sourceHandle: 'r-out', target: 'D', targetHandle: 'l-in', label: '4', labelStyle: lbl, type: 'straight', style: { stroke: '#16a34a', strokeWidth: 3 } },
    { id: 'ab', source: 'A', sourceHandle: 'r-out', target: 'B', targetHandle: 'l-in', label: '4', labelStyle: lbl, type: 'straight', style: { stroke: '#94a3b8', strokeWidth: 2 } },
    { id: 'ad', source: 'A', sourceHandle: 'b-out', target: 'D', targetHandle: 't-in', label: '5', labelStyle: lbl, type: 'straight', style: { stroke: '#94a3b8', strokeWidth: 2 } },
    { id: 'bc', source: 'B', sourceHandle: 'r-out', target: 'C', targetHandle: 'l-in', label: '4', labelStyle: lbl, type: 'straight', style: { stroke: '#94a3b8', strokeWidth: 2 } },
    { id: 'be', source: 'B', sourceHandle: 'b-out', target: 'E', targetHandle: 't-in', label: '5', labelStyle: lbl, type: 'straight', style: { stroke: '#94a3b8', strokeWidth: 2 } },
    { id: 'de', source: 'D', sourceHandle: 'r-out', target: 'E', targetHandle: 'l-in', label: '2', labelStyle: lbl, type: 'straight', style: { stroke: '#16a34a', strokeWidth: 3 } },
    { id: 'ef', source: 'E', sourceHandle: 'r-out', target: 'F', targetHandle: 'l-in', label: '4', labelStyle: lbl, type: 'straight', style: { stroke: '#16a34a', strokeWidth: 3 } },
    { id: 'fg', source: 'F', sourceHandle: 'r-out', target: 'G', targetHandle: 'l-in', label: '3', labelStyle: lbl, type: 'straight', style: { stroke: '#16a34a', strokeWidth: 3 } },
  ];
  return (
    <div className="diagram-box" style={{ marginTop: 10 }}>
      <div className="diagram-head">
        <span className="diagram-label">Exam Graph · Weighted Search Space (Green = Optimal BFS Path: Cost 13)</span>
      </div>
      <MiniFlowShell nodes={nodes} edges={edges} height={225} flowKey="kbs-graph" />
    </div>
  );
};
