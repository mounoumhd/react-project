import React, { useEffect,useState } from 'react'

const Effect = () => {

    const [Data, setData] = useState([]); // tab vide

    useEffect(() =>{

     fetch("https://jsonplaceholder.typicode.com/posts") // appel API
      .then((response) => response.json())                 //  récupération des données
      .then((json) => setData(json))
      
        
    },[])
    
  return (
    <div>
        <h1>posts</h1>
        <ul>
            {Data.map( (posts) =>(
               <li>{posts.title}  </li>
            
            ))}
            
        </ul>
    </div>
  )
}

export default Effect 
