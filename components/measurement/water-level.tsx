import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { MeasureValue } from '@/types/data'
import { getMeasureChipProps } from '@/lib/utils'
import CardChip from '../ui/card-chips'
import dynamic from 'next/dynamic'

const WaterTankGauge = dynamic(() => import('./water-tank'), { ssr: false })

type WaterLevelProps = {
  data: MeasureValue | undefined
}

const WaterLevel = ({ data }: WaterLevelProps) => {
  const chipProps = getMeasureChipProps(data, 'rainfall')

  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle className="flex justify-between">
          Rain Fall{' '}
          <CardChip
            text={chipProps.text}
            background={chipProps.background}
            textColor={chipProps.textColor}
          />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <WaterTankGauge val={data?.value} />
        <p className="font-bold text-xl text-center">
          {data?.value} {data?.unit}
        </p>
      </CardContent>
    </Card>
  )
}

export default WaterLevel
