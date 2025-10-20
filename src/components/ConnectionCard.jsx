import React from "react";
import {Link} from 'react-router-dom'

const ConnectionCard = ({ user }) => {
  //console.log(user);
  const {firstName, lastName, age, gender, photoUrl,_id} = user;

  return (
    <div className="card w-70 h-55 bg-base-100 shadow-xl rounded-xl hover:shadow-2xl duration-200">
      <figure className="relative">
        <img
          className="h-100 w-full object-cover rounded-t-xl"
          src={photoUrl}
        />
        <div className="absolute bottom-2 left-3 bg-black/60 text-gray-300 px-3 py-1 rounded-lg text-sm">
          {age} years
        </div>
        <div className="absolute bottom-2 left-53 bg-black/60 text-gray-300 px-3 py-1 rounded-lg text-sm">
          {gender}
        </div>
      </figure>
   
      <div className="card-body p-4 flex flex-row justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-300">
          {firstName} {lastName}
        </h2>
        <Link to={"/chat/"+_id}>
        <button className="btn bg-indigo-500 btn-sm rounded-3xl text-gray-200 font-bold">
          Chat
        </button>
        </Link>

      </div>
    </div>
  );
};

export default ConnectionCard;
