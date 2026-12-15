const { StatusCodes } = require("http-status-codes");
const jwt = require("jsonwebtoken");

async function authMiddleware(req,res,next) {
    const authheader=req.headers.authorization
    if(!authheader||!authheader.startsWith("Bearer ")){
        return res.status(StatusCodes.UNAUTHORIZED).json({msg:"Authentication invalid"})
    }
    const token=authheader.split(' ')[1]

    try {
        const {userid,username,role}=jwt.verify(token, process.env.JWT_SECRET);
        req.user={ userid,username,role};
        next()
        
    } catch (error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({msg:"Authentication invalid"})
        
    }
    
}


module.exports = authMiddleware;


