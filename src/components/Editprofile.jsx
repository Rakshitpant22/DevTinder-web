import axios from 'axios';
import { BASE_URL } from './utils/constants'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addUser } from './utils/userSlice';

const Editprofile = ({user}) => {
  // console.log("component",user)
  // guard in case user prop is not yet loaded
  
  const [firstName,setFirstName]=useState(user.firstName);
  const [lastName,setLastName]=useState(user.lastName);
  const [age,setAge]=useState(user.age);
  const [gender,setGender]=useState(user.gender);
  const [photoUrl,SetPhotoUrl]= useState(user.photoUrl);

  const dispatch = useDispatch();

  const handleSaveProfile = async() =>{
    try{
  const res= await axios.post(`${BASE_URL}/profile/edit`,{
      firstName,
      lastName,
      age,
      gender,
      photoUrl
    }, { withCredentials:true});

    //console.log("profile updated", res?.data); //! ye print hi nahi hirha means server pe api call hi nhi hui check this out
    if(res?.data?.data) dispatch(addUser(res.data.data));
    toast.success("Profile updated successfully")
    } catch(err){
      const msg = err?.response?.data || err?.message || 'Edit failed';
      console.error("edit failed:", msg);
      toast.error(msg);
    }
  }
  return (
    <div className='flex items-center justify-center m-12'>
     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend"></legend>

  <label className="label">First Name</label>
  <input type="text" className="input" placeholder="first name" value={firstName}
  onChange={(e)=>{setFirstName(e.target.value)}}/>

  <label className="label">Last Name</label>
  <input type="text" className="input" placeholder="last name"  value={lastName}
  onChange={(e)=>{setLastName(e.target.value)}} />

  <label className="label">Age</label>
  <input type="number" className="input" placeholder="Age" value={age}
  onChange={(e)=>{setAge(e.target.value)}}/>

  <label className="label">Gender</label>
  <input type="text" className="input" placeholder="Gender" value={gender}
    onChange={(e)=>{setGender(e.target.value)}} />


  <label className="label">Photo URL</label>
  <input type="text" className="input" placeholder="URL" value={photoUrl}
    onChange={(e)=>{SetPhotoUrl(e.target.value)}} />

  <button className="btn btn-info mt-4"
  onClick={()=>{handleSaveProfile()}}
  >Save Profile</button>
</fieldset>
    </div>
  )
}

export default Editprofile
