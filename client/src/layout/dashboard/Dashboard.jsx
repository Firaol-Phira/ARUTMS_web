import React, { useContext, useEffect, useState } from "react";
import { Link, replace, useLocation, useNavigate, } from "react-router-dom";
import {Offcanvas} from "bootstrap"
import "./Dashboard.css";
import { NavLink, Outlet } from "react-router-dom";
import { AppState } from "../../AppState";
import logo from "../../assets/logo.png"


function Dashboard() {
  const {user,setUser}=useContext(AppState)
 
  const {pathname}=useLocation();
  const navigate =useNavigate();
 
    const Menu = {
      manager: [
        { to: "/manager/users", label: "Users &Roles", icon: "bi-people" },
        { to: "/manager/vehicle", label: "Vehicles", icon: "bi-truck-front" },
        {
          to: "/manager/service",
          label: "Service-Request",
          icon: "bi-clipboard-check",
        },
      ],
      driver: [
        {
          to: "/driver/service",
          label: "Service-Request",
          icon: "bi-clipboard-check",
        },
      ],
      user: [
        {
          to: "/users/service",
          label: "Service-Request",
          icon: "bi-clipboard-check",
        },
      ],
    };

    useEffect(()=>{
      const el = document.getElementById("dashmenu");
      const instance=el && Offcanvas.getInstance(el);
      if(instance) instance.hide();
    },[pathname]);
    const signOut=()=>{
      localStorage.removeItem("token");
      setUser(null)
      navigate("/login",{replace:true});
    }
  return (
    <div className="d-flex dash">
      <aside
        className="offcanvas-lg offcanvas-start sidewrapper"
        tabIndex="1"
        id="dashmenu"
      >
        <div className="sidebar">
          <div className=" d-flex     flex-column">
            <div className="d-flex align-item-center justify-content-between p-3">
              <NavLink className="text-decoration-none ARUTMS">ARUTMS</NavLink>

              <button
                type="button"
                className="btn-close btn-close-white d-lg-none"
                data-bs-dismiss="offcanvas"
                data-bs-target="#dashmenu"
                aria-label="Close"
              />
            </div>
            <nav className="topinner flex-column px-2 flex-grow-1">
              {(Menu[user.role] || []).map((m) => (
                <NavLink
                  key={m.to}
                  to={m.to}
                  end={m.end}
                  className="sidelink d-flex align-item-center text-decoration-none"
                >
                  <i className={`bi ${m.icon} me-2 text-decoration-none`} />
                  <span>{m.label}</span>
                </NavLink>
              ))}
              {/* <NavLink to="changePassword" className="sidelink">
                <i className="bi bi-key me"/>Change password
              </NavLink> */}
            </nav>
          </div>

          <div className="p-3 border-top">
            <NavLink to="/" className="sidelink">
              <i className="bi bi-house me-2" />
              Public Website
            </NavLink>
          </div>
        </div>
      </aside>
      <div className="dashmain flex-grow-1">
        <header className="topbar d-flex align-items-center justify content-between px-3 px-lg-4 py-2">
          <div className="d-flex align-items-center gap-2 list tokko">
            <button
              className="btn btn-light d-lg-none"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#dashmenu"
              aria-controls="dashmenu"
              arial-lable="Open menu"
            >
              <i className="bi bi-list fs-5" />
            </button>
            <NavLink to="/">
 <img src={logo} alt="" />
            </NavLink>
          
          </div>

          <div className="d-flex align-items-center gap-4 lama">
            <div className="usname">
              <span className="fw-semibold">{user.username}</span>

              <p>{user.role}</p>
            </div>
            <button className="signout text-decoration-none" onClick={signOut}>
              <i className="bi bi-box-arrow-right me-1" />
            
            </button>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
