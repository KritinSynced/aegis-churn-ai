import React from 'react';
import { 
  Activity, 
  UserCheck, 
  FileSpreadsheet, 
  Sliders, 
  Database,
  Shield,
  Radio,
  Server
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  apiStatus: 'connected' | 'offline' | 'checking';
  accuracy: number;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, apiStatus, accuracy }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Analytics Dashboard', icon: Activity },
    { id: 'predict', label: 'Single Churn Predictor', icon: UserCheck },
    { id: 'batch', label: 'Batch CSV Analyzer', icon: FileSpreadsheet },
    { id: 'simulator', label: 'Playbook Simulator', icon: Sliders },
    { id: 'database', label: 'Customer Database', icon: Database },
  ];

  return (
    <aside style={styles.sidebar}>
      {/* Brand Header */}
      <div style={styles.brandContainer}>
        <div style={styles.logoWrapper}>
          <Shield size={24} color="#7C3AED" style={styles.logo} />
        </div>
        <div>
          <h1 style={styles.brandTitle}>AEGIS</h1>
          <span style={styles.brandSubtitle}>CHURN AI SUITE</span>
        </div>
      </div>

      {/* Menu Navigation */}
      <nav style={styles.nav}>
        <ul style={styles.navList}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    ...styles.navLink,
                    ...(isActive ? styles.navLinkActive : {}),
                  }}
                >
                  <Icon 
                    size={20} 
                    style={{
                      ...styles.navIcon,
                      color: isActive ? 'hsl(var(--secondary))' : 'hsl(var(--text-muted))'
                    }} 
                  />
                  <span style={isActive ? styles.navTextActive : {}}>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* System Status Tracker */}
      <div style={styles.statusBox}>
        <div style={styles.statusHeader}>
          <Server size={14} color="#94A3B8" />
          <span style={styles.statusLabel}>ML CORE STATUS</span>
        </div>
        
        <div style={styles.statusIndicator}>
          <div style={{
            ...styles.statusDot,
            backgroundColor: apiStatus === 'connected' ? 'hsl(var(--color-low-risk))' : apiStatus === 'checking' ? 'hsl(var(--color-med-risk))' : 'hsl(var(--color-high-risk))',
            boxShadow: apiStatus === 'connected' 
              ? '0 0 10px hsla(var(--color-low-risk), 0.6)' 
              : apiStatus === 'checking' 
                ? '0 0 10px hsla(var(--color-med-risk), 0.6)' 
                : '0 0 10px hsla(var(--color-high-risk), 0.6)'
          }} />
          <span style={styles.statusText}>
            {apiStatus === 'connected' && 'Python API Online'}
            {apiStatus === 'checking' && 'Connecting...'}
            {apiStatus === 'offline' && 'Offline (Demo Mode)'}
          </span>
        </div>

        {apiStatus === 'connected' && (
          <div style={styles.accuracyBox}>
            <Radio size={12} color="#06B6D4" style={styles.pulseIcon} />
            <span style={styles.accuracyText}>ML Accuracy: {(accuracy * 100).toFixed(1)}%</span>
          </div>
        )}
      </div>
    </aside>
  );
};

// CSS-in-JS style styles for absolute modularity & responsiveness
const styles = {
  sidebar: {
    width: '280px',
    backgroundColor: 'var(--sidebar-bg)',
    borderRight: '1px solid var(--sidebar-border)',
    padding: '2rem 1.5rem',
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100vh',
    position: 'sticky' as const,
    top: 0,
  },
  brandContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '3rem',
    paddingLeft: '0.5rem',
  },
  logoWrapper: {
    background: 'rgba(124, 58, 237, 0.1)',
    borderRadius: '8px',
    padding: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(124, 58, 237, 0.25)',
  },
  logo: {
    filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.5))',
  },
  brandTitle: {
    fontSize: '1.25rem',
    fontWeight: 800,
    letterSpacing: '0.08em',
    color: 'var(--text-primary)',
    lineHeight: 1,
  },
  brandSubtitle: {
    fontSize: '0.65rem',
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: 'hsl(var(--primary))',
  },
  nav: {
    flex: 1,
  },
  navList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  navLink: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    padding: '0.85rem 1rem',
    background: 'transparent',
    border: 'none',
    borderRadius: '10px',
    color: 'var(--sidebar-text)',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontWeight: 600,
    fontSize: '0.925rem',
    textAlign: 'left' as const,
    transition: '0.2s ease',
    outline: 'none',
  },
  navLinkActive: {
    background: 'var(--sidebar-link-active)',
    color: 'var(--sidebar-text-active)',
    border: '1px solid rgba(255,255,255,0.03)',
    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)',
  },
  navIcon: {
    transition: '0.2s ease',
  },
  navTextActive: {
    color: 'var(--sidebar-text-active)',
  },
  statusBox: {
    background: 'var(--status-box-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    padding: '1rem',
    marginTop: 'auto',
  },
  statusHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    marginBottom: '0.6rem',
  },
  statusLabel: {
    fontSize: '0.65rem',
    fontWeight: 700,
    color: '#64748B',
    letterSpacing: '0.05em',
  },
  statusIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  statusText: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  accuracyBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    paddingTop: '0.5rem',
    borderTop: '1px solid var(--border-color)',
  },
  accuracyText: {
    fontSize: '0.75rem',
    color: 'hsl(var(--secondary))',
    fontWeight: 600,
  },
  pulseIcon: {
    animation: 'pulse 2s infinite',
  }
};

export default Sidebar;
