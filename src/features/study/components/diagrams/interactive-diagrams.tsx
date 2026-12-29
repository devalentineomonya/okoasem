import React, { useMemo, useState } from 'react';
import { ReactFlow, Node, Edge, MarkerType, Position } from '@xyflow/react';
import { DiagramId } from '@/types/course';
import {
  DwmSchemaFlow,
  SinaiSchemaFlow,
  ThreeTierDwFlow,
  KddProcessFlow,
  KbsSemNetFlow,
  KbsSearchGraphFlow,
} from './exam-flow-diagrams';
import {
  RocCurveChart,
  NormalCurvesChart,
  RegressionChartLab,
  KMeansChartStepper,
} from './math-charts';

interface Props {
  diagramId: DiagramId;
  accent: string;
}

export const InteractiveDiagram: React.FC<Props> = ({ diagramId, accent }) => {
  switch (diagramId) {
    case 'dwm-schema':
    case 'dwm-snowflake':
      return <DwmSchemaFlow />;
    case 'sinai-schema':
      return <SinaiSchemaFlow />;
    case 'dwm-3tier':
      return <ThreeTierDwFlow />;
    case 'dwm-kdd':
      return <KddProcessFlow />;
    case 'kbs-semnet':
      return <KbsSemNetFlow />;
    case 'kbs-graph':
      return <KbsSearchGraphFlow />;
    case 'dwm-olap':
      return <OlapCubeSimulator accent={accent} />;
    case 'dwm-etl':
      return <EtlPipelineExplorer accent={accent} />;
    case 'da-confusion':
      return <ConfusionMatrixLab accent={accent} />;
    case 'da-kmeans':
      return <KMeansChartStepper />;
    case 'da-regression':
      return <RegressionChartLab accent={accent} />;
    case 'da-roc':
      return <RocCurveChart />;
    case 'da-normal':
      return <NormalCurvesChart />;
    case 'kbs-arch':
      return <KbsArchitectureBlueprint accent={accent} />;
    case 'kbs-chaining':
      return <ChainingTracer accent={accent} />;
    case 'kbs-logic':
      return <LogicTruthLab accent={accent} />;
    default:
      return null;
  }
};

/* 1. DWM: Star vs Snowflake vs Fact Constellation */
const DwmSchemaExplorer: React.FC<{ accent: string }> = ({ accent }) => {
  const [mode, setMode] = useState<'star' | 'snowflake' | 'constellation'>('star');

  const details = {
    star: {
      title: 'Star Schema (Denormalized Dimensions)',
      text: 'One central Fact table (Sales_Fact: time_key, item_key, branch_key, location_key, units_sold, dollars_sold) surrounded directly by denormalized Dimension tables. Fastest query performance (fewer joins), simpler SQL, slightly more storage redundancy.',
    },
    snowflake: {
      title: 'Snowflake Schema (Normalized Dimensions)',
      text: 'Dimension tables are normalized into sub-dimensions (e.g., Item -> Supplier, Location -> City). Saves disk space and reduces update anomalies, but requires more table joins at query time (slower OLAP queries).',
    },
    constellation: {
      title: 'Fact Constellation / Galaxy Schema (Multiple Fact Tables)',
      text: 'Multiple Fact tables (e.g., Sales_Fact & Shipping_Fact) share conformed Dimension tables (Time, Item, Location). Used for enterprise-wide data warehouses covering several business processes.',
    },
  }[mode];

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Diagram · Dimensional Modeling Schemas</span>
        <div className="diagram-controls">
          {(['star', 'snowflake', 'constellation'] as const).map((m) => (
            <button
              key={m}
              className={`chip-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'star' ? 'Star Schema' : m === 'snowflake' ? 'Snowflake' : 'Fact Constellation'}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 680 235" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {mode !== 'constellation' ? (
          <>
            <line x1="340" y1="115" x2="120" y2="55" stroke={accent} strokeWidth="2" />
            <line x1="340" y1="115" x2="560" y2="55" stroke={accent} strokeWidth="2" />
            <line x1="340" y1="115" x2="120" y2="185" stroke={accent} strokeWidth="2" />
            <line x1="340" y1="115" x2="560" y2="185" stroke={accent} strokeWidth="2" />

            {mode === 'snowflake' && (
              <>
                <line x1="560" y1="55" x2="645" y2="55" stroke="#b45309" strokeWidth="2" strokeDasharray="4 3" />
                <line x1="560" y1="185" x2="645" y2="185" stroke="#b45309" strokeWidth="2" strokeDasharray="4 3" />
              </>
            )}

            {/* Central Fact Table */}
            <rect x="255" y="75" width="170" height="82" rx="10" fill={accent} />
            <text x="340" y="99" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="13">SALES_FACT</text>
            <text x="340" y="117" textAnchor="middle" fill="#dbeafe" fontSize="10.5" fontFamily="JetBrains Mono">FK: time, item, branch, loc</text>
            <text x="340" y="135" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono">Measures: dollars, units</text>

            {/* Dimensions */}
            {[
              { x: 35, y: 24, name: 'DIM_TIME', cols: 'time_key, day, month, year' },
              { x: 465, y: 24, name: 'DIM_ITEM', cols: mode === 'snowflake' ? 'item_key, name, sup_key' : 'item_key, name, brand, sup' },
              { x: 35, y: 156, name: 'DIM_BRANCH', cols: 'branch_key, name, type' },
              { x: 465, y: 156, name: 'DIM_LOCATION', cols: mode === 'snowflake' ? 'loc_key, street, city_key' : 'loc_key, street, city, country' },
            ].map((d) => (
              <g key={d.name}>
                <rect x={d.x} y={d.y} width="160" height="54" rx="8" fill="var(--bg-surface)" stroke={accent} strokeWidth="1.6" />
                <text x={d.x + 80} y={d.y + 21} textAnchor="middle" fill="var(--ink-primary)" fontWeight="700" fontSize="12">{d.name}</text>
                <text x={d.x + 80} y={d.y + 39} textAnchor="middle" fill="var(--ink-secondary)" fontSize="9.5" fontFamily="JetBrains Mono">{d.cols}</text>
              </g>
            ))}

            {mode === 'snowflake' && (
              <>
                <rect x="618" y="30" width="58" height="42" rx="6" fill="var(--accent-amber-soft)" stroke="#b45309" strokeWidth="1.4" />
                <text x="647" y="55" textAnchor="middle" fill="#b45309" fontWeight="700" fontSize="9.5">SUPPLIER</text>
                <rect x="618" y="162" width="58" height="42" rx="6" fill="var(--accent-amber-soft)" stroke="#b45309" strokeWidth="1.4" />
                <text x="647" y="187" textAnchor="middle" fill="#b45309" fontWeight="700" fontSize="9.5">CITY</text>
              </>
            )}
          </>
        ) : (
          <>
            <line x1="165" y1="118" x2="340" y2="52" stroke={accent} strokeWidth="2" />
            <line x1="165" y1="118" x2="340" y2="118" stroke={accent} strokeWidth="2" />
            <line x1="165" y1="118" x2="340" y2="184" stroke={accent} strokeWidth="2" />
            <line x1="515" y1="118" x2="340" y2="52" stroke="#0f766e" strokeWidth="2" />
            <line x1="515" y1="118" x2="340" y2="118" stroke="#0f766e" strokeWidth="2" />
            <line x1="515" y1="118" x2="340" y2="184" stroke="#0f766e" strokeWidth="2" />

            <rect x="65" y="82" width="150" height="72" rx="10" fill={accent} />
            <text x="140" y="110" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="13">SALES_FACT</text>
            <text x="140" y="130" textAnchor="middle" fill="#dbeafe" fontSize="10" fontFamily="JetBrains Mono">units_sold, revenue</text>

            <rect x="465" y="82" width="150" height="72" rx="10" fill="#0f766e" />
            <text x="540" y="110" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="13">SHIPPING_FACT</text>
            <text x="540" y="130" textAnchor="middle" fill="#ccfbf1" fontSize="10" fontFamily="JetBrains Mono">cost, units_shipped</text>

            {[
              { y: 28, name: 'DIM_TIME (Shared)' },
              { y: 94, name: 'DIM_ITEM (Shared)' },
              { y: 160, name: 'DIM_LOCATION (Shared)' },
            ].map((d) => (
              <g key={d.name}>
                <rect x="258" y={d.y} width="164" height="46" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
                <text x="340" y={d.y + 27} textAnchor="middle" fill="var(--ink-primary)" fontWeight="700" fontSize="11.5">{d.name}</text>
              </g>
            ))}
          </>
        )}
      </svg>

      <div className="diagram-info-bar">
        <strong>{details.title}:</strong> {details.text}
      </div>
    </div>
  );
};

/* 2. DWM: Interactive OLAP Cube Operations */
const OlapCubeSimulator: React.FC<{ accent: string }> = ({ accent }) => {
  const [op, setOp] = useState<'base' | 'rollup' | 'drilldown' | 'slice' | 'dice' | 'pivot'>('base');

  const views: Record<typeof op, { label: string; desc: string; headers: string[]; rows: string[][] }> = {
    base: {
      label: 'Base Cube (City × Product × Quarter)',
      desc: 'Default 3D sales cube measuring revenue (KES thousands) across Location, Product, and Time.',
      headers: ['City \\ Quarter', 'Q1 (Laptop / Phone)', 'Q2 (Laptop / Phone)'],
      rows: [
        ['Nairobi', '420 / 310', '460 / 340'],
        ['Mombasa', '210 / 180', '240 / 195'],
        ['Kisumu', '150 / 140', '175 / 160'],
      ],
    },
    rollup: {
      label: 'Roll-Up (Climbing Concept Hierarchy: City → Country)',
      desc: 'Aggregates data by climbing up a concept hierarchy (City → Kenya) or removing a dimension to view totals.',
      headers: ['Country \\ Half-Year', 'H1 Total (Laptop)', 'H1 Total (Phone)'],
      rows: [['Kenya (All Cities)', '1,655', '1,325']],
    },
    drilldown: {
      label: 'Drill-Down (Descending Concept Hierarchy: Q1 → Jan, Feb, Mar)',
      desc: 'Reverse of roll-up: navigates from summarized quarter data down to detailed monthly figures.',
      headers: ['City (Laptops)', 'Jan', 'Feb', 'Mar'],
      rows: [
        ['Nairobi', '130', '140', '150'],
        ['Mombasa', '65', '70', '75'],
        ['Kisumu', '45', '50', '55'],
      ],
    },
    slice: {
      label: 'Slice (Fix ONE Dimension: Quarter = Q1)',
      desc: 'Selects a single value on one dimension (Time = Q1), producing a 2D sub-cube (City × Product).',
      headers: ['City (Q1 Only)', 'Laptop', 'Phone'],
      rows: [
        ['Nairobi', '420', '310'],
        ['Mombasa', '210', '180'],
        ['Kisumu', '150', '140'],
      ],
    },
    dice: {
      label: 'Dice (Filter MULTIPLE Dimensions: Nairobi/Mombasa × Q1/Q2 × Laptop)',
      desc: 'Applies range/set conditions on two or more dimensions to extract a smaller sub-cube.',
      headers: ['Filtered Cities (Laptop Only)', 'Q1', 'Q2'],
      rows: [
        ['Nairobi', '420', '460'],
        ['Mombasa', '210', '240'],
      ],
    },
    pivot: {
      label: 'Pivot / Rotate (Swap Axes: Quarter as Rows, City as Columns)',
      desc: 'Rotates the data axes to present an alternative view of the exact same data.',
      headers: ['Quarter \\ City (Laptop)', 'Nairobi', 'Mombasa', 'Kisumu'],
      rows: [
        ['Q1', '420', '210', '150'],
        ['Q2', '460', '240', '175'],
      ],
    },
  };

  const current = views[op];

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Simulator · OLAP Data Cube Operations</span>
        <div className="diagram-controls">
          {(
            [
              ['base', 'Base Cube'],
              ['rollup', 'Roll-Up'],
              ['drilldown', 'Drill-Down'],
              ['slice', 'Slice'],
              ['dice', 'Dice'],
              ['pivot', 'Pivot'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              className={`chip-btn ${op === id ? 'active' : ''}`}
              onClick={() => setOp(id)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="table-wrap" style={{ marginBottom: 0 }}>
        <div className="table-title">{current.label}</div>
        <table className="cmp-table">
          <thead>
            <tr>
              {current.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current.rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td key={j} style={j === 0 ? { fontWeight: 600 } : { fontFamily: 'var(--font-mono)' }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="diagram-info-bar">
        <strong>Exam Rule:</strong> {current.desc}
      </div>
    </div>
  );
};

/* 3. DWM: Interactive React Flow ETL & 3-Tier Architecture */
const EtlPipelineExplorer: React.FC<{ accent: string }> = ({ accent }) => {
  const stages = [
    { id: 'sources', label: '1. Sources\n(OLTP / CSV)', x: 0, y: 40, detail: 'Heterogeneous operational databases (OLTP), flat files, legacy systems, and external feeds.' },
    { id: 'extract', label: '2. Extract\n(Full / CDC)', x: 145, y: 40, detail: 'Reads raw data into the Staging Area using Full Extraction or Incremental / Change Data Capture (CDC) without slowing operational OLTP databases.' },
    { id: 'transform', label: '3. Transform\n(Clean & Conform)', x: 290, y: 40, detail: 'Cleans nulls/duplicates, standardizes formats (dates, currencies, M/F → Male/Female), derives calculated fields, and resolves schema conflicts.' },
    { id: 'load', label: '4. Load\n(Full / Incr.)', x: 445, y: 40, detail: 'Populates Fact & Dimension tables in the Data Warehouse (Initial Load vs Incremental Refresh), builds indexes & aggregates.' },
    { id: 'dw', label: '5. DW & Marts\n(Bottom Tier)', x: 145, y: 140, detail: 'Central enterprise Data Warehouse (subject-oriented, integrated, time-variant, non-volatile) plus department-specific Data Marts and Metadata Repository.' },
    { id: 'olap', label: '6. OLAP & BI\n(Mid & Top Tier)', x: 365, y: 140, detail: 'OLAP Engine (ROLAP/MOLAP/HOLAP) serves Tier 3 front-end reporting, dashboards, ad-hoc queries, and Data Mining tools.' },
  ];
  const [selectedId, setSelectedId] = useState('transform');
  const selected = stages.find((s) => s.id === selectedId) || stages[2];

  const nodes = useMemo<Node[]>(
    () =>
      stages.map((s) => ({
        id: s.id,
        position: { x: s.x, y: s.y },
        sourcePosition: s.id === 'load' ? Position.Bottom : Position.Right,
        targetPosition: s.id === 'dw' ? Position.Top : Position.Left,
        data: { label: s.label },
        style: {
          background: s.id === selectedId ? 'var(--rm-yellow)' : 'var(--rm-sub)',
          color: s.id === selectedId ? 'var(--rm-yellow-ink)' : 'var(--ink)',
          border: `1.5px solid ${s.id === selectedId ? 'var(--rm-yellow-border)' : 'var(--line-dark)'}`,
          borderRadius: 5,
          fontSize: 11.5,
          fontWeight: 600,
          padding: '7px 10px',
          width: 124,
          whiteSpace: 'pre-line',
          textAlign: 'center',
          cursor: 'pointer',
        },
      })),
    [selectedId]
  );

  const edges = useMemo<Edge[]>(
    () => [
      { id: 'e1', source: 'sources', target: 'extract', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
      { id: 'e2', source: 'extract', target: 'transform', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
      { id: 'e3', source: 'transform', target: 'load', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
      { id: 'e4', source: 'load', target: 'dw', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
      { id: 'e5', source: 'dw', target: 'olap', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
    ],
    []
  );

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive React Flow · Click Any ETL / 3-Tier Stage</span>
      </div>
      <div className="rf-mini-canvas" style={{ height: 220 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={(_, node) => setSelectedId(node.id)}
          fitView
          fitViewOptions={{ padding: 0.08 }}
          minZoom={0.2}
          nodesDraggable={false}
          nodesConnectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
          style={{ background: 'transparent' }}
        />
      </div>
      <div className="diagram-info-bar">
        <strong>{selected.label.replace('\n', ' ')}:</strong> {selected.detail}
      </div>
    </div>
  );
};

/* 4. Data Analytics: Interactive Confusion Matrix & Metrics Lab */
const ConfusionMatrixLab: React.FC<{ accent: string }> = ({ accent }) => {
  const [tp, setTp] = useState(42);
  const [fp, setFp] = useState(8);
  const [fn, setFn] = useState(5);
  const [tn, setTn] = useState(45);

  const total = tp + fp + fn + tn || 1;
  const accuracy = (tp + tn) / total;
  const precision = tp / (tp + fp || 1);
  const recall = tp / (tp + fn || 1);
  const specificity = tn / (tn + fp || 1);
  const f1 = (2 * precision * recall) / (precision + recall || 1);

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Lab · Confusion Matrix & Classification Metrics</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: 12 }}>
        <div>
          {[
            ['True Positive (TP)', tp, setTp],
            ['False Positive (FP)', fp, setFp],
            ['False Negative (FN)', fn, setFn],
            ['True Negative (TN)', tn, setTn],
          ].map(([label, val, setter]) => (
            <div className="slider-row" key={label as string}>
              <span>{label as string}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={val as number}
                onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value))}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{val as number}</span>
            </div>
          ))}
        </div>

        <table className="cmp-table" style={{ background: 'var(--bg-surface)', borderRadius: 8, overflow: 'hidden' }}>
          <thead>
            <tr>
              <th>Actual \ Pred</th>
              <th>Pred +</th>
              <th>Pred −</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Actual +</strong></td>
              <td style={{ background: 'var(--accent-green-soft)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>TP = {tp}</td>
              <td style={{ background: 'var(--accent-red-soft)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>FN = {fn}</td>
            </tr>
            <tr>
              <td><strong>Actual −</strong></td>
              <td style={{ background: 'var(--accent-amber-soft)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>FP = {fp}</td>
              <td style={{ background: 'var(--accent-green-soft)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>TN = {tn}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="metric-pills">
        {[
          ['Accuracy', `${(accuracy * 100).toFixed(1)}%`, '(TP+TN)/Total'],
          ['Precision', `${(precision * 100).toFixed(1)}%`, 'TP/(TP+FP)'],
          ['Recall', `${(recall * 100).toFixed(1)}%`, 'TP/(TP+FN)'],
          ['Specificity', `${(specificity * 100).toFixed(1)}%`, 'TN/(TN+FP)'],
          ['F1-Score', `${(f1 * 100).toFixed(1)}%`, '2PR/(P+R)'],
        ].map(([lbl, val, f]) => (
          <div className="metric-pill-card" key={lbl}>
            <div className="val calm-blue">{val}</div>
            <div className="lbl">{lbl}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-muted)' }}>{f}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 5. Data Analytics: K-Means Step-by-Step Visual Walkthrough */
const KMeansStepper: React.FC<{ accent: string }> = ({ accent }) => {
  const [step, setStep] = useState(0);
  const pts = [
    { x: 90, y: 65, c: 0 },
    { x: 120, y: 90, c: 0 },
    { x: 145, y: 55, c: 0 },
    { x: 110, y: 125, c: 0 },
    { x: 355, y: 145, c: 1 },
    { x: 390, y: 120, c: 1 },
    { x: 420, y: 160, c: 1 },
    { x: 375, y: 175, c: 1 },
  ];

  const centroidsByStep = [
    [{ x: 180, y: 140 }, { x: 300, y: 70 }],
    [{ x: 180, y: 140 }, { x: 300, y: 70 }],
    [{ x: 116, y: 84 }, { x: 385, y: 150 }],
    [{ x: 116, y: 84 }, { x: 385, y: 150 }],
  ];
  const stepTexts = [
    'Step 1 (Initialize): Choose K = 2 initial centroids randomly (or via K-Means++).',
    'Step 2 (Assign): Compute Euclidean distance d = √((x₂−x₁)² + (y₂−y₁)²) from every point to each centroid and assign to the nearest cluster.',
    'Step 3 (Update): Recompute each centroid as the mean (x̄, ȳ) of all points assigned to that cluster.',
    'Step 4 (Converge): Repeat Assign & Update until centroids stop moving (or WCSS stops decreasing). Use the Elbow Method to choose optimal K.',
  ];
  const cs = centroidsByStep[step];

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Walkthrough · K-Means Algorithm (K=2)</span>
        <div className="diagram-controls">
          {['1. Init', '2. Assign', '3. Update', '4. Converged'].map((lbl, idx) => (
            <button key={lbl} className={`chip-btn ${step === idx ? 'active' : ''}`} onClick={() => setStep(idx)}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 520 210" style={{ width: '100%', maxHeight: 205, display: 'block' }}>
        {step >= 1 &&
          pts.map((p, i) => {
            const target = cs[p.c];
            return (
              <line
                key={`l-${i}`}
                x1={p.x}
                y1={p.y}
                x2={target.x}
                y2={target.y}
                stroke={p.c === 0 ? accent : '#b45309'}
                strokeOpacity="0.35"
                strokeDasharray="4 3"
              />
            );
          })}
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="7"
            fill={step === 0 ? 'var(--ink-muted)' : p.c === 0 ? accent : '#b45309'}
          />
        ))}
        {cs.map((c, idx) => (
          <g key={`c-${idx}`}>
            <circle cx={c.x} cy={c.y} r="11" fill="none" stroke={idx === 0 ? accent : '#b45309'} strokeWidth="2.5" />
            <text x={c.x} y={c.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
              C{idx + 1}
            </text>
          </g>
        ))}
      </svg>

      <div className="diagram-info-bar">
        <strong>{stepTexts[step]}</strong>
      </div>
    </div>
  );
};

/* 6. Data Analytics: Linear Regression & Residuals Explorer */
const RegressionExplorer: React.FC<{ accent: string }> = ({ accent }) => {
  const [slope, setSlope] = useState(0.8);
  const [intercept, setIntercept] = useState(1.2);
  const data = [
    { x: 1, y: 2.1 },
    { x: 2, y: 2.9 },
    { x: 3, y: 3.4 },
    { x: 4, y: 4.5 },
    { x: 5, y: 5.1 },
    { x: 6, y: 6.2 },
  ];
  const yMean = data.reduce((s, d) => s + d.y, 0) / data.length;
  const sse = data.reduce((s, d) => s + Math.pow(d.y - (intercept + slope * d.x), 2), 0);
  const sst = data.reduce((s, d) => s + Math.pow(d.y - yMean, 2), 0);
  const mse = sse / data.length;
  const rmse = Math.sqrt(mse);
  const r2 = 1 - sse / sst;

  const sx = (x: number) => 45 + x * 65;
  const sy = (y: number) => 190 - y * 24;

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Lab · OLS Linear Regression (ŷ = β₀ + β₁x)</span>
        <button className="chip-btn" onClick={() => { setSlope(0.81); setIntercept(1.19); }}>
          Snap to Best OLS Fit
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: 12, alignItems: 'center' }}>
        <svg viewBox="0 0 470 215" style={{ width: '100%', background: 'var(--bg-surface)', borderRadius: 9, border: '1px solid var(--border-subtle)' }}>
          <line x1="40" y1="190" x2="450" y2="190" stroke="var(--border-strong)" />
          <line x1="40" y1="15" x2="40" y2="190" stroke="var(--border-strong)" />
          {data.map((d, i) => {
            const pred = intercept + slope * d.x;
            return (
              <g key={i}>
                <line x1={sx(d.x)} y1={sy(d.y)} x2={sx(d.x)} y2={sy(pred)} stroke="#b91c1c" strokeWidth="1.6" strokeDasharray="3 2" />
                <circle cx={sx(d.x)} cy={sy(d.y)} r="5" fill={accent} />
              </g>
            );
          })}
          <line
            x1={sx(0.5)}
            y1={sy(intercept + slope * 0.5)}
            x2={sx(6.4)}
            y2={sy(intercept + slope * 6.4)}
            stroke={accent}
            strokeWidth="2.5"
          />
        </svg>

        <div>
          <div className="slider-row">
            <span>Slope (β₁)</span>
            <input type="range" min={0} max={1.6} step={0.05} value={slope} onChange={(e) => setSlope(Number(e.target.value))} />
            <span style={{ fontFamily: 'var(--font-mono)' }}>{slope.toFixed(2)}</span>
          </div>
          <div className="slider-row">
            <span>Intercept (β₀)</span>
            <input type="range" min={-1} max={3.5} step={0.1} value={intercept} onChange={(e) => setIntercept(Number(e.target.value))} />
            <span style={{ fontFamily: 'var(--font-mono)' }}>{intercept.toFixed(2)}</span>
          </div>
          <div className="metric-pills">
            <div className="metric-pill-card">
              <div className="val" style={{ color: accent }}>{r2.toFixed(3)}</div>
              <div className="lbl">R² Score</div>
            </div>
            <div className="metric-pill-card">
              <div className="val">{mse.toFixed(3)}</div>
              <div className="lbl">MSE</div>
            </div>
            <div className="metric-pill-card">
              <div className="val">{rmse.toFixed(3)}</div>
              <div className="lbl">RMSE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 7. KBS: Interactive React Flow KBS Architecture Blueprint */
const KbsArchitectureBlueprint: React.FC<{ accent: string }> = ({ accent }) => {
  const parts = [
    {
      id: 'ui',
      name: 'User Interface',
      x: 10,
      y: 88,
      desc: 'Natural-language, menu, or form-based interface allowing non-expert users to enter symptoms/queries and receive recommendations & explanations.',
    },
    {
      id: 'ie',
      name: 'Inference Engine',
      x: 190,
      y: 88,
      desc: 'The "brain" of the KBS. Applies reasoning strategies (Forward Chaining, Backward Chaining, Resolution, Conflict Resolution) to match facts in Working Memory against rules in the KB.',
    },
    {
      id: 'ef',
      name: 'Explanation Facility',
      x: 185,
      y: 12,
      desc: 'Answers "WHY?" (why the system is asking for a fact) and "HOW?" (trace of rules fired to reach a conclusion) — builds user trust and aids debugging.',
    },
    {
      id: 'wm',
      name: 'Working Memory',
      x: 190,
      y: 166,
      desc: 'Dynamic short-term storage holding current case facts, user inputs, and intermediate conclusions inferred during a consultation session.',
    },
    {
      id: 'kb',
      name: 'Knowledge Base (KB)',
      x: 390,
      y: 88,
      desc: 'Stores domain-specific facts, heuristics, IF–THEN production rules, frames, or ontologies gathered from domain experts. Kept strictly separate from the reasoning code.',
    },
    {
      id: 'ka',
      name: 'Knowledge Acquisition',
      x: 382,
      y: 12,
      desc: 'Tools/interfaces enabling the Knowledge Engineer and Domain Expert to add, validate, and update rules in the Knowledge Base without rewriting the Inference Engine.',
    },
  ];
  const [activeId, setActiveId] = useState('kb');
  const active = parts.find((p) => p.id === activeId) || parts[0];

  const nodes = useMemo<Node[]>(
    () =>
      parts.map((p) => ({
        id: p.id,
        position: { x: p.x, y: p.y },
        sourcePosition: p.id === 'ui' || p.id === 'ie' ? Position.Right : Position.Bottom,
        targetPosition: p.id === 'kb' || p.id === 'ie' ? Position.Left : Position.Top,
        data: { label: p.name },
        style: {
          background: p.id === activeId ? 'var(--rm-yellow)' : 'var(--rm-sub)',
          color: p.id === activeId ? 'var(--rm-yellow-ink)' : 'var(--ink)',
          border: `1.5px solid ${p.id === activeId ? 'var(--rm-yellow-border)' : 'var(--line-dark)'}`,
          borderRadius: 5,
          fontSize: 12,
          fontWeight: 600,
          padding: '7px 12px',
          width: 148,
          textAlign: 'center',
          cursor: 'pointer',
        },
      })),
    [activeId]
  );

  const edges = useMemo<Edge[]>(
    () => [
      { id: 'e1', source: 'ui', target: 'ie', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
      { id: 'e2', source: 'ie', target: 'kb', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
      { id: 'e3', source: 'ie', target: 'wm', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2, strokeDasharray: '3 4' } },
      { id: 'e4', source: 'ie', target: 'ef', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2, strokeDasharray: '3 4' } },
      { id: 'e5', source: 'ka', target: 'kb', type: 'smoothstep', style: { stroke: '#2b78e4', strokeWidth: 2.2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2b78e4' } },
    ],
    []
  );

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive React Flow · Click Any KBS Component (Top Repeated Exam Diagram)</span>
      </div>
      <div className="rf-mini-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={(_, node) => setActiveId(node.id)}
          fitView
          fitViewOptions={{ padding: 0.08 }}
          minZoom={0.2}
          nodesDraggable={false}
          nodesConnectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          proOptions={{ hideAttribution: true }}
          style={{ background: 'transparent' }}
        />
      </div>
      <div className="diagram-info-bar">
        <strong>{active.name}:</strong> {active.desc}
      </div>
    </div>
  );
};

/* 8. KBS: Forward vs Backward Chaining Step Tracer */
const ChainingTracer: React.FC<{ accent: string }> = ({ accent }) => {
  const [mode, setMode] = useState<'forward' | 'backward'>('forward');
  const [step, setStep] = useState(0);

  const forwardSteps = [
    { wm: ['fever', 'cough'], rule: 'Initial Facts loaded into Working Memory', note: 'Data-driven: starts from known facts and fires matching IF–THEN rules.' },
    { wm: ['fever', 'cough', 'respiratory_infection'], rule: 'Fire R1: IF fever ∧ cough → respiratory_infection', note: 'Match → Conflict Resolution → Act adds new derived fact to Working Memory.' },
    { wm: ['fever', 'cough', 'respiratory_infection', 'chest_xray_needed'], rule: 'Fire R2: IF respiratory_infection → chest_xray_needed', note: 'Continues until goal is reached or no more rules fire. Best for monitoring, planning & design.' },
  ];

  const backwardSteps = [
    { wm: ['Goal: chest_xray_needed?'], rule: 'Start from Hypothesis / Goal', note: 'Goal-driven: searches rules whose THEN-part matches the target goal.' },
    { wm: ['Subgoal: respiratory_infection?'], rule: 'Check R2: IF respiratory_infection → chest_xray_needed', note: 'Creates subgoal from R2 premise and looks for rules proving it.' },
    { wm: ['Verify: fever? (Yes) ∧ cough? (Yes) ⇒ PROVED!'], rule: 'Check R1: IF fever ∧ cough → respiratory_infection', note: 'Queries user/WM only for relevant facts! Best for medical diagnosis & troubleshooting.' },
  ];

  const trace = mode === 'forward' ? forwardSteps : backwardSteps;
  const cur = trace[Math.min(step, trace.length - 1)];

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Tracer · Forward vs Backward Chaining</span>
        <div className="diagram-controls">
          <button className={`chip-btn ${mode === 'forward' ? 'active' : ''}`} onClick={() => { setMode('forward'); setStep(0); }}>
            Forward (Data-Driven)
          </button>
          <button className={`chip-btn ${mode === 'backward' ? 'active' : ''}`} onClick={() => { setMode('backward'); setStep(0); }}>
            Backward (Goal-Driven)
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {trace.map((_, i) => (
          <button key={i} className={`chip-btn ${step === i ? 'active' : ''}`} onClick={() => setStep(i)}>
            Step {i + 1}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: 10 }}>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 9, padding: 12 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)', marginBottom: 6 }}>WORKING MEMORY / GOAL STACK</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {cur.wm.map((f) => (
              <span key={f} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, padding: '3px 8px', borderRadius: 6, background: 'var(--bg-subtle)', fontWeight: 600 }}>
                {f}
              </span>
            ))}
          </div>
        </div>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 9, padding: 12 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)', marginBottom: 6 }}>ACTIVE RULE STEP</div>
          <div className="calm-blue" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 600 }}>{cur.rule}</div>
        </div>
      </div>

      <div className="diagram-info-bar">
        <strong>Why it matters:</strong> {cur.note}
      </div>
    </div>
  );
};

/* 9. KBS: Truth Table & FOL Evaluator */
const LogicTruthLab: React.FC<{ accent: string }> = ({ accent }) => {
  const [p, setP] = useState(true);
  const [h, setH] = useState(false);

  const pOrH = p || h;
  const notH = !h;
  const lhs = pOrH && notH;
  const valid = !lhs || p; // ((P ∨ H) ∧ ¬H) ⇒ P (Disjunctive Syllogism — always True!)

  return (
    <div className="diagram-box" style={{ ['--unit-accent' as string]: accent }}>
      <div className="diagram-head">
        <span className="diagram-label">Interactive Truth Evaluator · Past Paper Tautology ((P ∨ H) ∧ ¬H) ⇒ P</span>
        <div className="diagram-controls">
          <button className={`chip-btn ${p ? 'active' : ''}`} onClick={() => setP(!p)}>P = {p ? 'T' : 'F'}</button>
          <button className={`chip-btn ${h ? 'active' : ''}`} onClick={() => setH(!h)}>H = {h ? 'T' : 'F'}</button>
        </div>
      </div>

      <div className="metric-pills">
        {[
          ['P ∨ H', pOrH],
          ['¬H', notH],
          ['(P ∨ H) ∧ ¬H', lhs],
          ['((P ∨ H) ∧ ¬H) ⇒ P', valid],
        ].map(([expr, val]) => (
          <div className="metric-pill-card" key={expr as string}>
            <div className="val" style={{ color: val ? 'var(--accent-green)' : 'var(--accent-red)' }}>
              {val ? 'TRUE' : 'FALSE'}
            </div>
            <div className="lbl" style={{ fontFamily: 'var(--font-mono)' }}>{expr as string}</div>
          </div>
        ))}
      </div>

      <div className="diagram-info-bar">
        <strong>Exam Trick:</strong> Toggle all 4 combinations of P and H — the final column is ALWAYS <strong>TRUE</strong> (a tautology / valid argument, known as Disjunctive Syllogism). Remember: <code>A ⇒ B</code> is ONLY false when <code>A = T</code> and <code>B = F</code>!
      </div>
    </div>
  );
};
