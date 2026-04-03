import type { IWeatherApiResponse } from "../api/type"

interface WeatherApiError extends Error {
  response?: {
    data?: {
      errors?: {
        msg: string;
      }[];
    }
  }
}

const WeatherDisplay = ({ data, isError, error, isLoading }: { data: IWeatherApiResponse; isError: boolean; error: WeatherApiError; isLoading: boolean }) => {
  const validationError = error?.response?.data?.errors?.map((err) => err.msg).join(', ')
  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Weather Display</h2>
      {isLoading && <p>Loading...</p>}
      {isError && <p>Error: {error.message}</p>}
      {isError && validationError && <p>Validation Errors: {validationError}</p>}
      {data && (
        <div>
          <p>Feels Like: {data.feelsLikeCondition}</p>
          <p>Weather Condition: {data.weatherCondition.join(', ')}</p>
          <p>Description: {data.weatherConditionDescription}</p>
          <p>Current Temparature: {data.currentWeather.temp}</p>
          <p>Feels Like Temparature: {data.currentWeather.feelsTemp}</p>
          <p>Humidity: {data.currentWeather.humidity}</p>
          <p>Wind Speed: {data.currentWeather.windSpeed}</p>
          <p>Cloudiness: {data.currentWeather.cloudiness}</p>
          <p>Has Alerts: {data.hasAlerts}</p>
          {data.activeAlerts && data.activeAlerts.length > 0 && (
            <div>
              <h3>Active Alerts:</h3>
              {data.activeAlerts.map((alert, index) => (
                <div key={index}>
                  <p>Sender: {alert.sender}</p>
                  <p>Event: {alert.event}</p>
                  <p>Description: {alert.description.join(', ')}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default WeatherDisplay
