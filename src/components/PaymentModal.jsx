import React, { useState } from 'react';

const PaymentModal = ({ doctor, bookingDetails, onPaymentSuccess, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });
  const [upiData, setUpiData] = useState({ upiId: '' });
  const [processing, setProcessing] = useState(false);

  const totalAmount = parseInt(doctor.fees) + 50;

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      formattedValue = formattedValue.slice(0, 19);
    } else if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
      }
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    setCardData(prev => ({
      ...prev,
      [name]: formattedValue,
    }));
  };

  const handleUPIChange = (e) => {
    const { value } = e.target;
    setUpiData({ upiId: value });
  };

  const validateCardData = () => {
    if (!cardData.cardName.trim()) return false;
    if (cardData.cardNumber.replace(/\s/g, '').length !== 16) return false;
    if (cardData.expiryDate.length !== 5) return false;
    if (cardData.cvv.length !== 3) return false;
    return true;
  };

  const validateUPI = () => {
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/;
    return upiRegex.test(upiData.upiId);
  };

  const handlePayment = async () => {
    let isValid = false;
    if (paymentMethod === 'card') {
      isValid = validateCardData();
    } else if (paymentMethod === 'upi') {
      isValid = validateUPI();
    } else {
      isValid = true;
    }

    if (!isValid) {
      alert('Please enter valid payment details');
      return;
    }

    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      onPaymentSuccess({
        transactionId: `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        method: paymentMethod,
        amount: totalAmount,
      });
    }, 2000);
  };

  return (
    <div className="payment-modal">
      <div className="payment-container">
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>Complete Payment</h2>

        <div className="payment-summary">
          <div className="summary-item">
            <span>Consultation Fee</span>
            <span>₹{doctor.fees}</span>
          </div>
          <div className="summary-item">
            <span>Platform Fee</span>
            <span>₹50</span>
          </div>
          <div className="summary-item total">
            <span>Total Amount</span>
            <span className="amount">₹{totalAmount}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Select Payment Method</h3>

          <div className="method-options">
            <button
              className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Credit/Debit Card
            </button>
            <button
              className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('upi')}
            >
              📱 UPI
            </button>
            <button
              className={`payment-option ${paymentMethod === 'wallet' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('wallet')}
            >
              👝 Digital Wallet
            </button>
          </div>

          {/* Card Payment */}
          {paymentMethod === 'card' && (
            <div className="payment-form">
              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  name="cardName"
                  value={cardData.cardName}
                  onChange={handleCardInputChange}
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={cardData.cardNumber}
                  onChange={handleCardInputChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={cardData.expiryDate}
                    onChange={handleCardInputChange}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    value={cardData.cvv}
                    onChange={handleCardInputChange}
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>
            </div>
          )}

          {/* UPI Payment */}
          {paymentMethod === 'upi' && (
            <div className="payment-form">
              <div className="form-group">
                <label>UPI ID</label>
                <input
                  type="text"
                  value={upiData.upiId}
                  onChange={handleUPIChange}
                  placeholder="yourname@bankname"
                />
              </div>
              <p className="info-text">You'll be redirected to your UPI app to complete the payment.</p>
            </div>
          )}

          {/* Digital Wallet */}
          {paymentMethod === 'wallet' && (
            <div className="wallet-options">
              <button className="wallet-btn">
                <img src="https://via.placeholder.com/40" alt="Google Pay" />
                Google Pay
              </button>
              <button className="wallet-btn">
                <img src="https://via.placeholder.com/40" alt="PhonePe" />
                PhonePe
              </button>
              <button className="wallet-btn">
                <img src="https://via.placeholder.com/40" alt="Paytm" />
                Paytm
              </button>
            </div>
          )}
        </div>

        <div className="payment-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button
            className="btn-pay"
            onClick={handlePayment}
            disabled={processing}
          >
            {processing ? 'Processing...' : `Pay ₹${totalAmount}`}
          </button>
        </div>

        <div className="security-info">
          <p>🔒 Your payment is secure and encrypted</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
