const express=require("express")
const router=express.Router();

const {
  createService,
  allService,
  confirUsermservice,
  Approve
} = require("../controllers/serviceController");

const authMiddleware =require("../middleware/authMiddleware");


router.post("/create",authMiddleware,createService)
router.get("/get",authMiddleware,allService)
router.patch("/:serviceid/confirm", authMiddleware, confirUsermservice);

router.patch("/:serviceid/approve", authMiddleware, Approve);

module.exports=router;