import React, { useState } from 'react';
import RescheduleModal from './RescheduleModal';
import RatingsReviewModal from './RatingsReviewModal';

const AppointmentHistory = ({ patientName, onClose }) => {
  // Sample data - in real app, fetch from backend
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctorName: 'Dr. Kshitija Jagdale',
      specialization: 'Dentist',
      date: '2026-02-20',
      time: '10:00 AM',
      status: 'upcoming',
      fee: '500',
      type: 'video',
      reason: 'Regular check-up',
      clinic: 'Smile Dental Clinic',
    },
    {
      id: 2,
      doctorName: 'Dr. Rajesh Kumar',
      specialization: 'Cardiologist',
      date: '2026-02-15',
      time: '02:00 PM',
      status: 'completed',
      fee: '1000',
      type: 'clinic',
      reason: 'Heart checkup',
      clinic: 'Heart Care Center',
    },
    {
      id: 3,
      doctorName: 'Dr. Priya Sharma',
      specialization: 'Dermatologist',
      date: '2026-02-10',
      time: '11:00 AM',
      status: 'completed',
      fee: '800',
      type: 'clinic',
      reason: 'Skin consultation',
      clinic: 'Skin Clinic',
    },
  ]);

  const [activeTab, setActiveTab] = useState('upcoming');
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [appointmentToReschedule, setAppointmentToReschedule] = useState(null);
  const [showRatingsModal, setShowRatingsModal] = useState(false);
  const [appointmentToRate, setAppointmentToRate] = useState(null);

  const filteredAppointments = appointments.filter(apt => apt.status === activeTab);

  const handleReschedule = (appointmentId) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    setAppointmentToReschedule(appointment);
    setShowRescheduleModal(true);
  };

  const handleConfirmReschedule = (newDateTime) => {
    if (appointmentToReschedule) {
      const updatedAppointments = appointments.map(apt => 
        apt.id === appointmentToReschedule.id 
          ? { ...apt, date: newDateTime.newDate, time: newDateTime.newTime }
          : apt
      );
      setAppointments(updatedAppointments);
      setShowRescheduleModal(false);
      setAppointmentToReschedule(null);
      alert('✓ Appointment rescheduled successfully!');
    }
  };

  const handleRateDoctor = (appointmentId) => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    setAppointmentToRate(appointment);
    setShowRatingsModal(true);
  };

  const handleSubmitReview = (reviewData) => {
    console.log('Review submitted:', reviewData);
    // In a real app, this would be sent to the backend
  };

  const handleCancel = (appointmentId) => {
    alert(`Cancel appointment ${appointmentId}`);
  };

  const handleJoinMeeting = (appointmentId) => {
    alert(`Opening video call for appointment ${appointmentId}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString + 'T00:00').toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isPastAppointment = (dateString) => {
    return new Date(dateString + 'T00:00') < new Date();
  };

  return (
    <div className="appointment-history-modal">
      <div className="modal-content history-form">
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>My Appointments</h2>
        <p className="subtitle">Welcome back, {patientName}</p>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            📅 Upcoming ({appointments.filter(a => a.status === 'upcoming').length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveTab('completed')}
          >
            ✅ Completed ({appointments.filter(a => a.status === 'completed').length})
          </button>
        </div>

        <div className="appointments-list">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map(appointment => (
              <div key={appointment.id} className="appointment-card">
                <div className="appointment-header">
                  <div className="doctor-info">
                    <h4>{appointment.doctorName}</h4>
                    <p className="specialization">{appointment.specialization}</p>
                  </div>
                  <span className={`status-badge ${appointment.status}`}>
                    {appointment.status === 'upcoming' ? '📌 Upcoming' : '✓ Completed'}
                  </span>
                </div>

                <div className="appointment-details">
                  <div className="detail">
                    <span className="icon">📅</span>
                    <span className="text">{formatDate(appointment.date)}</span>
                  </div>
                  <div className="detail">
                    <span className="icon">🕐</span>
                    <span className="text">{appointment.time}</span>
                  </div>
                  <div className="detail">
                    <span className="icon">🏥</span>
                    <span className="text">{appointment.clinic}</span>
                  </div>
                  <div className="detail">
                    <span className="icon">💬</span>
                    <span className="text">{appointment.reason}</span>
                  </div>
                </div>

                <div className="consultation-type">
                  <span className={`type-badge ${appointment.type}`}>
                    {appointment.type === 'video'
                      ? '📹 Video Consultation'
                      : '🏥 In-Clinic'}
                  </span>
                  <span className="fee">₹{appointment.fee}</span>
                </div>

                <div className="appointment-actions">
                  {appointment.status === 'upcoming' && (
                    <>
                      {appointment.type === 'video' && (
                        <button
                          className="btn-action join-btn"
                          onClick={() => handleJoinMeeting(appointment.id)}
                        >
                          📹 Join Meeting
                        </button>
                      )}
                      <button
                        className="btn-action reschedule-btn"
                        onClick={() => handleReschedule(appointment.id)}
                      >
                        📅 Reschedule
                      </button>
                      <button
                        className="btn-action cancel-btn"
                        onClick={() => handleCancel(appointment.id)}
                      >
                        ✕ Cancel
                      </button>
                    </>
                  )}
                  {appointment.status === 'completed' && (
                    <button 
                      className="btn-action rate-btn"
                      onClick={() => handleRateDoctor(appointment.id)}
                    >
                      ⭐ Rate Doctor
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="no-appointments">
              <p>
                {activeTab === 'upcoming'
                  ? 'No upcoming appointments. Book an appointment with a doctor.'
                  : 'No completed appointments yet.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {showRescheduleModal && appointmentToReschedule && (
        <RescheduleModal 
          appointment={appointmentToReschedule}
          onConfirm={handleConfirmReschedule}
          onClose={() => {
            setShowRescheduleModal(false);
            setAppointmentToReschedule(null);
          }}
        />
      )}

      {showRatingsModal && appointmentToRate && (
        <RatingsReviewModal 
          appointment={appointmentToRate}
          onClose={() => {
            setShowRatingsModal(false);
            setAppointmentToRate(null);
          }}
          onSubmit={handleSubmitReview}
        />
      )}
    </div>
  );
};

export default AppointmentHistory;
