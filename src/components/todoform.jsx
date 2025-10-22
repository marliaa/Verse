import React, { useState } from 'react'

export default function TodoForm() {
    const [input,setinput]=useState('');
  return (
    <div>
        <input value={input} onChange={e=>setinput(e.target.value)}/> 
        <button onClick={}></button>
    </div>
  )
}
