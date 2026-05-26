import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Search, 
  Filter, 
  Download, 
  Zap, 
  RefreshCw
} from 'lucide-react';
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

interface BatchPredictorProps {
  onBatchPredict: (file: File) => Promise<{ summary: ScoredSummary; customers: CustomerRecord[] }>;
  onLoadDemo: () => void;
  summary: ScoredSummary | null;
  customers: CustomerRecord[];
}

const BatchPredictor: React.FC<BatchPredictorProps> = ({ 
  onBatchPredict, 
  onLoadDemo, 
  summary, 
  customers 
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [contractFilter, setContractFilter] = useState('All');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop event handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const processFile = async (file: File) => {
    // Only accept CSV
    if (!file.name.endsWith('.csv')) {
      alert("Invalid format! Please upload a standard CSV customer list.");
      return;
    }
    
    setUploading(true);
    try {
      await onBatchPredict(file);
    } catch (err) {
      console.error(err);
      alert("File processing failed. Ensure column headers match our template.");
    } finally {
      setUploading(false);
    }
  };

  // Generate Sample CSV Template for the user
  const downloadTemplate = () => {
    const headers = "CustomerID,Gender,SeniorCitizen,Partner,Dependents,Tenure,PhoneService,MultipleLines,InternetService,OnlineSecurity,OnlineBackup,DeviceProtection,TechSupport,StreamingTV,StreamingMovies,Contract,PaperlessBilling,PaymentMethod,MonthlyCharges,TotalCharges,SupportTickets,UsageFrequency\n";
    const sampleRow = "CUST-demo,Female,0,Yes,No,12,Yes,No,Fiber optic,No,Yes,No,No,No,No,Month-to-month,Yes,Electronic check,79.90,958.80,3,Weekly\n";
    const sampleRow2 = "CUST-demo2,Male,1,No,No,48,Yes,Yes,DSL,Yes,Yes,Yes,Yes,Yes,Yes,Two year,No,Credit card (automatic),89.90,4315.20,0,Daily\n";
    
    const blob = new Blob([headers + sampleRow + sampleRow2], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "aegis_churn_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered customer set
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.CustomerID.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === 'All' || c.RiskLevel === riskFilter;
    const matchesContract = contractFilter === 'All' || c.Contract === contractFilter;
    return matchesSearch && matchesRisk && matchesContract;
  });

  return (
    <div className="animate-slide-up" style={styles.container}>
      {/* Upload Panel */}
      <div style={styles.uploadRow}>
        <div 
          onDragEnter={handleDrag} 
          onDragOver={handleDrag} 
          onDragLeave={handleDrag} 
          onDrop={handleDrop}
          className="upload-dropzone"
          style={{
            ...styles.dropzone,
            borderColor: dragActive ? '#06B6D4' : 'rgba(124, 58, 237, 0.3)',
            background: dragActive ? 'rgba(15, 23, 42, 0.6)' : 'rgba(15, 23, 42, 0.3)'
          }}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept=".csv"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <div className="upload-icon">
            <Upload size={24} />
          </div>
          <div>
            <h3 style={styles.uploadTitle}>
              {uploading ? 'Processing Batch Scoring...' : 'Upload Customer Base CSV'}
            </h3>
            <p style={styles.uploadDesc}>
              Drag and drop customer portfolio CSV here or click to browse files
            </p>
          </div>
          <div style={styles.btnRow}>
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()} 
              disabled={uploading} 
              className="btn btn-outline"
            >
              Choose CSV File
            </button>
            
            <button 
              type="button" 
              onClick={onLoadDemo} 
              disabled={uploading} 
              className="btn btn-primary"
            >
              <RefreshCw size={14} />
              <span>Load 100+ Demo Accounts</span>
            </button>
          </div>
        </div>

        {/* Template & Instructions Card */}
        <div className="card-glass" style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Batch Analysis Protocol</h3>
          <p style={styles.infoText}>
            Run enterprise-wide risk analysis by importing customer lists. The Scikit-Learn Random Forest pipeline calculates health scores for all records instantly.
          </p>
          <ul style={styles.bulletList}>
            <li>Ensure CSV has required features (Tenure, Contract, MonthlyCharges)</li>
            <li>Fill empty billing or support values with defaults (0 or DSL)</li>
            <li>Supports processing of up to 10,000 concurrent records</li>
          </ul>
          <button 
            type="button" 
            onClick={downloadTemplate} 
            style={styles.templateBtn} 
            className="btn btn-secondary"
          >
            <Download size={14} />
            <span>Download CSV Template</span>
          </button>
        </div>
      </div>

      {/* Dataset Results Summary Dashboard */}
      {summary && customers.length > 0 && (
        <div className="animate-fade-in" style={styles.resultsWrapper}>
          
          {/* Table Controls */}
          <div className="card-glass" style={styles.filterCard}>
            <div style={styles.filterHeader}>
              <h3 style={styles.tableTitle}>Scored Customer Registry</h3>
              <span style={styles.recordCount}>Showing {filteredCustomers.length} of {customers.length} records</span>
            </div>
            
            <div style={styles.filtersGrid}>
              <div style={styles.searchBox}>
                <Search size={18} color="#64748B" style={styles.searchIcon} />
                <input 
                  type="text" 
                  placeholder="Search Customer ID..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={styles.searchInput}
                />
              </div>

              <div style={styles.selectBox}>
                <Filter size={14} color="#64748B" />
                <select 
                  value={riskFilter} 
                  onChange={(e) => setRiskFilter(e.target.value)}
                  style={styles.filterSelect}
                >
                  <option value="All">All Risk Levels</option>
                  <option value="High">High Risk &gt;70%</option>
                  <option value="Medium">Medium Risk 30-70%</option>
                  <option value="Low">Low Risk &lt;30%</option>
                </select>
              </div>

              <div style={styles.selectBox}>
                <Filter size={14} color="#64748B" />
                <select 
                  value={contractFilter} 
                  onChange={(e) => setContractFilter(e.target.value)}
                  style={styles.filterSelect}
                >
                  <option value="All">All Contracts</option>
                  <option value="Month-to-month">Month-to-Month</option>
                  <option value="One year">One Year</option>
                  <option value="Two year">Two Year</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Customer ID</th>
                    <th>Contract</th>
                    <th>Charges (₹/mo)</th>
                    <th>Tenure (mo)</th>
                    <th>Tickets (30d)</th>
                    <th>Usage</th>
                    <th>Churn Risk</th>
                    <th>Health Index</th>
                    <th>Quick Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={9} style={{ textAlign: 'center', padding: '3rem', color: '#64748B' }}>
                        No records match the active search filters.
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.slice(0, 15).map((cust) => {
                      const prob = cust.ChurnProbability ? cust.ChurnProbability * 100 : 0;
                      return (
                        <tr key={cust.CustomerID}>
                          <td style={{ fontWeight: 700, color: 'hsl(var(--text-primary))' }}>{cust.CustomerID}</td>
                          <td>{cust.Contract}</td>
                          <td>₹{cust.MonthlyCharges.toFixed(2)}</td>
                          <td>{cust.Tenure} months</td>
                          <td style={{ fontWeight: 600 }}>{cust.SupportTickets}</td>
                          <td>{cust.UsageFrequency}</td>
                          <td>
                            <span className={`badge badge-${cust.RiskLevel?.toLowerCase()}`}>
                              {prob.toFixed(0)}% Churn
                            </span>
                          </td>
                          <td>
                            <div style={styles.progressContainer}>
                              <div style={{
                                ...styles.progressBar,
                                width: `${cust.HealthScore || 100}%`,
                                backgroundColor: (cust.HealthScore || 100) >= 70 ? '#10B981' : (cust.HealthScore || 0) >= 30 ? '#F59E0B' : '#F43F5E'
                              }} />
                              <span style={styles.progressText}>{(cust.HealthScore || 100).toFixed(0)}</span>
                            </div>
                          </td>
                          <td>
                            <button 
                              onClick={() => alert(`Retention strategy triggered for ${cust.CustomerID}. CSM ticket assigned.`)}
                              style={styles.actionBtn}
                              title="Assign CS Retention outreach ticket"
                            >
                              <Zap size={12} color="#06B6D4" />
                              <span>Outreach</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
              {filteredCustomers.length > 15 && (
                <div style={styles.paginationFoot}>
                  * Displaying top 15 matching records for performance optimization. Export CSV or adjust filters to view further segments.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '2rem',
    width: '100%',
  },
  uploadRow: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '2rem',
  },
  dropzone: {
    padding: '3rem 2.5rem',
  },
  uploadTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'hsl(var(--text-primary))',
    marginBottom: '0.35rem',
  },
  uploadDesc: {
    fontSize: '0.825rem',
    color: 'hsl(var(--text-secondary))',
    marginBottom: '1.5rem',
  },
  btnRow: {
    display: 'flex',
    gap: '1rem',
  },
  infoCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1rem',
  },
  infoTitle: {
    fontSize: '1.1rem',
    color: 'hsl(var(--primary))',
  },
  infoText: {
    fontSize: '0.85rem',
    color: 'hsl(var(--text-secondary))',
    lineHeight: '1.5',
  },
  bulletList: {
    listStyle: 'square inside',
    fontSize: '0.8rem',
    color: 'hsl(var(--text-muted))',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.35rem',
  },
  templateBtn: {
    marginTop: 'auto',
    width: 'fit-content',
  },
  resultsWrapper: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
  },
  filterCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.25rem',
    border: '1px solid hsl(var(--border-color))',
  },
  filterHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid hsl(var(--border-color))',
    paddingBottom: '0.75rem',
  },
  tableTitle: {
    fontSize: '1.1rem',
    color: 'hsl(var(--text-primary))',
  },
  recordCount: {
    fontSize: '0.8rem',
    color: 'hsl(var(--text-muted))',
    fontWeight: 600,
  },
  filtersGrid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr 1fr',
    gap: '1rem',
  },
  searchBox: {
    position: 'relative' as const,
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute' as const,
    left: '1rem',
  },
  searchInput: {
    width: '100%',
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '10px',
    padding: '0.75rem 1rem 0.75rem 2.5rem',
    color: 'hsl(var(--text-primary))',
    outline: 'none',
    fontSize: '0.9rem',
  },
  selectBox: {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '10px',
    paddingLeft: '1rem',
    gap: '0.5rem',
  },
  filterSelect: {
    background: 'transparent',
    border: 'none',
    width: '100%',
    height: '100%',
    color: 'hsl(var(--text-primary))',
    outline: 'none',
    fontSize: '0.9rem',
    padding: '0.75rem 0.5rem',
    cursor: 'pointer',
  },
  progressContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    width: '120px',
  },
  progressBar: {
    height: '6px',
    borderRadius: '3px',
    transition: 'width 0.4s ease',
  },
  progressText: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: 'hsl(var(--text-secondary))',
  },
  actionBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
    background: 'rgba(6, 182, 212, 0.08)',
    border: '1px solid rgba(6, 182, 212, 0.2)',
    borderRadius: '6px',
    padding: '0.35rem 0.6rem',
    color: '#06B6D4',
    fontSize: '0.75rem',
    fontWeight: 700,
    cursor: 'pointer',
    transition: '0.2s',
  },
  paginationFoot: {
    padding: '0.75rem 1.25rem',
    background: 'var(--status-box-bg)',
    borderTop: '1px solid hsl(var(--border-color))',
    color: 'hsl(var(--text-muted))',
    fontSize: '0.75rem',
    fontStyle: 'italic' as const,
  }
};

export default BatchPredictor;
