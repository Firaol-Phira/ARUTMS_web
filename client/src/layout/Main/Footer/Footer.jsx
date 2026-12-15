import React from 'react'
import { Link } from 'react-router-dom';
import "./Footer.css"
function Footer() {
  return (
    <div className="conOfF">
      <div className="sig">
        <Link to="#" className="text-decoration-none">
          <i className="bi bi-globe"></i>
        </Link>
        <Link to="#">
          <i className="bi bi-facebook"></i>
        </Link>
        <Link to="#">
          <i className="bi bi-telegram"></i>
        </Link>
      </div>
      <div className="all">
        <span>All right reserved © 2026 Arsi University</span>
      </div>
      <div className="ars">
        <span>ARUTMS</span>
      </div>
    </div>
  );
}

export default Footer
