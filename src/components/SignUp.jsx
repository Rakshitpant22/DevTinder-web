import axios from 'axios'
import { BASE_URL } from './utils/constants'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addUser } from './utils/userSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'

const SignUp = () => {
    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [emailId,setEmailId]=useState("");
    const [age,setAge]=useState("");
    const [gender,setGender]=useState("");
    const [password,setPassword]=useState("");
    const [photoUrl,SetPhotoUrl]=useState("");

    const navigate=useNavigate();
    const dispatch=useDispatch();

  const handleSignup= async()=>{
    try{
  const res= await axios.post(`${BASE_URL}/signup`,{
    firstName,
    lastName,
    emailId,
    age,
    gender,
    password,
    photoUrl,
    }, { withCredentials:true });

      toast.success(res.data?.message || 'Signed up successfully');
      navigate('/login');
    }
    catch(err){
      const msg = err?.response?.data || err?.message || 'Signup failed';
      toast.error(msg);
    }
  }
  return (
    <div className="flex justify-center my-8">
  <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box w-full max-w-md p-4">

    {/* Name Fields */}
    <div className="flex flex-col md:flex-row gap-2">
      <div className="flex-1">
        <label className="label !mb-1">First Name</label>
        <input
          type="text"
          className="input w-full"
          value={firstName}
          placeholder="First name"
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>

      <div className="flex-1">
        <label className="label !mb-1">Last Name</label>
        <input
          type="text"
          className="input w-full"
          value={lastName}
          placeholder="Last name"
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>
    </div>

    {/* Email */}
    <label className="label !mt-2 !mb-1">Email</label>
    <input
      type="email"
      className="input w-full"
      value={emailId}
      placeholder="Email ID"
      onChange={(e) => setEmailId(e.target.value)}
    />

    {/* Password */}
    <label className="label !mt-2 !mb-1">Password</label>
    <input
      type="password"
      className="input w-full"
      value={password}
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    {/* Age & Gender */}
    <div className="flex flex-col md:flex-row gap-2 mt-2">
      <div className="flex-1">
        <label className="label !mb-1">Age</label>
        <input
          type="number"
          className="input w-full"
          value={age}
          placeholder="Age"
          onChange={(e) => setAge(e.target.value)}
        />
      </div>

      <div className="flex-1">
        <label className="label !mb-1">Gender</label>
        <input
          type="text"
          className="input w-full"
          value={gender}
          placeholder="Gender"
          onChange={(e) => setGender(e.target.value)}
        />
      </div>
    </div>

    {/* Photo URL */}
    <label className="label !mt-2 !mb-1">Profile Photo</label>
    <input
      type="text"
      className="input w-full"
      value={photoUrl}
      placeholder="Photo URL"
      onChange={(e) => SetPhotoUrl(e.target.value)}
    />

    {/* Submit Button */}
    <button
      className="btn bg-success-content w-full mt-4 rounded-4xl"
      onClick={handleSignup}
    >
      Sign up
    </button>
  </fieldset>
</div>
  )
}
export default SignUp;
