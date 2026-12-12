const express=require("express")
const router=express.Router();

const {createService,allService}=require("../controllers/serviceController")
const authMiddleware =require("../middleware/authMiddleware")
router.post("/create",authMiddleware,createService)
router.get("/get",authMiddleware,allService)

module.exports=router;