import React, { useState } from 'react';
import { Database, Search, UserCheck, Calendar, DollarSign, LifeBuoy } from 'lucide-react';
import { CustomerRecord } from '../utils/demoData';

interface DatabaseViewProps {
  customers: CustomerRecord[];
}

const DatabaseView: React.FC<DatabaseViewProps> = ({ customers }) => {
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  
  const filtered = customers.filter(c => {
    const matchesSearch = c.CustomerID.toLowerCase().includes(search.toLowerCase());
    const matchesGender = genderFilter === 'All' || c.Gender === genderFilter;
    return matchesSearch && matchesGender;
  });

  return (
    <div className="animate-slide-up" style={styles.container}>
      <div className="card-glass" style={styles.headerCard}>
        <div style={styles.headerBox}>
          <div style={styles.headerIcon}>
            <Database size={24} color="#7C3AED" />
          </div>
          <div>
            <h2 style={styles.title}>Customer Core CRM Database</h2>
            <p style={styles.subtitle}>Direct system logs of active customer nodes and subscription meta-properties</p>
          </div>
        </div>

        <div style={styles.controlsRow}>
          <div style={styles.searchBox}>
            <Search size={16} color="#64748B" style={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search Customer ID..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />
          </div>

          <select 
            value={genderFilter} 
            onChange={(e) => setGenderFilter(e.target.value)}
            className="form-select"
            style={styles.select}
          >
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
      </div>

      <div style={styles.grid}>
        {filtered.length === 0 ? (
          <div className="card-glass" style={styles.empty}>
            No customer profiles match the active search.
          </div>
        ) : (
          filtered.slice(0, 24).map((c) => (
            <div key={c.CustomerID} className="card-glass" style={styles.profileCard}>
              <div style={styles.profileHead}>
                <div style={styles.avatar}>
                  {c.Gender === 'Female' ? '👩' : '👨'}
                </div>
                <div>
                  <h3 style={styles.profileId}>{c.CustomerID}</h3>
                  <span style={styles.profileGender}>{c.Gender} • User Account</span>
                </div>
              </div>

              <div style={styles.divider} />

              <div style={styles.metaGrid}>
                <div style={styles.metaItem}>
                  <Calendar size={14} color="#7C3AED" />
                  <div style={styles.metaContent}>
                    <span style={styles.metaLabel}>TENURE</span>
                    <span style={styles.metaValue}>{c.Tenure} months</span>
                  </div>
                </div>

                <div style={styles.metaItem}>
                  <DollarSign size={14} color="#06B6D4" />
                  <div style={styles.metaContent}>
                    <span style={styles.metaLabel}>MONTHLY RATE</span>
                    <span style={styles.metaValue}>₹{c.MonthlyCharges.toFixed(2)}</span>
                  </div>
                </div>

                <div style={styles.metaItem}>
                  <LifeBuoy size={14} color="#F59E0B" />
                  <div style={styles.metaContent}>
                    <span style={styles.metaLabel}>ACTIVE TICKETS</span>
                    <span style={styles.metaValue}>{c.SupportTickets} tickets</span>
                  </div>
                </div>

                <div style={styles.metaItem}>
                  <UserCheck size={14} color="#10B981" />
                  <div style={styles.metaContent}>
                    <span style={styles.metaLabel}>ENGAGEMENT</span>
                    <span style={styles.metaValue}>{c.UsageFrequency}</span>
                  </div>
                </div>
              </div>

              <div style={styles.cardFooter}>
                <span style={styles.tag}>Contract: {c.Contract}</span>
                <span style={styles.tag}>Net: {c.InternetService}</span>
              </div>
            </div>
          ))
        )}
      </div>
      {filtered.length > 24 && (
        <div style={styles.footerNote}>
          * Displaying top 24 database segments. Use the search parameters to narrow down profiles.
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    width: '100%',
  },
  headerCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap' as const,
    gap: '1.5rem',
    border: '1px solid hsl(var(--border-color))',
  },
  headerBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  headerIcon: {
    background: 'rgba(124, 58, 237, 0.12)',
    padding: '0.65rem',
    borderRadius: '10px',
    border: '1px solid rgba(124, 58, 237, 0.2)',
  },
  title: {
    fontSize: '1.25rem',
    color: 'hsl(var(--text-primary))',
    fontWeight: 700,
  },
  subtitle: {
    fontSize: '0.8rem',
    color: 'hsl(var(--text-secondary))',
  },
  controlsRow: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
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
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '10px',
    padding: '0.65rem 1rem 0.65rem 2.5rem',
    color: 'hsl(var(--text-primary))',
    outline: 'none',
    fontSize: '0.85rem',
    width: '220px',
  },
  select: {
    fontSize: '0.85rem',
    padding: '0.65rem 2rem 0.65rem 1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  empty: {
    gridColumn: '1 / -1',
    padding: '4rem',
    textAlign: 'center' as const,
    color: 'hsl(var(--text-muted))',
    fontSize: '0.9rem',
  },
  profileCard: {
    border: '1px solid hsl(var(--border-color))',
    padding: '1.25rem',
  },
  profileHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  avatar: {
    fontSize: '1.75rem',
    background: 'var(--status-box-bg)',
    borderRadius: '50%',
    width: '44px',
    height: '44px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid hsl(var(--border-color))',
  },
  profileId: {
    fontSize: '0.95rem',
    color: 'hsl(var(--text-primary))',
    fontWeight: 700,
  },
  profileGender: {
    fontSize: '0.75rem',
    color: 'hsl(var(--text-secondary))',
    fontWeight: 600,
  },
  divider: {
    height: '1px',
    backgroundColor: 'hsl(var(--border-color))',
    margin: '1rem 0',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
  },
  metaContent: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  metaLabel: {
    fontSize: '0.6rem',
    fontWeight: 700,
    color: 'hsl(var(--text-muted))',
    letterSpacing: '0.05em',
  },
  metaValue: {
    fontSize: '0.8rem',
    color: 'hsl(var(--text-primary))',
    fontWeight: 600,
  },
  cardFooter: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '1.25rem',
    paddingTop: '0.85rem',
    borderTop: '1px dashed hsl(var(--border-color))',
  },
  tag: {
    fontSize: '0.675rem',
    fontWeight: 700,
    padding: '0.2rem 0.5rem',
    background: 'var(--status-box-bg)',
    border: '1px solid hsl(var(--border-color))',
    borderRadius: '4px',
    color: 'hsl(var(--text-secondary))',
  },
  footerNote: {
    textAlign: 'center' as const,
    color: 'hsl(var(--text-muted))',
    fontSize: '0.75rem',
    fontStyle: 'italic' as const,
    marginTop: '1rem',
  }
};

export default DatabaseView;
