import React from 'react'
import "./Contact.css"
function Contact() {
  return (
    <div>
      <div className="conttop">
        <span>GET IN TOUCH</span>
        <h1>CONTACT ARUTMS</h1>
        <p>
          Have a question or need transportation assistance ? We are here to
          help.
        </p>
      </div>

      <div className="bothcm">
        <div className="social shadow">
          <span className="of">OFFICIAL COMMUNICATION</span>
          <h1>Reach Out To Our Manager</h1>
          <p>ARUTMS Officila Communication is here !</p>
          <div className="listt">
            <ul>
              <li>
                <i className="bi bi-geo-alt-fill" />
                <div className="in">
                  <b>Location</b>
                  <span>Arsi University</span>
                </div>
              </li>
              <li>
                <i className="bi bi-envelope-fill" />
                <div className="in">
                  <b>Email Support</b>
                  <span>info@arutms.com</span>
                </div>
              </li>
              <li>
                <i className="bi bi-globe" />
                <div className="in">
                  <b>Website</b>
                  <a href="https://arsiun.edu.et/">https://arsiun.edu.et/</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="formc shadow">
          <div className="formctop">
            <span>DIRECT INQUIRY</span>
            <h1>Send Us A Messaage</h1>
            <p>
              Fill out the form bellow and manager will replay to your email.
            </p>
          </div>
          <div className="formsf">
            <form className="formform">
              <div className="row">
                <div className="col-12 col-md-6 col-xl-3">
                  <input type="text" placeholder="Enter username" />
                </div>
                <br />
                <div className="col-12 col-md-6 col-xl-3">
                  <input type="text" placeholder="Enter email" />
                </div>
                <br />
                <div className="col-12 col-md-6 col-xl-3">
                  <input type="text" placeholder="Enter Subject" />
                </div>
                <br />
                <div className="col-12 col-md-6 col-xl-3">
                  <select defaultValue="">
                    <option value="" disabled>
                      Who Are You
                    </option>
                    <option value="user">user</option>
                    <option value="driver">driver</option>
                    <option value="manager">manager</option>
                  </select>
                </div>
                <div className="col-12">
                  <textarea type="text" placeholder="Enter Subject" />
                </div>
                <div className="sub col-12 col-xl-2">
                  <button type="submit"> Send Message</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact
