import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const apiUrl ="http://localhost:3001/users"
export const fetchUsers = createAsyncThunk("users/fetchUsers", async()=>{
    const response = await fetch(apiUrl)
    return await response.json()
})

export const adduser = createAsyncThunk("users/adduser", async(user)=>{
    const response = await fetch(apiUrl,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(user)
    });
    return await response.json()
})
export const editUser = createAsyncThunk("users/editUser", async(user)=>{
    const response = await fetch(`${apiUrl}/${user.id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(user)
    });
    return await response.json()
})

export const deleteuser = createAsyncThunk("users/deleteuser", async(id)=>{
    const response = await fetch(`${apiUrl}/${id}`,{
        method:"DELETE",

       
    });
    return id
})

const userSlice = createSlice({
    name:"users", 
    initialState:{
        liste:[], 
        status:"idle",
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchUsers.pending,(state,action)=>{
            state.status = "loading";
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.status = "succeded";
            state.liste = action.payload;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message;
        })
        .addCase(adduser.fulfilled,(state,action)=>{
            state.liste.push(action.payload)
        })


        .addCase(editUser.fulfilled,(state,action)=>{
            const Update = action.payload
            const index = state.liste.findIndex((user)=> user.id === Update.id)
            if (index !== -1) state.liste[index] = Update

        })
        

       

        .addCase(deleteuser.fulfilled,(state,action)=>{
            const id = action.payload
            state.liste = state.liste.filter((u)=> u.id !== id)
           
        })
}
})


export default userSlice.reducer