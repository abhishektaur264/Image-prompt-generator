import React, { useState } from 'react';
import { Loader2, Copy, Check, Sparkles, Image as ImageIcon, AlertTriangle, ExternalLink } from 'lucide-react';

export default function JobStatusCard({ job }) {
  const [copied, setCopied] = useState(false);

  if (!job) {
    return (
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '360px', textAlign: 'center' }}>
        <Sparkles size={48} color="rgba(255, 255, 255, 0.15)" style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-muted)' }}>
          No Active Generation Job
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', maxWidth: '300px', marginTop: '0.4rem' }}>
          Fill in the product details on the left and submit to monitor AI prompt & image generation in real-time.
        </p>
      </div>
    );
  }

  const copyPrompt = () => {
    if (job.prompt) {
      navigator.clipboard.writeText(job.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return (
          <span className="badge badge-pending">
            <span className="pulse-dot"></span> Pending Queue
          </span>
        );
      case 'processing':
        return (
          <span className="badge badge-processing">
            <Loader2 size={13} style={{ animation: 'spin 1s linear infinite' }} /> Processing
          </span>
        );
      case 'completed':
        return (
          <span className="badge badge-completed">
            <Check size={13} /> Completed
          </span>
        );
      case 'failed':
        return (
          <span className="badge badge-failed">
            <AlertTriangle size={13} /> Failed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="glass-card" style={{ border: job.status === 'processing' ? '1px solid var(--border-active)' : undefined }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontFamily: 'monospace' }}>
            JOB ID: {job.id}
          </span>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginTop: '0.1rem' }}>
            {job.productName}
          </h3>
        </div>
        <div>{getStatusBadge(job.status)}</div>
      </div>

      {/* Processing State Skeleton */}
      {(job.status === 'pending' || job.status === 'processing') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)' }}>
            <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>
              {job.status === 'pending' ? 'Queued for processing...' : 'Gemini AI generating optimized prompt & image...'}
            </span>
          </div>

          <div className="skeleton" style={{ height: '80px', width: '100%' }}></div>
          <div className="skeleton" style={{ height: '240px', width: '100%', borderRadius: '12px' }}></div>
        </div>
      )}

      {/* Failed State */}
      {job.status === 'failed' && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.25)',
          borderRadius: '12px',
          padding: '1.25rem',
          color: 'var(--status-failed)',
          marginTop: '1rem'
        }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
            <AlertTriangle size={18} /> Job Processing Encountered an Error
          </h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
            The AI engine could not complete generation for this item. Please try re-submitting with modified inputs.
          </p>
        </div>
      )}

      {/* Completed State */}
      {job.status === 'completed' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Prompt Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={15} color="var(--accent)" /> Gemini Optimized Prompt
              </span>
              <button
                className="btn-secondary"
                onClick={copyPrompt}
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
              >
                {copied ? <Check size={13} color="var(--status-completed)" /> : <Copy size={13} />}
                {copied ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>

            <div style={{
              background: 'rgba(11, 15, 25, 0.7)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              padding: '0.85rem 1rem',
              fontSize: '0.875rem',
              lineHeight: 1.5,
              color: '#E2E8F0',
              fontStyle: 'italic'
            }}>
              "{job.prompt}"
            </div>
          </div>

          {/* Generated Result Image */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ImageIcon size={15} color="var(--primary)" /> Generated AI Marketing Image
              </span>
              {job.resultImage && (
                <a
                  href={job.resultImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', textDecoration: 'none' }}
                >
                  <ExternalLink size={13} /> View Original
                </a>
              )}
            </div>

            <div style={{
              borderRadius: '12px',
              overflow: 'hidden',
              border: '1px solid var(--border-color)',
              background: '#0B0F19',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              maxHeight: '360px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img
                src={job.resultImage}
                alt={job.productName}
                style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: '360px' }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/800x600/1e1e2f/ffffff?text=Image+Generated';
                }}
              />
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
