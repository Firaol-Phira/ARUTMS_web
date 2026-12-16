import React, { useContext,useEffect } from 'react'
import axios from '../../axiosConfig'
import { replace, useNavigate } from 'react-router-dom';
import {AppState} from '../../AppState';

function Portal() {
     const { setUser } = useContext(AppState);
     const navigate =useNavigate();

     useEffect(()=>{
         async function portal(){
            try {
                const { data: userData } = await axios.get("/users/me");
                setUser(userData);
                //navigate depend on role

                 if (userData.role === "manager") {
                   navigate("/manager");
                 } else if (userData.role === "driver") {
                   navigate("/driver");
                 } else if (userData.role === "user") {
                   navigate("/user");
                 }else{
                    navigate("/",{replace:true});
                 }
            } catch (error) {
                console.log(error.response?.data||error.message)

                navigate("/login",{replace:true})
                
            }
        
        
    } 
    portal();
     },[setUser,navigate])
   
     return <p>Opening your transport portal</p>
}

export default Portal
