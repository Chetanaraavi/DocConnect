# Doctor Listing Page

A modern, responsive web application for browsing and filtering healthcare professionals. Built with React and Vite, this application allows users to search for doctors, filter by specialization and consultation type, and view detailed information about healthcare providers.

## Features

### 🔍 Autocomplete Search
- Real-time search functionality for finding doctors by name
- Displays top 3 matching suggestions as you type
- Click on suggestions to select doctor
- Search term is preserved in URL query parameters

### 🎯 Advanced Filtering
- **Filter by Specialization**: Browse doctors by medical specialties (Cardiology, Dermatology, etc.)
- **Consultation Mode**: Filter by Video Consultation or In-clinic Consultation options
- **Sort Options**:
  - Price: Low to High (based on consultation fees)
  - Experience: Most Experienced First (based on years of experience)
- **Clear All Filters**: Quick button to reset all applied filters

### 📊 Doctor Cards Display
- Professional doctor information including:
  - Doctor name and photo
  - Specializations/specialties
  - Years of experience
  - Clinic location and address
  - Consultation fees
  - Book Appointment button
- Responsive grid layout that adapts to different screen sizes

### 🔗 URL State Management
- All filters, search terms, and sort preferences are reflected in URL query parameters
- Browser back/forward navigation works seamlessly with filter state
- Shareable URLs with current filter state

### 📱 Responsive Design
- Mobile-friendly interface
- Collapsible filter panels for better mobile UX
- Adaptive layout for tablets and desktops

## Tech Stack

- **Frontend Framework**: [React](https://react.dev/) 19.0.0
- **Build Tool**: [Vite](https://vitejs.dev/) 6.3.1
- **JavaScript**: ES modules with modern JavaScript features
- **Styling**: CSS3 with flexbox and responsive design
- **Linting**: ESLint with React hooks support

## Project Structure

```
src/
├── App.jsx                  # Main application component with state management and filters
├── App.css                  # Global styling
├── index.css               # Base styles
├── main.jsx                # Application entry point
├── components/
│   ├── AutocompleteSearch.jsx   # Search component with autocomplete suggestions
│   ├── FilterPanel.jsx           # Filtering options panel (specialties, consultation type, sort)
│   └── DoctorCard.jsx           # Individual doctor card component
└── assets/                 # Static assets
```

## Getting Started

### Prerequisites
- Node.js 14.0 or higher
- npm 6.0 or higher

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Doctor-Listing-Page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

## Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with Hot Module Replacement (HMR). Changes to your code will reflect instantly in the browser.

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview
```bash
npm run preview
```
Previews the production build locally before deployment.

### Lint
```bash
npm run lint
```
Runs ESLint to check code quality and adherence to coding standards.

## How to Use

1. **Search for Doctors**: Enter a doctor's name in the search bar at the top. Suggestions will appear as you type.

2. **Apply Filters**:
   - Select specialties from the Specialities section
   - Choose consultation mode (Video or In-clinic)
   - Select sorting preference (Price or Experience)
   - Click on any filter to toggle it on/off

3. **View Results**: Browse doctors matching your criteria. Click "Book Appointment" to schedule a consultation.

4. **Clear Filters**: Use the "Clear All" button to reset all filters and start fresh.

## Data Source

Doctor data is fetched from a mock API:
- **Endpoint**: `https://srijandubey.github.io/campus-api-mock/SRM-C1-25.json`
- **Data includes**: Doctor names, photos, specializations, experience, fees, clinic information, and consultation availability

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## ESLint Configuration

This project uses ESLint with React-specific rules including React Hooks support. For production applications, consider:
- Integrating TypeScript for type safety
- Using typescript-eslint for enhanced type-aware linting
- Expanding ESLint configuration with additional rules

## Future Enhancements

- User authentication and saved doctor preferences
- Appointment booking system integration
- Doctor ratings and reviews
- Appointment history
- Notification system
- Advanced search with symptom-based matching

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please fork the repository and submit pull requests for any improvements.

## Support

For issues, feature requests, or questions, please open an issue in the repository.
