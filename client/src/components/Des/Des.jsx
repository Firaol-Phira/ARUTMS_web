import React from 'react'
import ambulance from "../../assets/ambulance.jpg"
import "./Des.css"
function Des() {
  return (
    <div>
      <div className="container tdes">
        <div className="row des">
          <div className="col-lg-6 txtdes">
            <h1>Smart Mobility for a Smarter Campus.</h1>
            <p>
              In critical moments, reliable transportation saves lives and keeps
              our university moving. The Arsi University Transportation
              Management System (AUTMS) connects patients, staff, and drivers in
              real time-streamlining emergency ambulance response and essential
              campus transport so help is never delayed.
            </p>
            <span>Every Second Counts. Every Journey Matters.</span>
          </div>

          <div className="col-lg-6 imageDes">
            <img src={ambulance} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Des
