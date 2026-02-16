import { useState, useEffect } from 'react';
import AutocompleteSearch from './components/AutocompleteSearch';
import FilterPanel from './components/FilterPanel';
import DoctorCard from './components/DoctorCard';
import AppointmentHistory from './components/AppointmentHistory';
import EmergencyBookingModal from './components/EmergencyBookingModal';
import { searchDoctors } from './utils/searchUtils';
import './App.css';

function App() {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [consultationType, setConsultationType] = useState('');
  const [selectedSpecialties, setSelectedSpecialties] = useState([]);
  const [sortBy, setSortBy] = useState('');
  const [specialties, setSpecialties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAppointmentHistory, setShowAppointmentHistory] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [patientName, setPatientName] = useState('Patient');

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    switch(filterType) {
      case 'consultation':
        setConsultationType(value);
        break;
      case 'specialty':
        // For adding/removing specialties
        if (selectedSpecialties.includes(value)) {
          setSelectedSpecialties(selectedSpecialties.filter(s => s !== value));
        } else {
          setSelectedSpecialties([...selectedSpecialties, value]);
        }
        break;
      case 'sort':
        setSortBy(value);
        break;
      default:
        break;
    }
  };

  // Fetch doctors data from API
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://srijandubey.github.io/campus-api-mock/SRM-C1-25.json');
        const data = await response.json();
        setDoctors(data);
        setFilteredDoctors(data);
        
        // Extract unique specialties
        const allSpecialties = new Set();
        data.forEach(doctor => {
          doctor.specialities.forEach(specialty => {
            allSpecialties.add(specialty.name);
          });
        });
        setSpecialties(Array.from(allSpecialties));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching doctors:', error);
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // Update URL with query parameters
  useEffect(() => {
    const params = new URLSearchParams();
    
    // Don't add search term to URL to avoid browser address bar suggestions
    // if (searchTerm) params.set('search', searchTerm);
    if (consultationType) params.set('consultation', consultationType);
    if (selectedSpecialties.length > 0) params.set('specialties', selectedSpecialties.join(','));
    if (sortBy) params.set('sort', sortBy);
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({ path: newUrl }, '', newUrl);
  }, [consultationType, selectedSpecialties, sortBy]);

  // Parse URL query parameters on page load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    // Don't load search from URL to avoid browser address bar suggestions
    // const search = params.get('search');
    // if (search) setSearchTerm(search);
    
    const consultation = params.get('consultation');
    if (consultation) setConsultationType(consultation);
    
    const specialtiesParam = params.get('specialties');
    if (specialtiesParam) setSelectedSpecialties(specialtiesParam.split(','));
    
    const sort = params.get('sort');
    if (sort) setSortBy(sort);
  }, []);

  // Apply filters whenever filter criteria change
  useEffect(() => {
    if (doctors.length === 0) return;
    
    let result = [...doctors];
    
    // Filter by search term (enhanced search across multiple fields)
    if (searchTerm) {
      const searchResults = searchDoctors(doctors, searchTerm);
      const searchResultIds = new Set(searchResults.map(d => d.id));
      result = result.filter(doctor => searchResultIds.has(doctor.id));
    }
    
    // Filter by consultation type
    if (consultationType === 'video') {
      result = result.filter(doctor => doctor.video_consult);
    } else if (consultationType === 'clinic') {
      result = result.filter(doctor => doctor.in_clinic);
    }
    
    // Filter by specialties
    if (selectedSpecialties.length > 0) {
      result = result.filter(doctor => 
        doctor.specialities.some(specialty => 
          selectedSpecialties.includes(specialty.name)
        )
      );
    }
    
    // Sort results
    if (sortBy === 'fees') {
      result.sort((a, b) => {
        const feeA = parseInt(a.fees.replace(/[^\d]/g, ''));
        const feeB = parseInt(b.fees.replace(/[^\d]/g, ''));
        return feeA - feeB;
      });
    } else if (sortBy === 'experience') {
      result.sort((a, b) => {
        const expA = parseInt(a.experience.match(/\d+/)[0] || 0);
        const expB = parseInt(b.experience.match(/\d+/)[0] || 0);
        return expB - expA;
      });
    }
    
    setFilteredDoctors(result);
  }, [doctors, searchTerm, consultationType, selectedSpecialties, sortBy]);

  // Handle browser navigation
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      
      setSearchTerm(params.get('search') || '');
      setConsultationType(params.get('consultation') || '');
      setSelectedSpecialties(params.get('specialties') ? params.get('specialties').split(',') : []);
      setSortBy(params.get('sort') || '');
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="app">
      {/* Fixed Action Buttons */}
      <div className="fixed-buttons-container">
        <button 
          className="appointments-btn"
          onClick={() => setShowAppointmentHistory(true)}
          title="View your appointments"
        >
          📋 My Appointments
        </button>
        <button 
          className="emergency-btn-main"
          onClick={() => setShowEmergencyModal(true)}
          title="Get immediate consultation"
        >
          🚨 Emergency
        </button>
      </div>

      <header className="header">
        <AutocompleteSearch 
          doctors={doctors} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />
      </header>
      
      <div className="main-content">
        <aside className="filter-panel">
          <FilterPanel 
            specialties={specialties}
            consultationType={consultationType}
            setConsultationType={setConsultationType}
            selectedSpecialties={selectedSpecialties}
            setSelectedSpecialties={setSelectedSpecialties}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onFilterChange={handleFilterChange}
          />
        </aside>
        
        <main className="doctor-list">
          {loading ? (
            <div className="loading">Loading doctors...</div>
          ) : filteredDoctors.length > 0 ? (
            filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))
          ) : (
            <div className="no-results">No doctors found matching your criteria</div>
          )}
        </main>
      </div>

      {showAppointmentHistory && (
        <AppointmentHistory 
          patientName={patientName}
          onClose={() => setShowAppointmentHistory(false)}
        />
      )}

      {showEmergencyModal && (
        <EmergencyBookingModal 
          onClose={() => setShowEmergencyModal(false)}
        />
      )}
    </div>
  );
}

export default App;
