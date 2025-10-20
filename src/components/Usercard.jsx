import axios from 'axios';
import { BASE_URL } from './utils/constants'
import React from 'react'
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { removefeedUser } from './utils/feedSlice';

const Usercard = ({user}) => {
  //console.log("usercard ID =",user._id); //* this is the userid shown on the usercard
  const {firstName,lastName,age,gender,photoUrl}=user;
  //console.log({user});
  //const{firstName,lastName,age} = user.user;

//! ignore/interested a request on feed (using same logic used in reviewing req (accept or reject))
const dispatch = useDispatch();

const handleSendRequest = async(status)=>{
  try {
    // status should be either 'ignore' or 'interested'
    const res = await axios.post(
      `${BASE_URL}/request/send/${status}/${user._id}`,
       {},{withCredentials:true},
    );
    // On success, remove this user from the local feed so UI updates immediately
    //console.log(res);

    dispatch(removefeedUser(user._id));
    toast.success(res.data.message || 'Action performed');
  } catch (error) {
    const msg = error?.response?.data?.message || error.message || 'Something went wrong';
    toast.error(msg);
  }
};

return (
<div className="flex items-center justify-center mt-12">
  <div className="card w-85 bg-base-200 backdrop-blur-md bg-opacity-70 shadow-xl rounded-xl p-4 text-white border border-pink-300">
    
    {/* Image with fixed height */}
    <figure className="h-60 w-full overflow-hidden rounded-lg">
      <img
        src={photoUrl}
        alt="User"
        className="w-full h-full object-cover"
      />
    </figure>
    
    <div className="card-body flex flex-col items-center gap-1 p-2">
      <h2 className="card-title text-lg text-center">
        {firstName} {lastName}
      </h2>
      <p className="text-sm">{age} | {gender}</p>
      <p className="text-xs text-gray-300 text-center">
        Confidence level: Selfie with no filter. 📸
         I'm not here to fit in; I'm here to stand out.
      </p>

      {/* Buttons */}
      <div className="card-actions w-full flex justify-between mt-3">
        <button
          className="btn btn-secondary btn-sm font-semibold rounded-3xl text-amber-200"
          onClick={() => handleSendRequest("interested")}
        >
          Interested
        </button>
        <button
          className="btn btn-primary btn-sm rounded-3xl text-yellow-300"
          onClick={() => handleSendRequest("ignore")}
        >
          Ignore
        </button>
      </div>
    </div>
  </div>
</div>
  )
}

export default Usercard
