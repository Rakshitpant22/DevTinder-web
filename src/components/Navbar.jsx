import axios from 'axios';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate, useNavigate } from "react-router-dom";
import { removeUser } from './utils/userSlice';
import { BASE_URL } from './utils/constants'
import { toast } from "react-toastify";
import { removeFeed } from './utils/feedSlice';

export const Navbar = () => {
const dispatch = useDispatch();
const navigate = useNavigate();

const handleLogout = async ()=>{
 try {
  await axios.post(`${BASE_URL}/logout`, null, { withCredentials:true })
    dispatch(removeUser());

    dispatch(removeFeed()); //! imp step test it later

    toast.info(" User Logged Out")
    navigate("/login");
    
 } catch (err) {
    console.log(err);
 }
} 
  const user = useSelector((store)=>store.user);
  // user is the raw user object returned by the server (or null)

  return (
    <div className="navbar bg-base-300 shadow-sm border-1 rounded-lg border-primary ">
  <div className="flex-1 ">
    <Link to="/feed" className="btn btn-ghost text-xl ">Dev Tinder 🙋🏻‍♂️</Link>
  </div>
  <div className="flex gap-4 mr-4 p-2  ">
    <input type="text" placeholder="Search" className="input input-bordered w-34 md:w-auto" />
  {user && (<div className="dropdown dropdown-end flex items-center ">

<p className="flex items-center px-4 ">
  Welcome 
  <span className="text-pink-400 font-bold  ml-1">
    {user?.firstName ? user.firstName.charAt(0).toUpperCase() + user.firstName.slice(1): ""}
  </span>
</p>      

<div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img
            alt="User photo"
            className="object-cover w-full h-full"
            src={user?.photoUrl || "/default-avatar.png"} />
        </div>
      </div>

      <ul
    tabIndex={-1}
    className="menu menu-md dropdown-content bg-base-100 rounded-lg shadow-lg mt-60 w-50 p-2 border border-gray-300 overflow-hidden translate-x-2 font-extralight text-xl">
        <li >
          <Link to="/profile" className="justify-between">
            Profile
            <span className="badge bg-purple-300 text-gray-700">New</span>
          </Link>
        </li>
      <li>
          <Link to="/requests">
          Follow Requests
        </Link>
        </li>
        <li>
          <Link to="/connections">
        connections
        </Link>
        </li>
         <li>
          <Link to="/changePassword">
        Change Password
        </Link>
        </li>
        <li className='bg-red-400 rounded-b-2xl font-semibold text-gray-100'>
        <a onClick={()=>handleLogout()}
        >Logout
          </a></li>
      </ul>
    </div>
)}
  </div>
</div>
  )
}

