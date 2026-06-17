import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import API from "../services/api";

function Login() {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

const navigate = useNavigate();

const handleLogin = async () => {

setError("");

try {

  const response = await API.post(
    "/login",
    {
      email,
      password
    }
  );

  const user = response.data;

  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );

  if(user.role === "admin"){
    navigate("/admin");
  }
  else{
    navigate("/customer");
  }

}
catch(error){

  if(error.response){
    setError(error.response.data.detail);
  }
  else{
    setError("Unable to connect to server");
  }

}

};

return ( <div>

  <div className="logo">
    <span className="logo-dot"></span>
    AI Powered Support Operations
  </div>

  <div className="login-page">

    <div className="bg-orb-1"></div>
    <div className="bg-orb-2"></div>
    <div className="bg-orb-3"></div>

    <motion.div
      className="login-card"
      initial={{opacity:0,y:50}}
      animate={{opacity:1,y:0}}
    >

      <h1>
        Complaint Routing Engine
      </h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      {error && (
        <p style={{
          color:"#ff6b6b",
          marginTop:"10px"
        }}>
          {error}
        </p>
      )}

      <button onClick={handleLogin}>
        Login
      </button>

    </motion.div>

  </div>

</div>

);
}

export default Login;

