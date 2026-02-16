import React, { useState } from 'react';
import BookingModal from './BookingModal';

const DoctorCard = ({ doctor }) => {
  const [showModal, setShowModal] = useState(false);

  const handleBookAppointment = () => {
    setShowModal(true);
  };

  return (
    <div className="doctor-card" data-testid="doctor-card">
      <div className="doctor-image">
        <img src={doctor.photo} alt={doctor.name} />
      </div>
      <div className="doctor-info">
        <div className="doctor-header">
          <h2 data-testid="doctor-name">{doctor.name}</h2>
          <div className="doctor-specialty" data-testid="doctor-specialty">
            {doctor.specialities.map((specialty, index) => (
              <span key={index}>
                {specialty.name}{index < doctor.specialities.length - 1 ? ', ' : ''}
              </span>
            ))}
          </div>
          <div className="doctor-specialty-tags">
            {doctor.specialities.slice(0, 2).map((specialty, index) => (
              <span key={index} className="specialty-tag">
                {specialty.name}
              </span>
            ))}
          </div>
          <p className="doctor-experience" data-testid="doctor-experience">{doctor.experience}</p>
        </div>

        {doctor.clinic && (
          <div className="clinic-info">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
            </svg>
            <span>
              {doctor.clinic.name}
              {doctor.clinic.address && `, ${doctor.clinic.address.locality}, ${doctor.clinic.address.city}`}
            </span>
          </div>
        )}

        <div className="fee-section">
          <p className="fee" data-testid="doctor-fee">₹ {doctor.fees.replace(/[^\d]/g, '')}</p>
          <button 
            className="book-appointment" 
            onClick={handleBookAppointment}
          >
            Book Appointment
          </button>
        </div>
      </div>

      {showModal && <BookingModal doctor={doctor} onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default DoctorCard;