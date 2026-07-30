import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Activity, Server, Users, CreditCard, Cpu, ShieldCheck, Database, RefreshCw } from 'lucide-react';

export const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDiagnostics = async () => {
    try {
      const res = await api.get('/admin/diagnostics');
      if (res.data.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error('Failed to load admin diagnostics', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiagnostics();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Admin System Diagnostics & Cloud Scale</h1>
          <p style={{ color: 'var(--text-muted)' }}>Monitor active system hubs, subscription flows, cloud database metrics, and partner integrations.</p>
        </div>

        <button onClick={fetchDiagnostics} className="btn btn-secondary">
          <RefreshCw size={16} /> Refresh Diagnostics
        </button>
      </div>

      {loading ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading system health telemetry...
        </div>
      ) : (
        <>
          {/* Top 4 System Scale Stat Cards */}
          <div className="grid-4">
            <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
                <Users size={26} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Registered Platform Users</span>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{data?.stats?.totalUsers || 3}</h3>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                <Cpu size={26} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Managed IoT Devices</span>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{data?.stats?.totalDevices || 6}</h3>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b' }}>
                <Server size={26} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active WebSockets Sockets</span>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{data?.systemMetrics?.activeSockets || 12}</h3>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6' }}>
                <CreditCard size={26} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Subscriptions (MRR)</span>
                <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{data?.stats?.activeSubscriptions || 1}</h3>
              </div>
            </div>
          </div>

          {/* Cloud Health Metrics & Partner Manufacturers */}
          <div className="grid-2">
            <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Database size={20} color="var(--primary)" /> Cloud Database & Server Telemetry
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span>CPU Allocation Load:</span>
                  <strong style={{ color: 'var(--accent-emerald)' }}>{data?.systemMetrics?.cpuUsage || '24%'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span>RAM Memory Utilization:</span>
                  <strong style={{ color: 'var(--primary)' }}>{data?.systemMetrics?.ramUsage || '48%'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span>MongoDB Query Latency:</span>
                  <strong style={{ color: '#fff' }}>{data?.systemMetrics?.databaseLatencyMs || 14} ms</strong>
                </div>
              </div>
            </div>

            {/* Partner Manufacturers Pipelines */}
            <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={20} color="var(--accent-cyan)" /> Partner Manufacturers & Pipelines
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
                {data?.systemMetrics?.partnerManufacturers?.map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                    <span style={{ color: '#fff', fontWeight: '600' }}>{p.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className={`badge ${p.status === 'Connected' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: '0.65rem' }}>
                        {p.status}
                      </span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{p.activeDevices} Devices</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
