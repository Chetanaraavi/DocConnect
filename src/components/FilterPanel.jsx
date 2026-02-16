import React, { useState } from 'react';

const FilterPanel = ({
  specialties,
  consultationType,
  setConsultationType,
  selectedSpecialties,
  setSelectedSpecialties,
  sortBy,
  setSortBy
}) => {
  const [showSpecialties, setShowSpecialties] = useState(true);
  const [showConsultation, setShowConsultation] = useState(true);
  const [showSort, setShowSort] = useState(true);
  
  const handleConsultationChange = (type) => {
    setConsultationType(consultationType === type ? '' : type);
  };

  const handleSpecialtyChange = (specialty) => {
    if (selectedSpecialties.includes(specialty)) {
      setSelectedSpecialties(selectedSpecialties.filter(s => s !== specialty));
    } else {
      setSelectedSpecialties([...selectedSpecialties, specialty]);
    }
  };

  const handleSortChange = (sort) => {
    setSortBy(sortBy === sort ? '' : sort);
  };
  
  const clearAllFilters = () => {
    setConsultationType('');
    setSelectedSpecialties([]);
    setSortBy('');
  };

  // Function to format specialty name for data-testid
  const formatSpecialtyForTestId = (specialty) => {
    return specialty.replace(/\//g, '-').replace(/\s+/g, '-');
  };

  return (
    <div className="filter-panel">
      {/* Filters Header */}
      <div className="filter-section">
        <div className="filter-header">
          <h3>Filters</h3>
          <button className="clear-all" onClick={clearAllFilters}>Clear All</button>
        </div>
      </div>
      
      {/* Sort by Section */}
      <div className="filter-section">
        <div className="filter-title" onClick={() => setShowSort(!showSort)}>
          <h3 data-testid="filter-header-sort">Sort by</h3>
          <span className={`chevron ${showSort ? 'open' : ''}`}>▼</span>
        </div>
        {showSort && (
          <div className="filter-options">
            <label className="radio-label">
              <input
                type="radio"
                checked={sortBy === 'fees'}
                onChange={() => handleSortChange('fees')}
                data-testid="sort-fees"
              />
              <span>Price: Low-High</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                checked={sortBy === 'experience'}
                onChange={() => handleSortChange('experience')}
                data-testid="sort-experience"
              />
              <span>Experience: Most Experience first</span>
            </label>
          </div>
        )}
      </div>
      
      {/* Specialities Section */}
      <div className="filter-section">
        <div className="filter-title" onClick={() => setShowSpecialties(!showSpecialties)}>
          <h3 data-testid="filter-header-speciality">Specialities</h3>
          <span className={`chevron ${showSpecialties ? 'open' : ''}`}>▼</span>
        </div>
        {showSpecialties && (
          <div className="filter-options">
            {specialties && specialties.length > 0 ? (
              specialties.map(specialty => (
                <label key={specialty} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedSpecialties.includes(specialty)}
                    onChange={() => handleSpecialtyChange(specialty)}
                    data-testid={`filter-specialty-${formatSpecialtyForTestId(specialty)}`}
                  />
                  <span>{specialty}</span>
                </label>
              ))
            ) : (
              <p>No specialties available</p>
            )}
          </div>
        )}
      </div>

      {/* Mode of consultation Section */}
      <div className="filter-section">
        <div className="filter-title" onClick={() => setShowConsultation(!showConsultation)}>
          <h3 data-testid="filter-header-moc">Mode of consultation</h3>
          <span className={`chevron ${showConsultation ? 'open' : ''}`}>▼</span>
        </div>
        {showConsultation && (
          <div className="filter-options">
            <label className="radio-label">
              <input
                type="radio"
                checked={consultationType === 'video'}
                onChange={() => handleConsultationChange('video')}
                data-testid="filter-video-consult"
              />
              <span>📹 Video Consultation</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                checked={consultationType === 'clinic'}
                onChange={() => handleConsultationChange('clinic')}
                data-testid="filter-in-clinic"
              />
              <span>🏥 In-clinic Consultation</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                checked={consultationType === 'home'}
                onChange={() => handleConsultationChange('home')}
              />
              <span>🏠 Home Service</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                checked={consultationType === 'text'}
                onChange={() => handleConsultationChange('text')}
              />
              <span>💬 Text Consultation</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                checked={consultationType === ''}
                onChange={() => setConsultationType('')}
              />
              <span>All Types</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;