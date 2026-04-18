import React, { useState, useRef } from 'react';
import './index.css';

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (selectedFile) => {
    if (!selectedFile.type.match('image.*')) {
      setError("Please select an image file (jpg, png).");
      return;
    }
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError(null);
  };

  const handlePredict = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/predict', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Failed to predict");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearSelection = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getBadgeClass = (prediction) => {
    if (!prediction) return 'badge-Unknown';
    if (prediction.includes('No DR')) return 'badge-No';
    if (prediction.includes('Mild')) return 'badge-Mild';
    if (prediction.includes('Moderate')) return 'badge-Moderate';
    if (prediction.includes('Proliferative')) return 'badge-Proliferative';
    if (prediction.includes('Severe')) return 'badge-Severe';
    return 'badge-Unknown';
  };

  return (
    <div className="app-container">
      <div className="glass-panel">
        <header style={{ textAlign: 'center' }}>
          <h1>RetinaAI Analysis</h1>
          <p className="subtitle">Advanced Diabetic Retinopathy Detection</p>
        </header>

        <div className="content-grid">
          {/* Left Column: Upload */}
          <div className="upload-column">
            {!preview ? (
              <div 
                className="upload-zone" 
                onDragOver={handleDragOver} 
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <svg className="upload-icon" viewBox="0 0 24 24">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.36 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
                </svg>
                <h3>Drag & Drop Image</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>or click to browse</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/jpeg, image/png, image/jpg" 
                />
              </div>
            ) : (
              <div className="preview-container">
                <img src={preview} alt="Retina preview" className="preview-image" />
                <button className="reset-btn" onClick={clearSelection} title="Remove image">
                  ✕
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="results-column">
            <div className={`results-panel ${!result && !loading && !error ? 'empty' : ''}`}>
              {!preview && !result && !loading && !error && (
                <p>Upload a retinal scan image to begin analysis.</p>
              )}

              {loading && (
                <div style={{ textAlign: 'center' }}>
                  <div className="spinner"></div>
                  <p style={{ marginTop: '1rem', color: 'var(--accent)' }}>Analyzing image...</p>
                </div>
              )}

              {error && (
                <div style={{ color: 'var(--error)', textAlign: 'center' }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ margin: '0 auto 1rem', display: 'block' }}>
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                  <p>{error}</p>
                </div>
              )}

              {result && (
                <div className="result-content" style={{ animation: 'fadeIn 0.5s ease' }}>
                  <h3 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '1rem', fontWeight: '500' }}>Diagnotic Result</h3>
                  <div className={`result-badge ${getBadgeClass(result.prediction)}`}>
                    {result.prediction}
                  </div>
                  
                  {result.confidence !== undefined && (
                    <div style={{ marginTop: '1rem' }}>
                      <div className="progress-label">
                        <span>Confidence Score</span>
                        <span>{(result.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <div className="confidence-bar-container">
                        <div 
                          className="confidence-bar" 
                          style={{ width: `${Math.min(100, Math.max(0, result.confidence * 100))}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="action-area">
          <button 
            className="predict-btn" 
            onClick={handlePredict} 
            disabled={!file || loading}
          >
            {loading ? 'Processing...' : 'Analyze Retina Scan'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
