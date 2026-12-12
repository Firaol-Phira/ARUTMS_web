const express = require("express")
const router=express.Router()
const {
  vehicleRegister,
  allVehicles,
  singleVehicle,
  updateVehicle
} = require("../controllers/vehicleController");

router.post("/vehicles",vehicleRegister )

router.get("/vehicles",allVehicles);

router.get("/vehicles/:vehicleid", singleVehicle);

router.patch("/vehicles/:vehicleid", updateVehicle);


module.exports=router