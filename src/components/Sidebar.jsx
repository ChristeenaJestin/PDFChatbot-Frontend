import "../styles/Sidebar.css";
import { useNavigate } from "react-router-dom";

function Sidebar(){

 const navigate = useNavigate();

 const logout = () => {
  localStorage.removeItem("token");
  navigate("/");
 };

 return(

 <div className="sidebar">

  <h2>PDF AI</h2>

  <ul>

   <li>Dashboard</li>

   <li>My PDFs</li>

   <li>Chat History</li>

   <li>Settings</li>

   <li
    onClick={logout}
    style={{ cursor: "pointer" }}
   >
    Logout
   </li>

  </ul>

 </div>

 );
}

export default Sidebar;