import React, { useState } from 'react';

const RescheduleModal = ({ appointment, onConfirm, onClose }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    setSelectedDate('');
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    setSelectedDate('');
  };

  const handleDateClick = (day) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateString = `${year}-${month}-${dayStr}`;
    
    // Check if past date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const selectedDate = new Date(year, currentMonth.getMonth(), day);
    selectedDate.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) return;
    
    setSelectedDate(dateString);
    setSelectedTime('');
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }

    onConfirm({
      newDate: selectedDate,
      newTime: selectedTime
    });
  };

  const days = [];
  const totalDays = daysInMonth(currentMonth);
  const firstDay = firstDayOfMonth(currentMonth);

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    days.push(i);
  }

  const monthName = currentMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const selectedDateObj = selectedDate ? new Date(selectedDate + 'T00:00') : null;

  return (
    <div className="reschedule-modal-overlay" onClick={onClose}>
      <div className="reschedule-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="reschedule-header">
          <h3>Reschedule Appointment</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="reschedule-body">
          <div className="appointment-info">
            <p><strong>Doctor:</strong> {appointment.doctorName}</p>
            <p><strong>Current Date:</strong> {new Date(appointment.date + 'T00:00').toLocaleDateString('en-IN', { dateStyle: 'medium' })} at {appointment.time}</p>
          </div>

          <div className="reschedule-calendar-section">
            <h4>Select New Date</h4>
            
            <div className="calendar-header-reschedule">
              <button onClick={handlePrevMonth} className="month-nav-btn">←</button>
              <h5>{monthName}</h5>
              <button onClick={handleNextMonth} className="month-nav-btn">→</button>
            </div>

            <div className="calendar-weekdays">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="weekday">
                  {day}
                </div>
              ))}
            </div>

            <div className="calendar-days-reschedule">
              {days.map((day, index) => {
                if (!day) return <div key={index}></div>;
                
                const year = currentMonth.getFullYear();
                const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
                const dayStr = String(day).padStart(2, '0');
                const dateString = `${year}-${month}-${dayStr}`;
                
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const checkDate = new Date(year, currentMonth.getMonth(), day);
                checkDate.setHours(0, 0, 0, 0);
                const isPast = checkDate < today;
                const isSelected = dateString === selectedDate;

                return (
                  <button
                    key={index}
                    className={`calendar-day ${isPast ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
                    onClick={() => !isPast && handleDateClick(day)}
                    disabled={isPast}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDate && (
            <div className="reschedule-time-section">
              <h4>Select New Time</h4>
              <div className="time-slots-reschedule">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedDate && selectedTime && (
            <div className="reschedule-summary">
              <p>✓ New Appointment: <strong>{new Date(selectedDate + 'T00:00').toLocaleDateString('en-IN', { dateStyle: 'medium' })} at {selectedTime}</strong></p>
            </div>
          )}

          <div className="reschedule-actions">
            <button className="btn-cancel" onClick={onClose}>Cancel</button>
            <button 
              className="btn-confirm" 
              onClick={handleConfirm}
              disabled={!selectedDate || !selectedTime}
            >
              Confirm Reschedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RescheduleModal;
