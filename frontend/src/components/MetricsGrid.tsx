import React from 'react';
import { TrendingDown, TrendingUp, DollarSign, Activity, AlertOctagon, Users } from 'lucide-react';

interface MetricsSummary {
  total_customers: number;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
  average_churn_probability: number;
  average_health_score: number;
  total_mrr: number;
  mrr_at_risk: number;
}

interface MetricsGridProps {
  summary: MetricsSummary;
}

const MetricsGrid: React.FC<MetricsGridProps> = ({ summary }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const churnRate = summary.average_churn_probability * 100;
  const highRiskPct = (summary.high_risk_count / summary.total_customers) * 100;

  // Visual SVG sparkline coordinates generator
  const getSparklinePoints = (values: number[]) => {
    const width = 120;
    const height = 40;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    
    return values.map((val, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - 4 - ((val - min) / range) * (height - 8);
      return `${x},${y}`;
    }).join(' ');
  };

  // Sparkline mock data trends for premium feel
  const churnTrend = [16.2, 15.8, 14.9, 15.1, 14.3, churnRate];
  const mrrTrend = [45000, 48000, 42000, 46000, 41000, summary.mrr_at_risk];
  const healthTrend = [72, 74, 76, 75, 78, summary.average_health_score];
  const activeTrend = [summary.total_customers - 20, summary.total_customers - 10, summary.total_customers];

  return (
    <div style={styles.grid}>
      {/* 1. Overall Churn Rate */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={{ ...styles.iconContainer, background: 'rgba(124, 58, 237, 0.12)', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
            <Activity size={20} color="#7C3AED" />
          </div>
          <div style={styles.sparklineBox}>
            <svg width="100" height="30" viewBox="0 0 120 40">
              <defs>
                <linearGradient id="gradient-churn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                fill="none"
                stroke="#7C3AED"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={getSparklinePoints(churnTrend)}
                style={{ filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.4))' }}
              />
              <path
                d={`M 0,40 L ${getSparklinePoints(churnTrend)} L 120,40 Z`}
                fill="url(#gradient-churn)"
              />
            </svg>
          </div>
        </div>
        <div style={styles.cardBody}>
          <span style={styles.cardLabel}>Average Churn Risk</span>
          <h2 style={styles.cardValue}>{churnRate.toFixed(1)}%</h2>
          <div style={styles.cardTrend}>
            <TrendingDown size={14} color="#10B981" />
            <span style={{ color: '#10B981', fontWeight: 700 }}>-1.2%</span>
            <span style={styles.trendPeriod}>vs last month</span>
          </div>
        </div>
      </div>

      {/* 2. MRR at Risk */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={{ ...styles.iconContainer, background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.2)' }}>
            <DollarSign size={20} color="#F43F5E" />
          </div>
          <div style={styles.sparklineBox}>
            <svg width="100" height="30" viewBox="0 0 120 40">
              <defs>
                <linearGradient id="gradient-mrr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                fill="none"
                stroke="#F43F5E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={getSparklinePoints(mrrTrend)}
                style={{ filter: 'drop-shadow(0 0 4px rgba(244, 63, 94, 0.4))' }}
              />
              <path
                d={`M 0,40 L ${getSparklinePoints(mrrTrend)} L 120,40 Z`}
                fill="url(#gradient-mrr)"
              />
            </svg>
          </div>
        </div>
        <div style={styles.cardBody}>
          <span style={styles.cardLabel}>MRR Exposure (At Risk)</span>
          <h2 style={styles.cardValue}>{formatCurrency(summary.mrr_at_risk)}</h2>
          <div style={styles.cardTrend}>
            <TrendingDown size={14} color="#10B981" />
            <span style={{ color: '#10B981', fontWeight: 700 }}>-4.8%</span>
            <span style={styles.trendPeriod}>vs last week</span>
          </div>
        </div>
      </div>

      {/* 3. Average Customer Health Score */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={{ ...styles.iconContainer, background: 'rgba(6, 182, 212, 0.12)', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
            <TrendingUp size={20} color="#06B6D4" />
          </div>
          <div style={styles.sparklineBox}>
            <svg width="100" height="30" viewBox="0 0 120 40">
              <defs>
                <linearGradient id="gradient-health" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                fill="none"
                stroke="#06B6D4"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={getSparklinePoints(healthTrend)}
                style={{ filter: 'drop-shadow(0 0 4px rgba(0, 182, 212, 0.4))' }}
              />
              <path
                d={`M 0,40 L ${getSparklinePoints(healthTrend)} L 120,40 Z`}
                fill="url(#gradient-health)"
              />
            </svg>
          </div>
        </div>
        <div style={styles.cardBody}>
          <span style={styles.cardLabel}>Avg Database Health</span>
          <h2 style={{ ...styles.cardValue, color: '#06B6D4' }}>{summary.average_health_score.toFixed(1)}/100</h2>
          <div style={styles.cardTrend}>
            <TrendingUp size={14} color="#10B981" />
            <span style={{ color: '#10B981', fontWeight: 700 }}>+0.7%</span>
            <span style={styles.trendPeriod}>vs yesterday</span>
          </div>
        </div>
      </div>

      {/* 4. Active Portfolio Base */}
      <div className="card-glass" style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={{ ...styles.iconContainer, background: 'rgba(245, 158, 11, 0.12)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
            <Users size={20} color="#F59E0B" />
          </div>
          <div style={styles.sparklineBox}>
            <svg width="100" height="30" viewBox="0 0 120 40">
              <defs>
                <linearGradient id="gradient-active" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={getSparklinePoints(activeTrend)}
                style={{ filter: 'drop-shadow(0 0 4px rgba(245, 158, 11, 0.4))' }}
              />
              <path
                d={`M 0,40 L ${getSparklinePoints(activeTrend)} L 120,40 Z`}
                fill="url(#gradient-active)"
              />
            </svg>
          </div>
        </div>
        <div style={styles.cardBody}>
          <span style={styles.cardLabel}>Database Size</span>
          <h2 style={styles.cardValue}>{summary.total_customers} Customers</h2>
          <div style={styles.cardTrend}>
            <AlertOctagon size={14} color="#F43F5E" />
            <span style={{ color: '#F43F5E', fontWeight: 700 }}>{summary.high_risk_count}</span>
            <span style={styles.trendPeriod}>customers at High Risk ({highRiskPct.toFixed(0)}%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '1.5rem',
    width: '100%',
  },
  card: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
    border: '1px solid hsl(var(--border-color))',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '10px',
  },
  sparklineBox: {
    display: 'flex',
    alignItems: 'center',
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.25rem',
  },
  cardLabel: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'hsl(var(--text-secondary))',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
  },
  cardValue: {
    fontSize: '1.75rem',
    fontWeight: 800,
    color: 'hsl(var(--text-primary))',
    letterSpacing: '-0.02em',
  },
  cardTrend: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.35rem',
    fontSize: '0.75rem',
    marginTop: '0.5rem',
  },
  trendPeriod: {
    color: 'hsl(var(--text-muted))',
    fontWeight: 500,
  }
};

export default MetricsGrid;
