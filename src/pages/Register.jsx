import "./../styles/Register.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function Register() {

 const navigate = useNavigate();

 const [username, setUsername] = useState("");
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");

 const handleRegister = async () => {

  try {

   await API.post(
    "register/",
    {
     username,
     email,
     password
    }
   );

   alert("Registration Successful");

   navigate("/");

  } catch (error) {

   alert("Registration Failed");

  }

 };

 return (

  <div className="register-page">

   <div className="register-card">

    <h1>Create Account</h1>

    <input
     placeholder="Username"
     value={username}
     onChange={(e)=>
      setUsername(e.target.value)
     }
    />

    <input
     placeholder="Email"
     value={email}
     onChange={(e)=>
      setEmail(e.target.value)
     }
    />

    <input
     type="password"
     placeholder="Password"
     value={password}
     onChange={(e)=>
      setPassword(e.target.value)
     }
    />

    <button onClick={handleRegister}>
     Register
    </button>

    <Link to="/">
     Already have account?
    </Link>

   </div>

  </div>

 );
}

export default Register;