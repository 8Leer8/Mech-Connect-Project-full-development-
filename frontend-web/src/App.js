import React, { useState } from 'react';
import './App.css';

function App() {
  const [demoMessage, setDemoMessage] = useState('Welcome to Mechconnect!');
  const [isLoading, setIsLoading] = useState(false);

  // Demo button handler (placeholder for future backend integration)
  const handleDemoClick = () => {
    setIsLoading(true);
    // Simulate loading for demo purposes
    setTimeout(() => {
      setDemoMessage('Demo button clicked! Backend integration coming soon...');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mechconnect Frontend</h1>
        <p className="demo-message">{demoMessage}</p>
        
        <div className="demo-actions">
          <button 
            onClick={handleDemoClick}
            disabled={isLoading}
            className="demo-button"
          >
            {isLoading ? 'Loading...' : 'Demo Action'}
          </button>
        </div>

        <div className="info-section">
          <h3>Project Status</h3>
          <ul>
            <li>✅ React Frontend - Ready</li>
            <li>🔄 Backend Integration - Coming Soon</li>
            <li>📱 Mobile App - In Development</li>
          </ul>
        </div>

        {/* Commented out backend integration code - ready to uncomment later */}
        {/*
        // Backend integration code (uncomment when ready):
        // import { getHello } from '../shared/api.js';
        // 
        // const fetchData = async () => {
        //   try {
        //     const response = await getHello();
        //     setMessage(response.message);
        //   } catch (error) {
        //     setError('Backend not available');
        //   }
        // };
        */}
      </header>
    </div>
  );
}

export default App;