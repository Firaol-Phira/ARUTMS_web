const dbConnection = require("../db/dbconfig");

async function create(userid, type, destination, purpose) {
  const connection = await dbConnection.getConnection();

  try {
    await connection.beginTransaction();
    const [vehicles] = await connection.query(
      `SELECT vehicleid,driverid,vehiclename,type,pnumber FROM vehicles WHERE type=? AND status ='available' ORDER BY vehicleid ASC LIMIT 1 FOR UPDATE`,
      [type],
    );

    if (vehicles.length === 0) {
      await connection.rollback();
      return null;
    }

    const selectedVehicle = vehicles[0];

    const [result] = await connection.query(
      "INSERT INTO services (userid,vehicleid,destination,purpose) VALUES (?,?,?,?)",
      [userid, selectedVehicle.vehicleid, destination, purpose],
    );

    //mark assigned to busy

    await connection.query(
      `UPDATE vehicles Set status='busy'
        WHERE vehicleid=?`,
      [selectedVehicle.vehicleid],
    );

    //get the driver user name

    const [driver] = await connection.query(
      `SELECT username FROM users WHERE userid=?`,
      [selectedVehicle.driverid],
    );

    //commit transaction

    await connection.commit();

    return {
      serviceid: result.insertId,
      vehicle: selectedVehicle,
      drivername: driver[0]?.username,
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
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
    const [services] = await dbConnection.query(`SELECT s.serviceid,s.userid,
      u.username AS username,s.vehicleid,v.vehiclename,v.type,d.username AS drivername,s.destination,s.purpose,s.status,s.userconfirmedat FROM services s INNER JOIN vehicles v ON s.vehicleid=v.vehicleid 
      INNER JOIN users d ON v.driverid=d.userid 
      INNER JOIN users u ON s.userid=u.userid ORDER BY s.serviceid DESC`);

    return { role, services };
  }
  //user get their request services
  if (role === "user") {
    const [services] = await dbConnection.query(
      `SELECT s.serviceid,s.userid,s.vehicleid,v.vehiclename,v.type,d.username AS drivername,s.destination,s.purpose,s.status,s.userconfirmedat FROM services s INNER JOIN vehicles v ON s.vehicleid=v.vehicleid INNER JOIN users d ON v.driverid=d.userid WHERE s.userid=? ORDER BY s.serviceid DESC`,
      [userid],
    );
    return { role, services };
  }

  //driver get request assigned to their vehicle >>> users.userid → vehicles.driverid → vehicles.vehicleid → services.vehicleid.

  if (role === "driver") {
    const [services] = await dbConnection.query(
      `SELECT s.serviceid,s.userid,
      u.username AS username,s.vehicleid,v.vehiclename,v.type,d.username AS drivername,s.destination,s.purpose,s.status,s.userconfirmedat FROM services s INNER JOIN vehicles v ON s.vehicleid=v.vehicleid 
      INNER JOIN users d ON v.driverid=d.userid 
      INNER JOIN users u ON s.userid=u.userid WHERE v.driverid=? ORDER BY s.serviceid DESC`,
      [userid],
    );
    return { role, services };
  }

  return { role, services: [] };
}

async function confirService(serviceid, userid) {
  const [result] = await dbConnection.query(
    `UPDATE services SET status='user_confirmed',  userconfirmedat=NOW()
    WHERE serviceid=?
    AND userid=?
    AND status IN('assigned','in_progress')
    
    `,
    [serviceid, userid],
  );
  return result;
}

async function Approve(serviceid) {
  const connection = await dbConnection.getConnection();
  try {
    await connection.beginTransaction();

    const [services] = await connection.query(
      `SELECT vehicleid, status FROM services WHERE serviceid=?
      FOR UPDATE`,
      [serviceid],
    );

    if (services.length === 0) {
      await connection.rollback();
      return null;
    }
    const selectedService = services[0];
    if (selectedService.status !== "user_confirmed") {
      await connection.rollback();
      return false;
    }

    //approve

    await connection.query(
      `UPDATE services SET status='verified' WHERE serviceid=?`,
      [serviceid]
    );

    //release

    await connection.query(
      `UPDATE vehicles SET status='available' WHERE vehicleid=?`,
      [selectedService.vehicleid],
    );
    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = {
  create,
  servicefor,
  confirService,
  Approve,
};
