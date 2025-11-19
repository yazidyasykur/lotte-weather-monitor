import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { MeasureValue } from '@/types/data'
import GaugeComponent from 'react-gauge-component'
import CardChip from '../ui/card-chips'
import { getMeasureChipProps } from '@/lib/utils'

type WindSpeedProps = {
  data: MeasureValue | undefined
}

const WindSpeed = ({ data }: WindSpeedProps) => {
  const chipProps = getMeasureChipProps(data, 'windSpeed')

  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle className="flex justify-between">
          Wind Speed{' '}
          <CardChip
            text={chipProps.text}
            background={chipProps.background}
            textColor={chipProps.textColor}
          />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <GaugeComponent
          type="radial"
          pointer={{ type: 'needle', elastic: false }}
          minValue={0}
          maxValue={20}
          labels={{
            valueLabel: {
              formatTextValue: (val) => `${val} ${data?.unit}`,
              style: {
                fill: 'black',
                fontSize: 28,
                fontWeight: 'bolder',
                textShadow: 'none',
              },
            },
          }}
          arc={{
            width: 0.2,
            colorArray: ['#5BE12C', '#F5CD19', '#F5A419', '#EA4228'],
            gradient: true,
            subArcs: [
              {
                limit: 6,
                showTick: true,
              },
              {
                limit: 12,
                showTick: true,
              },
              {
                limit: 16,
                showTick: true,
              },
              {
                limit: 19,
                showTick: true,
                tooltip: {
                  text: 'High Wind',
                },
              },
            ],
          }}
          value={data?.value}
        />
      </CardContent>
    </Card>
  )
}

export default WindSpeed
