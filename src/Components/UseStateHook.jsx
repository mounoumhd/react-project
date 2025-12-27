import React, { useState } from 'react'

export const UseStateHook = () => {
    const [count, setcount] = useState(0)
    const incrementation = (nbr) =>{
        setcount(count+1)

    }
    const decrementation= (nbr) =>{
        setcount(count-1)
    }
  return (
    <div>
        <p>Le compteur initiale est :{count}</p>
    
        <button onClick={incrementation}>Incrementation</button>
        <button onClick={decrementation}>Decrementation</button>
        
    </div>
  )
}
