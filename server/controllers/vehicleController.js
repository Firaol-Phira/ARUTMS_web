
const { StatusCodes } = require("http-status-codes");

const vehicleModel=require("../models/vehicleModel")


async function vehicleRegister(req, res) {
  const { driverid, vehiclename, type, pnumber } = req.body;

  if (!driverid || !vehiclename || !type || !pnumber) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "please provide all required info of vehicle" });
  }

  try {
    //Ask model
    const vehicle = await vehicleModel.bypnumber(pnumber);
    if (vehicle.length > 0) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "vehicle already existed" });
    }
    //Ask model to insert

    const result = await vehicleModel.registerVehicle(
      driverid,
      vehiclename,
      type,
      pnumber
    );

    return res
      .status(StatusCodes.CREATED)
      .json({ msg: "vehicle registered", vehicleid: result.insertId });
  } catch (error) {
    console.log(error.message);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "Something went wrong,try again later!" });
  }
}


async function allVehicles(req,res) {
  try {
      const vehicles = await vehicleModel.vehicles();

      if(vehicles.length===0){
       return res.status(StatusCodes.NOT_FOUND).json({msg:"No vehicle available"})
      }

      return res.status(StatusCodes.OK).json({msg:"here is the all vehicles",
        vehicles
      })
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg:"something went wrong"})
  }
}


//single vehicle
async function singleVehicle(req ,res) {
  const {vehicleid}=req.params;
  try {
     const [vehicle]= await vehicleModel.vehicle(vehicleid);

     if (!vehicle) {
      return res.status(StatusCodes.NOT_FOUND).json({ msg: "No such vehicle available" });
     }

     return res
       .status(StatusCodes.OK)
       .json({ msg: `here is id number ${vehicleid} vehicle`, vehicle });
    
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg:"Server error / something went wrong"})
  }

}


async function updateVehicle(req, res) {
  const { vehicleid } = req.params;
  const feilds=req.body;
  try {
      
      const [vehicle] = await vehicleModel.vehicle(vehicleid);

      if (!vehicle) {
       return res.status(StatusCodes.OK).json({ msg: " You can't update no such kind of vehicle" });
      }
      if(!feilds || Object.keys(feilds).length===0){
        return res.status(StatusCodes.BAD_REQUEST).json({
          msg:"please provide information to update"
        });
      }
      const result = await vehicleModel.update(
        vehicleid,feilds
      );
      if(!result){
        return res.status(StatusCodes.BAD_REQUEST).json({msg:"No valid feild provided"})
      }

    return res
      .status(StatusCodes.OK)
      .json({ msg: `Sir ${vehicle.vehiclename} is updated` });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "Server error / something went wrong bro" ,
        error:error.message
      });
  }
}



module.exports = {
  vehicleRegister,
  allVehicles,
  singleVehicle,
  updateVehicle
};