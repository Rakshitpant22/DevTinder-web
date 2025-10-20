import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from './utils/constants'
import { useDispatch } from "react-redux";
import { addUser } from "./utils/userSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Login = () => {
const [emailId,setEmaiId]=useState("");
const [password,setPassword]=useState("");
// no local persistent error state needed; react-toastify will display messages

const dispatch = useDispatch();
const navigate = useNavigate();

const handleLogin = async()=>{
    try {
  const res = await axios.post(`${BASE_URL}/login`,{
    emailId,
    password,
    },
    {withCredentials:true}
   )
  dispatch(addUser(res.data.data)) // store raw user object in Redux
  // show success toast
   toast.success(res.data.message);
   navigate("/feed"); //! this i added by myself
  }  
  catch (err) {
    toast.error(err.response.data);
   // console.log(err.response.data);
    }
}

  return (
    <div className="flex items-center justify-center m-20">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 ">
        <legend className="fieldset-legend"></legend>

        <label className="label">Email</label>
        <input type="email" 
        value={emailId} 
        onChange={(e)=>{
            setEmaiId(e.target.value)
           // console.log(emailId)
           // console.log(e.target.value)
        }}
        className="input" 
        placeholder="Email" />

        <label className="label">Password</label>
        <input type="password" 
        value={password}
        onChange={(e)=>{
            setPassword(e.target.value)
        }}
        className="input" 
        placeholder="Password" />
        
        {/* react-toastify will display toasts; keep a local error state if needed elsewhere */}

        <button
        className="btn btn-primary mt-4 "
        onClick={()=>{handleLogin()}}
        >Login</button>
        
        <button
        className="btn bg-green-700 mt-4 "
        onClick={()=>{
            navigate("/signup")
        }}
        >Sign up</button>
      </fieldset>
    </div>
  );
};

export default Login;
