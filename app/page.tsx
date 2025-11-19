'use client'

import AirTemperature from '@/components/measurement/air-temperature'
import Humidity from '@/components/measurement/humidity'
import WaterLevel from '@/components/measurement/water-level'
import WindSpeed from '@/components/measurement/wind-speed'
import { useWeather } from '@/hooks/use-weather'
import { dateTimeConverter } from '@/lib/utils'

export default function Home() {
  const { data, isLoading } = useWeather()

  return (
    <div className="flex flex-col">
      <p className="text-sm mb-4 w-full">
        Last Updated: {dateTimeConverter(data?.timestamp)}
      </p>
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2">
        <AirTemperature data={data?.temperature} />
        <Humidity data={data?.humidity} />
        <WaterLevel data={data?.rainfall} />
        <WindSpeed data={data?.windSpeed} />
      </div>
    </div>
  )
}
