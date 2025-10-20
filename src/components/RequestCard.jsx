import axios from 'axios';
import { BASE_URL } from './utils/constants'
import React from 'react'
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { removeRequest } from './utils/requestSlice';

const RequestCard = ({requestUser}) => {
    //console.log("PROPS OF REQ CARD",requestUser.fromUserId);
    const{_id}=requestUser;
    const{firstName,lastName,age,gender,photoUrl} = requestUser.fromUserId;

    const dispatch=useDispatch();

    // console.log(requestUser);
    // console.log("to",toUserId);
    // console.log("requestUser",requestUser);
    // console.log("fromUser",requestUser.fromUserId)
     
    //console.log(_id);

   //! ACCEPT / REJECT requests logic
  const reviewRequests = async(status)=>{
    try {
    const res = await axios.post(
      `${BASE_URL}/request/review/${status}/${_id}`,
       {},
      { withCredentials: true }
    );
    //console.log("res from API:",res);
    toast.info(res?.data?.message || 'Request updated');
    dispatch(removeRequest(_id));

    } catch (err) {
      //console.error(err);
      toast.error(err.message);
    }
  }
  return (
 <div className="card w-72 bg-base-100 shadow-xl rounded-xl hover:shadow-2xl duration-200 overflow-hidden">
  <figure className="relative">
    <img
      className="h-40 w-full object-cover rounded-t-xl"
      src={photoUrl}
    
    />
    <div className="absolute bottom-2 left-3 bg-black/60 text-white px-3 py-1 rounded-lg text-sm">
      {age} years  
    </div>

  </figure>

  <div className="card-body p-3 flex flex-col">
    <div>
      <h2 className="text-lg font-semibold text-gray-300">
        {firstName} {lastName} 
        <p className='font-light'>{gender}</p>
      </h2>
      
      <p className="text-sm text-gray-400 leading-tight mt-2">
        Passionate about networking & connections! ✨
      </p>
    </div>

    <div className="flex justify-between gap-4 mt-3">
      <button className="btn  bg-pink-600 flex-1 transition-colors duration-200"
      onClick={()=>{
        reviewRequests("accepted");
      }}>
        Accept
      </button>
      <button className="btn bg-orange-700 flex-1 transition-colors duration-200"
       onClick={()=>{
        reviewRequests("rejected");
      }}>
        Reject
      </button>
    </div>
  </div>
</div>
   );
}

export default RequestCard

