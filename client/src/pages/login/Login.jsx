import React, { useRef, useContext } from "react";
import { AppState } from "../../AppState";

import logo from "../../assets/logo.png"
import { useNavigate } from "react-router-dom";
import axios from "../../axiosConfig";
import "./Login.css";
function Login() {
  const { setUser } = useContext(AppState);
  const navigate = useNavigate();
  const emailDom = useRef();
  const passwordDom = useRef();

  async function handleSubmit(e) {
    e.preventDefault();

    const emailValue = emailDom.current.value;
    const passwordValue = passwordDom.current.value;

    if (!emailValue || !passwordValue) {
      alert("please provide all required info");
      return;
    }

    try {
      console.log("baseurl:", axios.defaults.baseURL);
      const { data } = await axios.post("/users/login", {
        email: emailValue,
        password: passwordValue,
      });
      // alert("login successfull");
console.log("login seccessfully")
      console.log("login response:", data);
      console.log("Token", data.token);
      localStorage.setItem("token", data.token);
      const{data:userData}=await axios.get("/users/me")

      console.log("Authenticated user:",userData);

      setUser(userData)
      if(userData.role==="manager"){
        navigate("/manager")
      }else if(userData.role==="driver"){
        navigate("/driver")
        
    } else if(userData.role==="user"){
 navigate("/user")
    }
  }
    catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Back-end message:", error.response?.data);
      console.log("Error:", error.message);
    }
  }
  return (
    <section className="log">
      <div className="loginWrapper">
        <div className="header">
          <div className="logo">
            <img src={logo} alt="" />
          </div>
          <div className="title">
            <h3>Arsi University Transportation Management System</h3>
          </div>
        </div>
        <form className="forms" onSubmit={handleSubmit}>
          <div>
            <input ref={emailDom} type="text" placeholder="Enter your email" />
          </div>
          <br />
          <div>
            <input
              ref={passwordDom}
              type="text"
              placeholder="Enter your password"
            />
          </div>
          <div className="sub">
            <button type="submit">Login</button>
          </div>
          
        </form>
      </div>
    </section>
  );
}

export default Login;
