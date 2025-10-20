import axios from 'axios'
import { BASE_URL } from './utils/constants'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { addConnections } from './utils/connectionSlice'
import ConnectionCard from './ConnectionCard'

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store)=>(store.connections));
  //console.log(connections);

  const fetchConnections = async()=>{
    try {
  const res = await axios.get(`${BASE_URL}/user/getconnections`,{withCredentials:true})

      //console.log("Connections Api response:",res.data.data);
      dispatch(addConnections(res.data.data))
    } 
    catch (err) {
      toast.err("Error")
    }
  }
  useEffect(()=>{
  fetchConnections();
  },[])
  
  if(!connections)return ;
  if(connections.length===0)return (
    <div className="flex justify-center items-center mt-24">
  <div className="alert bg-bg-teal-700 w-fit text-md font-light">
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
    <span>No Connection requests available.</span>
  </div>
</div>
  )

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-6 text-center text-gray-300">Connections</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {connections.map((connection) => (
          <ConnectionCard key={connection._id} user={connection} />
        ))}
      </div>
    </div>
  );
}

export default Connections;
