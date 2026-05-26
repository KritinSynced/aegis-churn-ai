import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MetricsGrid from './components/MetricsGrid';
import PredictorForm from './components/PredictorForm';
import BatchPredictor from './components/BatchPredictor';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import RetentionSimulator from './components/RetentionSimulator';
import DatabaseView from './components/DatabaseView';

import { 
  CustomerRecord, 
  PredictionResult, 
  SimulationResult, 
  MOCK_CUSTOMERS, 
  predictClientFallback, 
  batchScoreClient, 
  simulateClientFallback 
} from './utils/demoData';

const API_BASE = (import.meta as any).env.VITE_API_URL || '/api';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };
  
  // API Connection status
  const [apiStatus, setApiStatus] = useState<'connected' | 'offline' | 'checking'>('checking');
  const [accuracy, setAccuracy] = useState(0.84);
  const [featureImportances, setFeatureImportances] = useState<Record<string, number>>({});

  // Active customer state
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [summary, setSummary] = useState<any | null>(null);

  // Ping backend FastAPI on startup
  useEffect(() => {
    const checkApi = async () => {
      try {
        const res = await fetch(`${API_BASE}/health`);
        if (res.ok) {
          const data = await res.json();
          setApiStatus('connected');
          setAccuracy(data.model_accuracy || 0.84);
          
          // Load additional model metrics
          const modelRes = await fetch(`${API_BASE}/model-info`);
          if (modelRes.ok) {
            const modelInfo = await modelRes.json();
            setFeatureImportances(modelInfo.feature_importances || {});
          }
        } else {
          setApiStatus('offline');
        }
      } catch (err) {
        console.log("Could not establish connection with FastAPI backend. Falling back to offline client intelligence engine.");
        setApiStatus('offline');
      }
    };
    checkApi();
  }, []);

  // Pre-load scored mock data at startup so the app is instantly beautiful
  useEffect(() => {
    // Score mock customers locally immediately
    const scored = batchScoreClient(MOCK_CUSTOMERS);
    setCustomers(scored.customers);
    setSummary(scored.summary);
  }, []);

  // 1. Core single customer prediction handler
  const handlePredict = async (features: any): Promise<PredictionResult> => {
    if (apiStatus === 'connected') {
      try {
        const res = await fetch(`${API_BASE}/predict`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(features)
        });
        if (res.ok) {
          return await res.json();
        }
      } catch (err) {
        console.error("FastAPI predict call failed. Falling back to client-side model.", err);
      }
    }
    
    // Offline / Fallback logic
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(predictClientFallback(features));
      }, 500); // Simulate network round-trip delay
    });
  };

  // Helper local CSV parser for offline batch uploads
  const parseLocalCSV = (text: string): CustomerRecord[] => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length < 2) return [];
    
    // Headers standardizer
    const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
    const parsed: CustomerRecord[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
      if (values.length !== headers.length) continue;
      
      const row: any = {};
      headers.forEach((header, idx) => {
        row[header] = values[idx];
      });
      
      parsed.push({
        CustomerID: row.CustomerID || `CSV-${3000 + i}`,
        Gender: row.Gender || 'Male',
        Tenure: parseInt(row.Tenure || '12', 10),
        Contract: row.Contract || 'Month-to-month',
        InternetService: row.InternetService || 'DSL',
        MonthlyCharges: parseFloat(row.MonthlyCharges || '50'),
        SupportTickets: parseInt(row.SupportTickets || '0', 10),
        UsageFrequency: row.UsageFrequency || 'Weekly'
      });
    }
    return parsed;
  };

  // 2. Batch CSV prediction handler
  const handleBatchPredict = async (file: File) => {
    if (apiStatus === 'connected') {
      try {
        const formData = new FormData();
        formData.append('file', file);
        
        const res = await fetch(`${API_BASE}/predict-batch`, {
          method: 'POST',
          body: formData
        });
        
        if (res.ok) {
          const data = await res.json();
          setCustomers(data.customers);
          setSummary(data.summary);
          return data;
        }
      } catch (err) {
        console.error("FastAPI batch upload failed. Falling back to browser-based CSV parser.", err);
      }
    }
    
    // Offline local CSV parsing & scoring
    return new Promise<{ summary: any; customers: CustomerRecord[] }>((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const parsedRecords = parseLocalCSV(text);
        const scored = batchScoreClient(parsedRecords);
        setCustomers(scored.customers);
        setSummary(scored.summary);
        resolve(scored);
      };
      reader.readAsText(file);
    });
  };

  // 3. Playbook simulator calculations handler
  const handleSimulation = async (config: { upgrade_support: boolean; apply_discount: boolean; cs_outreach: boolean }): Promise<SimulationResult> => {
    if (apiStatus === 'connected') {
      try {
        const res = await fetch(`${API_BASE}/simulate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(config)
        });
        if (res.ok) {
          return await res.json();
        }
      } catch (err) {
        console.error("FastAPI simulation failed. Calculating on client-side sandboxed data.", err);
      }
    }
    
    // Offline local simulation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(simulateClientFallback(customers, config));
      }, 300);
    });
  };

  // Standard demo trigger
  const handleLoadDemo = () => {
    const scored = batchScoreClient(MOCK_CUSTOMERS);
    setCustomers(scored.customers);
    setSummary(scored.summary);
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        apiStatus={apiStatus} 
        accuracy={accuracy} 
      />

      {/* Main Panel Content */}
      <main className="main-content">
        <header className="top-header">
          <div>
            <h1 className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
              {activeTab === 'dashboard' && 'Risk Analytics Command Centre'}
              {activeTab === 'predict' && 'Single Customer Risk Profiler'}
              {activeTab === 'batch' && 'Batch Dataset Analyzer'}
              {activeTab === 'simulator' && 'Playbook ROI Simulator'}
              {activeTab === 'database' && 'Active Node Registry'}
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.2rem' }}>
              {activeTab === 'dashboard' && 'High-level executive metrics, aggregate churn trends, and primary risk correlations'}
              {activeTab === 'predict' && 'Score individual profiles and compile targeted direct-response playbooks'}
              {activeTab === 'batch' && 'Upload billing logs to perform bulk ML classifications and export results'}
              {activeTab === 'simulator' && 'Model operational adjustments company-wide to calculate customer retention ROI'}
              {activeTab === 'database' && 'Deep-dive table views of customer records and subscription properties'}
            </p>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <div className="status-indicator">
              <div className={`indicator-dot ${apiStatus === 'connected' ? 'dot-connected' : 'dot-offline'}`} />
              <span>ML Core: {apiStatus === 'connected' ? 'Online' : 'Demo Sandbox'}</span>
            </div>
          </div>
        </header>

        {/* Dashboard/KPI summary metrics (visible on dashboard tab) */}
        {activeTab === 'dashboard' && summary && (
          <>
            <MetricsGrid summary={summary} />
            <AnalyticsDashboard 
              summary={summary} 
              customers={customers} 
              featureImportances={featureImportances} 
            />
          </>
        )}

        {/* Predict Single Tab */}
        {activeTab === 'predict' && (
          <PredictorForm onPredict={handlePredict} />
        )}

        {/* Batch Upload Tab */}
        {activeTab === 'batch' && (
          <BatchPredictor 
            onBatchPredict={handleBatchPredict} 
            onLoadDemo={handleLoadDemo} 
            summary={summary} 
            customers={customers} 
          />
        )}

        {/* Playbook Simulator Tab */}
        {activeTab === 'simulator' && (
          <RetentionSimulator 
            onSimulate={handleSimulation} 
            summaryLoaded={!!summary} 
          />
        )}

        {/* Database Tab */}
        {activeTab === 'database' && (
          <DatabaseView customers={customers} />
        )}
      </main>
    </div>
  );
}

export default App;
