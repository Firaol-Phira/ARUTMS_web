const dbConnection = require("../db/dbconfig");

//find user by username and email

async function byunemail(username,email){
  const [user] = await dbConnection.query(
    `SELECT userid,username FROM users WHERE username = ? OR email=?`,
    [username, email],
  );

  return user;
} 

 async function createUser(username, email, hashedpassword, role) {
   const [result] = await dbConnection.query(
     "INSERT INTO users (username,email,password,role) VALUES (?,?,?,?)",
     [username, email, hashedpassword, role],
   );
   return result;
 } 

 
 async function byemail(email) {
   const [user] = await dbConnection.query(
     "SELECT userid,username,password ,role from users where email = ?",
     [email],
   );
   return user;
 } 
   
 async function allusers() {
  const [users] = await dbConnection.query(
    "SELECT userid,username,email ,role from users ORDER BY userid ASC",
  );
  return users;
 }

 async function byid(userid) {
  const [user]=await dbConnection.query(
    "SELECT userid,username,email FROM users WHERE userid=?",[userid]
  )
  return user;
  
 }
 async function updatePassword(userid,hashedpassword) {
  const [result]=await dbConnection.query("UPDATE users SET password = ? WHERE userid=?",[hashedpassword,userid],)
  return result;
  
 }

module.exports = { byunemail, createUser, byemail, allusers,byid,updatePassword };