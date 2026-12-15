import React from 'react'
import manager from "../../assets/manager.jpg"
import "./Message.css"
function Message() {
  return (
    <div className="mainWrapper container">
      <div className="row innerman">
        <div className="col-6 manimage">
          <img src={manager} alt="" />
        </div>
        <div className="col-6 mantext">
          <h3>
            Welcome to the Arsi University Transportation Management System
          </h3>

          <span>Dear Students, Faculty, and Staff,</span>
          <p>
            Welcome to the official Arsi University Transportation Management
            System. This platform is designed to streamline campus shuttle
            schedules, official vehicle requests, and route updates across all
            campuses. Please use this portal to view daily departure times,
            check assigned pickup points, and receive real-time service alerts.
            For urgent dispatch inquiries or booking assistance, please contact
            the General Service & Transport Administration Office.
          </p>
          <b>Dr.Meti</b>
        </div>
      </div>
    </div>
  );
}

export default Message
