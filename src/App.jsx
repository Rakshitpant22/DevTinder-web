import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Body from "./components/Body";
import SignUp from "./components/SignUp";
import appStore from "./components/utils/appStore";
import { Provider } from "react-redux";
import Profile from "./components/Profile";
import Feed from "./components/Feed";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Connections from "./components/Connections";
import Requests from "./components/Requests";
import Chat from "./components/Chat";
import ChangePassword from "./components/ChangePassword";


function App() {

  return (
    <>
     <Provider store={appStore}>
      <ToastContainer position="top-right"        // can use top-center or bottom-center
  autoClose={1500}            
  hideProgressBar={true}     
  newestOnTop={true}
  closeOnClick
  rtl={false}
  draggable
  theme="dark"                // dark theme (black background)
  toastClassName="text-sm px-3 py-2 rounded-xl" // smaller toast
      style={{ top: "70px", right: "10px" }} 
      />
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body/>}>
            <Route path="/login" element={<Login/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/feed" element={<Feed/>}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/connections" element={<Connections/>}/>
            <Route path="/requests" element={<Requests/>}/>
            <Route path="/chat/:targetUserId" element={<Chat/>}/>
            <Route path="/changePassword" element={<ChangePassword/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </>


  )
}

export default App;
