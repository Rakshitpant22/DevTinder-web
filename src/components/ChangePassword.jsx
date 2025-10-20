import axios from 'axios'
import { BASE_URL } from './utils/constants'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

const ChangePassword = () => {
  const [oldpassword,setOldPassword]=useState("");
  const [newpassword,setNewPassword]=useState("");

  const handleChangePassword = async ()=>{
    try {
  const res = await axios.post(`${BASE_URL}/profile/changePassword`,{
        oldpassword,
        newpassword
      },{withCredentials:true})

      //console.log("passwordChange api",res);
      toast.success(res.data.message);
    }
    catch (err) {
      toast.error(err.response.data);
    }
  }
  return (
<div className='flex items-center justify-center m-20'>

<fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend"></legend>

  <label className="label">Old password</label>
  <input type="password" className="input" placeholder="old Password"
   value={oldpassword}
   onChange={(e)=>{setOldPassword(e.target.value)}} />

  <label className="label"> New Password</label>
  <input type="password" className="input" placeholder="new Password"
  value={newpassword}
  onChange={(e)=>{setNewPassword(e.target.value)}} />

  <button className="btn btn-info mt-4"
  onClick={()=>{
    handleChangePassword();
  }}>Change Password</button>
</fieldset>
  </div>
  )
}

export default ChangePassword;
