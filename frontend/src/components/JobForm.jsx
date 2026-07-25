import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, Wand2 } from 'lucide-react';

export default function JobForm({ onSubmit, isLoading }) {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productName.trim() || !description.trim()) return;

    const formData = new FormData();
    formData.append('productName', productName.trim());
    formData.append('description', description.trim());
    if (selectedFile) {
      formData.append('image', selectedFile);
    }

    onSubmit(formData);
  };

  return (
    <div className="glass-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
        <Wand2 size={20} color="var(--primary)" />
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>New Generation Job</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">
            Product Name <span style={{ color: 'var(--pink-accent)' }}>*</span>
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. Lumina Wireless Earbuds Pro"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label className="input-label">
            Product Description <span style={{ color: 'var(--pink-accent)' }}>*</span>
          </label>
          <textarea
            className="textarea-field"
            placeholder="Describe key features, material, target audience, and key selling points..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
          />
        </div>

        <div className="input-group">
          <label className="input-label">Reference Image (Optional)</label>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files[0] && handleFileChange(e.target.files[0])}
            accept="image/*"
            style={{ display: 'none' }}
          />

          {!previewUrl ? (
            <div
              className={`file-dropzone ${isDragging ? 'active' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  handleFileChange(e.dataTransfer.files[0]);
                }
              }}
            >
              <UploadCloud size={32} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                Click to upload reference image
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                PNG, JPG, WEBP up to 10MB
              </p>
            </div>
          ) : (
            <div className="file-preview">
              <img src={previewUrl} alt="Reference Preview" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '0.85rem', fontWeight: '600', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  {selectedFile?.name}
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {(selectedFile?.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={removeFile}
                style={{ padding: '0.4rem', borderRadius: '50%' }}
                title="Remove image"
              >
                <X size={16} color="var(--status-failed)" />
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn-primary"
          style={{ width: '100%', marginTop: '0.5rem' }}
          disabled={isLoading || !productName.trim() || !description.trim()}
        >
          {isLoading ? (
            <>
              <span className="pulse-dot"></span> Creating Job...
            </>
          ) : (
            <>
              <Wand2 size={18} /> Generate Marketing Content
            </>
          )}
        </button>
      </form>
    </div>
  );
}
