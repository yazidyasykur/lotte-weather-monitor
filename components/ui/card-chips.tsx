import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
  background: string
  textColor: string
  text: string
}

const CardChip = (props: Props) => {
  return (
    <div
      className={cn([
        'rounded-4xl text-xs px-2 py-0.5',
        props.background,
        props.textColor,
      ])}
    >
      {props.text}
    </div>
  )
}

export default CardChip
