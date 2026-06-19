import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import PDFUpload from "../components/PDFUpload";
import ChatBox from "../components/ChatBox";
import ChatHistory from "../components/ChatHistory";

import "../styles/Dashboard.css";

function Dashboard() {

 const navigate = useNavigate();

 useEffect(() => {

  const token =
   localStorage.getItem("token");

  if (!token) {

   navigate("/");

  }

 }, []);

 return(

 <div className="dashboard">

  <Sidebar />

  <div className="main-content">

   <Navbar />

   <div className="dashboard-grid">

    <div className="chat-section">

     <ChatBox />

    </div>

    <div className="right-section">

     <PDFUpload />

     <ChatHistory />

    </div>

   </div>

  </div>

 </div>

 );
}

export default Dashboard;