import React from 'react';
import FakeDetector from './fake_detection';

function App() {
  return (
    <div>
      <header style={{ display: 'flex', alignItems: 'center', padding: '1rem', backgroundColor: '#0a0a0f', borderBottom: '1px solid #222' }}>
        <img src="/zen-forensics-logo.svg" alt="Zen-forensics Logo" style={{ width: '40px', height: '40px', marginRight: '1rem' }} />
        <h1 style={{ color: '#00ffff', fontSize: '1.5rem', margin: 0 }}>Zen-forensics</h1>
      </header>
      <FakeDetector />
    </div>
  );
}

export default App;