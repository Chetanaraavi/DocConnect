import React, { useState } from 'react';

const CalendarDatePicker = ({ onSelectSlot, onSelectConsultationType }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [consultationType, setConsultationType] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Generate time slots for selected date
  const timeSlots = [
    { id: 1, time: '09:00 AM' },
    { id: 2, time: '09:30 AM' },
    { id: 3, time: '10:00 AM' },
    { id: 4, time: '10:30 AM' },
    { id: 5, time: '02:00 PM' },
    { id: 6, time: '02:30 PM' },
    { id: 7, time: '03:00 PM' },
    { id: 8, time: '03:30 PM' },
    { id: 9, time: '04:00 PM' },
    { id: 10, time: '04:30 PM' },
  ];

  // Get days in month
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  // Get first day of month
  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Days of month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));
    }

    return days;
  };

  // Check if date is past
  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  // Check if date is today
  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // Format date
  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const handlePrevMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentMonth(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentMonth(newDate);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleSlotSelect = (slot) => {
    if (selectedDate && consultationType) {
      onSelectSlot({
        date: formatDate(selectedDate),
        time: slot.time,
        fullDate: selectedDate,
        consultationType,
      });
    }
  };

  const calendarDays = generateCalendarDays();
  const daysInWeeks = Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, i) =>
    calendarDays.slice(i * 7, (i + 1) * 7)
  );

  return (
    <div className="calendar-picker">
      {/* Consultation Type Selection */}
      <div className="consultation-type-section">
        <h4>Select Consultation Type</h4>
        <div className="consultation-types">
          <button
            className={`consultation-btn ${consultationType === 'video' ? 'active' : ''}`}
            onClick={() => {
              setConsultationType('video');
              onSelectConsultationType('video');
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3z" />
            </svg>
            Video Consultation
          </button>
          <button
            className={`consultation-btn ${consultationType === 'clinic' ? 'active' : ''}`}
            onClick={() => {
              setConsultationType('clinic');
              onSelectConsultationType('clinic');
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            In-Clinic Consultation
          </button>
          <button
            className={`consultation-btn ${consultationType === 'home' ? 'active' : ''}`}
            onClick={() => {
              setConsultationType('home');
              onSelectConsultationType('home');
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.5 1.5H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6.5" />
              <circle cx="13.5" cy="4.5" r="1.5" />
            </svg>
            Home Service
          </button>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="calendar-section">
        <div className="calendar-header">
          <button onClick={handlePrevMonth}>&lt;</button>
          <h4>
            {currentMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
          </h4>
          <button onClick={handleNextMonth}>&gt;</button>
        </div>

        <div className="weekdays">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="weekday">
              {day}
            </div>
          ))}
        </div>

        <div className="calendar-grid">
          {daysInWeeks.map((week, weekIdx) => (
            <React.Fragment key={weekIdx}>
              {week.map((day, dayIdx) => (
                <button
                  key={`${weekIdx}-${dayIdx}`}
                  className={`calendar-day ${
                    day === null ? 'empty' : ''
                  } ${day && isPastDate(day) ? 'disabled' : ''} ${
                    day && isToday(day) ? 'today' : ''
                  } ${
                    day && selectedDate && day.toDateString() === selectedDate.toDateString()
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() => day && !isPastDate(day) && handleDateSelect(day)}
                  disabled={day === null || (day && isPastDate(day))}
                >
                  {day ? day.getDate() : ''}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Time Slots Section */}
      {selectedDate && consultationType && (
        <div className="timeslots-section">
          <h4>Select Time Slot for {formatDate(selectedDate)}</h4>
          <div className="timeslots-grid">
            {timeSlots.map(slot => (
              <button
                key={slot.id}
                className="timeslot-btn"
                onClick={() => handleSlotSelect(slot)}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarDatePicker;
