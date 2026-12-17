const { StatusCodes } = require("http-status-codes");

const serviceModel = require("../models/serviceModel");


async function createService(req, res) {
  const userid = req.user.userid;
  const username = req.user.username;
  const { type, destination, purpose } = req.body;
  if (!type || !destination || !purpose) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ msg: "Provide full information" });
  }
  try {
    const result = await serviceModel.create(userid,type, destination, purpose);
if(!result){
    return res.status(StatusCodes.NOT_FOUND).json({msg:`No available ${type} vehicle at the moment`})
}
    return res.status(StatusCodes.CREATED).json({msg:`Dear ${username} your request has been submitted`,
        serviceid:result.serviceid,
        vehicle:{
        name:result.vehicle.vehiclename,
        type:result.vehicle.type,
        paleteNumber:result.vehicle.pnumber
        },
       
        drivername:result.drivername
    })
    
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg:"something went wrong",error:error.message})
    
  }
}


async function allService(req,res) {
      const userid = req.user.userid;
     
try {
   const result=await serviceModel.servicefor(userid);
 if(!result){
       return res.status(StatusCodes.NOT_FOUND).json({msg:"No Service-Request available"})
      }
      const {role,services}=result;

      if(services.length===0){
        return res.status(StatusCodes.OK).json({msg:"No services request available",
            role,
        services
      })
      }

    
    return res.status(StatusCodes.OK).json({msg:"here is services ",role,services})
    
}catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg:"Server Error",
       error:error.message
    })
}
      

}

async function confirUsermservice(req, res) {
  const userid = req.user.userid;
  const { serviceid } = req.params;
  try {
    if (req.user.role !== "user") {
      return res.status(StatusCodes.FORBIDDEN).json({
        msg: "only users can confirm",
      });
    }

    const result = await serviceModel.confirService(serviceid, userid);
    if (!result.affectedRows === 0) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ msg: "Can't be confirmed" });
    }

    return res
      .status(StatusCodes.OK)
      .json({ msg: "service successfully confirmed" });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "Server Error", error: error.message });
  }
}

async function Approve(req, res) {
  
  const { serviceid } = req.params;
  try {
    if (req.user.role !== "manager") {
      return res.status(StatusCodes.FORBIDDEN).json({
        msg: "only manager can approve",
      });
    }

    const result = await serviceModel.Approve(serviceid);
    if (!result=== 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ msg: "Service not found" });
    }
    if(result===false){
      return res.status(StatusCodes.BAD_REQUEST).json({
        msg:"Only user-confirmed service can be approved"
      })
    }

    return res
      .status(StatusCodes.OK)
      .json({ msg: "service successfully confirmed" });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ msg: "Server Error", error: error.message });
  }
}

module.exports = { createService, allService, confirUsermservice,Approve };
