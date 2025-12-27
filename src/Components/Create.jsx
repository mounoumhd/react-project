import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { adduser } from '../Redux/UserSlice'


export const Create = () => {
const [name,setName] = useState("")
const [email,setEmail] = useState("")
const dispatch = useDispatch()
const navigate = useNavigate()

const handlesubmit = (e)=>{
  e.preventDefault()
  dispatch(adduser({name,email}))

  navigate("/")
}
  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
        <div className='w-50 border bg-secondary text-white p-5'>
            <h3>Add users</h3>
            <form onSubmit={handlesubmit}  >
                <div>
                    <label htmlFor="name" >Name:</label>
                    <input type="text"
                           name="name"
                           id="name" 
                           value={name}
                           className='form-control' 
                           placeholder='Enter your name '
                           onChange={(e) => setName(e.target.value)}
                           required/>

                </div>
                <div>
                      <label htmlFor="email" >Email:</label>
                      <input type="email"
                          name="email"
                          id="email"
                          value={email}
                          className='form-control'
                          placeholder='Enter your email '
                          onChange={(e) => setEmail(e.target.value)}
                          required />

                </div>
                <br />
                <button className='btn btn-info '>Send</button>
            </form>

        </div>
    </div>
  )
}