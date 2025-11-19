import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { MeasureValue } from '@/types/data'
import GaugeComponent from 'react-gauge-component'
import CardChip from '../ui/card-chips'
import { getMeasureChipProps } from '@/lib/utils'

type AirTemperatureProps = {
  data: MeasureValue | undefined
}

const AirTemperature = ({ data }: AirTemperatureProps) => {
  const chipProps = getMeasureChipProps(data, 'airTemperature')

  return (
    <Card className="w-sm">
      <CardHeader>
        <CardTitle className="flex justify-between">
          Air Temperature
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
          maxValue={45}
          minValue={15}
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
            gradient: true,
            width: 0.2,
            padding: 0,
            subArcs: [
              {
                limit: 19,
                showTick: true,
                color: '#5beb34',
              },
              {
                limit: 24,
                showTick: true,
                color: '#5beb34',
              },
              {
                limit: 30,
                showTick: true,
                color: '#edbe24',
              },
              {
                limit: 37,
                showTick: true,
                color: '#edbe24',
              },
              {
                limit: 40,
                showTick: true,
                color: '#eb4f34',
              },
              {
                color: '#eb4f34',
              },
            ],
          }}
          value={data?.value}
        />
      </CardContent>
    </Card>
  )
}

export default AirTemperature
