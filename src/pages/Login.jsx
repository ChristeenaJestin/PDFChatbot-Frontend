import "./../styles/Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function Login() {

 const navigate = useNavigate();

 const [username, setUsername] = useState("");
 const [password, setPassword] = useState("");

 const handleLogin = async () => {

  console.log("Username:", username);
  console.log("Password:", password);

  try {

    const res = await API.post(
      "login/",
      {
        username,
        password
      }
    );

    console.log("SUCCESS", res.data);

    localStorage.setItem(
      "token",
      res.data.access
    );

    navigate("/dashboard");

  } catch (error) {

    console.log(error.response?.data);

    alert("Invalid Credentials");

  }

};

 return (

  <div className="login-page">

   <div className="login-card">

    <div className="login-left">

     <h1>PDF AI</h1>

     <p>
      Chat with PDFs using AI
     </p>

     <input
      placeholder="Username"
      value={username}
      onChange={(e) =>
       setUsername(e.target.value)
      }
     />

     <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) =>
       setPassword(e.target.value)
      }
     />

     <button onClick={handleLogin}>
      Login
     </button>

     <Link to="/register">
      Create Account
     </Link>

    </div>

    <div className="login-right">

     <img
      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
      alt=""
     />

    </div>

   </div>

  </div>

 );
}

export default Login;