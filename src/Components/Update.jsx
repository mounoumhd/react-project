import React ,{useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { editUser, fetchUsers } from '../Redux/UserSlice'

export const Update = () => {
    const {id} = useParams()
    const navigate = useNavigate()
    console.log(id)
    const [uname,setUname] = useState("")
    const [uemail,setUemail] = useState("")
    const {liste: users, status, error}= useSelector((state)=>state.users)
    const dispatch= useDispatch()
    useEffect(() => {
     if(status==="idle"){
        dispatch(fetchUsers())
     } 
    } ,[dispatch,status])

    
    useEffect(()=>{
        if(!id){
            navigate('/', { replace: true })
        }
    },[id,navigate])

    const existingUser = users.find((user)=> user.id === Number(id))
    useEffect(()=>{
        if(existingUser){
            setUname(existingUser.name)
            setUemail(existingUser.email)
        }
    },[existingUser])

    if(!existingUser && status === "succeded") {


        return <div className="container"><p>user not found</p></div>
    }


    if((status === "loading") ||(!existingUser && status !=="failed")) {

        return <div className="container"><p>loading user...</p></div>
    }



    const handlesubmit = (e)=>{
        e.preventDefault()
        dispatch(editUser ({id ,name:uname,email:uemail}))
        navigate('/')
    }

  return (
    
      <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
          <div className='w-50 border bg-secondary text-white p-5'>
              <h3>Update users</h3>
              <form >
                  <div>
                      <label htmlFor="name" >Name:</label>
                      <input type="text"
                          name="name"
                          id="name"
                          value={uname}
                          className='form-control'
                          placeholder='Enter your name '
                          onChange={(e)=> setUname(e.target.value)}
                          required />

                  </div>
                  <div>
                      <label htmlFor="email" >Email:</label>
                      <input type="email"
                          name="email"
                          id="email"
                          value={uemail}
                          className='form-control'
                          placeholder='Enter your email '
                            onChange={(e)=> setUemail(e.target.value)}
                          required />

                  </div>
                  <br />
                  <button className='btn btn-info '>Update</button>
              </form>

          </div>
      </div>
  )
}