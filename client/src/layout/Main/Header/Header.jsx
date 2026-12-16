import React, { useEffect,useState } from "react";

import {Link ,useLocation } from "react-router-dom";

import logo from "../../../assets/logo.png";
import "./Header.css"
function Header() {
  const location = useLocation();
  const pathname = location.pathname;
  const [menuOpen, setmenuOpen] = useState(false);

  const navLink = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Contact",
      href: "/contact",
    }
  ];

  //check which navigate link is active 

  function isActive(href){
    return pathname===href;
  }

    // close mobile menu whenever the route changes

    useEffect(()=>{
      setmenuOpen(false);
    },[pathname]);
  
  return (
    <header className="main-header sticky-top shadow-sm">
        <nav className="navbar navbar-expand-md py-3">
          <div className="container">
            <Link to="/" className="nav-bar-brand fw-bold fs-3 logo">
            <img src={logo} alt="" />
            </Link>
            


          {/* open & close mobile menu */}
          <div>
            <button
              type="button"
              className={`navbar-toggler border-0 custom-toggler ${menuOpen ? "is-open" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="navbarNav"
              onClick={() => setmenuOpen((open) => !open)}
            >

              {/* swap between */}

              <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"} fs-2`}></i>
            </button>

{/*Navigation links collapsible container*/}
            <div
              id="navbarNav"
              className={`collapse navbar-collapse justify-content-end ${menuOpen ? "show" : ""}`}
            >
              <ul className="navbar-nav align-items-lg-center gap-lg-2">
                {navLink.map((link) => {
                  const active = isActive(link.href);

                  return (
                    <li className="nav-item" key={link.href}>
                      <Link
                        to={link.href}
                        className={`nav-link px-3 rounded-pill transition-all ${active ? "active textlink fw-semibold" : "text-light-costom"}`}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                {/* For sign in */}
                <li className="nav-item ms-md-3 mt-2 mt-lg-0">
                  <Link
                    to="/portal"
                    className="btnm rounded-pill px-4 shadow-sm"
                  >
                    Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        </nav>
    </header>
  );

}
export default Header;
