import React, { useState,useEffect } from 'react'

export default funcyion EffectWithParrows(){

    const [count,setcount]= useState(0)

    useEffect{()=> {
        document.title ='le nombre de clicks est : $(count)'
    }

    }
    return(
        <div>
        <p> vous avex cliquez {count } fois</p>
        <button  onClick={}></button>
       </div>

    )
        
    }

}