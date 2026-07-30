import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { ShieldCheck, Filter, Search, FileText } from 'lucide-react';

export const AuditLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const fetchAuditLogs = async () => {
    try {
      const res = await api.get('/admin/audit-logs', {
        params: { category, search }
      });
      if (res.data.success) setLogs(res.data.logs);
    } catch (err) {
      console.error('Failed to load audit logs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuditLogs();
  }, [category]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchAuditLogs();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div>
        <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Finance Diagnostics & System Audits</h1>
        <p style={{ color: 'var(--text-muted)' }}>Audit access logs, home diagnostic logs, and verify subscription finance pipelines.</p>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="glass-card" style={{ padding: '16px 24px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 260px' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            className="form-input"
            placeholder="Search audit details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: '8px 12px' }}
          />
        </form>

        <div style={{ display: 'flex', gap: '12px' }}>
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: 'auto' }}>
            <option value="All">All Categories</option>
            <option value="SECURITY">SECURITY</option>
            <option value="DEVICE">DEVICE</option>
            <option value="FINANCE">FINANCE</option>
            <option value="SYSTEM">SYSTEM</option>
            <option value="GUEST">GUEST</option>
            <option value="ROUTINE">ROUTINE</option>
          </select>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="glass-card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>System Security & Audit History</h3>

        {loading ? (
          <div style={{ color: 'var(--text-muted)' }}>Loading audit logs...</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', color: '#e5e7eb' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  <th style={{ padding: '10px' }}>Timestamp</th>
                  <th style={{ padding: '10px' }}>User</th>
                  <th style={{ padding: '10px' }}>Category</th>
                  <th style={{ padding: '10px' }}>Action</th>
                  <th style={{ padding: '10px' }}>Details</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: '10px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td style={{ padding: '10px', fontWeight: '600' }}>
                      {log.userName || 'System'}<br/>
                      <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>{log.userRole || 'System'}</span>
                    </td>
                    <td style={{ padding: '10px' }}>
                      <span className={`badge ${log.category === 'SECURITY' ? 'badge-danger' : log.category === 'FINANCE' ? 'badge-warning' : 'badge-info'}`} style={{ fontSize: '0.65rem' }}>
                        {log.category}
                      </span>
                    </td>
                    <td style={{ padding: '10px', fontWeight: '600', color: 'var(--primary)' }}>{log.action}</td>
                    <td style={{ padding: '10px', color: '#d1d5db' }}>{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
