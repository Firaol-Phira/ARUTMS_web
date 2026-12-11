require("dotenv").config();

const express =require("express");
const app = express();
const port =5000;

//import  by common js
const cors =require('cors')

const dbConnection = require("./db/dbconfig");

const userRouter = require("./routes/userRoutes")

//middleware

app.use(cors())
app.use(express.json())



//use

app.use("/api/users",userRouter)

async function start() {
    try {
      const [result]  = await dbConnection.query("SELECT 1 AS connection_test");
        console.log("db connected",result)
        app.listen(port,()=>{
            console.log(`listening on ${port}`)
        })
        
        
    } catch (error) {
        console.log(error.message)
        
    }
    
}
start();

