import React, { useState, useEffect } from 'react';
import './CalendarPage.css';

function getMonths(start, count) {
  const months = [];
  let date = new Date(start);
  for (let i = 0; i < count; i++) {
    months.push({
      year: date.getFullYear(),
      month: date.getMonth(),
      name: date.toLocaleString('default', { month: 'long' })
    });
    date.setMonth(date.getMonth() + 1);
  }
  return months;
}

function getDays(year, month) {
  const days = [];
  const date = new Date(year, month, 1);
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
}

const STORAGE_KEY = 'cute-calendar-checkboxes';

const QUOTES = [
  'You are doing amazing! 💖',
  'Small steps every day!',
  'Keep going, Kitty!',
  'Your future self will thank you!',
  'Progress, not perfection!',
  'You got this! 🐾',
];

function getRandomQuote() {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

const CalendarPage = ({ startMonth, startYear, monthsCount }) => {
  const months = getMonths(`${startYear}-${String(startMonth).padStart(2, '0')}-01`, monthsCount);
  const [checked, setChecked] = useState({});

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setChecked(JSON.parse(saved));
  }, []);

  // Save to localStorage whenever checked changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const handleCheck = (dateStr) => {
    setChecked((prev) => ({ ...prev, [dateStr]: !prev[dateStr] }));
  };

  return (
    <div className="calendar-cute">
      <div className="quote-box">Consistency is the key!</div>
      {months.map(({ year, month, name }) => (
        <div key={`${year}-${month}`} className="month-block">
          <h2 className="month-title">{name} {year}</h2>
          <div className="days-grid">
            {getDays(year, month).map((date) => {
              const dateStr = date.toISOString().slice(0, 10);
              return (
                <label key={dateStr} className="day-cell">
                  <input
                    type="checkbox"
                    checked={!!checked[dateStr]}
                    onChange={() => handleCheck(dateStr)}
                  />
                  <span className="date-label">{date.getDate()}</span>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CalendarPage;
