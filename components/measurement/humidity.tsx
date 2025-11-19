import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { MeasureValue } from '@/types/data'
import { Progress } from '../ui/progress'
import { getMeasureChipProps } from '@/lib/utils'
import CardChip from '../ui/card-chips'

type HumidityProps = {
  data: MeasureValue | undefined
}

const Humidity = ({ data }: HumidityProps) => {
  const chipProps = getMeasureChipProps(data, 'humidity')

  return (
    <Card className="w-sm h-96">
      <CardHeader>
        <CardTitle className="flex justify-between">
          Humidity{' '}
          <CardChip
            text={chipProps.text}
            background={chipProps.background}
            textColor={chipProps.textColor}
          />
        </CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="absolute top-[210px] right-[152px] text-xs text-gray-400">
          0 %
        </div>
        <div className="absolute top-3.5 right-[147px] text-xs text-gray-400">
          100 %
        </div>
        <div className="absolute top-30 right-[147px] text-xs text-gray-400">
          50 %
        </div>
        <Progress
          value={data?.value}
          className="-rotate-90 absolute -bottom-[130px] right-[100px] w-1/2 h-sm scale-y-[3]"
        />
        <div className="absolute w-full h-full -bottom-60 -right-[160px]">
          <p className="font-bold text-xl">
            {data?.value} {data?.unit}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default Humidity
