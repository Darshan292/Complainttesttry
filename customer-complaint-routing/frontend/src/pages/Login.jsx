import { motion } from "framer-motion";
import "./Login.css";
import API from "../services/api";

function Login() {
  const handleLogin = async () => {

  try {

    const response = await API.post("/login", {
      email,
      password
    });

    const user = response.data;

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    if (user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/customer");
    }

  } catch (error) {

    alert("Invalid Credentials");

  }

};

  return (
    <div>
    <div className="logo">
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
        />

        <input
          placeholder="Password"
          type="password"
        />

        <button>
          Login
        </button>

      </motion.div>

    </div>
     </div>
  );
}

export default Login;