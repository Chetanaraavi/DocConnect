import { useState } from 'react';

function EmergencyBookingModal({ onClose }) {
  const [phone, setPhone] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = () => {
    if (!phone.trim() || phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    setIsConnecting(true);
    
    // Simulate connection delay
    setTimeout(() => {
      alert(`🚨 EMERGENCY CONSULTATION INITIATED\n\nConnecting to nearest available doctor...\n\nPhone: ${phone}\nConsultation: Video Call\nEstimated Connect Time: 30-60 seconds\n\nDr. Rajesh Kumar will call you shortly.`);
      setIsConnecting(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="emergency-modal-overlay" onClick={onClose}>
      <div className="emergency-modal-content emergency-quick-modal" onClick={(e) => e.stopPropagation()}>
        <div className="emergency-modal-header">
          <h2>🚨 Emergency Consultation</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="emergency-modal-body">
          <div className="emergency-quick-content">
            <p className="emergency-subtitle">Get immediate medical help</p>
            
            <div className="emergency-info-box">
              <p>✓ Connect with a doctor in 30-60 seconds</p>
              <p>✓ Direct video call consultation</p>
              <p>✓ Available 24/7</p>
            </div>

            <div className="form-group">
              <label>Your Phone Number *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Enter 10-digit mobile number"
                className="emergency-input"
                maxLength="10"
                disabled={isConnecting}
              />
              {phone.length > 0 && phone.length < 10 && (
                <p style={{ color: '#dc3545', fontSize: '12px', margin: '5px 0 0 0' }}>
                  Please enter 10 digits
                </p>
              )}
            </div>

            <button 
              className={`emergency-connect-btn ${isConnecting ? 'connecting' : ''}`}
              onClick={handleConnect}
              disabled={isConnecting}
            >
              {isConnecting ? (
                <>
                  <span className="loading-spinner"></span>
                  Connecting...
                </>
              ) : (
                '🚀 Connect Me Now'
              )}
            </button>

            <p className="emergency-note">
              No forms. No waiting. Just instant help.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmergencyBookingModal;
