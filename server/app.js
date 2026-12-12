require("dotenv").config();

const express =require("express");
const app = express();
const port =5000;

//import  by common js
const cors =require('cors')

const dbConnection = require("./db/dbconfig");

const userRouter = require("./routes/userRoutes")

const vehicleRouter=require("./routes/vehicleRouter")

const serviceRouter = require("./routes/serviceRouter");

//middleware

app.use(cors())
app.use(express.json())



//use

app.use("/api/users",userRouter)

app.use("/api/vehicle",vehicleRouter)

app.use("/api/service", serviceRouter);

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

