import React, { useState } from 'react';

const MedicalHistoryForm = ({ patientName, onSave, onClose }) => {
  const [medicalHistory, setMedicalHistory] = useState({
    bloodGroup: '',
    height: '',
    weight: '',
    conditions: [],
    medications: [],
    allergies: '',
    surgeries: [],
    familyHistory: '',
  });

  const [newCondition, setNewCondition] = useState('');
  const [newMedication, setNewMedication] = useState('');
  const [newSurgery, setNewSurgery] = useState('');

  const commonConditions = [
    'Diabetes',
    'Hypertension',
    'Asthma',
    'Heart Disease',
    'Thyroid',
    'Arthritis',
    'Depression',
    'Anxiety',
  ];

  const handleAddCondition = (condition) => {
    if (!medicalHistory.conditions.includes(condition)) {
      setMedicalHistory(prev => ({
        ...prev,
        conditions: [...prev.conditions, condition],
      }));
    }
  };

  const handleRemoveCondition = (condition) => {
    setMedicalHistory(prev => ({
      ...prev,
      conditions: prev.conditions.filter(c => c !== condition),
    }));
  };

  const handleAddMedication = () => {
    if (newMedication.trim()) {
      setMedicalHistory(prev => ({
        ...prev,
        medications: [...prev.medications, newMedication],
      }));
      setNewMedication('');
    }
  };

  const handleRemoveMedication = (med) => {
    setMedicalHistory(prev => ({
      ...prev,
      medications: prev.medications.filter(m => m !== med),
    }));
  };

  const handleAddSurgery = () => {
    if (newSurgery.trim()) {
      setMedicalHistory(prev => ({
        ...prev,
        surgeries: [...prev.surgeries, newSurgery],
      }));
      setNewSurgery('');
    }
  };

  const handleRemoveSurgery = (surgery) => {
    setMedicalHistory(prev => ({
      ...prev,
      surgeries: prev.surgeries.filter(s => s !== surgery),
    }));
  };

  const handleSave = () => {
    onSave(medicalHistory);
    onClose();
  };

  return (
    <div className="medical-history-modal">
      <div className="modal-content medical-form">
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>Medical History</h2>
        <p className="subtitle">Help us know your medical background, {patientName}</p>

        <form>
          {/* Basic Info */}
          <div className="form-section">
            <h4>Basic Health Information</h4>

            <div className="form-row">
              <div className="form-group">
                <label>Blood Group</label>
                <select
                  value={medicalHistory.bloodGroup}
                  onChange={(e) =>
                    setMedicalHistory(prev => ({ ...prev, bloodGroup: e.target.value }))
                  }
                >
                  <option value="">Select Blood Group</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  value={medicalHistory.height}
                  onChange={(e) =>
                    setMedicalHistory(prev => ({ ...prev, height: e.target.value }))
                  }
                  placeholder="170"
                />
              </div>

              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  value={medicalHistory.weight}
                  onChange={(e) =>
                    setMedicalHistory(prev => ({ ...prev, weight: e.target.value }))
                  }
                  placeholder="70"
                />
              </div>
            </div>
          </div>

          {/* Existing Conditions */}
          <div className="form-section">
            <h4>Existing Health Conditions</h4>
            <div className="conditions-list">
              {commonConditions.map(condition => (
                <button
                  key={condition}
                  type="button"
                  className={`condition-tag ${
                    medicalHistory.conditions.includes(condition) ? 'selected' : ''
                  }`}
                  onClick={() => {
                    if (medicalHistory.conditions.includes(condition)) {
                      handleRemoveCondition(condition);
                    } else {
                      handleAddCondition(condition);
                    }
                  }}
                >
                  {condition}
                </button>
              ))}
            </div>
            <p className="info-text">Click to add or remove conditions</p>
          </div>

          {/* Current Medications */}
          <div className="form-section">
            <h4>Current Medications</h4>
            <div className="form-group">
              <div className="input-with-button">
                <input
                  type="text"
                  value={newMedication}
                  onChange={(e) => setNewMedication(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddMedication()}
                  placeholder="e.g., Aspirin 100mg, Metformin"
                />
                <button type="button" onClick={handleAddMedication}>
                  Add
                </button>
              </div>
            </div>
            {medicalHistory.medications.length > 0 && (
              <div className="tags-list">
                {medicalHistory.medications.map((med, idx) => (
                  <div key={idx} className="tag">
                    {med}
                    <button
                      type="button"
                      onClick={() => handleRemoveMedication(med)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Allergies */}
          <div className="form-section">
            <h4>Allergies</h4>
            <textarea
              value={medicalHistory.allergies}
              onChange={(e) =>
                setMedicalHistory(prev => ({ ...prev, allergies: e.target.value }))
              }
              placeholder="List any known allergies (e.g., Penicillin, Nuts, etc.)"
              rows="3"
            />
          </div>

          {/* Past Surgeries */}
          <div className="form-section">
            <h4>Past Surgeries/Procedures</h4>
            <div className="form-group">
              <div className="input-with-button">
                <input
                  type="text"
                  value={newSurgery}
                  onChange={(e) => setNewSurgery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSurgery()}
                  placeholder="e.g., Appendectomy (2015), Knee Surgery (2018)"
                />
                <button type="button" onClick={handleAddSurgery}>
                  Add
                </button>
              </div>
            </div>
            {medicalHistory.surgeries.length > 0 && (
              <div className="tags-list">
                {medicalHistory.surgeries.map((surgery, idx) => (
                  <div key={idx} className="tag">
                    {surgery}
                    <button
                      type="button"
                      onClick={() => handleRemoveSurgery(surgery)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Family History */}
          <div className="form-section">
            <h4>Family Medical History</h4>
            <textarea
              value={medicalHistory.familyHistory}
              onChange={(e) =>
                setMedicalHistory(prev => ({ ...prev, familyHistory: e.target.value }))
              }
              placeholder="Notable family health conditions (e.g., Mother has diabetes, Father had heart disease)"
              rows="3"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="btn-confirm" onClick={handleSave}>
              Save Medical History
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MedicalHistoryForm;
