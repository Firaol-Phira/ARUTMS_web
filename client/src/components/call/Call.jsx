import React from 'react'
import {Link} from 'react-router-dom'
import "./Call.css"
function Call() {
  return (
    <div className="cta container rounded-4 shadow-lg text-center ">
      <div className="text">
        <h1 className="fw-bold mb-4 ">
          Streamline Your Daily <span className="spa">Campus Travel</span>
        </h1>
        <p>
          Access real-time shuttle schedules, track campus bus routes, and
          submit official vehicle requests in one place. Log in to the transport
          portal to manage your trips, or reach out to our administration team
          if you need assistance.
        </p>
      </div>
      <div className="link">
        <Link
          to="/portal"
          className="porlink btn-lg  py-3 px-5 rounded-pill fw-bold text-decoration-none shadow"
        >
          <i className="bi bi-box-arrow-in-right me-2   ">Portal</i>
        </Link>
        <Link to="/contact" className="conlink btn-lg px-5 py-3 rounded-pill fw-bold text-decoration-none shadow">
        <i className='bi bi-chat-dots me-2 align-middle'>
            Contact 
        </i>
         
        </Link>
      </div>
    </div>
  );
}

export default Call
