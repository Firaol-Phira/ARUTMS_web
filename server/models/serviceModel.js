const dbConnection = require("../db/dbconfig");

async function create(userid, type, destination, purpose) {
 const connection=await dbConnection.getConnection();
 
 try {
    await connection.beginTransaction();
    const [vehicles] = await connection.query(
      `SELECT vehicleid,driverid,vehiclename,type,pnumber FROM vehicles WHERE type=? AND status ='available' ORDER BY vehicleid ASC LIMIT 1 FOR UPDATE`,
      [type],
    );

    if(vehicles.length===0){
        await connection.rollback();
        return null;
    }

    const selectedVehicle =vehicles[0];

    const [result] = await connection.query(
      "INSERT INTO services (userid,vehicleid,destination,purpose) VALUES (?,?,?,?)",
      [userid, selectedVehicle.vehicleid, destination, purpose],
    );

    //mark assigned to busy

    await connection.query(
        `UPDATE vehicles Set status='busy'
        WHERE vehicleid=?`,[selectedVehicle.vehicleid]
    )
  
    //get the driver user name

  const [driver]=await connection.query(`SELECT username FROM users WHERE userid=?`,[selectedVehicle.driverid]);

  //commit transaction

  await connection.commit();

  return{
    serviceid:result.insertId,
    vehicle:selectedVehicle,drivername:driver[0]?.username
  };
} 
 catch (error) {
    await connection.rollback();
    throw error;
    
 }   finally{
    connection.release();
 }
}

async function servicefor(userid) {
  //find user role
  const [users] = await dbConnection.query(
    "SELECT username,role from users WHERE userid = ?",
    [userid],
  );
  if (users.length === 0) {
    return null;
  }

  const role = users[0].role;

  //manager get all service request

  if (role === "manager") {
    const [services] = await dbConnection.query(`SELECT * FROM services`);

    return { role, services };
  }
  //user get their request services
  if ((role === "user")) {
    const [services] = await dbConnection.query(
      `SELECT * FROM services WHERE userid=?`,
      [userid],
    );
    return { role, services };
  }

  //driver get request assigned to their vehicle >>> users.userid → vehicles.driverid → vehicles.vehicleid → services.vehicleid.

  if (role === "driver") {
    const [services] = await dbConnection.query(
      `SELECT s.* FROM services s INNER JOIN vehicles v ON s.vehicleid=v.vehicleid WHERE v.driverid=?`,
      [userid],
    );
    return { role, services };
  }

  return { role, services: [] };
}

module.exports={
    create,servicefor
}