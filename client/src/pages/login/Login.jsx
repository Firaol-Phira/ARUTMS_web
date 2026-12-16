import React, { useRef, useContext } from "react";

import logo from "../../assets/logo.png"
import { useNavigate } from 
"react-router-dom";
import axios from "../../axiosConfig"
import "./Login.css";
import { AppState } from "../../AppState";
function Login() {
 
  const navigate = useNavigate();
  const emailDom = useRef();
  const passwordDom = useRef();

  const {setUser}=useContext(AppState);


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
    //  Successful

     console.log("login seccessfully")


     //save token
     localStorage.setItem("token",data.token);
//get authenticated
const { data: userData } = await axios.get("/users/me");
      console.log("User information:", userData);

      //update react context

      setUser(userData)
    
 navigate("/",{relative:true})
    
  }
    catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Back-end message:", error.response?.data);
      console.log("Error:", error.message);
      console.log("login error:",error.response?.data || error.message);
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
