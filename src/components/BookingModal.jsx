import React, { useState } from 'react';
import CalendarDatePicker from './CalendarDatePicker';
import PaymentModal from './PaymentModal';
import ConfirmationPage from './ConfirmationPage';
import MedicalHistoryForm from './MedicalHistoryForm';

const BookingModal = ({ doctor, onClose }) => {
  const [currentStep, setCurrentStep] = useState('form'); // form, payment, confirmation
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showMedicalHistory, setShowMedicalHistory] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [consultationType, setConsultationType] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: '',
  });

  const [medicalData, setMedicalData] = useState(null);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason for visit is required';
    }

    if (!selectedSlot) {
      newErrors.selectedSlot = 'Please select a date and time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateForm()) {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = (paymentDetails) => {
    setShowPaymentModal(false);
    setCurrentStep('confirmation');
  };

  const isFormValid = formData.name.trim() && 
                      formData.email.trim() && 
                      formData.phone.trim() && 
                      formData.reason.trim() && 
                      selectedSlot;

  if (currentStep === 'confirmation') {
    return (
      <ConfirmationPage
        bookingDetails={{
          doctorName: doctor.name,
          specialization: doctor.specialities.map(s => s.name).join(', '),
          clinic: doctor.clinic?.name || 'Clinic',
          patientName: formData.name,
          email: formData.email,
          phone: formData.phone,
          reason: formData.reason,
          slot: selectedSlot,
          fee: doctor.fees,
          medicalData,
        }}
        onClose={onClose}
        onGoHome={() => {
          setCurrentStep('form');
          onClose();
        }}
      />
    );
  }

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>×</button>

          <h2>Book Appointment</h2>
          <div className="doctor-info-modal">
            <img src={doctor.photo} alt={doctor.name} className="doctor-modal-image" />
            <div className="doctor-details">
              <h3>{doctor.name}</h3>
              <p className="specialty">
                {doctor.specialities.map(s => s.name).join(', ')}
              </p>
              <p className="fee">Consultation Fee: ₹{doctor.fees.replace(/[^\d]/g, '')}</p>
            </div>
          </div>

          {/* Select Date and Time */}
          <div className="form-section">
            <h4>Step 1: Select Date & Time</h4>
            <CalendarDatePicker 
              onSelectSlot={(slot) => setSelectedSlot(slot)}
              onSelectConsultationType={(type) => setConsultationType(type)}
            />
            {errors.selectedSlot && <span className="error-message">{errors.selectedSlot}</span>}
          </div>

          {/* Your Details */}
          <div className="form-section">
            <h4>Step 2: Your Details</h4>
            
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter 10-digit phone number"
                maxLength="10"
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reason">Reason for Visit *</label>
              <textarea
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                placeholder="Describe your symptoms or reason for visit"
                rows="3"
                className={errors.reason ? 'input-error' : ''}
              />
              {errors.reason && <span className="error-message">{errors.reason}</span>}
            </div>

            <button 
              className="btn-secondary"
              onClick={() => setShowMedicalHistory(true)}
              style={{ width: '100%', marginTop: '10px' }}
            >
              📋 Add Medical History (Optional)
            </button>
          </div>

          <div className="modal-actions">
            <button className="btn-cancel" onClick={onClose}>Cancel</button>
            <button
              className={`btn-confirm ${isFormValid ? '' : 'disabled'}`}
              onClick={handleProceedToPayment}
              disabled={!isFormValid}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>

      {showMedicalHistory && (
        <MedicalHistoryForm 
          patientName={formData.name || 'Patient'}
          onSave={(data) => setMedicalData(data)}
          onClose={() => setShowMedicalHistory(false)}
        />
      )}

      {showPaymentModal && (
        <PaymentModal 
          doctor={doctor}
          bookingDetails={{}}
          onPaymentSuccess={handlePaymentSuccess}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </>
  );
};

export default BookingModal;
