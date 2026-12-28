import { useState, useEffect } from "react";
import { getWeatherInfo } from "../weatherCodes";




export default function SearchBox() {

    const [text, setText] = useState("")
    const [place, setPlace] = useState(null)
    const [weather, setWeather] = useState(null)
    const [forecast, setForecast] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    
    // Runs once when the page first opens: show Nicosia by default
    useEffect(() => {
        searchCity("Nicosia")
    }, [])

    // Runs when the user submits the form
    function saveText(event){
        event.preventDefault()
        searchCity(text)
    }

    // Finds the city, then gets its weather
    function searchCity(name){
        setLoading(true)
        setError("")
        fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`)
        .then(res => res.json())
        .then(data => {
            if(data.results){
                setPlace(data.results[0])
                getWeather(data.results[0].latitude, data.results[0].longitude)
            }else{
                setPlace(null)
                setWeather(null)
                setForecast(null)
                setError("City not found. Try another name.")
                setLoading(false)
            }
            
        })

    }

    function getWeather(lat, lon){
            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto&daily=temperature_2m_max,temperature_2m_min,weather_code`)
            .then(res => res.json())
            .then(data => {
                setWeather(data.current)
                setForecast(data.daily)
                setLoading(false)
            })
        }
    return(
        <div className="search-form">
            <form onSubmit={saveText}>
                <label htmlFor="city">Search for the city</label>
                <input 
                    type="text"
                    id="city"
                    value={text}
                    onChange={(e)=> setText(e.target.value)}
                ></input>
                <button type="submit">search</button>
            </form>
            {loading && <p className="loading">Loading...</p>}
            {error && <p className="error">{error}</p>}
            {place && (
            <p className="place">{place.name}, {place.country} ({place.latitude}, {place.longitude})</p>
        )}
        {weather && (
            <p className="current">
                {getWeatherInfo(weather.weather_code).icon} {weather.temperature_2m}°C
                <span className="label">
                    {getWeatherInfo(weather.weather_code).label} · Wind {weather.wind_speed_10m} km/h
                </span>
            </p>
        )}
        {forecast && (
            <div className="forecast">
                {forecast.time.map((day, i) => (
                <div key={day} className="day">
                    <p>{new Date(day).toLocaleDateString("en-GB", { weekday: "short" })}</p>
                    <p className="day-icon">{getWeatherInfo(forecast.weather_code[i]).icon}</p>
                    <p>↑ {forecast.temperature_2m_max[i]}°C</p>
                    <p>↓ {forecast.temperature_2m_min[i]}°C</p>
                </div>
                ))}
            </div>
        )}

        </div>
        
    )

}