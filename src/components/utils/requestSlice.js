import { createSlice } from "@reduxjs/toolkit";
import { removeFeed } from "./feedSlice";

const requestSlice= createSlice({
    name:"requests",
    initialState: [],
    reducers:{
        addRequests:(state,action)=>{
            return action.payload;
        },
        //! logic to remove particular connectionID if accepted/rejected has been made
        // removeRequest:(state,action)=>{
        //     const newArray = state.filter((r)=> r._id!==action.payload);
        //     return newArray;
        // }
        removeRequest: (state, action) => {
        const index = state.findIndex((r) => r._id === action.payload);
         if (index !== -1) state.splice(index, 1);
         },
    },
})
export const{addRequests,removeRequest}=requestSlice.actions;
export default requestSlice.reducer;