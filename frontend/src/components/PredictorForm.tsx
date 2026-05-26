import React, { useState } from 'react';
import { 
  User, 
  ChevronRight, 
  Info, 
  Zap, 
  AlertTriangle,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { PredictionResult } from '../utils/demoData';

interface PredictorFormProps {
  onPredict: (data: any) => Promise<PredictionResult>;
}

const PredictorForm: React.FC<PredictorFormProps> = ({ onPredict }) => {
  // Input fields initial state
  const [formData, setFormData] = useState({
    Gender: 'Female',
    SeniorCitizen: 0,
    Partner: 'Yes',
    Dependents: 'No',
    Tenure: 12,
    PhoneService: 'Yes',
    MultipleLines: 'No',
    InternetService: 'Fiber optic',
    OnlineSecurity: 'No',
    OnlineBackup: 'Yes',
    DeviceProtection: 'No',
    TechSupport: 'No',
    StreamingTV: 'No',
    StreamingMovies: 'No',
    Contract: 'Month-to-month',
    PaperlessBilling: 'Yes',
    PaymentMethod: 'Electronic check',
    MonthlyCharges: 79.90,
    TotalCharges: 958.80,
    SupportTickets: 3,
    UsageFrequency: 'Weekly'
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Parse numeric fields properly
    let parsedValue: any = value;
    if (name === 'Tenure' || name === 'SupportTickets' || name === 'SeniorCitizen') {
      parsedValue = parseInt(value, 10);
    } else if (name === 'MonthlyCharges' || name === 'TotalCharges') {
      parsedValue = parseFloat(value);
    }
    
    const updatedForm = { ...formData, [name]: parsedValue };
    
    // Automatically update TotalCharges if tenure or monthly charge changes
    if (name === 'Tenure' || name === 'MonthlyCharges') {
      updatedForm.TotalCharges = Math.round(updatedForm.Tenure * updatedForm.MonthlyCharges * 100) / 100;
    }
    
    setFormData(updatedForm);
  };

  const handleReset = () => {
    setFormData({
      Gender: 'Female',
      SeniorCitizen: 0,
      Partner: 'Yes',
      Dependents: 'No',
      Tenure: 12,
      PhoneService: 'Yes',
      MultipleLines: 'No',
      InternetService: 'Fiber optic',
      OnlineSecurity: 'No',
      OnlineBackup: 'Yes',
      DeviceProtection: 'No',
      TechSupport: 'No',
      StreamingTV: 'No',
      StreamingMovies: 'No',
      Contract: 'Month-to-month',
      PaperlessBilling: 'Yes',
      PaymentMethod: 'Electronic check',
      MonthlyCharges: 79.90,
      TotalCharges: 958.80,
      SupportTickets: 3,
      UsageFrequency: 'Weekly'
    });
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Highly engaging multi-step machine learning loading simulation
    const steps = [
      'Extracting customer attributes...',
      'Scaling numeric variables via StandardScaler...',
      'One-hot encoding categorical features...',
      'Loading Random Forest Pipeline (max_depth=10)...',
      'Running model probability estimations...',
      'Complete!'
    ];
    
    for (let i = 0; i < steps.length; i++) {
      setLoadingStep(steps[i]);
      await new Promise(resolve => setTimeout(resolve, i === 4 ? 400 : 250));
    }
    
    try {
      const res = await onPredict(formData);
      setResult(res);
    } catch (error) {
      console.error("Prediction failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // SVG Radial Gauge Calculations
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  
  const getRiskColor = (prob: number) => {
    if (prob >= 0.70) return '#F43F5E'; // Ruby High Risk
    if (prob >= 0.30) return '#F59E0B'; // Orange Medium Risk
    return '#10B981'; // Emerald Low Risk
  };

  const getRiskGlow = (prob: number) => {
    const color = getRiskColor(prob);
    return `drop-shadow(0 0 8px ${color})`;
  };

  const strokeDashoffset = result 
    ? circumference - (result.churn_probability * circumference) 
    : circumference;

  return (
    <div className="animate-slide-up" style={styles.container}>
      {/* Input Form Column */}
      <form onSubmit={handleSubmit} className="card-glass" style={styles.formCard}>
        <div style={styles.cardHeader}>
          <h2 style={styles.title}>Customer Profile Settings</h2>
          <span style={styles.subtitle}>Enter individual attributes to score churn threat</span>
        </div>

        <div style={styles.sectionDivider}>Core Engagement Metrics</div>
        
        <div style={styles.formRow}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Tenure (Months)</label>
            <input
              type="number"
              name="Tenure"
              min="1"
              max="72"
              value={formData.Tenure}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Support Tickets (30d)</label>
            <input
              type="number"
              name="SupportTickets"
              min="0"
              max="15"
              value={formData.SupportTickets}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        <div style={styles.formRow}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Monthly Charge (₹)</label>
            <input
              type="number"
              name="MonthlyCharges"
              step="0.01"
              min="15"
              max="150"
              value={formData.MonthlyCharges}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Usage Frequency</label>
            <select
              name="UsageFrequency"
              value={formData.UsageFrequency}
              onChange={handleChange}
              className="form-select"
            >
              <option value="Daily">Daily Active</option>
              <option value="Weekly">Weekly Active</option>
              <option value="Monthly">Monthly Active</option>
              <option value="Rarely">Rarely Active</option>
            </select>
          </div>
        </div>

        <div style={styles.sectionDivider}>Contract & Subscriptions</div>

        <div style={styles.formRow}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Contract Type</label>
            <select name="Contract" value={formData.Contract} onChange={handleChange} className="form-select">
              <option value="Month-to-month">Month-to-month</option>
              <option value="One year">One Year Fixed</option>
              <option value="Two year">Two Year Fixed</option>
            </select>
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Internet Service</label>
            <select name="InternetService" value={formData.InternetService} onChange={handleChange} className="form-select">
              <option value="Fiber optic">Fiber Optic Broadband</option>
              <option value="DSL">DSL Connection</option>
              <option value="No">No Internet Service</option>
            </select>
          </div>
        </div>

        <div style={styles.formRow}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Premium Tech Support</label>
            <select name="TechSupport" value={formData.TechSupport} onChange={handleChange} className="form-select">
              <option value="No">Not Subscribed</option>
              <option value="Yes">Subscribed</option>
              <option value="No internet service">No Internet Service</option>
            </select>
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Online Security Plan</label>
            <select name="OnlineSecurity" value={formData.OnlineSecurity} onChange={handleChange} className="form-select">
              <option value="No">Not Subscribed</option>
              <option value="Yes">Subscribed</option>
              <option value="No internet service">No Internet Service</option>
            </select>
          </div>
        </div>

        <div style={styles.sectionDivider}>Demographics & Billing</div>

        <div style={styles.formRow}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Senior Citizen Status</label>
            <select name="SeniorCitizen" value={formData.SeniorCitizen} onChange={handleChange} className="form-select">
              <option value="0">No (Under 65)</option>
              <option value="1">Yes (65+)</option>
            </select>
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Payment Method</label>
            <select name="PaymentMethod" value={formData.PaymentMethod} onChange={handleChange} className="form-select">
              <option value="Electronic check">Electronic Check</option>
              <option value="Mailed check">Mailed Check</option>
              <option value="Bank transfer (automatic)">Bank Transfer (Auto)</option>
              <option value="Credit card (automatic)">Credit Card (Auto)</option>
            </select>
          </div>
        </div>

        <div style={styles.formActions}>
          <button type="button" onClick={handleReset} style={styles.resetBtn} className="btn btn-secondary">
            <RotateCcw size={16} />
            <span>Reset Fields</span>
          </button>
          
          <button type="submit" disabled={loading} style={styles.predictBtn} className="btn btn-primary">
            <Sparkles size={16} />
            <span>{loading ? 'Evaluating Model...' : 'Calculate Churn Probability'}</span>
          </button>
        </div>
      </form>

      {/* Results Column */}
      <div style={styles.resultCol}>
        {loading && (
          <div className="card-glass animate-fade-in" style={styles.loadingCard}>
            <div style={styles.spinner}></div>
            <h3 style={styles.loadingTitle}>RUNNING MACHINE LEARNING MODEL</h3>
            <span style={styles.loadingSubtitle}>{loadingStep}</span>
          </div>
        )}

        {!loading && !result && (
          <div className="card-glass" style={styles.emptyCard}>
            <User size={48} color="#1E293B" style={styles.emptyIcon} />
            <h3 style={styles.emptyTitle}>Inference Engine Idle</h3>
            <p style={styles.emptyText}>
              Input customer variables in the left panel and trigger prediction. The system will compute real-time probabilities, identify risk anchors, and outline retention strategies.
            </p>
            <div style={styles.emptyTip}>
              <Info size={16} color="#06B6D4" />
              <span>Model is built using a Scikit-Learn Random Forest pipeline.</span>
            </div>
          </div>
        )}

        {!loading && result && (
          <div className="card-glass animate-fade-in" style={styles.resultCard}>
            <div style={styles.resultHeader}>
              <h2 style={styles.title}>Model Scorecard</h2>
              <span style={styles.badgeLabel}>
                Risk tier: 
                <span className={`badge badge-${result.risk_level.toLowerCase()}`} style={{ marginLeft: '0.4rem' }}>
                  {result.risk_level}
                </span>
              </span>
            </div>

            {/* Radial Gauge */}
            <div className="radial-gauge-container" style={{ margin: '1.5rem auto' }}>
              <svg width="200" height="200" style={styles.gaugeSvg}>
                <circle
                  className="gauge-bg"
                  cx="100"
                  cy="100"
                  r={radius}
                />
                <circle
                  className="gauge-bar"
                  cx="100"
                  cy="100"
                  r={radius}
                  stroke={getRiskColor(result.churn_probability)}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ filter: getRiskGlow(result.churn_probability) }}
                />
              </svg>
              <div className="gauge-text">
                <span className="gauge-value">{(result.churn_probability * 100).toFixed(0)}%</span>
                <span className="gauge-label">CHURN RISK</span>
              </div>
            </div>

            {/* Feature Drivers */}
            <div style={styles.metricsBox}>
              <h3 style={styles.panelTitle}>Contributing Risk Factors</h3>
              <div style={styles.driversList}>
                {result.risk_drivers.map((drv, idx) => {
                  const isPositive = drv.impact.includes('positive');
                  return (
                    <div key={idx} style={styles.driverItem}>
                      <div style={styles.driverHeader}>
                        {isPositive ? (
                          <AlertTriangle size={16} color="#F43F5E" />
                        ) : (
                          <Zap size={16} color="#10B981" />
                        )}
                        <span style={{ 
                          ...styles.driverName, 
                          color: isPositive ? 'hsl(var(--color-high-risk))' : 'hsl(var(--color-low-risk))' 
                        }}>{drv.factor}</span>
                        <span style={{ 
                          ...styles.driverImpact, 
                          color: isPositive ? 'hsl(var(--color-high-risk))' : 'hsl(var(--color-low-risk))',
                          background: isPositive ? 'hsla(var(--color-high-risk), 0.1)' : 'hsla(var(--color-low-risk), 0.1)'
                        }}>{isPositive ? 'RISK AMPLIFIER' : 'STABILITY ANCHOR'}</span>
                      </div>
                      <p style={styles.driverDesc}>{drv.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Playbooks */}
            <div style={styles.metricsBox}>
              <h3 style={styles.panelTitle}>Strategic Retention Directives</h3>
              <div style={styles.recList}>
                {result.recommendations.map((rec, idx) => (
                  <div key={idx} style={styles.recCard}>
                    <div style={styles.recCardHeader}>
                      <span style={{
                        ...styles.recPriority,
                        background: rec.priority === 'Critical' ? 'hsla(var(--color-high-risk), 0.12)' : 'hsla(var(--color-med-risk), 0.12)',
                        color: rec.priority === 'Critical' ? 'hsl(var(--color-high-risk))' : 'hsl(var(--color-med-risk))',
                        border: rec.priority === 'Critical' ? '1px solid hsla(var(--color-high-risk), 0.2)' : '1px solid hsla(var(--color-med-risk), 0.2)'
                      }}>{rec.priority} Priority</span>
                      <h4 style={styles.recTitle}>{rec.title}</h4>
                    </div>
                    <p style={styles.recAction}><ChevronRight size={14} color="#7C3AED" style={{ marginRight: '0.25rem', display: 'inline' }} />{rec.action}</p>
                    <div style={styles.recImpactBox}>
                      <span style={styles.recImpactLabel}>PROJECTED IMPACT</span>
                      <p style={styles.recImpactText}>{rec.impact}</p>
                    </div>
                  </div>
                ))}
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
    gridTemplateColumns: '1.2fr 1fr',
    gap: '2rem',
    width: '100%',
  },
  formCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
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
  sectionDivider: {
    fontSize: '0.75rem',
    fontWeight: 800,
    color: 'hsl(var(--primary))',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    marginTop: '0.5rem',
    paddingBottom: '0.25rem',
    borderBottom: '1px solid hsla(var(--primary), 0.15)',
  },
  formRow: {
    display: 'flex',
    gap: '1.25rem',
  },
  formActions: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  resetBtn: {
    flex: 1,
  },
  predictBtn: {
    flex: 2,
  },
  resultCol: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  emptyCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    textAlign: 'center' as const,
    gap: '1rem',
    height: '100%',
  },
  emptyIcon: {
    opacity: 0.15,
  },
  emptyTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'hsl(var(--text-secondary))',
  },
  emptyText: {
    fontSize: '0.85rem',
    color: 'hsl(var(--text-muted))',
    maxWidth: '360px',
    lineHeight: '1.5',
  },
  emptyTip: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(6, 182, 212, 0.05)',
    border: '1px solid rgba(6, 182, 212, 0.1)',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    fontSize: '0.75rem',
    color: 'hsl(var(--secondary))',
    marginTop: '1.5rem',
  },
  loadingCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6rem 2rem',
    textAlign: 'center' as const,
    gap: '1.5rem',
    height: '100%',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '3px solid rgba(124, 58, 237, 0.1)',
    borderTop: '3px solid hsl(var(--primary))',
    borderRight: '3px solid hsl(var(--secondary))',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingTitle: {
    fontSize: '0.9rem',
    fontWeight: 800,
    color: 'hsl(var(--text-primary))',
    letterSpacing: '0.05em',
  },
  loadingSubtitle: {
    fontSize: '0.8rem',
    color: 'hsl(var(--text-secondary))',
    height: '20px',
  },
  resultCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
  },
  resultHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid hsl(var(--border-color))',
    paddingBottom: '1rem',
  },
  badgeLabel: {
    fontSize: '0.85rem',
    color: 'hsl(var(--text-secondary))',
    fontWeight: 600,
  },
  gaugeSvg: {
    transform: 'rotate(-90deg)',
    display: 'block',
    margin: '0 auto',
  },
  metricsBox: {
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '12px',
    padding: '1.25rem',
  },
  panelTitle: {
    fontSize: '0.8rem',
    fontWeight: 800,
    color: 'hsl(var(--text-secondary))',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    marginBottom: '1rem',
  },
  driversList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.75rem',
  },
  driverItem: {
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
  },
  driverHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.35rem',
  },
  driverName: {
    fontWeight: 700,
    fontSize: '0.85rem',
    flex: 1,
  },
  driverImpact: {
    fontSize: '0.65rem',
    fontWeight: 800,
    padding: '0.15rem 0.4rem',
    borderRadius: '4px',
    letterSpacing: '0.03em',
  },
  driverDesc: {
    fontSize: '0.775rem',
    color: 'hsl(var(--text-muted))',
    lineHeight: '1.4',
    paddingLeft: '1.5rem',
  },
  recList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  },
  recCard: {
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '10px',
    padding: '1rem',
    position: 'relative' as const,
  },
  recCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  recPriority: {
    fontSize: '0.65rem',
    fontWeight: 800,
    textTransform: 'uppercase' as const,
    padding: '0.15rem 0.5rem',
    borderRadius: '6px',
    letterSpacing: '0.05em',
  },
  recTitle: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: 'hsl(var(--text-primary))',
    flex: 1,
    marginLeft: '0.75rem',
    textAlign: 'right' as const,
  },
  recAction: {
    fontSize: '0.8rem',
    color: 'hsl(var(--text-primary))',
    lineHeight: '1.4',
    marginBottom: '0.75rem',
  },
  recImpactBox: {
    borderTop: '1px dashed hsl(var(--border-color))',
    paddingTop: '0.5rem',
    marginTop: '0.5rem',
  },
  recImpactLabel: {
    fontSize: '0.6rem',
    fontWeight: 800,
    color: 'hsl(var(--primary))',
    letterSpacing: '0.05em',
    display: 'block',
    marginBottom: '0.15rem',
  },
  recImpactText: {
    fontSize: '0.75rem',
    color: 'hsl(var(--text-secondary))',
  }
};

export default PredictorForm;
