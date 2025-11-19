import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getPageTitle(url: string) {
  switch (url) {
    case '/':
      return 'Weather Station Monitoring | Petrochemical Plant Section A'
    default:
      break
  }
}

export function dateTimeConverter(
  dateStr: string,
  opts?: { locale?: string; hour12?: boolean }
): string {
  if (!dateStr) return ''

  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''

  const hour12 = opts?.hour12 ?? false

  const formatted = new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12,
  }).format(d)

  return formatted.replaceAll('.', ':')
}

import { MeasureValue } from '@/types/data'

export type ChipProps = {
  text: string
  background: string
  textColor: string
}

export type MeasureType =
  | 'airTemperature'
  | 'humidity'
  | 'rainfall'
  | 'windSpeed'

export const getMeasureChipProps = (
  data: MeasureValue | undefined,
  measureType: MeasureType
): ChipProps => {
  const value = data?.value ?? null

  const defaultProps: ChipProps = {
    text: 'Data Tidak Tersedia',
    background: 'bg-gray-500',
    textColor: 'text-white',
  }

  if (value === null || value === undefined) {
    return defaultProps
  }

  const colors = {
    green: { background: 'bg-green-700', textColor: 'text-white' },
    yellow: { background: 'bg-yellow-500', textColor: 'text-black' },
    orange: { background: 'bg-orange-700', textColor: 'text-white' },
    red: { background: 'bg-red-900', textColor: 'text-white' },
    blue: { background: 'bg-blue-700', textColor: 'text-white' },
  }

  switch (measureType) {
    case 'airTemperature':
      if (value > 40) return { text: 'Extreme Heat', ...colors.red }
      if (value > 30) return { text: 'Very Hot', ...colors.orange }
      if (value > 24) return { text: 'Normal Hot', ...colors.yellow }
      if (value >= 19) return { text: 'Ideal', ...colors.green }
      if (value < 19) return { text: 'Cold', ...colors.blue }
      break

    case 'humidity':
      if (value > 85) return { text: 'Very Humid', ...colors.red }
      if (value > 60) return { text: 'Humid', ...colors.yellow }
      if (value >= 30) return { text: 'Ideal', ...colors.green }
      if (value < 30) return { text: 'Dry', ...colors.blue }
      break

    case 'rainfall':
      if (value > 50) return { text: 'Extreme Rain', ...colors.red }
      if (value > 20) return { text: 'Heavy Rain', ...colors.orange }
      if (value > 5) return { text: 'Moderate Rain', ...colors.yellow }
      if (value > 0) return { text: 'Light Rain', ...colors.green }
      if (value === 0) return { text: 'Dry/No Rain', ...colors.blue }
      break

    case 'windSpeed':
      if (value > 24.5) return { text: 'Typhoon/Storm', ...colors.red }
      if (value > 17.1) return { text: 'Strong Wind', ...colors.orange }
      if (value > 10.8) return { text: 'Warning Wind', ...colors.yellow }
      if (value > 0.3) return { text: 'Moderate Wind', ...colors.green }
      if (value <= 0.3) return { text: 'Calm Wind', ...colors.blue }
      break

    default:
      return defaultProps
  }

  return defaultProps
}
