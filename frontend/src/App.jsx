import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import JobForm from './components/JobForm';
import JobStatusCard from './components/JobStatusCard';
import JobHistory from './components/JobHistory';
import { AlertCircle } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [activeJob, setActiveJob] = useState(null);
  const [jobsHistory, setJobsHistory] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const pollIntervalRef = useRef(null);

  // Fetch recent jobs history on mount
  const fetchJobsHistory = async () => {
    try {
      const res = await fetch(`${API_URL}/jobs`);
      if (res.ok) {
        const data = await res.json();
        setJobsHistory(data);
      }
    } catch (err) {
      console.warn('Could not fetch jobs history:', err);
    }
  };

  useEffect(() => {
    fetchJobsHistory();
  }, []);

  // Poll active job status if pending or processing
  useEffect(() => {
    if (!activeJob || activeJob.status === 'completed' || activeJob.status === 'failed') {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
      return;
    }

    const pollJobStatus = async () => {
      try {
        const res = await fetch(`${API_URL}/jobs/${activeJob.id}`);
        if (res.ok) {
          const updatedJob = await res.json();
          setActiveJob(updatedJob);
          if (updatedJob.status === 'completed' || updatedJob.status === 'failed') {
            fetchJobsHistory();
          }
        }
      } catch (err) {
        console.error('Polling job status error:', err);
      }
    };

    pollJobStatus();
    pollIntervalRef.current = setInterval(pollJobStatus, 2000);

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [activeJob?.id, activeJob?.status]);

  const handleCreateJob = async (formData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server returned error ${res.status}`);
      }

      const data = await res.json();
      
      // Initial state while polling completes
      const initialJob = {
        id: data.jobId,
        status: data.status || 'pending',
        productName: formData.get('productName'),
        description: formData.get('description')
      };

      setActiveJob(initialJob);
      fetchJobsHistory();
    } catch (err) {
      console.error('Create job error:', err);
      setErrorMessage(err.message || 'Failed to submit generation job. Make sure backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectJobFromHistory = async (jobId) => {
    try {
      const res = await fetch(`${API_URL}/jobs/${jobId}`);
      if (res.ok) {
        const job = await res.json();
        setActiveJob(job);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Error fetching selected job:', err);
    }
  };

  return (
    <div className="app-container">
      <Header apiUrl={API_URL} />

      {errorMessage && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.12)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#FCA5A5',
          padding: '1rem 1.25rem',
          borderRadius: '12px',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <AlertCircle size={20} color="var(--status-failed)" />
          <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{errorMessage}</span>
        </div>
      )}

      <main className="main-grid">
        <JobForm onSubmit={handleCreateJob} isLoading={isSubmitting} />
        <JobStatusCard job={activeJob} />
      </main>

      <JobHistory
        jobs={jobsHistory}
        onSelectJob={handleSelectJobFromHistory}
        activeJobId={activeJob?.id}
      />
    </div>
  );
}
