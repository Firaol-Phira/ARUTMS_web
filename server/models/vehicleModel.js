const dbConnection =require("../db/dbconfig")

async function bypnumber(pnumber) {
  const [vehicle] = await dbConnection.query(
    `SELECT vehicleid,vehiclename FROM vehicles WHERE pnumber = ? `,
    [pnumber],
  );

  return vehicle;
}

async function registerVehicle(driverid, vehiclename, type, pnumber) {
  const [result] = await dbConnection.query(
    "INSERT INTO vehicles (driverid,vehiclename,type,pnumber) VALUES (?,?,?,?)",
    [driverid, vehiclename, type, pnumber],
  );
  return result;
} 

//all vehicles
async function vehicles() {
const [vehicles] = await dbConnection.query(
  `SELECT vehicleid,driverid,vehiclename,type,pnumber,status FROM vehicles  `
);

return vehicles;
}
//single  hehicles

async function vehicle(vehicleid) {
  const [vehicle] = await dbConnection.query(
    `SELECT vehicleid,driverid,vehiclename,type,pnumber,status FROM vehicles WHERE vehicleid=? `,[vehicleid]
  );

  return vehicle;
  
}

//update  all

//  async function update(driverid, vehiclename, type, pnumber,vehicleid) {
//    const [updated] = await dbConnection.query(
//      `UPDATE vehicles
//      SET driverid = ?, vehiclename = ?, type = ?, pnumber = ?
//      WHERE vehicleid = ?`,
//      [driverid,vehiclename,type,pnumber,vehicleid],
//    );
//    return updated;
//  };


//update what you went

  async function update(vehicleid, feilds) {
    const allowedFields = ["driverid", "vehiclename", "type", "pnumber"];

    const updates=Object.keys(feilds).filter(key=> allowedFields.includes(key))

    if(updates.length===0){
      return null;
    }
    const setClause=updates.map(key=> `${key}=?`).join(", ")

    const values=updates.map(key=>feilds[key]);
    const [result]=await dbConnection.query(`UPDATE vehicles SET ${setClause} WHERE vehicleid = ?`,[...values,vehicleid]);
   return result;
 };





module.exports = { bypnumber, registerVehicle, vehicles,vehicle,update };