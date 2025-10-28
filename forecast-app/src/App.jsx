/*import { useState } from 'react'
import './App.css'
import CityList from './components/CityList'
import CityForecast from './components/CityForecast'


function App() {


  return (

    <div>

    </div>

  )
}

export default App
*/





import React, { useState } from 'react';
import CityForecast from './CityForecast';

const App = () => {
  const [selectedCity, setSelectedCity] = useState(null);

  const cities = ['New York', 'London', 'Tokyo'];

  return (
    <div>
      <h1>Weather App</h1>
      <div style={{ marginBottom: '20px' }}>
        {cities.map(city => (
          <button
            key={city}
            onClick={() => setSelectedCity(city)}
            style={{ marginRight: '10px' }}
          >
            {city}
          </button>
        ))}
      </div>
      <CityForecast selectedCity={selectedCity} />
    </div>
  );
};

export default App;