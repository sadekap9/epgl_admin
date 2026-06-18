import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon, CalendarIcon } from './Icons';

export default function CalendarWidget({ calendarDate, setCalendarDate, triggerToast }) {
  const handlePrevDay = () => {
    const prev = new Date(calendarDate);
    prev.setDate(prev.getDate() - 1);
    setCalendarDate(prev);
    triggerToast(`Viewing schedules for ${formatCalendarDate(prev)}`);
  };

  const handleNextDay = () => {
    const next = new Date(calendarDate);
    next.setDate(next.getDate() + 1);
    setCalendarDate(next);
    triggerToast(`Viewing schedules for ${formatCalendarDate(next)}`);
  };

  const formatCalendarDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="dashboard-card">
      <div className="calendar-header">
        <div className="calendar-title-group">
          <span className="calendar-label">Calendar</span>
          <span className="calendar-sublabel">Today</span>
        </div>
        <div className="calendar-nav">
          <button className="calendar-nav-btn" onClick={handlePrevDay}>
            <ChevronLeftIcon />
          </button>
          <span className="calendar-date-display">{formatCalendarDate(calendarDate)}</span>
          <button className="calendar-nav-btn" onClick={handleNextDay}>
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      <div className="calendar-body">
        <div className="calendar-empty-icon-box">
          <CalendarIcon />
        </div>
        <span className="calendar-empty-text">No events for today</span>
      </div>
    </div>
  );
}
