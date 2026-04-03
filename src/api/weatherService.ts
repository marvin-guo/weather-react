import axios from 'axios'
import type { IWeatherApiResponse } from './type';

const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchWeather = async (lat: string, long: string): Promise<IWeatherApiResponse> => {
  try {
    const response = await api.get(`/api/weather/onecall?lat=${lat}&long=${long}`)
    return response.data
  } catch (error) {
    console.error('Error fetching weather data:', error)
    throw error
  }
}
