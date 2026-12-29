import { CourseUnit } from '@/types/course';

export const DA_UNIT: CourseUnit = {
  id: 'da',
  code: 'SSE 2403',
  name: 'Data Analytics',
  shortName: 'Analytics',
  phase: 1,
  ready: true,
  examDateISO: '2027-01-07T07:30:00+03:00',
  examDateLabel: 'Thu, 7 Jan 2027',
  examTimeLabel: '7:30 AM – 9:30 AM',
  venue: 'JSM 001',
  accent: '#0F766E',
  accentSoft: '#CCFBF1',
  paperCount: 4,
  noteCount: 7,
  examFormat: 'Q1 Compulsory (30 marks) + Any 2 of Q2–Q5 (20 marks each)',
  studyTip:
    '2024/25 Q5 and 2025/26 Q5 (Starbucks Loyalty Case + 5 ways DSS aligns business objectives = 20 marks) repeated verbatim. Key recurring areas include Python/Pandas, SQL GROUP BY/HAVING, K-Means, OLS, IQR, Confusion Matrix, and ANN neuron math.',
  hotTopics: [
    {
      topic: 'Python, Pandas & Data Manipulation (read_csv, isin, merge, load_iris)',
      count: 4,
      totalPapers: 4,
      papers: ['2022/23', '2023/24', '2024/25', '2025/26'],
      priority: 'critical',
      tip: 'Guaranteed Q1 compulsory marks every single year — know exact Pandas syntax cold!',
    },
    {
      topic: 'Data Cleaning, Missing Values & ETL Load Phase',
      count: 4,
      totalPapers: 4,
      papers: ['2022/23', '2023/24', '2024/25', '2025/26'],
      priority: 'critical',
      tip: 'Know drop_duplicates(), fillna("DATA_MISSING"), imputation strategies, and why ETL Load is crucial.',
    },
    {
      topic: 'EDA & Descriptive Stats (IQR 1.5x Outliers, Boxplots, Correlation Matrix)',
      count: 4,
      totalPapers: 4,
      papers: ['2022/23', '2023/24', '2024/25', '2025/26'],
      priority: 'critical',
      tip: 'Huge focus in 2025/26: IQR fences, r = −0.9 interpretation, boxplot consistency, normal σ curves.',
    },
    {
      topic: 'Big Data 4Vs, Analytics Types & Starbucks / DSS Case (20-Mark Repeat!)',
      count: 4,
      totalPapers: 4,
      papers: ['2022/23', '2023/24', '2024/25', '2025/26'],
      priority: 'critical',
      tip: '2024/25 Q5 & 2025/26 Q5 are identical verbatim — memorize Collaborative Filtering + 5 DSS ways!',
    },
    {
      topic: 'Linear Regression (OLS Slope/Intercept, Residual, Train/Test Split)',
      count: 3,
      totalPapers: 4,
      papers: ['2022/23', '2024/25', '2025/26'],
      priority: 'critical',
      tip: 'Numerical OLS & residual calculations tested in both 2024/25 & 2025/26.',
    },
    {
      topic: 'Hypothesis Testing (p-value vs α), ANOVA & Sampling',
      count: 3,
      totalPapers: 4,
      papers: ['2022/23', '2024/25', '2025/26'],
      priority: 'high',
      tip: 'Know p ≤ α ⇒ reject H₀ (does NOT prove H₁ 100%) and ANOVA Hₐ means "at least one pair differs".',
    },
    {
      topic: 'K-Means Clustering (Euclidean Iteration, Elbow Method, Segment Naming)',
      count: 2,
      totalPapers: 4,
      papers: ['2024/25', '2025/26'],
      priority: 'high',
      tip: 'Major recent staple — both 2024/25 (full 8-point iteration) and 2025/26 (Kenyan retail segments).',
    },
    {
      topic: 'Analytical SQL (WHERE vs HAVING, YEAR/MONTH Aggregation)',
      count: 2,
      totalPapers: 4,
      papers: ['2024/25', '2025/26'],
      priority: 'high',
      tip: 'Tested in both recent papers (6–7 marks): WHERE before GROUP BY, HAVING after GROUP BY.',
    },
    {
      topic: 'Confusion Matrix, ROC Curve & Classification Evaluation',
      count: 2,
      totalPapers: 4,
      papers: ['2022/23', '2025/26'],
      priority: 'high',
      tip: 'Accuracy, Precision, Recall, F1 formulas + ROC curve (TPR vs FPR).',
    },
    {
      topic: 'Artificial Neural Networks (Neuron z, ŷ, e, Bias) & Feature Engineering',
      count: 1,
      totalPapers: 4,
      papers: ['2025/26'],
      priority: 'medium',
      tip: 'Brand new in 2025/26 (9 marks for ANN + One-Hot Encoding / Scaling / PCA)!',
    },
  ],
  modules: [
    {
      id: 'da-m1',
      title: '1. Analytics Lifecycle, Big Data 4Vs & DSS',
      subtitle: '4 Analytics Types, Data Value Chain, Starbucks Case & Ethics',
      highYield: true,
      videoUrl: '/videos/da-m1.mp4',
      videoPoster: '/videos/da-m1-poster.jpg',
      videoDuration: '0:39',
      summary:
        'Data Analytics spans four ascending maturity levels (Descriptive → Diagnostic → Predictive → Prescriptive), turning raw Big Data (Volume, Velocity, Variety, Veracity) into strategic Decision Support Systems (DSS).',
      keyPoints: [
        {
          heading: '4 Types of Data Analytics',
          bullets: [
            'Descriptive ("What happened?"): Summarizes historical data via KPIs, totals, dashboards (e.g., weekly revenue per store).',
            'Diagnostic ("Why did it happen?"): Drills down and correlates to find root causes (e.g., why Q3 sales dropped).',
            'Predictive ("What is likely to happen?"): Uses ML/stats (regression, classification) to forecast outcomes (e.g., churn, next purchase).',
            'Prescriptive ("What should we do?"): Recommends optimal actions via optimization/rules (e.g., dynamic pricing, targeted mobile offers).',
          ],
        },
        {
          heading: 'Analytics Lifecycle & Structured vs Unstructured Data',
          bullets: [
            'Lifecycle: Problem Definition → Data Collection → Preprocessing & Cleaning → EDA → Modeling → Evaluation → Deployment & Monitoring.',
            'Structured (fixed tabular schema: SQL/CSV), Semi-structured (tags/hierarchy: JSON/XML/logs), Unstructured (no schema: emails, video, social media).',
            'Big Data 4Vs: Volume (scale), Velocity (real-time speed), Variety (formats), Veracity (trustworthiness/quality) + 5th V: Value.',
          ],
        },
        {
          heading: 'DSS Alignment & Ethics/Privacy (20-Mark Repeat!)',
          bullets: [
            '5 Ways DSS Aligns Objectives: (1) Data-driven strategy, (2) Operational efficiency/cost reduction, (3) What-if scenario/risk simulation, (4) Customer personalization/revenue growth, (5) Real-time KPI monitoring.',
            'Privacy Mitigations: Explicit opt-in consent, anonymization/pseudonymization, encryption, RBAC, data minimization, Kenya Data Protection Act (2019) / GDPR compliance.',
          ],
        },
      ],
    },
    {
      id: 'da-m2',
      title: '2. Data Cleaning, ETL & Feature Preprocessing',
      subtitle: '5 Quality Traits, Imputation, One-Hot Encoding, Scaling & Zero-Variance',
      highYield: true,
      videoUrl: '/videos/da-m2.mp4',
      videoPoster: '/videos/da-m2-poster.jpg',
      videoDuration: '0:38',
      summary:
        'Cleaning fixes corrupted, duplicate, or missing records; Transformation reshapes data for ML (One-Hot Encoding, Standardization/Normalization, PCA). Always drop zero-variance constant features!',
      keyPoints: [
        {
          heading: '5 Quality Traits & 5-Step Cleaning Process',
          bullets: [
            '5 Quality Characteristics: Validity, Accuracy, Completeness, Consistency, Uniformity.',
            '5 Steps: (1) Remove duplicates (drop_duplicates()), (2) Fix structural typos/casing, (3) Inspect outliers (don’t blindly drop fraud!), (4) Handle missing data (dropna vs Mean/Median/Mode/sentinel fillna), (5) Validate & QA.',
            'ETL Load Phase: Crucial final step persisting cleaned data into a target DW/BI store so dashboards and ML models can query trustworthy data.',
          ],
        },
        {
          heading: 'Feature Engineering & Preprocessing (2025/26 Exam)',
          bullets: [
            'One-Hot Encoding: Converts nominal categories (e.g., County) into binary 0/1 columns (pd.get_dummies) so models don’t assume false ordinal ranking.',
            'Feature Scaling: Essential for distance-based models (K-Means, KNN) & gradient-descent ANNs — Standardization z = (x−μ)/σ vs Min-Max (x−min)/(max−min).',
            'Zero-Variance Features: Drop constant columns (e.g., CountryCode = 263.0 with std = 0.0) — they carry zero predictive power.',
            'Dimensionality Reduction: PCA or feature selection combats the curse of dimensionality and removes redundancy.',
          ],
        },
      ],
      codeBlock: {
        title: 'ETL Cleaning in Pandas (2025/26 Q2a — 6 Marks)',
        language: 'python',
        code: `import pandas as pd

df = pd.read_csv('uncleaned_sales_data.csv')
df = df.drop_duplicates()
df = df.fillna('DATA_MISSING')`,
      },
    },
    {
      id: 'da-m3',
      title: '3. EDA, IQR Outliers, Correlation & Hypothesis Testing',
      subtitle: '1.5×IQR Fences, Boxplots, Covariance vs Correlation, p-value & ANOVA',
      highYield: true,
      diagramId: 'da-normal',
      videoUrl: '/videos/da-m3.mp4',
      videoPoster: '/videos/da-m3-poster.jpg',
      videoDuration: '0:43',
      summary:
        'EDA uncovers distributions, spread, outliers, and variable relationships before modeling. Statistical inference uses p-values, Confidence Intervals, A/B tests, and ANOVA to test claims rigorously.',
      keyPoints: [
        {
          heading: 'IQR, Boxplots & Normal Spread (σ)',
          bullets: [
            'Normal Curves: Smaller σ = taller, narrower peak (tight clustering); Larger σ = flatter, wider spread.',
            'Boxplot Consistency: Smaller box height (IQR) + shorter whiskers = more consistent data.',
            'Boxplot Outliers: Individual dots plotted beyond the whiskers (< Q₁ − 1.5·IQR or > Q₃ + 1.5·IQR).',
          ],
        },
        {
          heading: 'Hypothesis Testing & One-Way ANOVA Rules',
          bullets: [
            'Decision Rule: If p-value ≤ α (e.g., 0.03 ≤ 0.05) → Reject H₀ (statistically significant). If p > α → Fail to reject H₀.',
            'Exam Trap: Rejecting H₀ does NOT prove H₁ with 100% certainty — there is still an α probability of Type I error (false positive).',
            'One-Way ANOVA (k ≥ 3 groups): F = Between-group variance (MSB) / Within-group variance (MSW). Rejecting H₀ means AT LEAST ONE PAIR of means differs — NOT that all groups differ!',
            'Sampling Methods: Simple Random, Stratified, Systematic, Cluster, Convenience/Purposive.',
          ],
        },
      ],
      comparisons: [
        {
          title: 'Covariance vs Pearson Correlation (r)',
          headers: ['Property', 'Covariance Cov(X, Y)', 'Pearson Correlation (r)'],
          rows: [
            ['Formula', 'Σ(xᵢ − x̄)(yᵢ − ȳ) / (n − 1)', 'Cov(X, Y) / (sₓ · sᵧ)'],
            ['Range / Units', 'Unbounded (−∞, +∞); scale-dependent units', 'Bounded [−1, +1]; dimensionless & standardized'],
            ['Measures', 'Direction of linear co-movement only', 'Both direction AND strength (r = −0.9 = very strong negative)'],
          ],
        },
      ],
      formulas: [
        {
          name: '1.5 × IQR Outlier Fences',
          expression: '$$\\text{IQR} = Q_3 - Q_1, \\quad \\text{Lower} = Q_1 - 1.5 \\cdot \\text{IQR}, \\quad \\text{Upper} = Q_3 + 1.5 \\cdot \\text{IQR}$$',
          note: 'Values outside $[\\text{Lower}, \\text{Upper}]$ are flagged as potential outliers.',
        },
        {
          name: '95% Confidence Interval',
          expression: '$$\\bar{x} \\pm z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}$$',
          note: 'Range of plausible population mean values at given confidence level.',
        },
      ],
    },
    {
      id: 'da-m4',
      title: '4. Linear & Multiple Linear Regression (OLS)',
      subtitle: 'OLS Formulas, Residuals, R², MAE/MSE/RMSE, Linear vs Logistic & Python',
      highYield: true,
      diagramId: 'da-regression',
      videoUrl: '/videos/da-m4.mp4',
      videoPoster: '/videos/da-m4-poster.jpg',
      videoDuration: '0:40',
      summary:
        'Ordinary Least Squares (OLS) fits the line ŷ = a + bX minimizing the Sum of Squared Errors (SSE). The OLS line always passes through (x̄, ȳ) and has Σeᵢ = 0.',
      keyPoints: [
        {
          heading: 'Why Square Residuals & Key Assumptions',
          bullets: [
            'Why square errors: (1) Positive & negative errors don’t cancel; (2) Penalizes large outliers heavily; (3) Gives a unique differentiable minimum.',
            'Assumptions & Limits: Linearity, homoscedastic independent errors, sensitivity to outliers, NO extrapolation beyond training range, correlation ≠ causation.',
            'Linear vs Logistic Regression: Linear predicts continuous outputs (OLS, straight line); Logistic predicts binary probabilities ∈ [0,1] via Sigmoid σ(z) = 1/(1 + e⁻ᶻ) (S-curve, Log-Loss).',
          ],
        },
      ],
      formulas: [
        {
          name: 'OLS Slope (b) & Intercept (a)',
          expression: '$$b = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{n\\sum X^2 - (\\sum X)^2}, \\qquad a = \\bar{Y} - b\\bar{X}$$',
          note: 'Shortcut check: if $a$ is given, $b = (\\bar{Y} - a) / \\bar{X}$.',
        },
        {
          name: 'Residual & Coefficient of Determination (R²)',
          expression: '$$e_i = Y_i - \\hat{Y}_i, \\qquad R^2 = 1 - \\frac{\\text{SSE}}{\\text{SST}} = \\frac{\\text{SSR}}{\\text{SST}}$$',
          note: 'Negative residual ($e < 0$) means the model over-predicted actual $Y$.',
        },
        {
          name: 'MAE, MSE & RMSE',
          expression: '$$\\text{MAE} = \\frac{1}{n}\\sum|Y_i - \\hat{Y}_i|, \\quad \\text{MSE} = \\frac{\\text{SSE}}{n}, \\quad \\text{RMSE} = \\sqrt{\\text{MSE}}$$',
          note: 'Always $\\text{RMSE} \\ge \\text{MAE}$ because squaring weights large errors more heavily.',
        },
      ],
      codeBlock: {
        title: 'Scikit-Learn Linear Regression (Note Double Brackets for 2D X!)',
        language: 'python',
        code: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_squared_error

X = dataset[['Hours']]   # 2D DataFrame required by scikit-learn
y = dataset['Scores']    # 1D Series target
model = LinearRegression().fit(X, y)
y_pred = model.predict(X)
print(f"y = {model.intercept_:.2f} + {model.coef_[0]:.2f}x")
print("R2:", r2_score(y, y_pred), "RMSE:", mean_squared_error(y, y_pred) ** 0.5)`,
      },
      workedExample: {
        title: 'OLS Slope Computation (2024/25 Q4c — 5 Marks)',
        problem: 'For $(5,16), (2,10), (4,13), (3,12)$, given intercept $a = 6.1$ in $Y = a + bX$, find slope $b$.',
        steps: [
          '$n = 4,\\; \\sum X = 14\\; (\\bar{X} = 3.5),\\; \\sum Y = 51\\; (\\bar{Y} = 12.75),\\; \\sum XY = 188,\\; \\sum X^2 = 54$.',
          '$$b = \\frac{4(188) - 14(51)}{4(54) - 14^2} = \\frac{752 - 714}{216 - 196} = \\frac{38}{20} = \\mathbf{1.9}$$',
          'Verification: $\\bar{Y} = a + b\\bar{X} \\implies 12.75 = 6.1 + 3.5(1.9) = 12.75$ ✓.',
        ],
        answer: '$b = 1.9 \\implies \\hat{Y} = 6.1 + 1.9X$',
      },
    },
    {
      id: 'da-m5',
      title: '5. Classification, Decision Trees, ANNs & Evaluation',
      subtitle: 'Supervised vs Unsupervised vs RL, Confusion Matrix, ROC & Neuron Math',
      highYield: true,
      diagramId: 'da-confusion',
      videoUrl: '/videos/da-m5.mp4',
      videoPoster: '/videos/da-m5-poster.jpg',
      videoDuration: '0:46',
      summary:
        'Supervised classifiers learn from labeled examples and are evaluated on held-out test data (to prevent overfitting) via Confusion Matrices, Precision/Recall/F1, and ROC curves. ANNs unlock non-linear pattern learning.',
      keyPoints: [
        {
          heading: 'ML Paradigms & Overfitting',
          bullets: [
            'Supervised (labeled X→Y: Classification & Regression), Unsupervised (unlabeled: Clustering & PCA), Reinforcement Learning (agent maximizes cumulative environment rewards).',
            'Train/Test Split (e.g., 80/20): Evaluates generalization on unseen data and catches overfitting (memorizing training noise).',
            'Decision Trees: Split by Information Gain (Entropy) or Gini Impurity; prevent overfitting with max_depth / min_samples_leaf / pruning.',
          ],
        },
        {
          heading: 'Artificial Neural Networks (NEW in 2025/26 — 9 Marks!)',
          bullets: [
            'Neuron Net Input: z = Σ(wᵢ · xᵢ) + b; Output: ŷ = f(z) (Identity, Sigmoid, ReLU).',
            'Role of Bias (b): Shifts activation threshold (like y-intercept), allowing non-zero output even when inputs are 0.',
            'Advantage over Linear Models: Learns complex non-linear relationships and automatic high-order feature interactions via hidden layers + non-linear activations.',
            'ROC Curve: Plots TPR (Y-axis) vs FPR (X-axis). Top-left (0,1) is perfect; diagonal (AUC=0.5) is random guessing.',
          ],
        },
      ],
      formulas: [
        {
          name: 'Single Neuron Forward Pass & Error',
          expression: '$$z = \\sum_{i=1}^{n} w_i x_i + b, \\qquad \\hat{y} = f(z), \\qquad e = y - \\hat{y}$$',
          note: 'Identity: $f(z) = z$. ReLU: $\\max(0, z)$. Sigmoid: $\\sigma(z) = \\frac{1}{1+e^{-z}}$.',
        },
        {
          name: 'ROC Axes (TPR & FPR)',
          expression: '$$\\text{TPR} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}, \\qquad \\text{FPR} = \\frac{\\text{FP}}{\\text{FP} + \\text{TN}}$$',
          note: 'Higher Area Under Curve (AUC) = stronger classifier.',
        },
      ],
    },
    {
      id: 'da-m6',
      title: '6. Unsupervised Learning: K-Means Clustering',
      subtitle: 'Euclidean Distance Iterations, Elbow Method, Silhouette & Personas',
      highYield: true,
      diagramId: 'da-kmeans',
      videoUrl: '/videos/da-m6.mp4',
      videoPoster: '/videos/da-m6-poster.jpg',
      videoDuration: '0:42',
      summary:
        'K-Means partitions unlabeled data into K clusters minimizing Within-Cluster Sum of Squares (WCSS / Inertia). Analysts select K via the Elbow Method and manually interpret centroid personas.',
      keyPoints: [
        {
          heading: '5-Step K-Means Algorithm & Choosing K',
          bullets: [
            '1. Pick K → 2. Initialize K centroids → 3. Assign each point to nearest centroid (min Euclidean distance) → 4. Recompute centroids as cluster means → 5. Repeat Steps 3–4 until convergence.',
            'Elbow Method: Plot Inertia (kmeans.inertia_) vs K = 1..9 and choose the bend where marginal drop sharply flattens.',
            'Silhouette Score (∈ [−1, +1]): Measures cohesion vs separation; closer to +1 is better.',
          ],
        },
        {
          heading: 'K-Means vs Classification & Interpretation Challenge',
          bullets: [
            'K-Means is unsupervised (discovers unlabeled groups via distance); Classification is supervised (assigns predefined class labels).',
            'Main Challenge: Clusters have no built-in semantic labels — analysts must inspect centroid values to name segments, and results depend on K, scaling, and outliers.',
          ],
        },
      ],
      workedExample: {
        title: '8-Point K-Means Convergence (2024/25 Q3b — 10 Marks)',
        problem: 'Cluster A1(2,10), A2(2,5), A3(8,4), B1(5,8), B2(7,5), B3(6,4), C1(1,2), C2(4,9) into K=3 with initial centroids A1(2,10), B1(5,8), C1(1,2).',
        steps: [
          'Round 1 assignments: C1={A1}, C2={A3,B1,B2,B3,C2}, C3={A2,C1}. New means: M1=(2,10), M2=(6,6), M3=(1.5,3.5).',
          'Round 2: C2(4,9) moves to C1 (d=2.24 vs 3.61). New means: M1=(3,9.5), M2=(6.5,5.25), M3=(1.5,3.5).',
          'Round 3: B1(5,8) moves to C1 (d=2.50 vs 3.13). New means: M1=(3.67,9), M2=(7,4.33), M3=(1.5,3.5).',
          'Round 4: Zero reassignments → Converged!',
        ],
        answer: 'C1={A1, B1, C2} (3.67, 9) | C2={A3, B2, B3} (7, 4.33) | C3={A2, C1} (1.5, 3.5)',
      },
    },
    {
      id: 'da-m7',
      title: '7. Analytical SQL & Power BI Optimization',
      subtitle: 'WHERE vs HAVING, Date Aggregation & Star-Schema Model Tuning',
      highYield: true,
      videoUrl: '/videos/da-m7.mp4',
      videoPoster: '/videos/da-m7-poster.jpg',
      videoDuration: '0:39',
      summary:
        'Recent 2024/25 and 2025/26 papers test analytical SQL aggregations (GROUP BY, HAVING, YEAR/MONTH) alongside Power BI visual choices and Star-Schema model size optimization.',
      keyPoints: [
        {
          heading: 'SQL Execution Order & WHERE vs HAVING',
          bullets: [
            'Order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.',
            'WHERE filters individual rows BEFORE grouping (cannot use AVG/SUM).',
            'HAVING filters aggregated groups AFTER GROUP BY (used with AVG/SUM/COUNT).',
          ],
        },
        {
          heading: 'Power BI Dashboards & Star-Schema Optimization',
          bullets: [
            'Visual choices: Line chart (trends over time), Clustered Bar/Column (category/region comparison), KPI cards (totals/YoY), Map visual (geography).',
            'Model optimization: Summarize fact tables to required grain and drop unused high-cardinality columns (UnitPrice, Discount when SalesTotal suffices), but NEVER drop foreign keys needed for relationships/KPIs (CustomerID, OrderDate).',
          ],
        },
      ],
      codeBlock: {
        title: 'Monthly Sales & HAVING Queries (2024/25 Q3c & 2025/26 Q3d)',
        language: 'sql',
        code: `-- Total monthly sales in 2023 (2025/26 Q3d)
SELECT YEAR(sale_date) AS sale_year,
       MONTH(sale_date) AS sale_month,
       SUM(sale_amount) AS total_monthly_sales
FROM sales
WHERE YEAR(sale_date) = 2023
GROUP BY YEAR(sale_date), MONTH(sale_date)
ORDER BY sale_year, sale_month;

-- Directors with average duration > 115 min (2024/25 Q3c)
SELECT Director, AVG(Duration) AS avg_duration
FROM movie
GROUP BY Director
HAVING AVG(Duration) > 115;`,
      },
    },
    {
      id: 'da-m8',
      title: '8. Python & Pandas Exam Idioms',
      subtitle: 'NumPy vs Lists, Series vs DataFrame, Filtering, Joins & load_iris',
      highYield: true,
      videoUrl: '/videos/da-m8.mp4',
      videoPoster: '/videos/da-m8-poster.jpg',
      videoDuration: '0:40',
      summary:
        'Python and Pandas snippets appear in Q1 of every single Data Analytics exam. Memorize boolean masking with & / .isin(), pd.merge() joins, load_iris(), and apply/lambda.',
      keyPoints: [
        {
          heading: 'Core Distinctions Frequently Tested',
          bullets: [
            'NumPy ndarray vs Python list: Fixed homogeneous type, contiguous C-backed memory, vectorized math — vastly faster and lower memory.',
            'Pandas Series (1D labeled array) vs DataFrame (2D labeled heterogeneous table).',
            'Boolean Indexing Trap: Always wrap each condition in parentheses and use bitwise & / | (NOT Python and / or), plus .isin([...]).',
            'Python Basics: % = modulo remainder, // = floor division, input() always returns str.',
          ],
        },
      ],
      codeBlock: {
        title: 'Top 4 Exam-Tested Pandas Snippets',
        language: 'python',
        code: `# 1. Load Iris into DataFrame + target + last 5 rows (2025/26 Q1b)
import pandas as pd
from sklearn.datasets import load_iris
iris = load_iris()
df = pd.DataFrame(iris.data, columns=iris.feature_names)
df['target'] = iris.target
print(df.tail(5))  # 3 classes: setosa, versicolor, virginica

# 2. Compound filter (2024/25 Q1c)
top = students_df[(students_df['favorite_color'].isin(['green', 'red'])) & (students_df['grade'] > 90)]

# 3. Right join keeping all keys from bdf (2022/23 Q4a)
merged = pd.merge(adf, bdf, on='x1', how='right')

# 4. Random 25% sample
sample_25 = df.sample(frac=0.25)`,
      },
    },
  ],
  pastQuestions: [
    {
      id: 'da-q1',
      source: 'SSE 2403 2025/26 Q1(d)',
      marks: 4,
      topic: 'EDA & IQR Outliers',
      question: 'Given the 12 sorted customer ages below, calculate the Interquartile Range (IQR) and apply the $1.5 \\times \\text{IQR}$ rule to identify any potential outliers.',
      dataChips: {
        label: 'Sorted Customer Ages (n = 12)',
        values: ['22', '25', '27', '28', '30', '32', '35', '36', '40', '42', '45', '60'],
      },
      modelAnswer: [
        'Sorted $n = 12$ split into two halves of 6: Lower $= [22,25,27,28,30,32]$, Upper $= [35,36,40,42,45,60]$.',
        '$Q_1 = \\frac{27 + 28}{2} = \\mathbf{27.5}, \\quad Q_3 = \\frac{40 + 42}{2} = \\mathbf{41.0}$.',
        '$$\\text{IQR} = Q_3 - Q_1 = 41.0 - 27.5 = \\mathbf{13.5}$$',
        '$$\\text{Lower Fence} = 27.5 - 1.5(13.5) = \\mathbf{7.25}, \\quad \\text{Upper Fence} = 41.0 + 1.5(13.5) = \\mathbf{61.25}$$',
        'Since $\\min = 22 \\ge 7.25$ and $\\max = 60 \\le 61.25$, there are NO outliers under Tukey’s method (under NumPy interpolation, Upper $= 59.625$, making 60 borderline).',
      ],
    },
    {
      id: 'da-q2',
      source: 'SSE 2403 2025/26 Q1(b)',
      marks: 6,
      topic: 'Python & Pandas',
      question: 'Write Python code to load the Iris dataset using sklearn.datasets.load_iris, create a Pandas DataFrame, add the target column, and print the last 5 rows. How many target classes exist?',
      modelAnswer: [
        'import pandas as pd\nfrom sklearn.datasets import load_iris',
        'iris = load_iris()\ndf = pd.DataFrame(data=iris.data, columns=iris.feature_names)\ndf["target"] = iris.target',
        'print(df.tail(5))',
        'The target variable has 3 classes (0 = Setosa, 1 = Versicolor, 2 = Virginica).',
      ],
    },
    {
      id: 'da-q3',
      source: 'SSE 2403 2025/26 Q1(f) & Q2(b)',
      marks: 12,
      topic: 'K-Means Clustering',
      question: '(a) Compare K-Means and Classification (Decision Trees) and state one challenge interpreting K-Means (5 mks). (b) Interpret Kenyan retail centroids: C1 (Income 4.5M, Age 62), C2 (11M, Age 43), C3 (8.3M, Age 24) and suggest a product for each (7 mks).',
      modelAnswer: [
        '(a) K-Means is unsupervised (unlabeled data, Euclidean distance groupings); Classification is supervised (labeled data, predefined target classes). Challenge: Clusters have no built-in semantic labels — analysts must manually interpret centroids, and clusters vary with K/scaling/outliers.',
        '(b) Cluster 1 (4.5M, Age 62) — "Retirees / Mature Moderate Earners": Focus on comfort & health → market wellness/healthcare plans or everyday loyalty essentials.',
        '(b) Cluster 2 (11M, Age 43) — "Peak-Career Affluent Families": Highest purchasing power → market premium home appliances, family SUVs, or wealth/investment packages.',
        '(b) Cluster 3 (8.3M, Age 24) — "Young High-Earning Professionals": Tech-savvy discretionary spenders → market flagship gadgets, travel, designer lifestyle, or digital fintech products.',
      ],
    },
    {
      id: 'da-q4',
      source: 'SSE 2403 2025/26 Q2(a)',
      marks: 6,
      topic: 'Data Cleaning & ETL',
      question: 'For uncleaned_sales_data.csv, write Python code to (i) read CSV into df, (ii) drop duplicate rows and fill missing values with "DATA_MISSING", and (iii) explain why ETL Load is crucial.',
      modelAnswer: [
        '(i) import pandas as pd; df = pd.read_csv("uncleaned_sales_data.csv")',
        '(ii) df = df.drop_duplicates(); df = df.fillna("DATA_MISSING")',
        '(iii) Why Load is crucial: It persists the cleaned, validated data into the target Data Warehouse/DB/BI system; without Load, downstream dashboards, queries, and ML models cannot access trustworthy data.',
      ],
    },
    {
      id: 'da-q5',
      source: 'SSE 2403 2025/26 Q1(e) & Q2(c)',
      marks: 9,
      topic: 'Artificial Neural Networks',
      question: '(a) Discuss one key advantage of ANNs over linear models (5 mks). (b) A neuron has x₁=1.0, x₂=3.0, w₁=0.5, w₂=2.0, b=1.0, identity activation. Find z, ŷ, error for y=8.0, and role of bias (4 mks).',
      modelAnswer: [
        '(a) ANNs automatically learn complex non-linear relationships and high-order feature interactions via hidden layers and non-linear activation functions (ReLU/Sigmoid), whereas linear models are limited to additive linear combinations.',
        '(b)(i) Net input: z = (0.5)(1.0) + (2.0)(3.0) + 1.0 = 0.5 + 6.0 + 1.0 = 7.5.',
        '(b)(ii) Output (identity activation f(z)=z): ŷ = 7.5.',
        '(b)(iii) Error: e = y − ŷ = 8.0 − 7.5 = 0.5.',
        '(b)(iv) Role of bias b: Shifts the activation threshold (like an intercept), enabling non-zero output even when inputs are zero.',
      ],
    },
    {
      id: 'da-q6',
      source: 'SSE 2403 2025/26 Q2(d)',
      marks: 3,
      topic: 'Classification Metrics',
      diagramId: 'da-confusion',
      question: 'A spam classifier gives $TP = 80, FN = 20, FP = 10, TN = 90$. Calculate (i) Accuracy, (ii) Precision, and (iii) Recall.',
      modelAnswer: [
        'Total $N = 80 + 20 + 10 + 90 = 200$.',
        '(i) $$\\text{Accuracy} = \\frac{TP + TN}{N} = \\frac{80 + 90}{200} = \\mathbf{0.85\\;(85\\%)}$$',
        '(ii) $$\\text{Precision} = \\frac{TP}{TP + FP} = \\frac{80}{90} \\approx \\mathbf{0.8889\\;(88.89\\%)}$$',
        '(iii) $$\\text{Recall} = \\frac{TP}{TP + FN} = \\frac{80}{100} = \\mathbf{0.80\\;(80\\%)}$$',
      ],
    },
    {
      id: 'da-q7',
      source: 'SSE 2403 2025/26 Q3(a–d)',
      marks: 20,
      topic: 'EDA, Overfitting & SQL',
      question: '(a) Purpose of Correlation Matrix & meaning of −0.9 (3 mks). (b) Why split train/test & what problem it avoids (6 mks). (c) Boxplot visual cues for consistency & outliers (5 mks). (d) SQL for total monthly sales in 2023 (6 mks).',
      modelAnswer: [
        '(a) Correlation Matrix displays pairwise r ∈ [−1, +1] to spot top predictors and multicollinearity. r = −0.9 indicates a very strong negative linear relationship.',
        '(b) Train/test split (e.g., 80/20) evaluates generalization on unseen data, preventing overfitting (memorizing training noise) and overly optimistic metrics.',
        '(c) Consistency: smaller box height (IQR) & shorter whiskers indicate less spread (more consistent). Outliers: individual dots plotted beyond the whiskers.',
        '(d) SELECT YEAR(sale_date) AS sale_year, MONTH(sale_date) AS sale_month, SUM(sale_amount) AS total_monthly_sales FROM sales WHERE YEAR(sale_date) = 2023 GROUP BY YEAR(sale_date), MONTH(sale_date) ORDER BY sale_year, sale_month;',
      ],
    },
    {
      id: 'da-q8',
      source: 'SSE 2403 2025/26 Q4(b) & Q4(c)',
      marks: 10,
      topic: 'Hypothesis Testing & Linear Regression',
      question: '(b) Test yields p = 0.03 at α = 0.05: Reject H₀? Does this prove H₁? (4 mks). (c) Given ŷ = 45 + 10X (hours vs score): predict for X=2.5, interpret slope, find residual for (3, 70) (6 mks).',
      modelAnswer: [
        '(b) Yes, reject H₀ because p (0.03) < α (0.05) — result is statistically significant. No, it does NOT prove H₁ with 100% certainty; a 5% Type I error risk remains.',
        '(c)(i) For X = 2.5: ŷ = 45 + 10(2.5) = 70 marks.',
        '(c)(ii) Slope b = 10: Every additional 1 hour studied increases predicted exam score by 10 marks on average.',
        '(c)(iii) At X = 3: ŷ = 45 + 30 = 75. Residual e = Y − ŷ = 70 − 75 = −5 (model over-predicted by 5 marks).',
      ],
    },
    {
      id: 'da-q9',
      source: 'SPE 2403 2024/25 Q5 & SSE 2403 2025/26 Q5',
      marks: 20,
      topic: 'Big Data, Recommender & DSS',
      frequency: 'IDENTICAL VERBATIM REPEAT (20 Marks!)',
      question: 'Starbucks tracks 90M txns/week across 25,000 stores & 6M loyalty members.\n(a) (i) 2 descriptive dashboard questions (2m); (ii) Privacy/ethics concerns & mitigations (4m); (iii) System predicting never-purchased items + example (4m).\n(b) Five ways a DSS aligns an organization toward business objectives (10m).',
      modelAnswer: [
        '(a)(i) 1. What are total weekly sales and average transaction value per store/region? 2. Which menu items and hours generate peak loyalty purchases?',
        '(a)(ii) Concerns: unauthorized tracking, data breaches, lack of consent. Mitigations: opt-in consent, anonymization/encryption, RBAC, data minimization, GDPR / Kenya Data Protection Act 2019.',
        '(a)(iii) Recommender System using Collaborative Filtering: if User A and User B both buy Lattes & Croissants, and User B also buys Matcha Frappuccino, recommend Matcha Frappuccino to User A.',
        '(b) 5 DSS Ways: (1) Evidence-based strategic decisions; (2) Operational efficiency & cost reduction; (3) What-if scenario & risk modeling; (4) Customer personalization & revenue growth; (5) Real-time KPI monitoring & faster corrective action.',
      ],
    },
    {
      id: 'da-q10',
      source: 'SPE 2403 2024/25 Q3(b)',
      marks: 10,
      topic: 'K-Means Clustering',
      diagramId: 'da-kmeans',
      question: 'Cluster the 8 data points below into $K = 3$ clusters using Euclidean distance starting from initial centroids $A_1(2,10),\\; B_1(5,8),\\; C_1(1,2)$.',
      dataTable: {
        caption: '8 Data Points for K-Means (K = 3)',
        headers: ['Point', '(X, Y)', 'Point', '(X, Y)'],
        rows: [
          ['A1 (init M1)', '(2, 10)', 'B2', '(7, 5)'],
          ['A2', '(2, 5)', 'B3', '(6, 4)'],
          ['A3', '(8, 4)', 'C1 (init M3)', '(1, 2)'],
          ['B1 (init M2)', '(5, 8)', 'C2', '(4, 9)'],
        ],
      },
      parts: [
        '(i) Show the updated cluster centers after Round 1. (5 mks)',
        '(ii) Show the final 3 converged clusters. (5 mks)',
      ],
      modelAnswer: [
        'Round 1 groups: C1={A1}, C2={A3,B1,B2,B3,C2}, C3={A2,C1}.',
        'Round 1 centroids: M1 = (2, 10), M2 = (6, 6), M3 = (1.5, 3.5).',
        'Round 2: C2(4,9) moves to C1 → M1=(3, 9.5), M2=(6.5, 5.25), M3=(1.5, 3.5).',
        'Round 3: B1(5,8) moves to C1 → M1=(3.67, 9), M2=(7, 4.33), M3=(1.5, 3.5).',
        'Round 4 converges with Final Clusters: C1={A1, B1, C2}, C2={A3, B2, B3}, C3={A2, C1}.',
      ],
    },
    {
      id: 'da-q11',
      source: 'SPE 2403 2024/25 Q4(b) & Q4(c)',
      marks: 9,
      topic: 'OLS & ANOVA',
      question: 'Given the 4 paired observations below:',
      dataTable: {
        caption: 'Paired Regression Observations (n = 4)',
        headers: ['X', '5', '2', '4', '3'],
        rows: [['Y', '16', '10', '13', '12']],
      },
      parts: [
        '(a) Given intercept $a = 6.1$ in $Y = a + bX$, compute the OLS slope $b$. (5 mks)',
        '(b) In one-way ANOVA ($H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_k$), if $H_0$ is rejected, does it mean no two populations share the same mean? Explain. (4 mks)',
      ],
      modelAnswer: [
        '(a) $\\sum X = 14,\\; \\sum Y = 51,\\; \\sum XY = 188,\\; \\sum X^2 = 54,\\; n = 4$: $$b = \\frac{4(188) - 14(51)}{4(54) - 14^2} = \\frac{38}{20} = \\mathbf{1.9}$$',
        '(b) No! Rejecting $H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_k$ means AT LEAST ONE PAIR of population means differs significantly. Use post-hoc tests (e.g., Tukey HSD) to find which pairs differ.',
      ],
    },
    {
      id: 'da-q12',
      source: 'SPE 2403 2024/25 Q1(b), Q1(c) & Q3(c)',
      marks: 27,
      topic: 'Feature Selection, Pandas & SQL',
      question: '(a) Fraud dataset CountryCode has mean=263.0, std=0.0 across 95,662 rows — should it be used? (b) Filter students_df for green/red color and grade > 90. (c) SQL WHERE vs HAVING on movie table.',
      modelAnswer: [
        '(a) No — drop CountryCode. A std of 0.0 means it is a zero-variance constant feature carrying zero predictive information.',
        '(b) students_df[(students_df["favorite_color"].isin(["green", "red"])) & (students_df["grade"] > 90)]',
        '(c) WHERE filters rows before grouping (WHERE Director = "Brad Bird"); HAVING filters groups after GROUP BY (GROUP BY Director HAVING AVG(Duration) > 115).',
      ],
    },
    {
      id: 'da-q13',
      source: 'SPE 2403 2024/25 Q2(c) & Q3(a)',
      marks: 9,
      topic: 'Power BI & Normal Distribution',
      diagramId: 'da-normal',
      question: '(a) For Power BI Orders(OrderID, CustomerID, OrderDate, ProductID, UnitPrice, Quantity, Discount, SalesTotal) supporting total sales, order count, and new/repeat customers: evaluate summarizing Orders, dropping CustomerID, and dropping UnitPrice/Discount. (b) Rank σ₁, σ₂, σ₃ for narrowest to widest normal curves.',
      modelAnswer: [
        '(a) Summarize Orders by CustomerID, OrderID, OrderDate? YES (shrinks line-items to order grain while keeping all 3 KPIs).',
        '(a) Remove CustomerID? NO (breaks relationship to Customers table & new/repeat customer count).',
        '(a) Remove UnitPrice & Discount? YES (SalesTotal already holds total revenue).',
        '(b) σ₁ < σ₂ < σ₃ (narrower, taller normal curve = smaller standard deviation σ).',
      ],
    },
    {
      id: 'da-q14',
      source: 'SPE 2403 2022/23 Q5(b) & Q4(a)',
      marks: 15,
      topic: 'ROC Curve & Pandas Merge',
      diagramId: 'da-roc',
      question: 'A COVID-19 gate detector was tested on 10 positive and 10 negative people across 6 rounds:',
      dataTable: {
        caption: 'Detector Test Rounds (10 Positive, 10 Negative)',
        headers: ['Round', 'TP', 'FP', 'TN', 'TPR', 'FPR'],
        rows: [
          ['R1', '0', '0', '10', '0.0', '0.0'],
          ['R2', '8', '6', '4', '0.8', '0.6'],
          ['R3', '7', '2', '8', '0.7', '0.2'],
          ['R4', '6', '1', '9', '0.6', '0.1'],
          ['R5', '9', '1', '9', '0.9', '0.1'],
          ['R6', '10', '0', '10', '1.0', '0.0'],
        ],
      },
      parts: [
        '(a) Compute ROC coordinates and plot the ROC curve. (12 mks)',
        '(b) Write the Pandas right join merging `adf` and `bdf` on column `x1`. (3 mks)',
      ],
      modelAnswer: [
        '(a) TPR = TP/10, FPR = FP/10: R1(0.0, 0.0), R6(0.0, 1.0 — perfect!), R4(0.1, 0.6), R5(0.1, 0.9), R3(0.2, 0.7), R2(0.6, 0.8).',
        '(a) Plot FPR on X-axis, TPR on Y-axis, draw dashed diagonal (0,0)→(1,1) random baseline. All points lie above diagonal, confirming strong discrimination.',
        '(b) pd.merge(adf, bdf, on="x1", how="right")',
      ],
    },
  ],
  flashcards: [
    { id: 'da-fc1', topic: 'Analytics Types', highYield: true, front: 'Contrast Descriptive, Diagnostic, Predictive, and Prescriptive analytics.', back: 'Descriptive = what happened\nDiagnostic = why it happened\nPredictive = what will happen\nPrescriptive = what action to take.' },
    { id: 'da-fc2', topic: 'Big Data', highYield: true, front: 'What are the 4 Vs of Big Data?', back: 'Volume (scale), Velocity (speed), Variety (formats), Veracity (trustworthiness/quality).' },
    { id: 'da-fc3', topic: 'Data Cleaning', highYield: true, front: 'Difference between Data Cleaning and Data Transformation?', back: 'Cleaning fixes/removes dirty, duplicate, or missing values; Transformation converts structure/scale (encoding, normalization, aggregation).' },
    { id: 'da-fc4', topic: 'Data Quality', highYield: false, front: 'Name the 5 characteristics of quality data.', back: 'Validity, Accuracy, Completeness, Consistency, Uniformity.' },
    { id: 'da-fc5', topic: 'ETL', highYield: true, front: 'Why is the Load phase crucial in ETL?', back: 'It persists cleaned, transformed data into the target warehouse/BI store so dashboards, queries, and ML models can use reliable data.' },
    { id: 'da-fc6', topic: 'Preprocessing', highYield: true, front: 'What is One-Hot Encoding and why is it needed?', back: 'Converts nominal categories into binary 0/1 columns (pd.get_dummies) so ML models do not assume false numeric ordering.' },
    { id: 'da-fc7', topic: 'Preprocessing', highYield: true, front: 'Compare Standardization vs Min-Max Normalization.', back: 'Standardization: z = (x − μ)/σ (mean 0, std 1).\nMin-Max: (x − min)/(max − min) ∈ [0, 1]. Essential for K-Means, KNN, ANNs.' },
    { id: 'da-fc8', topic: 'Feature Selection', highYield: true, front: 'Why drop a zero-variance feature (e.g., CountryCode=263.0, std=0)?', back: 'It is constant across every row, carrying zero discriminatory power and adding noise/division-by-zero in scaling.' },
    { id: 'da-fc9', topic: 'EDA / Outliers', highYield: true, front: 'State the 1.5 × IQR rule for outlier detection.', back: 'IQR = Q₃ − Q₁; Lower Fence = Q₁ − 1.5·IQR; Upper Fence = Q₃ + 1.5·IQR. Points outside fences are potential outliers.' },
    { id: 'da-fc10', topic: 'Statistics', highYield: true, front: 'How does standard deviation (σ) affect a normal distribution curve?', back: 'Smaller σ = taller, narrower peak (more consistent); Larger σ = shorter, flatter, wider spread.' },
    { id: 'da-fc11', topic: 'Statistics', highYield: true, front: 'Difference between Covariance and Pearson Correlation (r)?', back: 'Covariance is unbounded & scale-dependent (direction only); Correlation r ∈ [−1, +1] is standardized/dimensionless (direction AND strength).' },
    { id: 'da-fc12', topic: 'Hypothesis Testing', highYield: true, front: 'If p = 0.03 and α = 0.05, what do you decide, and does it prove H₁?', back: 'Reject H₀ (p < α). It does NOT prove H₁ with 100% certainty — only shows strong sample evidence against H₀ (with α Type I error risk).' },
    { id: 'da-fc13', topic: 'ANOVA', highYield: true, front: 'In one-way ANOVA, what does rejecting H₀: μ₁=μ₂=…=μₖ mean?', back: 'AT LEAST ONE PAIR of group means differs significantly — NOT that every group differs from every other.' },
    { id: 'da-fc14', topic: 'Regression', highYield: true, front: 'Write OLS formulas for slope b and intercept a in ŷ = a + bX.', back: 'b = [nΣXY − (ΣX)(ΣY)] / [nΣX² − (ΣX)²]\na = ȳ − b·x̄' },
    { id: 'da-fc15', topic: 'Regression', highYield: true, front: 'Why does OLS minimize SQUARED residuals Σ(Y − ŷ)²?', back: '1. Prevents +/− errors from cancelling\n2. Penalizes large errors heavily\n3. Produces a unique differentiable optimal line.' },
    { id: 'da-fc16', topic: 'Regression', highYield: true, front: 'Interpret R², MAE, and RMSE.', back: 'R² = 1 − SSE/SST (% of variance explained); MAE = avg absolute error; RMSE = √(SSE/n) (penalizes large errors; RMSE ≥ MAE).' },
    { id: 'da-fc17', topic: 'Regression', highYield: false, front: 'Contrast Linear Regression vs Logistic Regression.', back: 'Linear predicts continuous values (OLS, straight line); Logistic predicts class probabilities ∈ [0,1] via Sigmoid function (S-curve).' },
    { id: 'da-fc18', topic: 'ML Evaluation', highYield: true, front: 'Why split data into training and testing sets?', back: 'To evaluate generalization on unseen data and detect/prevent overfitting.' },
    { id: 'da-fc19', topic: 'Classification', highYield: true, front: 'Give formulas for Accuracy, Precision, Recall, and F1.', back: 'Acc = (TP+TN)/N\nPrec = TP/(TP+FP)\nRec = TP/(TP+FN)\nF1 = 2PR/(P+R)' },
    { id: 'da-fc20', topic: 'Classification', highYield: false, front: 'What are the axes of an ROC curve and what does the diagonal mean?', back: 'Y-axis = TPR = TP/(TP+FN); X-axis = FPR = FP/(FP+TN). Diagonal (AUC=0.5) represents random guessing.' },
    { id: 'da-fc21', topic: 'Clustering', highYield: true, front: 'Outline K-Means steps and how optimal K is chosen.', back: 'Pick K → init centroids → assign by min Euclidean distance → update mean centroids → repeat till convergence. Pick K via Elbow Method (Inertia vs K) or Silhouette Score.' },
    { id: 'da-fc22', topic: 'Neural Networks', highYield: true, front: 'Write the ANN neuron net input formula and role of bias b.', back: 'z = Σ wᵢxᵢ + b, ŷ = f(z). Bias shifts the activation threshold so the neuron fits data not passing through the origin.' },
    { id: 'da-fc23', topic: 'SQL', highYield: true, front: 'Difference between SQL WHERE and HAVING?', back: 'WHERE filters individual rows BEFORE GROUP BY; HAVING filters aggregated groups AFTER GROUP BY.' },
    { id: 'da-fc24', topic: 'Pandas', highYield: true, front: 'Why does X = df[["Hours"]] use double brackets for scikit-learn?', back: 'Single brackets return a 1D Series; double brackets return a 2D DataFrame (n_samples, n_features) required by scikit-learn .fit(X, y).' },
  ],
  quiz: [
    {
      id: 'da-qz1',
      topic: 'Analytics Types',
      question: 'Which type of data analytics answers "What action should we take to maximize revenue?"',
      options: ['Descriptive analytics', 'Diagnostic analytics', 'Predictive analytics', 'Prescriptive analytics'],
      correctIndex: 3,
      explanation: 'Prescriptive analytics recommends optimal actions using optimization, simulation, and decision rules.',
    },
    {
      id: 'da-qz2',
      topic: 'Feature Selection',
      question: 'In a fraud dataset, CountryCode has mean = 263.0 and std = 0.0 across 95,662 rows. What should you do?',
      options: [
        'Apply One-Hot Encoding to it',
        'Drop it because it is a zero-variance feature with no predictive power',
        'Use it as the target variable Y',
        'Standardize it with StandardScaler',
      ],
      correctIndex: 1,
      explanation: 'Constant features carry zero discriminatory power and would divide by zero during Z-score scaling.',
    },
    {
      id: 'da-qz3',
      topic: 'EDA & Outliers',
      question: 'A dataset has Q₁ = 27.5 and Q₃ = 41.0. Using the 1.5 × IQR rule, what is the upper outlier fence?',
      options: ['54.5', '61.25', '59.0', '68.5'],
      correctIndex: 1,
      explanation: 'IQR = 41.0 − 27.5 = 13.5; Upper Fence = 41.0 + 1.5(13.5) = 61.25.',
    },
    {
      id: 'da-qz4',
      topic: 'Correlation',
      question: 'A correlation matrix reports r = −0.92 between Fee_Balance and Attendance. This indicates:',
      options: [
        'Weak positive correlation',
        'No linear relationship',
        'Very strong negative linear relationship',
        'Fee balance definitely causes low attendance',
      ],
      correctIndex: 2,
      explanation: 'r = −0.92 is very close to −1 (very strong negative linear correlation), and correlation never proves causation.',
    },
    {
      id: 'da-qz5',
      topic: 'Hypothesis Testing',
      question: 'In a hypothesis test with α = 0.05, the p-value is 0.03. Which conclusion is strictly correct?',
      options: [
        'Fail to reject H₀',
        'Reject H₀; there is statistically significant evidence against H₀',
        'Reject H₀, which proves H₁ is 100% true',
        'Increase α to 0.10',
      ],
      correctIndex: 1,
      explanation: 'Since p (0.03) ≤ α (0.05), reject H₀ — without claiming 100% proof of H₁.',
    },
    {
      id: 'da-qz6',
      topic: 'Linear Regression',
      question: 'For ŷ = 45 + 10X, what is the residual for the actual observation (X = 3, Y = 70)?',
      options: ['+5', '−5', '0', '+75'],
      correctIndex: 1,
      explanation: 'ŷ = 45 + 10(3) = 75; residual e = Y − ŷ = 70 − 75 = −5.',
    },
    {
      id: 'da-qz7',
      topic: 'Classification',
      question: 'A spam filter yields TP = 80, FN = 20, FP = 10, TN = 90. What is its Recall?',
      options: ['85.0%', '88.9%', '80.0%', '90.0%'],
      correctIndex: 2,
      explanation: 'Recall = TP / (TP + FN) = 80 / (80 + 20) = 0.80 (80%).',
    },
    {
      id: 'da-qz8',
      topic: 'SQL',
      question: 'Which SQL clause filters groups AFTER aggregation with GROUP BY?',
      options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
      correctIndex: 2,
      explanation: 'WHERE filters rows pre-grouping; HAVING filters aggregated groups post-GROUP BY.',
    },
    {
      id: 'da-qz9',
      topic: 'K-Means',
      question: 'In K-Means clustering, what does the Elbow Method plot to help choose optimal K?',
      options: [
        'Accuracy vs Max Depth',
        'Within-Cluster Sum of Squares (Inertia) vs Number of Clusters K',
        'TPR vs FPR',
        'Residuals vs Fitted Values',
      ],
      correctIndex: 1,
      explanation: 'The Elbow Method plots kmeans.inertia_ (WCSS) against K and selects the bend where improvement flattens.',
    },
    {
      id: 'da-qz10',
      topic: 'Neural Networks',
      question: 'A neuron has x₁=1.0, x₂=3.0, w₁=0.5, w₂=2.0, bias b=1.0, and identity activation. What is ŷ?',
      options: ['6.5', '7.5', '8.0', '4.5'],
      correctIndex: 1,
      explanation: 'z = (0.5)(1.0) + (2.0)(3.0) + 1.0 = 7.5; identity activation gives ŷ = 7.5.',
    },
    {
      id: 'da-qz11',
      topic: 'Scikit-Learn',
      question: 'Why pass X = dataset[["Hours"]] (double brackets) to LinearRegression().fit(X, y)?',
      options: [
        'Double brackets automatically normalize the values',
        'Scikit-learn requires input features X to be a 2D array/DataFrame',
        'Single brackets drop NaN values',
        'Double brackets convert integers to strings',
      ],
      correctIndex: 1,
      explanation: 'Double brackets preserve the 2D shape (n_samples, n_features) required by scikit-learn estimators.',
    },
    {
      id: 'da-qz12',
      topic: 'Pandas',
      question: 'Which Pandas expression selects rows where favorite_color is green or red AND grade > 90?',
      options: [
        "students_df[students_df['favorite_color'] == 'green' or 'red' and students_df['grade'] > 90]",
        "students_df[(students_df['favorite_color'].isin(['green', 'red'])) & (students_df['grade'] > 90)]",
        "students_df.groupby('favorite_color') > 90",
        "students_df.loc['green':'red', 'grade' > 90]",
      ],
      correctIndex: 1,
      explanation: 'Pandas boolean indexing requires vectorized .isin() and bitwise & with parenthesized conditions.',
    },
  ],
};
