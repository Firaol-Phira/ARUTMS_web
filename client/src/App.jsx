import { useState, useEffect } from "react";
import {Routes, Route } from "react-router-dom";
import "./App.css";
import axios from "./axiosConfig";

import { AppState } from "./AppState";
import Login from "./pages/login/login";
import Home from "./pages/home/home";
import ProtectedRoute from "./protectedRoute";
import Layout from "./layout/Layout/Layout";


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
 

  async function checkUser() {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await axios.get("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(data);
      console.log("Authentecated user", data);
    } catch (error) {
      console.log("Auther-errors",error.response?.data||error.message);
    }
    finally{setLoading(false)}
  }
  useEffect(()=>{
    checkUser()
  },[])
  return (
    <AppState.Provider value={{ user, setUser, loading }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/*Protected router*/}
        <Route>
          <Route element={<Layout />}>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Home />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </AppState.Provider>
  );
}

export default App;
