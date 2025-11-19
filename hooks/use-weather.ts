import { WeatherData } from '@/types/data'
import { useEffect, useState } from 'react'

export function useWeather() {
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<WeatherData>()

  async function fetchData() {
    setIsLoading(true)
    try {
      const res = await fetch('/api/weather')
      const json = await res.json()
      setIsLoading(false)
      setData(json)
    } catch (err) {
      console.error('Fetch error:', err)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 60000)

    return () => clearInterval(interval)
  }, [])

  return { isLoading, data }
}
