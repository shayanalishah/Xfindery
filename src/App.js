import React from 'react';
import './App.css';

function App() {
  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1>Your Landing Page</h1>
      <iframe
        src="https://offers-daily.carrd.co/"
        title="Landing Page"
        style={{ width: '80%', height: '70%', border: '1px solid #ccc', borderRadius: '10px' }}
      ></iframe>

      <a href="https://t.crjmpy.com/395657/7524?bo=2753,2754,2755,2756&aff_sub5=SF_006OG000004lmDN" target="_blank" rel="noopener noreferrer">
        <button style={{ marginTop: '20px', padding: '15px 30px', fontSize: '18px', borderRadius: '8px', cursor: 'pointer' }}>
          Continue
        </button>
      </a>
    </div>
  );
}

export default App;