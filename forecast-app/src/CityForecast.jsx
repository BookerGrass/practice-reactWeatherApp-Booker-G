/*import { useEffect } from "react";
import { useRef } from "react";

const weatherData = {
    NewYork: {
        summary: "Sunny, 25°C",
        details: "Clear skies throughout the day with mild temperatures.",
    },
    London: {
        summary: "Cloudy, 18°C",
        details: "Overcast with occasional light rain in the afternoon.",
    },
    Tokyo: {
        summary: "Rainy, 22°C",
        details: "Continuous rain expected throughout the day.",
    },
};


const cities = [
    { id: "NewYork", name: "New York" },
    { id: "London", name: "London" },
    { id: "Tokyo", name: "Tokyo" },
];
*/
import React, { useState, useEffect, useRef } from 'react';

// A helper function to simulate an API call.
const fetchWeather = (city) => {
    console.log(`Simulating API fetch for: ${city}`);
    return new Promise((resolve) => {
        // Simulate network delay
        setTimeout(() => {
            const weatherData = {
                'New York': { temp: 25, condition: 'Sunny', humidity: 65, wind: 10 },
                'London': { temp: 18, condition: 'Cloudy', humidity: 80, wind: 15 },
                'Tokyo': { temp: 22, condition: 'Rainy', humidity: 55, wind: 5 },
            };
            resolve(weatherData[city] || null);
        }, 1000);
    });
};

const CityForecast = ({ selectedCity }) => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const detailsRef = useRef(null);

    // 1. & 2. Use useEffect to fetch data when the selectedCity prop changes
    useEffect(() => {
        if (!selectedCity) {
            setWeatherData(null);
            return;
        }

        setLoading(true);
        setWeatherData(null); // Clear previous data

        fetchWeather(selectedCity).then(data => {
            setWeatherData(data);
            setLoading(false);
        });

    }, [selectedCity]); // This effect re-runs whenever the `selectedCity` prop changes.

    // 3. Use useRef to scroll to the detailed weather section
    const handleScrollToDetails = () => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="city-forecast">
            <h2>Weather for {selectedCity || 'a city'}</h2>

            {loading && <p>Loading weather data...</p>}

            {weatherData && (
                <>
                    <p>
                        Current Temperature: {weatherData.temp}°F, Condition: {weatherData.condition}
                    </p>
                    <button onClick={handleScrollToDetails}>View Details</button>

                    <div ref={detailsRef} className="detailed-weather">
                        <h3>Detailed Forecast for {selectedCity}</h3>
                        <p>Humidity: {weatherData.humidity}%</p>
                        <p>Wind Speed: {weatherData.wind} mph</p>
                    </div>
                </>
            )}

            {!selectedCity && <p>Please select a city to see the forecast.</p>}
        </div>
    );
};


export default CityForecast;