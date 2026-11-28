import { useState, useEffect } from 'react'
import axios from 'axios'

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)

  const capital = Array.isArray(country.capital)
    ? country.capital[0]
    : country.capital

  const capitalDisplay = Array.isArray(country.capital)
    ? country.capital.join(', ')
    : country.capital || 'N/A'

  const languages = country.languages ? Object.values(country.languages) : []
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY

  useEffect(() => {
    if (!capital || !apiKey) {
      setWeather(null)
      return
    }

    const [lat, lon] = country.capitalInfo?.latlng || country.latlng || []

    const url =
      lat !== undefined && lon !== undefined
        ? `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
        : `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(capital)}&units=metric&appid=${apiKey}`

    axios
      .get(url)
      .then((response) => {
        setWeather(response.data)
      })
      .catch((error) => {
        console.error('Error fetching weather:', error)
        setWeather(null)
      })
  }, [country, capital, apiKey])

  const iconCode = weather?.weather?.[0]?.icon
  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : null

  return (
    <div>
      <h2>{country.name.common}</h2>
      <p>capital {capitalDisplay}</p>
      <p>area {country.area}</p>

      <h3>languages:</h3>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      {country.flags?.png && (
        <img
          src={country.flags.png}
          alt={country.flags.alt || `Flag of ${country.name.common}`}
          width="160"
        />
      )}

      {capital && (
        <div>
          <h3>Weather in {capitalDisplay}</h3>
          {weather ? (
            <div>
              <p>temperature {weather.main.temp} Celsius</p>
              {iconUrl && (
                <img
                  src={iconUrl}
                  alt={weather.weather[0]?.description || 'Weather icon'}
                />
              )}
              <p>wind {weather.wind.speed} m/s</p>
            </div>
          ) : (
            <p>Loading weather...</p>
          )}
        </div>
      )}
    </div>
  )
}

export default CountryDetail