import React, { useState } from 'react';

const ConfirmationPage = ({ bookingDetails, onClose, onGoHome }) => {
  const bookingReference = `BOOK${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const bookingDate = new Date();

  const handleDownloadReceipt = () => {
    const receiptContent = `
APPOINTMENT BOOKING CONFIRMATION
================================

Booking Reference: ${bookingReference}
Booking Date: ${bookingDate.toLocaleDateString('en-IN')}

DOCTOR DETAILS
--------------
Name: ${bookingDetails.doctorName}
Specialization: ${bookingDetails.specialization}
Clinic: ${bookingDetails.clinic}

PATIENT DETAILS
--------------
Name: ${bookingDetails.patientName}
Email: ${bookingDetails.email}
Phone: ${bookingDetails.phone}

APPOINTMENT DETAILS
-------------------
Date: ${bookingDetails.slot.date}
Time: ${bookingDetails.slot.time}
Type: ${bookingDetails.slot.consultationType}
Reason: ${bookingDetails.reason}

PAYMENT DETAILS
---------------
Consultation Fee: ₹${bookingDetails.fee}
Platform Fee: ₹50
Total Amount: ₹${parseInt(bookingDetails.fee) + 50}
Status: Paid

---
A confirmation email has been sent to ${bookingDetails.email}
You will receive SMS reminders 24 hours and 2 hours before the appointment.
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(receiptContent));
    element.setAttribute('download', `appointment_${bookingReference}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleAddToCalendar = (calendarType) => {
    const eventTitle = `Appointment with Dr. ${bookingDetails.doctorName}`;
    const eventDescription = `Consultation for: ${bookingDetails.reason}`;
    const startDate = new Date(bookingDetails.slot.fullDate);
    const [hours, minutes] = bookingDetails.slot.time.match(/\d+/g);
    const isPM = bookingDetails.slot.time.includes('PM');
    startDate.setHours(isPM && hours !== '12' ? parseInt(hours) + 12 : hours, minutes);

    const endDate = new Date(startDate.getTime() + 30 * 60000); // 30 minutes appointment

    if (calendarType === 'google') {
      const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${startDate.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}/${endDate.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}&details=${encodeURIComponent(eventDescription)}`;
      window.open(googleCalendarUrl, '_blank');
    }
  };

  return (
    <div className="confirmation-page">
      <div className="confirmation-container">
        <div className="success-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="36" fill="#d4f4dd" stroke="#2a5885" strokeWidth="2" />
            <path d="M30 40l8 8 16-16" stroke="#27ae60" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <h2>Appointment Confirmed!</h2>
        <p className="booking-ref">Reference: <strong>{bookingReference}</strong></p>

        <div className="confirmation-details">
          <div className="detail-section">
            <h4>Doctor Information</h4>
            <div className="detail-row">
              <span className="label">Name:</span>
              <span className="value">{bookingDetails.doctorName}</span>
            </div>
            <div className="detail-row">
              <span className="label">Specialization:</span>
              <span className="value">{bookingDetails.specialization}</span>
            </div>
            <div className="detail-row">
              <span className="label">Clinic:</span>
              <span className="value">{bookingDetails.clinic}</span>
            </div>
          </div>

          <div className="detail-section">
            <h4>Appointment Details</h4>
            <div className="detail-row">
              <span className="label">Date:</span>
              <span className="value">{bookingDetails.slot.date}</span>
            </div>
            <div className="detail-row">
              <span className="label">Time:</span>
              <span className="value">{bookingDetails.slot.time}</span>
            </div>
            <div className="detail-row">
              <span className="label">Type:</span>
              <span className="value badge">{bookingDetails.slot.consultationType}</span>
            </div>
          </div>

          <div className="detail-section">
            <h4>Payment Summary</h4>
            <div className="detail-row">
              <span className="label">Consultation Fee:</span>
              <span className="value">₹{bookingDetails.fee}</span>
            </div>
            <div className="detail-row">
              <span className="label">Platform Fee:</span>
              <span className="value">₹50</span>
            </div>
            <div className="detail-row total">
              <span className="label">Total Amount Paid:</span>
              <span className="value">₹{parseInt(bookingDetails.fee) + 50}</span>
            </div>
          </div>

          <div className="detail-section info-box">
            <h4>📧 What's Next?</h4>
            <ul>
              <li>A confirmation email has been sent to <strong>{bookingDetails.email}</strong></li>
              <li>You'll receive an SMS reminder 24 hours before the appointment</li>
              <li>Another reminder will be sent 2 hours before the appointment</li>
              <li>Download or add the appointment to your calendar</li>
            </ul>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn-secondary" onClick={handleDownloadReceipt}>
            📥 Download Receipt
          </button>
          <button className="btn-secondary" onClick={() => handleAddToCalendar('google')}>
            📅 Add to Google Calendar
          </button>
          <button className="btn-secondary" onClick={() => handleAddToCalendar('outlook')}>
            📅 Add to Outlook
          </button>
        </div>

        <div className="modal-actions">
          <button className="btn-primary" onClick={onGoHome}>
            Continue Shopping
          </button>
        </div>

        <div className="support-section">
          <p>Need help? <a href="#support">Contact Support</a> | <a href="#faq">View FAQ</a></p>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
