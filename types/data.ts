export type MeasureValue = {
  value: number
  unit: string
}

export type WeatherData = {
  temperature: MeasureValue
  humidity: MeasureValue
  rainfall: MeasureValue
  windSpeed: MeasureValue
  timestamp: string
}
