import React, { useEffect, useRef, useState } from "react";
import axios from "../../../axiosConfig";
import "./ServiceU.css";

function ServiceU() {
  const typeDom = useRef();
  const destinationDom = useRef();
  const purposeDom = useRef();

  const [service, setService] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await axios.get("/service/get");
      setService(data.services || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);

  async function createService(e) {
    e.preventDefault();
    const typeValue = typeDom.current.value;
    const destinationValue = destinationDom.current.value;
    const purposeValue = purposeDom.current.value;

    if (!typeValue || !destinationValue || !purposeValue) {
      alert("please provide all required info");
      return;
    }

    try {
      const { data } = await axios.post("/service/create", {
        type: typeValue,
        destination: destinationValue,
        purpose: purposeValue,
      });

      console.log("created:", data.msg, data.vehicleid);
      typeDom.current.value = "";
      destinationDom.current.value = "";
      purposeDom.current.value = "";
alert("create")
      await load();
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Back-end message:", error.response?.data);
      console.log("Error:", error.message);
      alert(error.response?.data?.msg || "Could not create service");
    }
  }

  async function confirmService(serviceid) {
    const approved=window.confirm(
      "Have you get this service ?"
    )
    if(!approved) return;
    try {
      const {data}=await axios.patch(`/service/${serviceid}/confirm`)
      alert(data.msg);
      await load();
    } catch (error) {
      console.log("Confirmation status:",error.response?.status);
      console.log("confirmation error:",error.response?.data);
      alert(error.response?.data.msg || "Could not confirm service");
      
    }
    
  }
  const filtered = service.filter(
    (s) =>
    (s.vehiclename || "").toLowerCase().includes(search.toLowerCase)||
      (s.purpose || "").toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="suwrapper">
      <div className="createWrappersu">
        <div className="innerWrappersu">
          <div className="top">
            <h3>Put your request and get service</h3>
          </div>
          <div className="addsu shadow">
            <div>
              <p className="d-flex gap-2">
                <i className="bi bi-person-plus " />
                <span>Add a request</span>
              </p>
            </div>
            <div className="formsu">
              <form className="formsu" onSubmit={createService}>
                <div className="row">
                  <div className="col-12 col-md-6 col-xl-3">
                    <select ref={typeDom} defaultValue="">
                      <option value="" disabled>
                        Select vehicle type
                      </option>
                      <option value="bus">Bus</option>
                      <option value="ambulance">Ambulance</option>
                      <option value="material">Material</option>
                    </select>
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={destinationDom}
                      type="text"
                      placeholder="Enter Destination"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={purposeDom}
                      type="text"
                      placeholder="Enter Purpose"
                    />
                  </div>
                  <br />
                  <div className="subsu col-12 col-xl-2">
                    <button type="submit">Put Request</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="showall"></div>
        </div>
      </div>

      <div className="suserviceList">
        <div className=" innerser shadow">
          <div className="topser ">
            <span className="spans">
              <i className="bi bi-people" />
              All Request ({filtered.length})
            </span>
          </div>
          <div className="acctable">
            <table className="table">
              <thead>
                <tr>
                  <th>Service Id</th>
                  <th>Vehicle Name</th>
                  <th>Driver Name</th>
                  <th>Destination</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Confirmation</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="6">loading...</td>
                  </tr>
                )}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan="6">No Service found</td>
                  </tr>
                )}
                {!loading &&
                  filtered.map((s) => (
                    <tr key={s.serviceid}>
                      <th>{s.serviceid}</th>
                      <td>{s.vehiclename}</td>
                      <td>{s.drivername}</td>
                      <td>{s.destination}</td>
                      <td>{s.purpose}</td>
                      <td>{s.status}</td>
                      <td>
                        {s.status === "user_confirmed" ? (
                          <span className="text-seccess">
                            <i className="bi bi-check-circle-fill" /> Confirmed
                          </span>
                        ) : s.status === "verified" ? (
                          <span className="text-success">
                            <i className="bi bi-patch-check-fill" />
                            Approved
                          </span>
                        ) : s.status === "canceled" ? (
                          <span className="text-danger">Canceled</span>
                        ) : (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => confirmService(s.serviceid)}
                          >
                            Confirm Completed
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceU;
