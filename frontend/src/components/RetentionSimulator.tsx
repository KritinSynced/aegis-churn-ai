import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { SimulationResult } from '../utils/demoData';

interface RetentionSimulatorProps {
  onSimulate: (config: { upgrade_support: boolean; apply_discount: boolean; cs_outreach: boolean }) => Promise<SimulationResult>;
  summaryLoaded: boolean;
}

const RetentionSimulator: React.FC<RetentionSimulatorProps> = ({ onSimulate, summaryLoaded }) => {
  // Simulator Strategy Toggles
  const [config, setConfig] = useState({
    upgrade_support: false,
    apply_discount: false,
    cs_outreach: false,
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SimulationResult | null>(null);

  const triggerSimulation = async (newConfig = config) => {
    if (!summaryLoaded) return;
    setLoading(true);
    try {
      const res = await onSimulate(newConfig);
      setResults(res);
    } catch (err) {
      console.error("Simulation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // Run simulation initially and when config toggles
  useEffect(() => {
    if (summaryLoaded) {
      triggerSimulation(config);
    }
  }, [summaryLoaded]);

  const handleToggle = (key: 'upgrade_support' | 'apply_discount' | 'cs_outreach') => {
    const updated = { ...config, [key]: !config[key] };
    setConfig(updated);
    triggerSimulation(updated);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  if (!summaryLoaded) {
    return (
      <div className="card-glass" style={styles.emptyContainer}>
        <h3 style={styles.emptyTitle}>Simulation Sandbox Locked</h3>
        <p style={styles.emptyText}>Please load the demo dataset or upload a CSV file inside the Batch CSV Analyzer tab to activate this real-time simulator.</p>
      </div>
    );
  }

  return (
    <div className="animate-slide-up" style={styles.container}>
      
      {/* 1. Policy Switches Column */}
      <div className="card-glass" style={styles.controlsCard}>
        <div style={styles.cardHeader}>
          <h2 style={styles.title}>Playbook Planner Strategy Switches</h2>
          <span style={styles.subtitle}>Toggle company-wide customer policies to model risk drop</span>
        </div>

        <div style={styles.strategyList}>
          {/* Strategy A */}
          <div 
            onClick={() => handleToggle('upgrade_support')}
            style={{
              ...styles.strategyItem,
              borderColor: config.upgrade_support ? 'hsl(var(--primary))' : 'hsl(var(--border-color))',
              background: config.upgrade_support ? 'hsla(var(--primary), 0.08)' : 'var(--status-box-bg)'
            }}
          >
            <div style={styles.toggleRow}>
              <div style={styles.strategyMeta}>
                <h4 style={styles.strategyTitle}>Premium Technical Assistance Upgrade</h4>
                <p style={styles.strategyDesc}>
                  Automatically enroll all customers with 3+ support tickets in Premium Technical Support.
                </p>
              </div>
              <div style={{
                ...styles.switch,
                backgroundColor: config.upgrade_support ? 'hsl(var(--primary))' : 'hsl(var(--border-color))'
              }}>
                <div style={{
                  ...styles.switchThumb,
                  transform: config.upgrade_support ? 'translateX(20px)' : 'translateX(0px)'
                }} />
              </div>
            </div>
            <div style={styles.costEstimate}>
              <span style={styles.costBadge}>Deployment Cost: ₹15 / customer</span>
              <span style={styles.impactBadge}>Targeted Factor: Support Tickets (-2)</span>
            </div>
          </div>

          {/* Strategy B */}
          <div 
            onClick={() => handleToggle('apply_discount')}
            style={{
              ...styles.strategyItem,
              borderColor: config.apply_discount ? 'hsl(var(--primary))' : 'hsl(var(--border-color))',
              background: config.apply_discount ? 'hsla(var(--primary), 0.08)' : 'var(--status-box-bg)'
            }}
          >
            <div style={styles.toggleRow}>
              <div style={styles.strategyMeta}>
                <h4 style={styles.strategyTitle}>Loyalty Transition Discounts</h4>
                <p style={styles.strategyDesc}>
                  Offer a 15% discount to Month-to-Month customers with support tickets to transition to 1-Year contracts.
                </p>
              </div>
              <div style={{
                ...styles.switch,
                backgroundColor: config.apply_discount ? 'hsl(var(--primary))' : 'hsl(var(--border-color))'
              }}>
                <div style={{
                  ...styles.switchThumb,
                  transform: config.apply_discount ? 'translateX(20px)' : 'translateX(0px)'
                }} />
              </div>
            </div>
            <div style={styles.costEstimate}>
              <span style={styles.costBadge}>Deployment Cost: 15% of MRR</span>
              <span style={styles.impactBadge}>Targeted Factor: Contract Transition</span>
            </div>
          </div>

          {/* Strategy C */}
          <div 
            onClick={() => handleToggle('cs_outreach')}
            style={{
              ...styles.strategyItem,
              borderColor: config.cs_outreach ? 'hsl(var(--primary))' : 'hsl(var(--border-color))',
              background: config.cs_outreach ? 'hsla(var(--primary), 0.08)' : 'var(--status-box-bg)'
            }}
          >
            <div style={styles.toggleRow}>
              <div style={styles.strategyMeta}>
                <h4 style={styles.strategyTitle}>Customer Success Proactive Outreach</h4>
                <p style={styles.strategyDesc}>
                  Trigger manual check-ins by senior customer success agents for all medium and high-risk accounts.
                </p>
              </div>
              <div style={{
                ...styles.switch,
                backgroundColor: config.cs_outreach ? 'hsl(var(--primary))' : 'hsl(var(--border-color))'
              }}>
                <div style={{
                  ...styles.switchThumb,
                  transform: config.cs_outreach ? 'translateX(20px)' : 'translateX(0px)'
                }} />
              </div>
            </div>
            <div style={styles.costEstimate}>
              <span style={styles.costBadge}>Deployment Cost: ₹10 / CS Hour</span>
              <span style={styles.impactBadge}>Targeted Factor: Usage Engagement (+Daily)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Simulation Results Column */}
      <div style={styles.resultsCol}>
        {loading && (
          <div className="card-glass" style={styles.loadingBox}>
            <div style={styles.spinner}></div>
            <span style={styles.loadingText}>Simulating ML outcomes...</span>
          </div>
        )}

        {!loading && results && (
          <div className="animate-fade-in" style={styles.resultsGrid}>
            
            {/* Financial Ledger (ROI) */}
            <div className="card-glass" style={{ ...styles.roiCard, background: 'linear-gradient(135deg, hsla(var(--color-low-risk), 0.12) 0%, var(--card-bg-glass) 100%)', borderColor: 'hsl(var(--color-low-risk))' }}>
              <h3 style={styles.sectionTitle}>Campaign Financial Blueprint (ROI)</h3>
              
              <div style={styles.financialRow}>
                <div style={styles.financialTile}>
                  <span style={styles.finLabel}>MRR Revenue Saved</span>
                  <h3 style={{ ...styles.finValue, color: '#10B981' }}>+{formatCurrency(results.financials.mrr_saved)}</h3>
                </div>
                <div style={styles.financialTile}>
                  <span style={styles.finLabel}>Deployment Cost</span>
                  <h3 style={{ ...styles.finValue, color: '#F43F5E' }}>{formatCurrency(results.financials.implementation_cost)}</h3>
                </div>
                <div style={styles.financialTile}>
                  <span style={styles.finLabel}>Net Retention Gain</span>
                  <h3 style={{ 
                    ...styles.finValue, 
                    color: results.financials.net_roi >= 0 ? '#06B6D4' : '#F43F5E' 
                  }}>
                    {results.financials.net_roi >= 0 ? '+' : ''}
                    {formatCurrency(results.financials.net_roi)}
                  </h3>
                </div>
              </div>

              {results.financials.implementation_cost > 0 && (
                <div style={styles.roiBanner}>
                  <CheckCircle size={16} color="#10B981" />
                  <span>
                    Campaign yields a **{results.financials.roi_ratio}% ROI** forecast. Every ₹1.00 deployed recovers **₹${(results.financials.mrr_saved / (results.financials.implementation_cost || 1)).toFixed(2)}** in otherwise lost MRR.
                  </span>
                </div>
              )}
            </div>

            {/* Comparison Metrics */}
            <div className="card-glass" style={styles.comparisonCard}>
              <h3 style={styles.sectionTitle}>Outcome Risk Comparison</h3>
              
              <div style={styles.compList}>
                {/* Metric 1 */}
                <div style={styles.compItem}>
                  <span style={styles.compLabel}>Average Churn Risk Rate</span>
                  <div style={styles.compValueRow}>
                    <span style={styles.valBefore}>{(results.before.average_churn_probability * 100).toFixed(1)}%</span>
                    <ArrowRight size={14} color="#64748B" />
                    <span style={{ ...styles.valAfter, color: '#10B981' }}>{(results.after.average_churn_probability * 100).toFixed(1)}%</span>
                  </div>
                </div>

                {/* Metric 2 */}
                <div style={styles.compItem}>
                  <span style={styles.compLabel}>Total MRR at Risk</span>
                  <div style={styles.compValueRow}>
                    <span style={styles.valBefore}>{formatCurrency(results.before.mrr_at_risk)}</span>
                    <ArrowRight size={14} color="#64748B" />
                    <span style={{ ...styles.valAfter, color: '#10B981' }}>{formatCurrency(results.after.mrr_at_risk)}</span>
                  </div>
                </div>

                {/* Metric 3 */}
                <div style={styles.compItem}>
                  <span style={styles.compLabel}>High Risk Accounts</span>
                  <div style={styles.compValueRow}>
                    <span style={styles.valBefore}>{results.before.high_risk_count}</span>
                    <ArrowRight size={14} color="#64748B" />
                    <span style={{ ...styles.valAfter, color: '#10B981' }}>{results.after.high_risk_count}</span>
                  </div>
                </div>

                {/* Metric 4 */}
                <div style={styles.compItem}>
                  <span style={styles.compLabel}>Medium Risk Accounts</span>
                  <div style={styles.compValueRow}>
                    <span style={styles.valBefore}>{results.before.medium_risk_count}</span>
                    <ArrowRight size={14} color="#64748B" />
                    <span style={{ ...styles.valAfter, color: '#10B981' }}>{results.after.medium_risk_count}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
};

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1fr',
    gap: '2rem',
    width: '100%',
  },
  controlsCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
  },
  cardHeader: {
    borderBottom: '1px solid hsl(var(--border-color))',
    paddingBottom: '1rem',
  },
  title: {
    fontSize: '1.25rem',
    color: 'hsl(var(--text-primary))',
    fontWeight: 700,
  },
  subtitle: {
    fontSize: '0.8rem',
    color: 'hsl(var(--text-secondary))',
    marginTop: '0.2rem',
    display: 'block',
  },
  strategyList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
  },
  strategyItem: {
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '12px',
    padding: '1.25rem',
    cursor: 'pointer',
    transition: '0.2s ease',
  },
  toggleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '1rem',
  },
  strategyMeta: {
    flex: 1,
  },
  strategyTitle: {
    fontSize: '0.925rem',
    color: 'hsl(var(--text-primary))',
    fontWeight: 700,
    marginBottom: '0.25rem',
  },
  strategyDesc: {
    fontSize: '0.775rem',
    color: 'hsl(var(--text-secondary))',
    lineHeight: '1.4',
  },
  switch: {
    width: '44px',
    height: '24px',
    borderRadius: '12px',
    padding: '2px',
    transition: 'background-color 0.2s ease',
  },
  switchThumb: {
    width: '20px',
    height: '20px',
    backgroundColor: '#F8FAFC',
    borderRadius: '50%',
    transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  costEstimate: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '0.85rem',
    paddingTop: '0.75rem',
    borderTop: '1px dashed hsl(var(--border-color))',
  },
  costBadge: {
    fontSize: '0.7rem',
    fontWeight: 700,
    color: 'hsl(var(--text-muted))',
    textTransform: 'uppercase' as const,
  },
  impactBadge: {
    fontSize: '0.7rem',
    fontWeight: 700,
    color: 'hsl(var(--primary))',
    textTransform: 'uppercase' as const,
  },
  resultsCol: {
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100%',
  },
  loadingBox: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6rem 2rem',
    gap: '1.5rem',
    height: '100%',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid rgba(124,58,237,0.1)',
    borderTop: '3px solid hsl(var(--primary))',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    fontSize: '0.85rem',
    color: 'hsl(var(--text-secondary))',
  },
  resultsGrid: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
  },
  roiCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
  },
  sectionTitle: {
    fontSize: '0.95rem',
    fontWeight: 800,
    color: 'hsl(var(--text-secondary))',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    borderBottom: '1px solid hsl(var(--border-color))',
    paddingBottom: '0.5rem',
  },
  financialRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  financialTile: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.25rem',
  },
  finLabel: {
    fontSize: '0.75rem',
    color: 'hsl(var(--text-muted))',
    fontWeight: 600,
  },
  finValue: {
    fontSize: '1.5rem',
    fontWeight: 800,
    letterSpacing: '-0.02em',
  },
  roiBanner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.6rem',
    background: 'hsla(var(--color-low-risk), 0.05)',
    border: '1px solid hsla(var(--color-low-risk), 0.15)',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    fontSize: '0.775rem',
    color: 'hsl(var(--text-primary))',
    lineHeight: '1.4',
  },
  comparisonCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
    border: '1px solid hsl(var(--border-color))',
  },
  compList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  },
  compItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '10px',
  },
  compLabel: {
    fontSize: '0.825rem',
    color: 'hsl(var(--text-secondary))',
    fontWeight: 600,
  },
  compValueRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  valBefore: {
    fontSize: '0.9rem',
    color: 'hsl(var(--text-muted))',
    textDecoration: 'line-through' as const,
    fontWeight: 700,
  },
  valAfter: {
    fontSize: '1rem',
    fontWeight: 800,
  },
  emptyContainer: {
    padding: '4rem 2rem',
    textAlign: 'center' as const,
  },
  emptyTitle: {
    fontSize: '1.25rem',
    color: 'hsl(var(--text-primary))',
    fontWeight: 700,
    marginBottom: '0.5rem',
  },
  emptyText: {
    fontSize: '0.85rem',
    color: 'hsl(var(--text-muted))',
    maxWidth: '400px',
    margin: '0 auto',
    lineHeight: 1.5,
  }
};

export default RetentionSimulator;
