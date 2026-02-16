// Levenshtein distance for fuzzy matching
export const levenshteinDistance = (str1, str2) => {
  const track = Array(str2.length + 1)
    .fill(null)
    .map(() => Array(str1.length + 1).fill(0));

  for (let i = 0; i <= str1.length; i++) {
    track[0][i] = i;
  }
  for (let j = 0; j <= str2.length; j++) {
    track[j][0] = j;
  }

  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1,
        track[j - 1][i] + 1,
        track[j - 1][i - 1] + indicator
      );
    }
  }

  return track[str2.length][str1.length];
};

// Calculate similarity score (0-1, where 1 is perfect match)
export const similarityScore = (str1, str2) => {
  const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
  const maxLength = Math.max(str1.length, str2.length);
  return 1 - distance / maxLength;
};

// Search for doctors with fuzzy matching
export const searchDoctors = (doctors, query) => {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const lowerQuery = query.toLowerCase().trim();

  const results = doctors
    .map((doctor) => {
      let score = 0;
      const matchedFields = [];

      // Search in doctor name (highest priority)
      if (doctor.name.toLowerCase().includes(lowerQuery)) {
        score += 100;
        matchedFields.push('name');
      } else {
        const nameSimilarity = similarityScore(doctor.name, query);
        if (nameSimilarity > 0.6) {
          score += nameSimilarity * 80;
          matchedFields.push('name');
        }
      }

      // Search in specialties (high priority)
      if (doctor.specialities && Array.isArray(doctor.specialities)) {
        doctor.specialities.forEach((spec) => {
          if (spec.name && spec.name.toLowerCase().includes(lowerQuery)) {
            score += 80;
            if (!matchedFields.includes('specialty')) {
              matchedFields.push(`specialty: ${spec.name}`);
            }
          } else if (spec.name) {
            const specSimilarity = similarityScore(spec.name, query);
            if (specSimilarity > 0.6) {
              score += specSimilarity * 60;
              if (!matchedFields.includes('specialty')) {
                matchedFields.push(`specialty: ${spec.name}`);
              }
            }
          }
        });
      }

      // Search in clinic name (medium priority)
      if (doctor.clinic && doctor.clinic.toLowerCase().includes(lowerQuery)) {
        score += 60;
        matchedFields.push('clinic');
      } else if (doctor.clinic) {
        const clinicSimilarity = similarityScore(doctor.clinic, query);
        if (clinicSimilarity > 0.6) {
          score += clinicSimilarity * 50;
          matchedFields.push('clinic');
        }
      }

      // Search in location
      if (doctor.location && doctor.location.toLowerCase().includes(lowerQuery)) {
        score += 40;
        matchedFields.push('location');
      }

      // Search in experience (for "experience", "expert", "experienced")
      if (lowerQuery.match(/expert|experience/i) && doctor.experience) {
        score += 30;
        matchedFields.push('experience');
      }

      // Search in rating/reviews
      if ((lowerQuery.match(/rate|rating|review/i)) && doctor.rating) {
        score += 20;
        matchedFields.push('rating');
      }

      return {
        ...doctor,
        score,
        matchedFields
      };
    })
    .filter((doctor) => doctor.score > 0)
    .sort((a, b) => b.score - a.score);

  return results;
};

// Get search suggestions grouped by category
export const getSearchSuggestions = (doctors, query, limit = 8) => {
  const results = searchDoctors(doctors, query);

  const suggestions = {
    doctors: [],
    specialties: [],
    clinics: []
  };

  const addedDoctors = new Set();
  const addedSpecialties = new Set();
  const addedClinics = new Set();

  results.slice(0, limit).forEach((doctor) => {
    // Add doctor name
    if (!addedDoctors.has(doctor.name)) {
      suggestions.doctors.push({
        type: 'doctor',
        title: doctor.name,
        subtitle: doctor.specialities?.[0]?.name || 'Healthcare Professional',
        id: doctor.id
      });
      addedDoctors.add(doctor.name);
    }

    // Add specialties
    if (doctor.specialities && Array.isArray(doctor.specialities)) {
      doctor.specialities.forEach((spec) => {
        if (!addedSpecialties.has(spec.name) && suggestions.specialties.length < 3) {
          suggestions.specialties.push({
            type: 'specialty',
            title: spec.name,
            id: spec.id
          });
          addedSpecialties.add(spec.name);
        }
      });
    }

    // Add clinics
    if (doctor.clinic && !addedClinics.has(doctor.clinic) && suggestions.clinics.length < 2) {
      suggestions.clinics.push({
        type: 'clinic',
        title: doctor.clinic,
        id: doctor.clinic
      });
      addedClinics.add(doctor.clinic);
    }
  });

  return suggestions;
};
