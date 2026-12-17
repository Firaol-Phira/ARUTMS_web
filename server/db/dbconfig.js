// const mysql2 = require("mysql2");

// const dbConnection = mysql2.createPool({
//   user: process.env.DB_USER,
//   database: process.env.DB_NAME,
//   host: "localhost",
//   password: process.env.DB_PASSWORD,
//   connectionLimit: 10,
// });

// module.exports = dbConnection.promise();

require("dotenv").config()
const mysql2 = require("mysql2");

const dbConnection = mysql2.createPool({
  host:process.env.DB_HOST,
  port:Number(process.env.DB_PORT)||4000,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database:process.env.DB_DATABASE,
  ssl:{
    minVersion:"TLSv1.2",
    rejectUnauthorized:true,
  },
  waitForConnections:true,
  connectionLimit:10,
});

module.exports = dbConnection.promise();