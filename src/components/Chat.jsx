import React, { useEffect, useState } from 'react'
import { useParams } from "react-router";
import { createSocketConnection } from './utils/socket';
import { useSelector } from 'react-redux';

const Chat = () => {
  const { targetUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newmessage,setNewMessage] = useState("");

  const user = useSelector((store)=> store.user);
  const userId = user?._id;

  useEffect(()=>{
    if(!user) return ;

    // compute a stable room id for storing messages locally
    const roomId = [userId, targetUserId].sort().join('_')

    // load persisted messages for this room
    try {
      const raw = localStorage.getItem(`chat_${roomId}`)
      if (raw) setMessages(JSON.parse(raw))
    } catch (e) {
      console.warn('Failed to load local messages', e)
    }

    const socket = createSocketConnection();

    const joinPayload = { firstname: user.firstName, userId, targetUserId }

    // ensure we emit joinChat after the socket connects
    const doJoin = () => {
     // console.log('socket connected, joining room with', joinPayload)
      socket.emit("joinChat", joinPayload)
    }

    if (socket.connected) {
      doJoin()
    } else {
      socket.once('connect', doJoin)
    }

    // append incoming messages using functional update to avoid stale closure
    const onMessage = ({firstname,text, userId: senderId}) => {
      console.log('messageRecieved', {firstname, text, senderId})
      setMessages(prev => [...prev, { firstname, text, senderId }])
    }
    socket.on("messageRecieved", onMessage)

    // cleanup listeners when component unmounts or deps change
    return ()=>{
      socket.off("messageRecieved", onMessage)
      socket.off('connect', doJoin)
    }
},[userId,targetUserId,user])

// persist messages whenever they change
useEffect(()=>{
  if(!user) return
  const roomId = [userId, targetUserId].sort().join('_')
  try{
    localStorage.setItem(`chat_${roomId}`, JSON.stringify(messages))
  }catch(e){
    console.warn('Failed to persist messages', e)
  }
},[messages, userId, targetUserId, user])

const sendMessage =()=>{
  const socket = createSocketConnection();
  socket.emit("sendMessage",{
    firstname:user.firstName,
    userId,
    targetUserId,
    text:newmessage})
  // append locally so sender sees the message immediately
  setMessages(prev => [...prev, { firstname: user.firstName, text: newmessage, senderId: userId }])
  // clear input
  setNewMessage('')

}

// Action button removed — no-op
  return (
     <div className="w-3/4 mx-auto mt-10 mb-60 border border-gray-600 h-[70vh] flex flex-col">
  <h1 className="m-5 border-b border-gray-600 p-5 font-bold text-xl">Chat</h1>

  <div className="flex-1 overflow-scroll p-5">
    {messages.map((msg, index) => {
      const isMe = msg.senderId === userId;
      return (
        <div
          key={index}
          className={`chat ${isMe ? "chat-end" : "chat-start"}`}
        >
          <div className="chat-header">
            {msg.firstname || (isMe ? "You" : "Them")}
          </div>

          {/* Bubble color changes based on sender */}
          <div
            className={`chat-bubble ${
              isMe ? "bg-indigo-500 text-gray-300" : "bg-gray-500 text-white"
            }`}
          >
            {msg.text}
          </div>

          <div className="chat-footer opacity-50">
            {isMe ? "Seen" : ""}
          </div>
        </div>
      );
    })}
  </div>

  <div className="p-4 border-t flex gap-2 items-center">
    <input
      value={newmessage}
      onChange={(e) => setNewMessage(e.target.value)}
      placeholder="Type a message"
      className="flex-1 input input-bordered"
    />
    <button
      onClick={sendMessage}
      className="btn btn-secondary text-yellow-300 rounded-2xl"
    >
      Send
    </button>
  </div>
</div>
  )
}

export default Chat
