import React from 'react';
import { History, Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function JobHistory({ jobs, onSelectJob, activeJobId }) {
  if (!jobs || jobs.length === 0) return null;

  return (
    <div className="glass-card" style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
        <History size={20} color="var(--primary)" />
        <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Recent Generation Jobs</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {jobs.map((job) => {
          const isActive = job.id === activeJobId;
          return (
            <div
              key={job.id}
              onClick={() => onSelectJob(job.id)}
              style={{
                background: isActive ? 'rgba(99, 102, 241, 0.12)' : 'rgba(11, 15, 25, 0.5)',
                border: isActive ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem'
              }}
            >
              {/* Image thumbnail or status icon */}
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '8px',
                overflow: 'hidden',
                background: 'rgba(255, 255, 255, 0.05)',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {job.resultImage ? (
                  <img src={job.resultImage} alt={job.productName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Clock size={20} color="var(--text-muted)" />
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: '600', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    {job.productName}
                  </p>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', marginTop: '0.1rem' }}>
                  {job.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.4rem' }}>
                  {job.status === 'completed' && <CheckCircle2 size={12} color="var(--status-completed)" />}
                  {job.status === 'processing' && <Loader2 size={12} color="var(--status-processing)" style={{ animation: 'spin 1s linear infinite' }} />}
                  {job.status === 'pending' && <Clock size={12} color="var(--status-pending)" />}
                  {job.status === 'failed' && <AlertCircle size={12} color="var(--status-failed)" />}
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                    {job.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
