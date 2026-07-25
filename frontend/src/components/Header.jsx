import React, { useEffect, useState } from 'react';
import { Sparkles, Server, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Header({ apiUrl }) {
  const [healthStatus, setHealthStatus] = useState('checking');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch(`${apiUrl}/health`);
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'ok') {
            setHealthStatus('online');
            return;
          }
        }
        setHealthStatus('offline');
      } catch (err) {
        setHealthStatus('offline');
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 15000);
    return () => clearInterval(interval);
  }, [apiUrl]);

  return (
    <header className="glass-card" style={{ marginBottom: '2rem', padding: '1.25rem 2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #6366F1, #A855F7)',
            padding: '0.6rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
          }}>
            <Sparkles color="#FFFFFF" size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', lineHeight: 1.2 }}>
              Mini Content Engine
            </h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              AI Product Prompt & Image Generation Studio
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid var(--border-color)',
            padding: '0.4rem 0.85rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: '500'
          }}>
            <Server size={14} color="var(--text-muted)" />
            <span style={{ color: 'var(--text-muted)' }}>API Health:</span>

            {healthStatus === 'checking' && (
              <span style={{ color: 'var(--status-pending)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span className="pulse-dot"></span> Checking
              </span>
            )}

            {healthStatus === 'online' && (
              <span style={{ color: 'var(--status-completed)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={13} /> Operational
              </span>
            )}

            {healthStatus === 'offline' && (
              <span style={{ color: 'var(--status-failed)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={13} /> Unreachable
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
