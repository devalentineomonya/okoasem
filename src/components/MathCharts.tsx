import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend,
  ZAxis,
} from 'recharts';
import { MathText } from './MathText';

/* ============================================================================
   1. Interactive ROC Curve Chart (Data Analytics 2022/23 Q5b — 12 Marks)
   ============================================================================ */
export const RocCurveChart: React.FC = () => {
  const rocPoints = [
    { fpr: 0.0, tpr: 0.0, baseline: 0.0, label: 'R1 (0.0, 0.0)' },
    { fpr: 0.0, tpr: 1.0, baseline: 0.0, label: 'R6 Perfect (0.0, 1.0)' },
    { fpr: 0.1, tpr: 0.6, baseline: 0.1, label: 'R4 (0.1, 0.6)' },
    { fpr: 0.1, tpr: 0.9, baseline: 0.1, label: 'R5 (0.1, 0.9)' },
    { fpr: 0.2, tpr: 0.7, baseline: 0.2, label: 'R3 (0.2, 0.7)' },
    { fpr: 0.6, tpr: 0.8, baseline: 0.6, label: 'R2 (0.6, 0.8)' },
    { fpr: 1.0, tpr: 1.0, baseline: 1.0, label: 'Top-Right (1.0, 1.0)' },
  ];

  const baselineData = [
    { fpr: 0, tpr: 0 },
    { fpr: 1, tpr: 1 },
  ];

  return (
    <div className="diagram-box">
      <div className="diagram-head">
        <span className="diagram-label">Recharts · ROC Curve (TPR vs FPR — COVID Detector Rounds 1–6)</span>
      </div>
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 14, right: 20, bottom: 24, left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
            <XAxis
              type="number"
              dataKey="fpr"
              name="FPR"
              domain={[0, 1]}
              tickCount={6}
              label={{ value: 'False Positive Rate (FPR)', position: 'insideBottom', offset: -14, fontSize: 11.5 }}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="tpr"
              name="TPR"
              domain={[0, 1]}
              tickCount={6}
              label={{ value: 'TPR (Recall)', angle: -90, position: 'insideLeft', fontSize: 11.5 }}
              tick={{ fontSize: 11 }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              formatter={(value: unknown, name: unknown) => [Number(value).toFixed(2), String(name)]}
            />
            <Legend verticalAlign="top" height={28} wrapperStyle={{ fontSize: 12 }} />
            <Scatter
              name="Random Baseline (AUC = 0.5)"
              data={baselineData}
              fill="#94a3b8"
              line={{ stroke: '#94a3b8', strokeDasharray: '5 5', strokeWidth: 1.8 }}
              shape={() => <g />}
            />
            <Scatter
              name="Detector Rounds (R1–R6)"
              data={rocPoints}
              fill="#0f766e"
              line={{ stroke: '#0f766e', strokeWidth: 2.2 }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="diagram-info-bar">
        <MathText text="Every round lies above the diagonal ($AUC > 0.5$). **Round 6** hits $(0.0, 1.0)$ — ideal classification with $100\%$ Recall and $0\%$ False Positives." />
      </div>
    </div>
  );
};

/* ============================================================================
   2. Normal Distribution Curves Comparison (σ₁ < σ₂ < σ₃ — 2024/25 Q3a)
   ============================================================================ */
export const NormalCurvesChart: React.FC = () => {
  const data = useMemo(() => {
    const pts = [];
    const pdf = (x: number, sd: number) =>
      (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow(x / sd, 2));
    for (let x = -6; x <= 6.01; x += 0.25) {
      pts.push({
        x: Number(x.toFixed(2)),
        s1: Number(pdf(x, 0.7).toFixed(4)),
        s2: Number(pdf(x, 1.3).toFixed(4)),
        s3: Number(pdf(x, 2.3).toFixed(4)),
      });
    }
    return pts;
  }, []);

  return (
    <div className="diagram-box">
      <div className="diagram-head">
        <span className="diagram-label">Recharts · Normal Distribution Spread (σ₁ &lt; σ₂ &lt; σ₃)</span>
      </div>
      <div style={{ width: '100%', height: 245 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 10, right: 20, bottom: 16, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} label={{ value: 'Standard deviations from mean (μ = 0)', position: 'insideBottom', offset: -10, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend verticalAlign="top" height={28} wrapperStyle={{ fontSize: 12 }} />
            <ReferenceLine x={0} stroke="var(--ink-3)" strokeDasharray="3 3" />
            <Line type="monotone" dataKey="s1" name="Curve 1 (σ₁ = 0.7 — Narrowest)" stroke="#1d4ed8" strokeWidth={2.4} dot={false} />
            <Line type="monotone" dataKey="s2" name="Curve 2 (σ₂ = 1.3 — Medium)" stroke="#0f766e" strokeWidth={2.2} dot={false} />
            <Line type="monotone" dataKey="s3" name="Curve 3 (σ₃ = 2.3 — Widest)" stroke="#b45309" strokeWidth={2.2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="diagram-info-bar">
        <MathText text="Smaller $\\sigma$ means tighter clustering around $\\mu$ (taller, narrower peak) $\\implies \\sigma_1 < \\sigma_2 < \\sigma_3$." />
      </div>
    </div>
  );
};

/* ============================================================================
   3. Interactive OLS Linear Regression & Residuals Lab (Recharts)
   ============================================================================ */
export const RegressionChartLab: React.FC<{ accent: string }> = ({ accent }) => {
  const [slope, setSlope] = useState(2.2);
  const [intercept, setIntercept] = useState(1.5);

  // Exact Lesson 3 Advertising vs Sales worked dataset!
  const raw = [
    { x: 1, actual: 3 },
    { x: 2, actual: 7 },
    { x: 3, actual: 8 },
    { x: 4, actual: 10 },
  ];

  const chartData = raw.map((d) => ({
    ...d,
    predicted: Number((intercept + slope * d.x).toFixed(2)),
  }));

  const yMean = raw.reduce((s, d) => s + d.actual, 0) / raw.length;
  const sse = raw.reduce((s, d) => s + Math.pow(d.actual - (intercept + slope * d.x), 2), 0);
  const sst = raw.reduce((s, d) => s + Math.pow(d.actual - yMean, 2), 0);
  const mse = sse / raw.length;
  const rmse = Math.sqrt(mse);
  const r2 = 1 - sse / sst;

  return (
    <div className="diagram-box">
      <div className="diagram-head">
        <span className="diagram-label">Recharts Lab · OLS Linear Regression (Lesson 3 Dataset)</span>
        <button
          type="button"
          className="chip-btn"
          onClick={() => {
            setSlope(2.2);
            setIntercept(1.5);
          }}
        >
          Snap to Exact OLS Fit
        </button>
      </div>

      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <ComposedChart data={chartData} margin={{ top: 10, right: 20, bottom: 16, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
            <XAxis dataKey="x" type="number" domain={[0.5, 4.5]} tick={{ fontSize: 11 }} label={{ value: 'Advertising Spend (X)', position: 'insideBottom', offset: -10, fontSize: 11 }} />
            <YAxis domain={[0, 12]} tick={{ fontSize: 11 }} label={{ value: 'Sales (Y)', angle: -90, position: 'insideLeft', fontSize: 11 }} />
            <Tooltip />
            <Legend verticalAlign="top" height={26} wrapperStyle={{ fontSize: 12 }} />
            <Line type="linear" dataKey="predicted" name="OLS Line (ŷ = a + bX)" stroke={accent} strokeWidth={2.5} dot={{ r: 3 }} />
            <Scatter dataKey="actual" name="Actual Observations (Y)" fill="#b45309" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: 12 }}>
        <div className="slider-row">
          <span>Slope (b)</span>
          <input type="range" min={0} max={3.5} step={0.1} value={slope} onChange={(e) => setSlope(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)' }}>{slope.toFixed(1)}</span>
        </div>
        <div className="slider-row">
          <span>Intercept (a)</span>
          <input type="range" min={-2} max={5} step={0.1} value={intercept} onChange={(e) => setIntercept(Number(e.target.value))} />
          <span style={{ fontFamily: 'var(--font-mono)' }}>{intercept.toFixed(1)}</span>
        </div>
      </div>

      <div className="metric-pills">
        <div className="metric-pill-card">
          <div className="val" style={{ color: accent }}>{r2.toFixed(3)}</div>
          <div className="lbl"><MathText text="$R^2$ Score" /></div>
        </div>
        <div className="metric-pill-card">
          <div className="val">{mse.toFixed(2)}</div>
          <div className="lbl">MSE</div>
        </div>
        <div className="metric-pill-card">
          <div className="val">{rmse.toFixed(2)}</div>
          <div className="lbl">RMSE</div>
        </div>
        <div className="metric-pill-card">
          <div className="val" style={{ fontSize: 13 }}>
            <MathText text={`$\\hat{y}=${intercept.toFixed(1)}+${slope.toFixed(1)}X$`} />
          </div>
          <div className="lbl">Equation</div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. Interactive K-Means Step-by-Step Exam Scatter Chart (2024/25 Q3b Exact 8 Points!)
   ============================================================================ */
export const KMeansChartStepper: React.FC = () => {
  const [round, setRound] = useState(0);

  // Exact 8 points from Kirinyaga Univ 2024/25 Q3(b) & Lesson 6!
  const rounds = [
    {
      title: 'Init: Initial Centroids A1(2,10), B1(5,8), C1(1,2)',
      c1: [{ x: 2, y: 10, id: 'A1' }],
      c2: [{ x: 5, y: 8, id: 'B1' }],
      c3: [{ x: 1, y: 2, id: 'C1' }],
      unassigned: [
        { x: 2, y: 5, id: 'A2' },
        { x: 8, y: 4, id: 'A3' },
        { x: 7, y: 5, id: 'B2' },
        { x: 6, y: 4, id: 'B3' },
        { x: 4, y: 9, id: 'C2' },
      ],
      centroids: [
        { x: 2, y: 10, id: 'M1' },
        { x: 5, y: 8, id: 'M2' },
        { x: 1, y: 2, id: 'M3' },
      ],
      note: 'Choose $K = 3$ initial centroids: $M_1=(2,10),\\; M_2=(5,8),\\; M_3=(1,2)$.',
    },
    {
      title: 'Round 1: Assign via Euclidean Distance → Update Means',
      c1: [{ x: 2, y: 10, id: 'A1' }],
      c2: [
        { x: 8, y: 4, id: 'A3' },
        { x: 5, y: 8, id: 'B1' },
        { x: 7, y: 5, id: 'B2' },
        { x: 6, y: 4, id: 'B3' },
        { x: 4, y: 9, id: 'C2' },
      ],
      c3: [
        { x: 2, y: 5, id: 'A2' },
        { x: 1, y: 2, id: 'C1' },
      ],
      unassigned: [],
      centroids: [
        { x: 2, y: 10, id: 'M1' },
        { x: 6, y: 6, id: 'M2' },
        { x: 1.5, y: 3.5, id: 'M3' },
      ],
      note: 'Round 1 means: $M_1=(2, 10),\\; M_2=(6, 6),\\; M_3=(1.5, 3.5)$.',
    },
    {
      title: 'Round 2: C2(4,9) Moves to Cluster 1',
      c1: [
        { x: 2, y: 10, id: 'A1' },
        { x: 4, y: 9, id: 'C2' },
      ],
      c2: [
        { x: 8, y: 4, id: 'A3' },
        { x: 5, y: 8, id: 'B1' },
        { x: 7, y: 5, id: 'B2' },
        { x: 6, y: 4, id: 'B3' },
      ],
      c3: [
        { x: 2, y: 5, id: 'A2' },
        { x: 1, y: 2, id: 'C1' },
      ],
      unassigned: [],
      centroids: [
        { x: 3, y: 9.5, id: 'M1' },
        { x: 6.5, y: 5.25, id: 'M2' },
        { x: 1.5, y: 3.5, id: 'M3' },
      ],
      note: '$C_2(4,9)$ is closer to $M_1(2,10)$ ($d=2.24$) than $M_2(6,6)$ ($d=3.61$). Updated means: $M_1=(3, 9.5),\\; M_2=(6.5, 5.25)$.',
    },
    {
      title: 'Round 3 (Converged!): B1(5,8) Moves to Cluster 1',
      c1: [
        { x: 2, y: 10, id: 'A1' },
        { x: 4, y: 9, id: 'C2' },
        { x: 5, y: 8, id: 'B1' },
      ],
      c2: [
        { x: 8, y: 4, id: 'A3' },
        { x: 7, y: 5, id: 'B2' },
        { x: 6, y: 4, id: 'B3' },
      ],
      c3: [
        { x: 2, y: 5, id: 'A2' },
        { x: 1, y: 2, id: 'C1' },
      ],
      unassigned: [],
      centroids: [
        { x: 3.67, y: 9, id: 'M1' },
        { x: 7, y: 4.33, id: 'M2' },
        { x: 1.5, y: 3.5, id: 'M3' },
      ],
      note: 'Final Converged Clusters: $C_1=\\{A1, B1, C2\\}$ $(3.67,9)$, $C_2=\\{A3, B2, B3\\}$ $(7,4.33)$, $C_3=\\{A2, C1\\}$ $(1.5,3.5)$.',
    },
  ];

  const cur = rounds[round];

  return (
    <div className="diagram-box">
      <div className="diagram-head">
        <span className="diagram-label">Recharts · K-Means 8-Point Exam Walkthrough (2024/25 Q3b)</span>
        <div className="diagram-controls">
          {['0. Init', '1. Round 1', '2. Round 2', '3. Converged'].map((lbl, i) => (
            <button
              key={lbl}
              type="button"
              className={`chip-btn ${round === i ? 'active' : ''}`}
              onClick={() => setRound(i)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 12, right: 20, bottom: 16, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
            <XAxis type="number" dataKey="x" domain={[0, 10]} tickCount={6} tick={{ fontSize: 11 }} name="X" />
            <YAxis type="number" dataKey="y" domain={[0, 12]} tickCount={7} tick={{ fontSize: 11 }} name="Y" />
            <ZAxis range={[70, 70]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend verticalAlign="top" height={28} wrapperStyle={{ fontSize: 11.5 }} />
            {cur.unassigned.length > 0 && <Scatter name="Unassigned" data={cur.unassigned} fill="#94a3b8" />}
            <Scatter name="Cluster 1" data={cur.c1} fill="#1d4ed8" />
            <Scatter name="Cluster 2" data={cur.c2} fill="#0f766e" />
            <Scatter name="Cluster 3" data={cur.c3} fill="#b45309" />
            <Scatter name="Centroids (M1–M3)" data={cur.centroids} fill="#dc2626" shape="diamond" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="diagram-info-bar">
        <strong>{cur.title}:</strong> <MathText text={cur.note} />
      </div>
    </div>
  );
};
