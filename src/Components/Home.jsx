import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { deleteuser, fetchUsers } from '../Redux/UserSlice'

export const Home = () => {
    const {liste: users, status, error}= useSelector((state)=>state.users)
  
      const dispatch= useDispatch()
    useEffect(() => {
     if(status==="idle"){
        dispatch(fetchUsers())
     }
    }, [dispatch,status])

      const [showModal, setShowModal] = useState(false);
    const [usertoDelete, setUserToDelete] = useState(null);

      const handledeleteclick = (user) => {
        setUserToDelete(user);
        setShowModal(true);
    }
    const handleclosemodal = () => {
        setShowModal(false);
        setUserToDelete(null);
    }
  
    const handelconfirmedelete = () => {
        if (usertoDelete) {
            dispatch(deleteuser(usertoDelete.id));
        }
        handleclosemodal();
    }
    
  return (
    <div className='Container'>
        <h2>Crud App with Redux Toolkit</h2>
        <Link to="/add" className='btn btn-success my-3'>Ajouter</Link>
        <h3>Liste des utilisateurs</h3>
        <table className='table'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user)=>(
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                            <Link to={`/edit/${user.id}`} className='btn btn-primary btn-sm ms-2'>Modifier</Link>
                            <button className='btn btn-danger btn-sm ms-2'onClick={()=>handledeleteclick(user)}>Supprimer</button>
                        </td>
                    </tr>
                ))}
                
                
            </tbody>
            {users.length === 0 && (
                <tr>
                    <td colSpan="4">No users found</td>
                </tr>
            )}
        </table>
        {showModal && (
        <>
        <div className="modal faild show d-block" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Confirm Deletion</h5>
                            <button type="button" className="btn-close" onClick= {handleclosemodal}></button>
                            </div>
                            <div className="modal-body"></div>
                                <p>Are you sure you want to delete
                                    <strong>{usertoDelete?.name}</strong>?
                                </p>
                        

                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleclosemodal}>Cancel</button>
                                <button type="button" className="btn btn-danger"
                                onClick={handelconfirmedelete}>Delete</button>

                            </div>
                    </div>
                </div>
            </div>
                < div className="modal-backdrop fade show"></div>

        </>
        )}  
    </div>
  )
  
    
}
