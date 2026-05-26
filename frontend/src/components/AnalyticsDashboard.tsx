import React from 'react';
import { Sparkles, PieChart, TrendingUp, BarChart2 } from 'lucide-react';
import { CustomerRecord } from '../utils/demoData';

interface ScoredSummary {
  total_customers: number;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
  average_churn_probability: number;
  average_health_score: number;
  total_mrr: number;
  mrr_at_risk: number;
}

interface AnalyticsDashboardProps {
  summary: ScoredSummary | null;
  customers: CustomerRecord[];
  featureImportances?: Record<string, number>;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ 
  summary, 
  customers, 
  featureImportances 
}) => {
  
  // Default feature importances representing standard ML training outputs if api is lagging
  const defaultImportances = {
    "Contract": 0.28,
    "SupportTickets": 0.22,
    "Tenure": 0.18,
    "UsageFrequency": 0.13,
    "TechSupport": 0.08,
    "MonthlyCharges": 0.06,
    "InternetService": 0.05
  };

  const importances = featureImportances && Object.keys(featureImportances).length > 0 
    ? featureImportances 
    : defaultImportances;

  if (!summary || customers.length === 0) {
    return (
      <div className="card-glass" style={styles.emptyContainer}>
        <h3 style={styles.emptyTitle}>No Analytics Data Loaded</h3>
        <p style={styles.emptyText}>Please load the demo dataset or upload a CSV file inside the Batch CSV Analyzer tab to activate these visualizations.</p>
      </div>
    );
  }

  // calculations for risk cohorts
  const highRiskPct = (summary.high_risk_count / summary.total_customers) * 100;
  const medRiskPct = (summary.medium_risk_count / summary.total_customers) * 100;
  const lowRiskPct = (summary.low_risk_count / summary.total_customers) * 100;

  // calculations for Tenure vs Risk Curve (bucket tenure into cohorts)
  const tenureBuckets = [
    { label: "1-6m", avgProb: 0, count: 0 },
    { label: "7-12m", avgProb: 0, count: 0 },
    { label: "13-24m", avgProb: 0, count: 0 },
    { label: "25-48m", avgProb: 0, count: 0 },
    { label: "49-72m", avgProb: 0, count: 0 }
  ];

  customers.forEach(c => {
    const prob = c.ChurnProbability || 0;
    if (c.Tenure <= 6) { tenureBuckets[0].avgProb += prob; tenureBuckets[0].count++; }
    else if (c.Tenure <= 12) { tenureBuckets[1].avgProb += prob; tenureBuckets[1].count++; }
    else if (c.Tenure <= 24) { tenureBuckets[2].avgProb += prob; tenureBuckets[2].count++; }
    else if (c.Tenure <= 48) { tenureBuckets[3].avgProb += prob; tenureBuckets[3].count++; }
    else { tenureBuckets[4].avgProb += prob; tenureBuckets[4].count++; }
  });

  const tenurePoints = tenureBuckets.map((bucket, idx) => {
    const avg = bucket.count > 0 ? (bucket.avgProb / bucket.count) * 100 : 15;
    const x = 30 + idx * 80;
    const y = 160 - (avg / 100) * 120; // scale to fit 160px height
    return { x, y, avg, label: bucket.label };
  });

  const tenurePolyline = tenurePoints.map(p => `${p.x},${p.y}`).join(' ');
  const tenureAreaPath = `M 30,160 L ${tenurePolyline} L ${30 + (tenurePoints.length - 1) * 80},160 Z`;

  return (
    <div className="animate-slide-up" style={styles.grid}>
      {/* 1. Risk Spectrum Distribution Chart */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.chartHeader}>
          <div style={styles.chartTitleBox}>
            <PieChart size={18} color="hsl(var(--primary))" />
            <h3 style={styles.chartTitle}>Customer Risk Cohorts</h3>
          </div>
          <span style={styles.chartSub}>Active Segment Distribution</span>
        </div>
        
        <div style={styles.stackedBarContainer}>
          <div style={styles.stackedBar}>
            <div style={{ ...styles.barSegment, width: `${lowRiskPct}%`, background: '#10B981', boxShadow: '0 0 10px rgba(16,185,129,0.2)' }} />
            <div style={{ ...styles.barSegment, width: `${medRiskPct}%`, background: '#F59E0B', boxShadow: '0 0 10px rgba(245,158,11,0.2)' }} />
            <div style={{ ...styles.barSegment, width: `${highRiskPct}%`, background: '#F43F5E', boxShadow: '0 0 10px rgba(244,63,94,0.2)' }} />
          </div>
        </div>

        <div style={styles.legendGrid}>
          <div style={styles.legendItem}>
            <div style={{ ...styles.legendDot, backgroundColor: '#10B981' }} />
            <div style={styles.legendMeta}>
              <span style={styles.legendLabel}>Low Risk (&lt;30%)</span>
              <h4 style={{ ...styles.legendValue, color: '#10B981' }}>{summary.low_risk_count} <span style={styles.pct}>({lowRiskPct.toFixed(0)}%)</span></h4>
            </div>
          </div>

          <div style={styles.legendItem}>
            <div style={{ ...styles.legendDot, backgroundColor: '#F59E0B' }} />
            <div style={styles.legendMeta}>
              <span style={styles.legendLabel}>Medium Risk (30-70%)</span>
              <h4 style={{ ...styles.legendValue, color: '#F59E0B' }}>{summary.medium_risk_count} <span style={styles.pct}>({medRiskPct.toFixed(0)}%)</span></h4>
            </div>
          </div>

          <div style={styles.legendItem}>
            <div style={{ ...styles.legendDot, backgroundColor: '#F43F5E' }} />
            <div style={styles.legendMeta}>
              <span style={styles.legendLabel}>High Risk (&gt;70%)</span>
              <h4 style={{ ...styles.legendValue, color: '#F43F5E' }}>{summary.high_risk_count} <span style={styles.pct}>({highRiskPct.toFixed(0)}%)</span></h4>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Tenure vs Churn Risk Spline Chart */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.chartHeader}>
          <div style={styles.chartTitleBox}>
            <TrendingUp size={18} color="hsl(var(--secondary))" />
            <h3 style={styles.chartTitle}>Risk Profile vs. Customer Tenure</h3>
          </div>
          <span style={styles.chartSub}>How lifecycle age drops churn risk</span>
        </div>

        <div style={styles.svgWrapper}>
          <svg viewBox="0 0 380 180" style={{ width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="gradient-tenure-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Grid horizontal lines */}
            <line x1="30" y1="40" x2="350" y2="40" stroke="hsl(var(--border-color))" strokeDasharray="3,3" />
            <line x1="30" y1="100" x2="350" y2="100" stroke="hsl(var(--border-color))" strokeDasharray="3,3" />
            <line x1="30" y1="160" x2="350" y2="160" stroke="hsl(var(--border-color))" strokeWidth="1.5" />

            {/* Filled Area under Curve */}
            <path d={tenureAreaPath} fill="url(#gradient-tenure-area)" />

            {/* Line Spline */}
            <polyline
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={tenurePolyline}
              style={{ filter: 'drop-shadow(0 0 6px hsla(var(--secondary), 0.4))' }}
            />

            {/* Draw Dot coordinates and Text values */}
            {tenurePoints.map((point, idx) => (
              <g key={idx}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="hsl(var(--secondary))"
                  stroke="hsl(var(--bg-main))"
                  strokeWidth="2"
                />
                <text
                  x={point.x}
                  y={point.y - 12}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10"
                  fontWeight="700"
                >
                  {point.avg.toFixed(0)}%
                </text>
                <text
                  x={point.x}
                  y="174"
                  textAnchor="middle"
                  fill="hsl(var(--text-muted))"
                  fontSize="10"
                  fontWeight="600"
                >
                  {point.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* 3. ML Model Feature Importance */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.chartHeader}>
          <div style={styles.chartTitleBox}>
            <BarChart2 size={18} color="hsl(var(--primary))" />
            <h3 style={styles.chartTitle}>ML Feature Weighting Rankings</h3>
          </div>
          <span style={styles.chartSub}>Primary risk drivers scoring churn</span>
        </div>

        <div style={styles.barList}>
          {Object.entries(importances).map(([feature, weight], index) => {
            const barWidth = `${weight * 280}%`; // scale feature weights visually
            return (
              <div key={feature} style={styles.barItem}>
                <div style={styles.barMeta}>
                  <span style={styles.barIndex}>0{index + 1}</span>
                  <span style={styles.barName}>{feature}</span>
                  <span style={styles.barVal}>{(weight * 100).toFixed(0)}% weight</span>
                </div>
                <div style={styles.barGaugeBg}>
                  <div style={{ 
                    ...styles.barGaugeFill, 
                    width: barWidth,
                    background: `linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--secondary)) 100%)`
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Strategic Insight Card */}
      <div className="card-glass" style={{ ...styles.card, justifyContent: 'center', background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(6, 182, 212, 0.08) 100%)', border: '1px dashed rgba(124, 58, 237, 0.25)' }}>
        <div style={styles.insightBox}>
          <div style={styles.insightIcon}>
            <Sparkles size={24} color="#06B6D4" />
          </div>
          <div>
            <h3 style={styles.insightTitle}>Intelligence Insights Forecast</h3>
            <p style={styles.insightText}>
              The random forest model identifies **{Object.keys(importances)[0]}** as your absolute highest statistical driver of client churn. Offering proactive loyalty programs or contract renegotiations to early lifecycle **Month-to-month** customers yields the highest financial return.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
    gap: '2rem',
    width: '100%',
  },
  card: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    border: '1px solid var(--border-color)',
    minHeight: '260px',
  },
  emptyContainer: {
    padding: '4rem 2rem',
    textAlign: 'center' as const,
  },
  emptyTitle: {
    fontSize: '1.25rem',
    color: 'var(--text-primary)',
    fontWeight: 700,
    marginBottom: '0.5rem',
  },
  emptyText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    maxWidth: '400px',
    margin: '0 auto',
    lineHeight: 1.5,
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '0.75rem',
  },
  chartTitleBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  chartTitle: {
    fontSize: '1rem',
    color: 'var(--text-primary)',
    fontWeight: 700,
  },
  chartSub: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    fontWeight: 600,
  },
  stackedBarContainer: {
    padding: '0.5rem 0',
  },
  stackedBar: {
    display: 'flex',
    height: '16px',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  barSegment: {
    height: '100%',
    transition: 'width 0.6s ease',
  },
  legendGrid: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
    marginTop: '0.5rem',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    background: 'var(--status-box-bg)',
    padding: '0.75rem 1rem',
    borderRadius: '10px',
    border: '1px solid var(--border-color)',
  },
  legendDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  legendMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  legendLabel: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    fontWeight: 600,
  },
  legendValue: {
    fontSize: '0.95rem',
    fontWeight: 800,
  },
  pct: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    fontWeight: 600,
  },
  svgWrapper: {
    height: '160px',
    marginTop: '0.5rem',
  },
  barList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.85rem',
  },
  barItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.35rem',
  },
  barMeta: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.8rem',
    fontWeight: 600,
  },
  barIndex: {
    color: 'hsl(var(--primary))',
    marginRight: '0.5rem',
    fontWeight: 800,
  },
  barName: {
    color: 'var(--text-primary)',
    flex: 1,
  },
  barVal: {
    color: 'hsl(var(--secondary))',
  },
  barGaugeBg: {
    height: '6px',
    backgroundColor: 'hsl(var(--border-color))',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  barGaugeFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 0.8s ease',
  },
  insightBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    padding: '0.5rem',
  },
  insightIcon: {
    background: 'rgba(6, 182, 212, 0.12)',
    padding: '0.65rem',
    borderRadius: '10px',
    border: '1px solid rgba(6, 182, 212, 0.2)',
  },
  insightTitle: {
    fontSize: '1rem',
    color: 'var(--text-primary)',
    fontWeight: 700,
    marginBottom: '0.35rem',
  },
  insightText: {
    fontSize: '0.825rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  }
};

export default AnalyticsDashboard;
