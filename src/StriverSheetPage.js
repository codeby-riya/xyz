import React, { useState, useEffect } from 'react';
import './CalendarPage.css';

const TOPICS = [
  'Basics',
  'Sorting Techniques',
  'Arrays',
  'Binary Search',
  'Strings',
  'Linked List',
  'Recursion',
  'Bit Manipulation',
  'Stacks & Queues',
  'Sliding Window & Two Pointer',
  'Heaps',
  'Greedy Algorithms',
  'Binary Tree',
  'Binary Search Trees',
  'Graph',
  'Dynamic Programming',
  'Tries',
  'string hard',
];

const STORAGE_KEY = 'striver-sheet-topics';

const StriverSheetPage = () => {
  const [checked, setChecked] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setChecked(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const handleCheck = (topic) => {
    setChecked((prev) => ({ ...prev, [topic]: !prev[topic] }));
  };

  return (
    <div className="calendar-cute" style={{ maxWidth: 600, margin: '32px auto', padding: '24px' }}>
      <div className="days-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {TOPICS.map((topic, idx) => (
          <label key={topic} className="day-cell" style={{ minWidth: 'unset', fontSize: '1rem', background: 'rgba(255,246,251,0.8)', boxShadow: '0 1px 4px #f8bbd0', borderRadius: '8px', padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
            <input
              type="checkbox"
              checked={!!checked[topic]}
              onChange={() => handleCheck(topic)}
              style={{ marginRight: '12px' }}
            />
            <span className="date-label" style={{ color: '#b85fc6', fontWeight: 'bold' }}>{idx + 1}. {topic}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default StriverSheetPage;
