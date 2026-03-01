import React from 'react';
import CalendarPage from './CalendarPage';

const CalendarPage2 = () => {
  // Oct 2025 (month 10) to Jun 2026 (month 6), 9 months
  return <CalendarPage startMonth={10} startYear={2025} monthsCount={9} />;
};

export default CalendarPage2;
