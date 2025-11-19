import { NextResponse } from 'next/server'

export async function GET() {
  const temperature = parseFloat((20 + Math.random() * 10).toFixed(1))
  const humidity = parseFloat((50 + Math.random() * 40).toFixed(1))
  const rainfall = parseFloat((Math.random() * 20).toFixed(1))
  const windSpeed = parseFloat((Math.random() * 15).toFixed(1))

  const payload = {
    temperature: {
      value: temperature,
      unit: '°C',
    },
    humidity: {
      value: humidity,
      unit: '%',
    },
    rainfall: {
      value: rainfall,
      unit: 'mm',
    },
    windSpeed: {
      value: windSpeed,
      unit: 'm/s',
    },
    timestamp: new Date().toISOString(),
  }

  return NextResponse.json(payload)
}
