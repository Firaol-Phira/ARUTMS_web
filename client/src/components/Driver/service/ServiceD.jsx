import React, { useEffect, useState } from "react";
import axios from "../../../axiosConfig";
import "./ServiceD.css";

function ServiceD() {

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

  const filtered = service.filter(
    (s) =>
      (s.vehiclename || "").toLowerCase().includes(search.toLowerCase) ||
      (s.purpose || "").toLowerCase().includes(search.toLowerCase()),
  );
  return (
      <div className="VehicleList">
        <div className=" inneravac shadow">
          <div className="topvec ">
            <span className="spans">
              <i className="bi bi-people" />
              My Assigned Requests({filtered.length})
            </span>
          </div>
          <div className="acctable">
            <table className="table">
              <thead>
                <tr>
                  <th>Service Id</th>
                  <th>Vehicle Name</th>
                  <th>Driver Name</th>
                  <th>User Name</th>
                  <th>Destination</th>
                  <th>Purpose</th>
                  <th>Status</th>
                  <th>Confirmation</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="8">loading...</td>
                  </tr>
                )}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan="8">No Service found</td>
                  </tr>
                )}
                {!loading &&
                  filtered.map((s) => (
                    <tr key={s.serviceid}>
                      <th>{s.serviceid}</th>
                      <td>{s.vehiclename}</td>
                      <td>{s.drivername}</td>
                      <td>{s.username}</td>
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
                        ):(
                          <span className="text-warning">
                            <i className="bi bi-clock"/>Waiting for user
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
   
  );
}

export default ServiceD;
