import React from 'react';
import CalendarPage from './CalendarPage';

const CalendarPage1 = () => {
  // Jan 2025 (month 1) to Sep 2025 (month 9), 9 months
  return <CalendarPage startMonth={1} startYear={2025} monthsCount={9} />;
};

export default CalendarPage1;
