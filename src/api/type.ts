export interface IWeatherApiResponse {
  weatherCondition: string[];
  weatherConditionDescription: string;
  feelsLikeCondition: string;
  currentWeather: {
    temp: string;
    feelsTemp: string;
    humidity: string;
    windSpeed: string;
    cloudiness: string;
  },
  hasAlerts: 'Yes' | 'No';
  activeAlerts?: {
    sender: string;
    event: string;
    description: string[];
  }[];
}
