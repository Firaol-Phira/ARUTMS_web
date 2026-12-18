import { useState, useEffect } from "react";
import {Routes, Route ,Navigate} from "react-router-dom";
import "./App.css";
import axios from "./axiosConfig";

import { AppState } from "./AppState";

import Login from "./pages/login/Login";

import ProtectedRoute from "./ProtectedRoute";
import Layout from "./layout/Main/Layout/Layout";
import Home from "./pages/home/Home";
import Dashboard from "./layout/dashboard/Dashboard";
import Vehicle from "./components/manager/vehicle/Vehicle";
import UserCreate from "./components/manager/usercreate/UserCreate";

import Portal from "./components/portal/Portal";
import ServiceU from "./components/user/service/ServiceU";

import ServiceM from "./components/manager/Service/ServiceM";
import ServiceD from "./components/Driver/service/ServiceD";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";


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
            <Route element={<ProtectedRoute />}>
              <Route path="/portal" element={<Portal />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/about" element={<About />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/contact" element={<Contact />} />
            </Route>
          </Route>
        </Route>

        {/* Manager Dashboard */}
        <Route element={<ProtectedRoute roles={["manager"]} />}>
          <Route element={<Dashboard />}>
            <Route
              path="/manager"
              element={<Navigate to="/manager/users" replace />}
            />
            <Route path="/manager/users" element={<UserCreate />} />
            <Route path="/manager/vehicle" element={<Vehicle />} />
            <Route path="/manager/service" element={<ServiceM />} />
          </Route>
        </Route>
        {/* Driver */}
        <Route element={<ProtectedRoute roles={["driver"]} />}>
          <Route element={<Dashboard />}>
            <Route
              path="/driver"
              element={<Navigate to="/driver/service" replace />}
            />
            <Route path="/driver/service" element={<ServiceD />} />
          </Route>
        </Route>
        {/* User */}
        <Route element={<ProtectedRoute roles={["user"]} />}>
          <Route element={<Dashboard />}>
            <Route
              path="/user"
              element={<Navigate to="/user/service" replace />}
            />
            <Route path="/user/service" element={<ServiceU />} />
          </Route>
        </Route>
      </Routes>
    </AppState.Provider>
  );
}

export default App;
