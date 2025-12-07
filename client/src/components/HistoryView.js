import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './HistoryView.css';

const HistoryView = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedAsin, setSelectedAsin] = useState(null);
  const [asinFilter, setAsinFilter] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const url = selectedAsin
        ? `http://localhost:5000/api/products/history/${selectedAsin}`
        : 'http://localhost:5000/api/products/history';
      const response = await axios.get(url);
      setHistory(response.data.history || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch history');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAsinFilter = () => {
    if (asinFilter.trim()) {
      setSelectedAsin(asinFilter.trim());
      fetchHistory();
    } else {
      setSelectedAsin(null);
      fetchHistory();
    }
  };

  const clearFilter = () => {
    setAsinFilter('');
    setSelectedAsin(null);
    fetchHistory();
  };

  if (loading) {
    return (
      <div className="history-view">
        <div className="history-card">
          <div className="loading-spinner">Loading history...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="history-view">
      <div className="history-card">
        <h2>Optimization History</h2>
        <p className="subtitle">View past optimizations and track improvements</p>

        <div className="filter-section">
          <div className="filter-input-group">
            <input
              type="text"
              value={asinFilter}
              onChange={(e) => setAsinFilter(e.target.value)}
              placeholder="Filter by ASIN (optional)"
              className="filter-input"
              onKeyPress={(e) => e.key === 'Enter' && handleAsinFilter()}
            />
            <button onClick={handleAsinFilter} className="filter-btn">
              Filter
            </button>
            {selectedAsin && (
              <button onClick={clearFilter} className="clear-btn">
                Clear
              </button>
            )}
          </div>
          {selectedAsin && (
            <p className="filter-info">Showing results for ASIN: {selectedAsin}</p>
          )}
        </div>

        {error && (
          <div className="error-message">
            <span>⚠️</span> {error}
          </div>
        )}

        {history.length === 0 ? (
          <div className="empty-state">
            <p>No optimization history found.</p>
            <p className="empty-subtitle">Start optimizing products to see history here.</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-item-header">
                  <div>
                    <h3>ASIN: {item.asin}</h3>
                    <span className="history-date">
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="history-comparison">
                  <div className="history-section">
                    <h4>Title</h4>
                    <div className="history-cards">
                      <div className="history-original">
                        <div className="history-label">Original</div>
                        <div>{item.original.title}</div>
                      </div>
                      <div className="history-optimized">
                        <div className="history-label">Optimized ✨</div>
                        <div>{item.optimized.title}</div>
                      </div>
                    </div>
                  </div>

                  <div className="history-section">
                    <h4>Bullet Points</h4>
                    <div className="history-cards">
                      <div className="history-original">
                        <div className="history-label">Original</div>
                        <ul>
                          {item.original.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="history-optimized">
                        <div className="history-label">Optimized ✨</div>
                        <ul>
                          {item.optimized.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="history-section">
                    <h4>Description</h4>
                    <div className="history-cards">
                      <div className="history-original">
                        <div className="history-label">Original</div>
                        <div className="history-description">
                          {item.original.description || 'No description'}
                        </div>
                      </div>
                      <div className="history-optimized">
                        <div className="history-label">Optimized ✨</div>
                        <div className="history-description">
                          {item.optimized.description}
                        </div>
                      </div>
                    </div>
                  </div>

                  {item.optimized.keywords && item.optimized.keywords.length > 0 && (
                    <div className="history-keywords">
                      <h4>Keywords</h4>
                      <div className="keywords-list">
                        {item.optimized.keywords.map((keyword, idx) => (
                          <span key={idx} className="keyword-badge">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryView;

