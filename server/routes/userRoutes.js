const express = require("express")
const router=express.Router()
const authMiddleware = require("../middleware/authMiddleware");

const {create,login,me}=require("../controllers/userController")

router.post("/create", create);

router.post("/login",login)

router.get("/me",authMiddleware,me)


module.exports=router;

