import { useState, useEffect } from 'react'
import countriesService from './services/countries'
import CountryDetail from './components/CountryDetail'

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    countriesService
      .getAll()
      .then((initialCountries) => {
        setCountries(initialCountries)
      })
      .catch((error) => {
        console.error('Error fetching countries:', error)
      })
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelectedCountry(null)
  }

  const trimmedQuery = query.trim().toLowerCase()

  const filteredCountries =
    trimmedQuery === ''
      ? []
      : countries.filter((country) =>
          country.name.common.toLowerCase().includes(trimmedQuery)
        )

  const renderResults = () => {
    if (trimmedQuery === '') {
      return null
    }

    if (selectedCountry) {
      return <CountryDetail country={selectedCountry} />
    }

    if (filteredCountries.length > 10) {
      return <p>Too many matches, specify another filter</p>
    }

    if (filteredCountries.length > 1) {
      return (
        <ul>
          {filteredCountries.map((country) => (
            <li key={country.cca3 || country.name.common}>
              {country.name.common}{' '}
              <button onClick={() => setSelectedCountry(country)}>show</button>
            </li>
          ))}
        </ul>
      )
    }

    if (filteredCountries.length === 1) {
      return <CountryDetail country={filteredCountries[0]} />
    }

    return <p>No matches found</p>
  }

  return (
    <div>
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
      </div>
      {renderResults()}
    </div>
  )
}

export default App