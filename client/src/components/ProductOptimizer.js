import React, { useState } from 'react';
import axios from 'axios';
import './ProductOptimizer.css';

const ProductOptimizer = () => {
  const [asin, setAsin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/products/optimize', {
        asin: asin.trim()
      });

      setResult(response.data);
      setAsin(''); // Clear input after successful submission
    } catch (err) {
      // Get detailed error message from backend
      const errorMessage = err.response?.data?.error || 
                          err.response?.data?.message || 
                          err.message || 
                          'Failed to optimize product. Please check server console for details.';
      
      setError(errorMessage);
      console.error('Error details:', {
        message: errorMessage,
        status: err.response?.status,
        data: err.response?.data,
        fullError: err
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-optimizer">
      <div className="optimizer-card">
        <h2>Enter Amazon ASIN</h2>
        <p className="subtitle">Get AI-optimized product listing suggestions</p>

        <form onSubmit={handleSubmit} className="asin-form">
          <div className="input-group">
            <input
              type="text"
              value={asin}
              onChange={(e) => setAsin(e.target.value)}
              placeholder="Enter ASIN (e.g., B08N5WRWNW)"
              required
              disabled={loading}
              className="asin-input"
            />
            <button
              type="submit"
              disabled={loading || !asin.trim()}
              className="submit-btn"
            >
              {loading ? 'Optimizing...' : 'Optimize'}
            </button>
          </div>
        </form>

        {error && (
          <div className="error-message">
            <span>⚠️</span> {error}
          </div>
        )}

        {result && (
          <div className="results-container">
            <div className="results-header">
              <h3>Optimization Results for ASIN: {result.asin}</h3>
              <span className="timestamp">{new Date(result.timestamp).toLocaleString()}</span>
            </div>

            <div className="comparison-grid">
              {/* Title Comparison */}
              <div className="comparison-section">
                <h4>Title</h4>
                <div className="comparison-cards">
                  <div className="original-card">
                    <div className="card-label">Original</div>
                    <div className="card-content">{result.original.title}</div>
                  </div>
                  <div className="optimized-card">
                    <div className="card-label">Optimized ✨</div>
                    <div className="card-content">{result.optimized.title}</div>
                  </div>
                </div>
              </div>

              {/* Bullet Points Comparison */}
              <div className="comparison-section">
                <h4>Bullet Points</h4>
                <div className="comparison-cards">
                  <div className="original-card">
                    <div className="card-label">Original</div>
                    <div className="card-content">
                      <ul>
                        {result.original.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="optimized-card">
                    <div className="card-label">Optimized ✨</div>
                    <div className="card-content">
                      <ul>
                        {result.optimized.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Comparison */}
              <div className="comparison-section">
                <h4>Description</h4>
                <div className="comparison-cards">
                  <div className="original-card">
                    <div className="card-label">Original</div>
                    <div className="card-content description-text">
                      {result.original.description || 'No description available'}
                    </div>
                  </div>
                  <div className="optimized-card">
                    <div className="card-label">Optimized ✨</div>
                    <div className="card-content description-text">
                      {result.optimized.description}
                    </div>
                  </div>
                </div>
              </div>

              {/* Keywords */}
              <div className="keywords-section">
                <h4>Suggested Keywords</h4>
                <div className="keywords-container">
                  {result.optimized.keywords.map((keyword, idx) => (
                    <span key={idx} className="keyword-tag">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductOptimizer;

