import axios from "axios";
import { BASE_URL } from './utils/constants'
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addFeed } from "./utils/feedSlice";
import Usercard from "./Usercard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const getFeed = async () => {
    if (feed) return; // if feed is already there's no need to call feed api
    try {
  const res = await axios.get(`${BASE_URL}/feed`, {
        withCredentials: true,
      });

      // console.log("From Feed Api",res);
      dispatch(addFeed(res.data.data)); //~ feed structure {data ..{data { array of users on feed }}}
    } catch (err) {
      toast.error(err.response.data);
    }
  };
  // As soon as the page loads useeffcts then executes
  useEffect(() => {
    getFeed();
  }, []);

  if (!feed ||feed.length === 0) {
    return (
      <div className="hero h-[600px] bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
    <div className="hero-overlay bg-opacity-40"></div>
    <div className="hero-content text-center text-white">
      <div className="max-w-md">
        <h1 className="mb-5 text-5xl font-extralight text-gray-300">
          No more people to explore!
        </h1>
        <p className="mb-5 font-extralight text-gray-300">
          Looks like you’ve reached the end for now. Visit later to discover
          more connections and explore new people in your network.
        </p>
        <button
          className="btn btn-base-100"
          onClick={() => window.open("https://www.instagram.com", "_blank")}
        >
          CHECK THIS OUT
        </button>
      </div>
    </div>
  </div>
    );
  }
  return (
    feed && (
      <div className="mb-50 px-6">
        <div className="grid grid-cols-2 gap-3 ">
          {  feed.map((feeduser) => (
            <Usercard key={feeduser._id} user={feeduser} />
          ))}
        </div>
      </div>
    )
  );
};

export default Feed;
