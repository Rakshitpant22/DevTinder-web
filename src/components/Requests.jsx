import axios from "axios"
import { BASE_URL } from './utils/constants'
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { addRequests } from "./utils/requestSlice";
import { useEffect } from "react";
import ConnectionCard from "./ConnectionCard";
import RequestCard from "./RequestCard";

const Requests = () => {
    const dispatch = useDispatch();
    const requests = useSelector((store)=> store.requests);
    //console.log("requests:",requests);
 
  
    const fetchRequest= async()=>{
        try {
            const res= await axios.get(`${BASE_URL}/user/requests`,
            {withCredentials:true})
            //console.log("api res",res);
            dispatch(addRequests(res.data.data))
        } catch (error) {
            toast.error("Request not got Error!")
        }
    }
    useEffect(()=>{
        fetchRequest();
    },[]);

  if(!requests)return ;
  if(requests.length===0)return (
  <div className="flex justify-center items-center mt-24">
  <div className="alert bg-teal-700 w-fit text-md font-light">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      className="w-6 h-6 shrink-0 stroke-current"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
    <span>No Follow requests available.</span>
  </div>
</div>
  )

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-6 text-center text-gray-300">Requests</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {requests.map((request) => (
          <RequestCard key={request._id} requestUser={request} />
        ))}
      </div>
    </div>
  )
}

export default Requests;
