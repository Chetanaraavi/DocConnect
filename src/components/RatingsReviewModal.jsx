import React, { useState } from 'react';

const RatingsReviewModal = ({ appointment, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const features = [
    'Knowledgeable',
    'Good Listener',
    'Punctual',
    'Professional',
    'Experienced',
    'Approachable'
  ];

  const handleStarClick = (star) => {
    setRating(star);
  };

  const handleFeatureToggle = (feature) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  const getRatingText = () => {
    switch(rating) {
      case 1: return 'Poor';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Very Good';
      case 5: return 'Excellent';
      default: return '';
    }
  };

  const handleSubmit = () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    const reviewData = {
      appointmentId: appointment.id,
      doctorName: appointment.doctorName,
      rating,
      review,
      features: selectedFeatures
    };

    onSubmit(reviewData);
    setSubmitted(true);
    
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="ratings-modal-overlay" onClick={onClose}>
        <div className="ratings-modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Thank You!</h3>
            <p>Your review has been submitted successfully.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ratings-modal-overlay" onClick={onClose}>
      <div className="ratings-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="ratings-header">
          <h3>Rate {appointment.doctorName}</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="ratings-body">
          <div className="doctor-info-rating">
            <p><strong>{appointment.doctorName}</strong></p>
            <p className="specialization">{appointment.specialization}</p>
          </div>

          {/* Star Rating */}
          <div className="rating-section">
            <h4>How was your experience?</h4>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className={`star ${star <= rating ? 'filled' : ''}`}
                  onClick={() => handleStarClick(star)}
                  title={star === 1 ? 'Poor' : star === 2 ? 'Fair' : star === 3 ? 'Good' : star === 4 ? 'Very Good' : 'Excellent'}
                >
                  ★
                </button>
              ))}
            </div>
            {rating > 0 && <p className="rating-text">{getRatingText()} ({rating}/5)</p>}
          </div>

          {/* Helpful Features */}
          {rating > 0 && (
            <div className="features-section">
              <h4>What did you like about this doctor?</h4>
              <div className="features-grid">
                {features.map((feature) => (
                  <button
                    key={feature}
                    className={`feature-tag ${selectedFeatures.includes(feature) ? 'selected' : ''}`}
                    onClick={() => handleFeatureToggle(feature)}
                  >
                    {feature}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Review Text */}
          {rating > 0 && (
            <div className="review-section">
              <h4>Share your feedback (Optional)</h4>
              <p className="review-hint">Your review helps other patients make informed decisions</p>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value.slice(0, 500))}
                placeholder="Tell us more about your experience with this doctor..."
                className="review-input"
                rows="4"
              />
              <p className="char-count">{review.length}/500</p>
            </div>
          )}

          <div className="ratings-actions">
            <button className="btn-skip" onClick={onClose}>Skip</button>
            <button 
              className="btn-submit-review"
              onClick={handleSubmit}
              disabled={rating === 0}
            >
              Submit Review
            </button>
          </div>

          <p className="review-note">
            ✓ Verified reviews help us maintain quality. Your name won't be published.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RatingsReviewModal;
