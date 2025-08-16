import React from 'react'


interface DisplayerProps {
  value: string;
}
export const Displayer = ({value}: DisplayerProps) => {
  return (
    <div>
        {value !== '' ?
        <div>Este es el valor del Input: <b>{value}</b> que esta en el diaplayer
        </div> :
        null
        }
    </div>
  )
}
