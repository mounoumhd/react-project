import React, { useState,useEffect } from 'react'

function EffectwithCleanUp() {
    const [count, setcount] = useState(0)

    useEffect(() => {
       const intervalle  = setInterval(()=>{
       setcount  (count +1) ;
       },1000);
    
      return () => { clearInterval(intervalle)
        
      }
    }, [])
    
  return (
    <div>compteur{count}</div>
  )
}

export default EffectwithCleanUp