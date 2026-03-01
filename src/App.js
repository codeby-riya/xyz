import React, { useState } from 'react';
import CalendarPage1 from './CalendarPage1';
import CalendarPage2 from './CalendarPage2';
import StriverSheetPage from './StriverSheetPage';
import './App.css';

function App() {
  const [page, setPage] = useState(1);
  return (
    <div className="App">
      <div style={{ textAlign: 'center', margin: '16px' }}>
        <button
          style={{
            background: '#b85fc6', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', marginRight: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', boxShadow: '0 1px 4px #f8bbd0'
          }}
          onClick={() => setPage(1)}
        >
          Jan–Sep 2025
        </button>
        <button
          style={{
            background: '#b85fc6', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', marginRight: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', boxShadow: '0 1px 4px #f8bbd0'
          }}
          onClick={() => setPage(2)}
        >
          Oct 2025–Jun 2026
        </button>
        <button
          style={{
            background: '#b85fc6', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', boxShadow: '0 1px 4px #f8bbd0'
          }}
          onClick={() => setPage(3)}
        >
          Striver Sheet Topics
        </button>
      </div>
      {page === 1 && <CalendarPage1 />}
      {page === 2 && <CalendarPage2 />}
      {page === 3 && <StriverSheetPage />}
    </div>
  );
}

export default App;
