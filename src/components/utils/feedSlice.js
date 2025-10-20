import { createSlice } from "@reduxjs/toolkit";

const feedSlice= createSlice({
    name:"feed",
    initialState:null,
    reducers:{
        addFeed:(state,action)=>{
            return action.payload;
        },
        // remove entire feed (used rarely)
        removeFeed:(state,action)=>{
            return null;
        },
        // remove a single user from the feed array by id
        removefeedUser:(state,action)=>{
            if(!state) return state;
            return state.filter((user)=> user._id !== action.payload);
            //~ feed store me traverse kre and return all except(where to_id of user from feedstore === action.payload( to_userid of card from frontend) )
        }
    }
})
export const {addFeed,removeFeed,removefeedUser} = feedSlice.actions;
export default feedSlice.reducer;