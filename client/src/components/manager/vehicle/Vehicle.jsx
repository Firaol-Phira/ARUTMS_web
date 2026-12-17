import React, { useEffect, useRef, useState } from "react";
import axios from "../../../axiosConfig";
import "./Vehicle.css"

function Vehicle() {
  const driveridDom = useRef();
  const vehiclenameDom = useRef();
  const typeDom = useRef();
  const pnumberDom = useRef();
  const [newDriver,setNewDriver]=useState({});

  const [vehicle, setVehicle] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const filtered = vehicle.filter(
    (v) =>
      (v.vehiclename || "").toLowerCase().includes(search.toLowerCase()) ||
      (v.type || "").toLowerCase().includes(search.toLowerCase()),
  );

  const load = async () => {
    try {
      const { data } = await axios.get("/vehicle/vehicles");
      setVehicle(data.vehicles || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const changeDriver = async (v) => {
    const newDriverValue=newDriver[v.vehicleid];
    if(!newDriverValue){
      alert("Please enter the new driver id")
      return;
    }
    if (!window.confirm(`changeDriver for ${v.vehiclename}?`)){
      return;
    } 
    try {
      const { data } = await axios.patch(`/vehicle/vehicles/${v.vehicleid}`,{driverid:newDriverValue});
      alert(data.msg);
      setNewDriver({...newDriver,[v.vehicleid]:""});
      await load();    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  async function createVehicle(e) {
    e.preventDefault();
    const driveridValue = driveridDom.current.value;
    const vehiclenameValue = vehiclenameDom.current.value;
    const typeValue = typeDom.current.value;
    const pnumberValue = pnumberDom.current.value;

    if (!driveridValue || !vehiclenameValue || !typeValue || !pnumberValue) {
      alert("please provide all required info");
      return;
    }

    try {
      const { data } = await axios.post("/vehicle/vehicles", {
        driverid: driveridValue,
        vehiclename: vehiclenameValue,
        type: typeValue,
        pnumber: pnumberValue,
      });

      console.log("created:", data.msg, data.vehicleid);
      vehiclenameDom.current.value = "";
      vehiclenameDom.current.value = "";
      typeDom.current.value = "";
      pnumberDom.current.value = "";

      await load();
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Back-end message:", error.response?.data);
      console.log("Error:", error.message);
      alert(error.response?.data?.msg || "Could not create vehicle");
    }
  }
  return (
    <div className="fwrapper">
      <div className="createWrapper">
        <div className="innerWrapper">
          <div className="top">
            <h3>Vehicle & their Driver</h3>
          </div>
          <div className="add shadow">
            <div>
              <p className="d-flex gap-2">
                <i className="bi bi-person-plus " />
                <span>Add a vehicle</span>
              </p>
            </div>
            <div className="forms">
              <form className="forms" onSubmit={createVehicle}>
                <div className="row">
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={driveridDom}
                      type="text"
                      placeholder="Enter driverid"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={vehiclenameDom}
                      type="text"
                      placeholder="Enter Vehicle Name"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={typeDom}
                      type="text"
                      placeholder="Enter vehicle type"
                    />
                  </div>
                  <br />
                  <div className="col-12 col-md-6 col-xl-3">
                    <input
                      ref={pnumberDom}
                      type="text"
                      placeholder="Enter PNumber"
                    />
                  </div>
                  <div className="sub col-12 col-xl-2">
                    <button type="submit">Create vehicle</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="showall"></div>
        </div>
      </div>

      <div className="VehicleList">
        <div className=" inneravac shadow">
          <div className="topvec ">
            <span className="spans">
              <i className="bi bi-people" />
              All Vehicle ({filtered.length})
            </span>
            <input
              className=""
              placeholder="Search by Name or type"
              type="text"
              name=""
              id=""
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="acctable">
            <table className="table">
              <thead>
                <tr>
                  <th>Driver Id</th>
                  <th>Vehicl Name</th>
                  <th>Type</th>
                  <th>PNumber</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="4">loading</td>
                  </tr>
                )}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan="4">No Vehicle found</td>
                  </tr>
                )}
                {!loading &&
                  filtered.map((v) => (
                    <tr key={v.vehicleid}>
                      <td>{v.driverid}</td>
                      <td>{v.vehiclename}</td>
                      <td>{v.type}</td>
                      <td>{v.pnumber}</td>

                      <td 
                      >
                        <div className="change">
                            <input 
                            
                            type="number" placeholder="New driverid" value={newDriver[v.vehicleid]||""} 
                        onChange={(e)=>setNewDriver({...newDriver,[v.vehicleid]:e.target.value})}/>
                        <button className="btna" onClick={() => changeDriver(v)}>
                          <i className="bi bi-arrow-repeat" />
                          Change Driver
                        </button>
                        </div>
                      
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

export default Vehicle;
