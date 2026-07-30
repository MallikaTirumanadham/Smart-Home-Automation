import React, { useState, useEffect, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { CreditCard, CheckCircle, Zap, Shield, Sparkles } from 'lucide-react';

export const SubscriptionCheckout = () => {
  const { user, setUser } = useContext(AuthContext);
  const [subData, setSubData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingPlan, setProcessingPlan] = useState(null);

  useEffect(() => {
    const fetchSub = async () => {
      try {
        const res = await api.get('/stripe/my-subscription');
        if (res.data.success) setSubData(res.data);
      } catch (err) {
        console.error('Subscription load error', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSub();
  }, []);

  const handleCheckout = async (plan, amount) => {
    setProcessingPlan(plan);
    try {
      const res = await api.post('/stripe/create-checkout-session', { plan, amount });
      if (res.data.success) {
        alert(res.data.message);
        if (user) {
          setUser({ ...user, subscriptionTier: plan });
        }
        setSubData((prev) => ({
          ...prev,
          tier: plan,
          subscription: { ...prev?.subscription, plan, amount }
        }));
      }
    } catch (err) {
      console.error('Checkout error', err);
    } finally {
      setProcessingPlan(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div>
        <h1 style={{ fontSize: '2rem', color: '#fff', fontWeight: '700' }}>Subscription Checkout Portal (Stripe)</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your IoT Smart Home membership tiers & billing parameters.</p>
      </div>

      {/* Current Active Plan Card */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59,130,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
            <CreditCard size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>CURRENT MEMBERSHIP TIER</span>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '700' }}>{user?.subscriptionTier || 'Basic'} Plan</h3>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="badge badge-success" style={{ padding: '6px 12px' }}>● Status: Active</span>
        </div>
      </div>

      {/* Pricing Upgrade Options */}
      <div className="grid-3">
        {/* Basic */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span className="badge badge-info">Basic Tier</span>
          <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>Free</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Up to 5 devices, manual controls.</p>
          <button disabled className="btn btn-secondary" style={{ marginTop: 'auto' }}>Current Plan</button>
        </div>

        {/* Pro */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px', border: user?.subscriptionTier === 'Pro' ? '2px solid var(--primary)' : '1px solid var(--glass-border)' }}>
          <span className="badge badge-success">Pro Resident</span>
          <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>$19 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ month</span></h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Unlimited devices, automated routines engine, energy analytics.</p>
          <button
            onClick={() => handleCheckout('Pro', 19)}
            disabled={processingPlan === 'Pro' || user?.subscriptionTier === 'Pro'}
            className="btn btn-primary"
            style={{ marginTop: 'auto' }}
          >
            {user?.subscriptionTier === 'Pro' ? 'Active Pro Tier' : processingPlan === 'Pro' ? 'Processing...' : 'Subscribe Pro ($19)'}
          </button>
        </div>

        {/* Enterprise */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px', border: user?.subscriptionTier === 'Enterprise' ? '2px solid var(--accent-amber)' : '1px solid var(--glass-border)' }}>
          <span className="badge badge-warning">Enterprise Hub</span>
          <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>$49 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ month</span></h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Multi-property hubs, priority firmware deployments, 24/7 audit logs.</p>
          <button
            onClick={() => handleCheckout('Enterprise', 49)}
            disabled={processingPlan === 'Enterprise' || user?.subscriptionTier === 'Enterprise'}
            className="btn btn-primary"
            style={{ marginTop: 'auto', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}
          >
            {user?.subscriptionTier === 'Enterprise' ? 'Active Enterprise Tier' : processingPlan === 'Enterprise' ? 'Processing...' : 'Subscribe Enterprise ($49)'}
          </button>
        </div>
      </div>
    </div>
  );
};
