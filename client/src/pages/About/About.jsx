import React from 'react'
import "./About.css"
function About() {
  return (
    <div className="conta">
      <div className="tops shadow">
        <span className="aa">About</span>

        <h1 className="h11">
          Arsi University <span>Transport Management System</span>
        </h1>

        <p>
          ARUTMS is a web-based system designed to simplify and manage
          transportation services at Arsi University. I helps users request
          transportation, drivers manage assigned services, and managers monitor
          and approve transportation activities.
        </p>
      </div>
      <div className="goal">
        <h3>Our Purpose</h3>
        <p>
          Our goal is to improve transportation reduce manual work,and provide
          an efficient and reliable transport management exprience within Arsi
          University.
        </p>
      </div>
      <div className="features">
        <h3>System Features</h3>
        <ul>
          <li>
            <i className="bi bi-truck" />
            Vehicle request and automatic assignment
          </li>
          <li>
            <i className="bi bi-people-fill" />
            Driver and vehicle management
          </li>
          <li>
            <i className="bi bi-clipboard-check" />
            Service request tracking
          </li>
          <li>
            <i className="bi bi-check-circle-fill" />
            Service completion confirmation
          </li>
          <li>
            <i className="bi bi-shield-check" />
            Manager approval and vehicle availability monitoring
          </li>
        </ul>
      </div>
    </div>
  );
}

export default About
