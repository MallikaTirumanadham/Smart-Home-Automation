import React from 'react';
import { Zap, DollarSign, Activity, Cpu } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from 'recharts';

export const EnergyGauges = ({ summary, timeSeries, roomBreakdown }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* 4 Stat Gauges */}
      <div className="grid-4">
        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
            <Zap size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Energy Consumption</span>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{summary?.totalKwh || 24.8} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>kWh</span></h3>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
            <DollarSign size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Est. Daily Utility Cost</span>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>${summary?.totalCost || 3.72}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b' }}>
            <Activity size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Current Power Draw</span>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{summary?.averageWatts || 420} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Watts</span></h3>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6' }}>
            <Cpu size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Smart Devices</span>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{summary?.activeDevicesCount || 4} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Active</span></h3>
          </div>
        </div>
      </div>

      {/* Interactive Charts Section */}
      <div className="grid-2">
        {/* Hourly Consumption Trend */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '16px' }}>Hourly Energy Consumption Trend (kWh)</h4>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeries || []}>
                <defs>
                  <linearGradient id="colorKwh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ background: '#121826', borderColor: 'var(--glass-border)', color: '#fff' }} />
                <Area type="monotone" dataKey="kwh" stroke="#3b82f6" fillOpacity={1} fill="url(#colorKwh)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Room Energy Consumption Breakdown */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '16px' }}>Energy Consumption by Room Location</h4>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roomBreakdown || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="room" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ background: '#121826', borderColor: 'var(--glass-border)', color: '#fff' }} />
                <Bar dataKey="kwh" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
