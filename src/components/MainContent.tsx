import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import CoordinatesForm from './CoordinatesForm'
import WeatherDisplay from './WeatherDisplay'
import { fetchWeather } from '../api/weatherService'

type Coordinates = {
  lat: string;
  long: string;
}

const MainContent = () => {
  const [coordinates, setCoordinates] = useState<Coordinates>({ lat: '41', long: '-71' })

  const handleChange = (values: Coordinates) => {
    setCoordinates(values)
  }

  const { data, isError, error, isLoading } = useQuery({
    queryFn: async () => {
      if (!coordinates.lat || !coordinates.long) {
        return null // Skip fetching if coordinates are not provided
      }
      return await fetchWeather(coordinates.lat, coordinates.long)
    },
    queryKey: ['weather-onecall', coordinates],
  })

  return (
    <div className="main-content">
      <h3>Welcome to the Weather App</h3>
      <p>Enter a location coordinates to get the current weather information.</p>
      <CoordinatesForm coordinates={coordinates} handleChange={handleChange} />
      <WeatherDisplay data={data} isError={isError} error={error} isLoading={isLoading} />
    </div>
  )
}

export default MainContent
