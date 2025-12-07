import React, { useState } from 'react';
import './App.css';
import ProductOptimizer from './components/ProductOptimizer';
import HistoryView from './components/HistoryView';

function App() {
  const [activeTab, setActiveTab] = useState('optimize');

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚀 Amazon Product Optimizer</h1>
        <p>AI-Powered Product Listing Enhancement</p>
      </header>

      <nav className="tab-navigation">
        <button
          className={activeTab === 'optimize' ? 'active' : ''}
          onClick={() => setActiveTab('optimize')}
        >
          Optimize Product
        </button>
        <button
          className={activeTab === 'history' ? 'active' : ''}
          onClick={() => setActiveTab('history')}
        >
          View History
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'optimize' ? (
          <ProductOptimizer />
        ) : (
          <HistoryView />
        )}
      </main>
    </div>
  );
}

export default App;

