require("dotenv").config();
const bcrypt = require("bcrypt");
const dbConnection = require("../db/dbconfig");

async function createManager() {
  try {
    const username = process.env.MANAGER_NAME;
    const email = process.env.MANAGER_EMAIL;
    const password = process.env.MANAGER_PASSWORD;

    if (!username || !email || !password) {
      throw new Error("please write manager credentials in .env");
    }
    // check if exist
    const [exist] = await dbConnection.query(
      "SELECT userid FROM users WHERE email=?",
      [email],
    );
    if (exist.length > 0) {
      console.log("manager already eists:", email);
      return;
    }
    //hash password

    const hashedPassword = await bcrypt.hash(password, 12);

    /* Create manager*/
    await dbConnection.query(
      `INSERT INTO users (username,email,password,role) VALUES (?,?,?,'manager')`,
      [username, email, hashedPassword],
    );
    console.log("Manager created successfully:", email);
  } catch (error) {
    console.log("Manager creation feild:", error.message);
    process.exitCode = 1;
  } finally {
    await dbConnection.end();
  }
}
createManager();
