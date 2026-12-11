const dbConnection = require("../db/dbconfig");
const bcrypt = require("bcrypt");

const { StatusCodes } = require("http-status-codes");

const jwt = require("jsonwebtoken");

async function create(req, res) {
  const {username, email, password,role } = req.body;
  if (!username || !email || !password || !role) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "please provide all required info" });
  }
  try {
    const [user] = await dbConnection.query(
      "select userid, username from users where username = ? or email = ?",
      [username, email],
    );
    if (user.length > 0) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "user already created" });
    }

    if (password.length < 8) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "password must be at least 8 characters" });
    }
    //encrypt the password
    const salt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, salt);

    const [result]=await dbConnection.query(
      "INSERT INTO users (username,email,password,role) VALUES (?,?,?,?)",
      [username, email, hashedpassword, role],
    );
    return res.status(StatusCodes.CREATED).json({ msg: "user created",userid:result.insertId});
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "Something went wrong,try again later!" });
  }
}



async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: "please enter all required feilds" });
  }
  try {
    const [user] = await dbConnection.query(
      "SELECT userid,username,password ,role from users where email = ?",
      [email],
    );

    if (user.length == 0) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "invalid credential" });
    }

    //compare password

    const isMuch = await bcrypt.compare(password, user[0].password);

    if (!isMuch) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "invalid credential" });
    }  
   
  const {userid,username,role}=user[0];

    const token = jwt.sign({userid ,username,role}, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    return res
      .status(StatusCodes.OK)
      .json({ msg: "user login successful", token, username });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "Something went wrong,try again later!" });
  }
}

async function me(req,res) {
const {userid, username } =req.user;
    

    res.status(StatusCodes.OK).json({msg:"valid users",userid,username})
    
}

module.exports = { login, create, me };
