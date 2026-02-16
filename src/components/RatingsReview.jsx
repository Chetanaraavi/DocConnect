import React, { useState } from 'react';

const RatingsReview = ({ doctorName, appointmentId, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    const reviewData = {
      appointmentId,
      rating,
      review,
      timestamp: new Date().toISOString(),
    };

    onSubmit(reviewData);
    onClose();
  };

  return (
    <div className="ratings-modal">
      <div className="modal-content ratings-form">
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>Rate Your Experience</h2>
        <p className="subtitle">How was your appointment with {doctorName}?</p>

        <div className="rating-section">
          <p className="rating-label">How would you rate the doctor?</p>
          <div className="stars">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                className={`star ${
                  star <= (hoveredRating || rating) ? 'active' : ''
                }`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
              >
                ⭐
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="rating-text">
              {rating === 1 && 'Poor'}
              {rating === 2 && 'Fair'}
              {rating === 3 && 'Good'}
              {rating === 4 && 'Very Good'}
              {rating === 5 && 'Excellent'}
            </p>
          )}
        </div>

        <div className="review-section">
          <label>Share your feedback (Optional)</label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Tell us about your experience with the doctor, clinic cleanliness, waiting time, and more..."
            rows="5"
          />
          <p className="char-count">{review.length}/500 characters</p>
        </div>

        <div className="helpful-features">
          <p>What was helpful? (Optional)</p>
          <div className="features">
            <button className="feature-tag">✓ Knowledgeable</button>
            <button className="feature-tag">✓ Good Listener</button>
            <button className="feature-tag">✓ Punctual</button>
            <button className="feature-tag">✓ Professional</button>
            <button className="feature-tag">✓ Experienced</button>
            <button className="feature-tag">✓ Approachable</button>
          </div>
        </div>

        <div className="rating-actions">
          <button className="btn-cancel" onClick={onClose}>
            Skip
          </button>
          <button className="btn-submit" onClick={handleSubmit}>
            Submit Review
          </button>
        </div>

        <p className="privacy-note">
          Your review helps other patients make informed decisions. All reviews are moderated.
        </p>
      </div>
    </div>
  );
};

export default RatingsReview;
