import React, { useState } from 'react'

export const Exostate = () => {
    const [color, setcolor] = useState("red")
    const ChangeColor = () =>  {
        setcolor("blue")

    }
    
  return (
    <div>
        <h1 style= {{color:color}}>Cliquez ici pour changer la couleur rouge</h1>
    
        <button onClick={ChangeColor}>CHANGE COLOR</button>
        
    </div>
  )
}