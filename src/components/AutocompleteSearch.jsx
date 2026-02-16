import { useState, useEffect, useRef } from 'react';
import { getSearchSuggestions } from '../utils/searchUtils';

const AutocompleteSearch = ({ doctors, searchTerm, setSearchTerm }) => {
  const [suggestions, setSuggestions] = useState({
    doctors: [],
    specialties: [],
    clinics: []
  });
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchTerm.length > 1) {
      const results = getSearchSuggestions(doctors, searchTerm, 8);
      setSuggestions(results);
      setShowSuggestions(
        results.doctors.length > 0 || 
        results.specialties.length > 0 || 
        results.clinics.length > 0
      );
    } else {
      setSuggestions({
        doctors: [],
        specialties: [],
        clinics: []
      });
      setShowSuggestions(false);
    }
  }, [searchTerm, doctors]);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'doctor') {
      setSearchTerm(suggestion.title);
    } else if (suggestion.type === 'specialty') {
      setSearchTerm(suggestion.title);
    } else if (suggestion.type === 'clinic') {
      setSearchTerm(suggestion.title);
    }
    setShowSuggestions(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setShowSuggestions(false);
    }
  };

  const handleClickOutside = (e) => {
    if (inputRef.current && !inputRef.current.contains(e.target)) {
      setShowSuggestions(false);
    }
  };

  const handleSearch = () => {
    setShowSuggestions(false);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const totalSuggestions = suggestions.doctors.length + suggestions.specialties.length + suggestions.clinics.length;

  return (
    <div className="autocomplete-container" ref={inputRef}>
      <input
        type="text"
        placeholder="Search Doctors, Symptoms, Specialists, Clinics..."
        value={searchTerm}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        data-testid="autocomplete-input"
        className="search-input"
      />
      <div className="search-icon" onClick={handleSearch}>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
        </svg>
      </div>
      
      {showSuggestions && totalSuggestions > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.doctors.length > 0 && (
            <div className="suggestions-group">
              <h4 className="suggestions-title">👨‍⚕️ Doctors</h4>
              <ul className="suggestions-list">
                {suggestions.doctors.map((suggestion, index) => (
                  <li
                    key={`doctor-${index}`}
                    onClick={() => handleSuggestionClick(suggestion)}
                    data-testid="suggestion-item"
                    className="suggestion-item"
                  >
                    <span className="suggestion-name">{suggestion.title}</span>
                    <span className="suggestion-subtitle">{suggestion.subtitle}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {suggestions.specialties.length > 0 && (
            <div className="suggestions-group">
              <h4 className="suggestions-title">🏥 Specialties</h4>
              <ul className="suggestions-list">
                {suggestions.specialties.map((suggestion, index) => (
                  <li
                    key={`specialty-${index}`}
                    onClick={() => handleSuggestionClick(suggestion)}
                    data-testid="suggestion-item"
                    className="suggestion-item specialty-item"
                  >
                    <span className="suggestion-name">{suggestion.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {suggestions.clinics.length > 0 && (
            <div className="suggestions-group">
              <h4 className="suggestions-title">🏨 Clinics</h4>
              <ul className="suggestions-list">
                {suggestions.clinics.map((suggestion, index) => (
                  <li
                    key={`clinic-${index}`}
                    onClick={() => handleSuggestionClick(suggestion)}
                    data-testid="suggestion-item"
                    className="suggestion-item clinic-item"
                  >
                    <span className="suggestion-name">{suggestion.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AutocompleteSearch;