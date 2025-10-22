import React, { useState } from 'react'

export default function Reprise(props) {
    const[count, setCount]= useState(0)
  return (
    <div className='flex gap-4 '>
        <p>Voici le nombre initial{props.chiffre} :{count} </p>
        <button className='bg-orange-300 text-lg ' onClick={()=>setCount(count +1) }>Plus</button>
        <button className='bg-orange-300 text-lg ' onClick={()=> setCount(count-1)}>Minus</button>
    </div>
  )
}
