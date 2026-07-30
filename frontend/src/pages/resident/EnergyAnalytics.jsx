import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { EnergyGauges } from '../../components/analytics/EnergyGauges';
import { Zap, FileText } from 'lucide-react';

export const EnergyAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/energy/analytics');
        if (res.data.success) setAnalytics(res.data);
      } catch (err) {
        console.error('Failed to load energy analytics', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div>
        <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Energy Usage Analytics Engine</h1>
        <p style={{ color: 'var(--text-muted)' }}>Track real-time energy usage metrics, consumption trends, and cost estimations.</p>
      </div>

      {loading ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading energy analytics...
        </div>
      ) : (
        <>
          <EnergyGauges
            summary={analytics?.summary}
            timeSeries={analytics?.timeSeries}
            roomBreakdown={analytics?.roomBreakdown}
          />

          {/* Recent Energy Telemetry Logs Table */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={18} color="var(--primary)" /> Telemetry Event Logs (Recent 15 Ticks)
            </h3>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', color: '#e5e7eb' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    <th style={{ padding: '10px' }}>Timestamp</th>
                    <th style={{ padding: '10px' }}>Device</th>
                    <th style={{ padding: '10px' }}>Room</th>
                    <th style={{ padding: '10px' }}>kWh Draw</th>
                    <th style={{ padding: '10px' }}>Est. Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics?.recentLogs?.map((log, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '10px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </td>
                      <td style={{ padding: '10px', fontWeight: '600' }}>{log.deviceId?.name || 'Smart Device'}</td>
                      <td style={{ padding: '10px' }}>
                        <span className="badge badge-info" style={{ fontSize: '0.7rem' }}>{log.room}</span>
                      </td>
                      <td style={{ padding: '10px', color: 'var(--accent-cyan)' }}>{log.kwh} kWh</td>
                      <td style={{ padding: '10px', color: 'var(--accent-emerald)', fontWeight: '600' }}>${log.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
